#!/usr/bin/env python3
"""Read the visitor counts per country from GoatCounter and write assets/data/visitors.json.

Needs the environment variable GOATCOUNTER_TOKEN (a read-only API key, kept in GitHub Secrets).
The file has the all-time numbers ("countries") and the numbers of the last 7 days ("recent").
It is only rewritten when the numbers change, so the workflow does not make empty commits.
"""
import datetime
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import zoneinfo

SITE = "https://imkhanhnguyen.goatcounter.com"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "data", "visitors.json")
START = "2020-01-01T00:00:00Z"
RECENT_DAYS = 1      # "recent" = the last 24 hours (shown as orange dots)
DETAIL_DAYS = 30     # "Visitor details": days in the chart
TABLE_START = "2026-12-01T00:00:00Z"   # "Visitor details": the table looks for city events from here on
TREND_DAYS = 14      # "Visitor details": length of the small trend lines

OWN_HOSTS = ("naturemobot.com", "imkhanhnguyen.github.io", "localhost", "127.0.0.1")
# Names shown for the websites visitors come from and for the links they click; the first match counts.
SITES = [(r"mail\b|android\.gm\b", "Email"), (r"scholar\.google", "Google Scholar"), (r"google", "Google"), (r"linkedin|lnkd\.in", "LinkedIn"),
         (r"researchgate", "ResearchGate"), (r"orcid\.org", "ORCID"), (r"scopus", "Scopus"), (r"semanticscholar", "Semantic Scholar"),
         (r"doi\.org|sciencedirect|elsevier|ssrn", "DOI / ScienceDirect"), (r"facebook|\bfb\.", "Facebook"), (r"instagram", "Instagram"),
         (r"youtube|youtu\.be", "YouTube"), (r"^(www\.)?(t\.co|x\.com|twitter\.com)$|^twitter$", "X (Twitter)"), (r"github", "GitHub"), (r"\bbing\b", "Bing"),
         (r"naver", "Naver"), (r"daum", "Daum"), (r"kakao", "KakaoTalk"), (r"zalo", "Zalo"), (r"duckduckgo", "DuckDuckGo"), (r"yahoo", "Yahoo"),
         (r"baidu", "Baidu"), (r"coccoc", "C\u1ed1c C\u1ed1c"), (r"chatgpt|openai", "ChatGPT"), (r"claude\.ai", "Claude"), (r"perplexity", "Perplexity")]


def site_name(ref):
    """(host, name) of a referrer or link; name is None for a website that is not in SITES and is not a university."""
    host = re.sub(r"^[a-z-]+://", "", str(ref or "").strip().lower()).split("/")[0].split("?")[0].split(":")[0]
    for pattern, name in SITES:
        if re.search(pattern, host):
            return host, name
    school = re.search(r"[^.]+\.(?:(?:ac|edu)\.[a-z]{2}|edu)$", host)
    return host, school.group(0) if school else None


def ranking(counts, most=8):
    return [{"name": k, "count": n} for k, n in sorted(counts.items(), key=lambda x: (-x[1], x[0])) if n][:most]


def referrers(page_ids, month, token):
    """Where the visitors of the last DETAIL_DAYS days came from. Only names of websites are written, never full addresses:
    "" = typed in, QR code or an app that does not say; "*" = websites that are not in SITES."""
    out = {}
    for i in range(0, len(page_ids), 80):
        ids = ",".join(map(str, page_ids[i:i + 80]))
        for r in get("/api/v0/stats/toprefs?limit=100&%s&include_paths=%s" % (month, ids), token).get("stats") or []:
            host, name = site_name(r.get("name"))
            if any(host == h or host.endswith("." + h) for h in OWN_HOSTS):      # from one page of this site to the next
                continue
            key = "" if not host else name or "*"
            out[key] = out.get(key, 0) + int(r.get("count") or 0)
    return ranking(out)


def get(path, token):
    time.sleep(0.3)      # GoatCounter allows 4 requests per second
    req = urllib.request.Request(SITE + path, headers={"Authorization": "Bearer " + token, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def locations(start, end, token):
    """All country rows between start and end, or None when GoatCounter cannot be reached."""
    rows, offset = [], 0
    while True:
        try:
            data = get("/api/v0/stats/locations?limit=100&offset=%d&start=%s&end=%s" % (offset, start, end), token)
        except urllib.error.HTTPError as err:
            print("GoatCounter answered HTTP %d; keeping the old file." % err.code)
            return None
        except Exception as err:  # network problems must not fail the workflow
            print("Could not reach GoatCounter (%s); keeping the old file." % err)
            return None
        stats = data.get("stats") or []
        rows.extend(stats)
        if not data.get("more") or not stats:
            return rows
        offset += len(stats)


def countries_from(rows):
    out = []
    for row in rows:
        code = str(row.get("id") or "").strip().upper()
        count = int(row.get("count") or 0)
        if count > 0:
            out.append({"code": code, "name": row.get("name") or code, "count": count, "_id": row.get("id")})
    out.sort(key=lambda c: (-c["count"], c["name"]))
    return out


def city_events(start, end, token):
    """The visitor's browser reports its city as a GoatCounter event named
    "city:<City>|<CC>|<lat>|<lon>" (see the script at the bottom of every page).
    Returns [{"city","code","lat","lon","count"}], or None when the hits cannot be read."""
    found, seen = {}, []
    for _ in range(20):
        path = "/api/v0/stats/hits?limit=100&start=%s&end=%s" % (start, end)
        if seen:
            path += "&exclude_paths=" + ",".join(str(i) for i in seen)
        try:
            data = get(path, token)
        except Exception as err:
            print("City events are not readable (%s)." % err)
            return None
        hits = data.get("hits") or []
        for h in hits:
            if h.get("path_id") is not None:
                seen.append(h["path_id"])
            p = str(h.get("path") or "").lstrip("/")
            if not p.startswith("city:"):
                continue
            parts = p[5:].split("|")
            if len(parts) != 4:
                continue
            try:
                lat, lon = round(float(parts[2]), 2), round(float(parts[3]), 2)
            except ValueError:
                continue
            key = (parts[0].strip(), parts[1].strip().upper(), lat, lon)
            found[key] = found.get(key, 0) + int(h.get("count") or 0)
        if not data.get("more") or not hits:
            break
    out = [{"city": k[0], "code": k[1], "lat": k[2], "lon": k[3], "count": n} for k, n in found.items() if n > 0 and k[0]]
    out.sort(key=lambda c: (-c["count"], c["city"]))
    return out

def site_zone(token):
    """Time zone of the GoatCounter account (its hours are in that zone), or None when it is not known."""
    try:
        me = get("/api/v0/me", token)
        name = str((((me.get("user") or {}).get("settings")) or {}).get("timezone") or "")
        return zoneinfo.ZoneInfo(name.split(".")[-1]) if name else None
    except Exception as err:
        print("Time zone is not readable (%s); visits are shown by day only." % err)
        return None


def by_country(paths, start, end, token):
    """{country code: count} of the given path ids only (pages and city events must not be added together)."""
    out = {}
    for i in range(0, len(paths), 80):
        ids, offset = ",".join(map(str, paths[i:i + 80])), 0
        while True:
            data = get("/api/v0/stats/locations?limit=100&offset=%d&start=%s&end=%s&include_paths=%s" % (offset, start, end, ids), token)
            stats = data.get("stats") or []
            for r in stats:
                code = str(r.get("id") or "").strip().upper()
                out[code] = out.get(code, 0) + int(r.get("count") or 0)
            if not data.get("more") or not stats:
                break
            offset += len(stats)
    return out


def details(end, token):
    """Numbers for "Visitor details" on the home page: page visits per day, pages, browsers and systems of the last
    DETAIL_DAYS days, and the table of countries and cities since the first city event.
    GoatCounter has no IP addresses, so there are none here. Returns None when something cannot be read."""
    zone = site_zone(token)
    today = end.astimezone(zone or datetime.timezone.utc).date()
    dates = [(today - datetime.timedelta(days=i)).isoformat() for i in range(DETAIL_DAYS - 1, -1, -1)]
    trend_days = dates[-TREND_DAYS:]
    fmt = "%Y-%m-%dT%H:00:00Z"
    stop = (end + datetime.timedelta(hours=1)).strftime(fmt)
    month = "start=%s&end=%s" % ((end - datetime.timedelta(days=DETAIL_DAYS)).strftime(fmt), stop)
    days, pages, cities, seen, page_ids, city_ids, clicks, since = dict.fromkeys(dates, 0), {}, {}, [], [], [], {}, None
    try:
        for _ in range(20):
            data = get("/api/v0/stats/hits?limit=100&start=%s&end=%s" % (TABLE_START, stop) + ("&exclude_paths=" + ",".join(map(str, seen)) if seen else ""), token)
            hits = data.get("hits") or []
            for h in hits:
                if h.get("path_id") is not None:
                    seen.append(h["path_id"])
                path = str(h.get("path") or "").lstrip("/")
                stats = [(str(s.get("day"))[:10], s) for s in (h.get("stats") or []) if s.get("daily")]
                if path.startswith("city:"):
                    parts = path[5:].split("|")
                    if len(parts) != 4 or not parts[0].strip() or not stats:
                        continue
                    city_ids.append(h["path_id"])
                    key = (parts[0].strip(), parts[1].strip().upper())
                    c = cities.setdefault(key, {"n": 0, "last": "", "trend": [0] * TREND_DAYS})
                    for day, s in stats:
                        n, when = int(s["daily"]), day
                        c["n"] += n
                        since = min(since or day, day)
                        if day in trend_days:
                            c["trend"][trend_days.index(day)] += n
                        hours = [i for i, x in enumerate(s.get("hourly") or []) if x]
                        if zone and hours:
                            local = datetime.datetime.fromisoformat(day).replace(hour=hours[-1], tzinfo=zone)
                            when = local.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
                        c["last"] = max(c["last"], when)
                    continue
                if path.startswith("out:"):      # a click on a link to another website (see assets/js/theme.js)
                    host, name = site_name(path[4:])
                    clicks[name or host] = clicks.get(name or host, 0) + sum(int(s["daily"]) for day, s in stats if day in days)
                    continue
                page = re.split(r"[?#]", path)[0] or "index.html"
                if h.get("event") or not re.fullmatch(r"index\w*\.html", page):      # only the pages of this site
                    continue
                page_ids.append(h["path_id"])
                for day, s in stats:
                    if day in days:
                        days[day] += int(s["daily"])
                        pages[page] = pages.get(page, 0) + int(s["daily"])
            if not data.get("more") or not hits:
                break
        top = {}
        for kind in ("browsers", "systems"):
            only = "&include_paths=" + ",".join(map(str, page_ids)) if page_ids else ""
            rows = get("/api/v0/stats/%s?limit=6&%s%s" % (kind, month, only), token).get("stats") or []
            top[kind] = [{"name": r.get("name") or "", "count": int(r.get("count") or 0)} for r in rows if r.get("count")]
        visits, uniques = {}, {}
        if since:      # before the first city event there is no way to tell visits and visitors apart
            visits = by_country(page_ids, since + "T00:00:00Z", stop, token)
            uniques = by_country(city_ids, since + "T00:00:00Z", stop, token)
    except Exception as err:
        print("Details are not readable (%s)." % err)
        return None
    try:
        refs = referrers(page_ids, month, token)
    except Exception as err:      # the rest of the details can do without it
        print("Referrers are not readable (%s)." % err)
        refs = []
    return {
        "days": [{"d": d, "n": days[d]} for d in dates],
        "pages": [{"page": k, "count": n} for k, n in sorted(pages.items(), key=lambda x: (-x[1], x[0])) if n],
        "browsers": top["browsers"], "systems": top["systems"],
        "refs": refs, "clicks": ranking(clicks),
        "since": since,
        "countries": [{"code": k, "visits": visits.get(k, 0), "uniques": uniques.get(k, 0)} for k in sorted(set(visits) | set(uniques)) if k],
        "cities": [dict(city=k[0], code=k[1], **c) for k, c in sorted(cities.items(), key=lambda x: (-x[1]["n"], x[0]))],
    }


def main():
    token = os.environ.get("GOATCOUNTER_TOKEN", "").strip()
    if not token:
        print("GOATCOUNTER_TOKEN is not set; nothing to do.")
        return 0
    end = datetime.datetime.now(datetime.timezone.utc).replace(second=0, microsecond=0)
    fmt = "%Y-%m-%dT%H:%M:%SZ"
    end_s = end.strftime(fmt)
    all_rows = locations(START, end_s, token)
    if all_rows is None:
        return 0
    recent_rows = locations((end - datetime.timedelta(days=RECENT_DAYS)).strftime(fmt), end_s, token)
    if recent_rows is None:
        return 0

    countries = countries_from(all_rows)
    recent = countries_from(recent_rows)
    for c in countries + recent:
        c.pop("_id", None)
    old = None
    try:
        with open(OUT, encoding="utf-8") as fh:
            old = json.load(fh)
    except (OSError, ValueError):
        pass
    cities = city_events(START, end_s, token)
    if cities is None:      # keep the cities we already had when the hits cannot be read
        cities = (old or {}).get("cities") or []
    recent_cities = city_events((end - datetime.timedelta(days=RECENT_DAYS)).strftime(fmt), end_s, token)
    if recent_cities is None:
        recent_cities = (old or {}).get("recent_cities") or []
    result = {"total": sum(c["count"] for c in countries), "countries": countries, "recent": recent, "cities": cities, "recent_cities": recent_cities}
    detail = details(end, token) or (old or {}).get("detail")
    if detail:
        result["detail"] = detail

    if old is not None and old.get("countries") == countries and old.get("recent") == recent and old.get("cities") == cities and old.get("recent_cities") == recent_cities and old.get("detail") == detail:
        print("No change.")
        return 0
    result["updated"] = end_s
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(result, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print("Wrote %d countries, %d visitors, %d countries in the last %d days." % (len(countries), result["total"], len(recent), RECENT_DAYS))
    return 0


if __name__ == "__main__":
    sys.exit(main())