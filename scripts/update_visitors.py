#!/usr/bin/env python3
"""Read the visitor counts per country from GoatCounter and write assets/data/visitors.json.

Needs the environment variable GOATCOUNTER_TOKEN (a read-only API key, kept in GitHub Secrets).
The file has the all-time numbers ("countries") and the numbers of the last 7 days ("recent").
It is only rewritten when the numbers change, so the workflow does not make empty commits.
"""
import datetime
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

SITE = "https://imkhanhnguyen.goatcounter.com"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "data", "visitors.json")
START = "2020-01-01T00:00:00Z"
RECENT_DAYS = 1      # "recent" = the last 24 hours (shown as orange dots)


def get(path, token):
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

    if old is not None and old.get("countries") == countries and old.get("recent") == recent and old.get("cities") == cities and old.get("recent_cities") == recent_cities:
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