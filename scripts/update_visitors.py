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
RECENT_DAYS = 7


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


def add_regions(countries, start, end, token):
    """GoatCounter only knows the region (province / city area), never the street or the IP address.
    Best effort: ask for the regions of every country; if the API refuses, just leave them out."""
    shown = False
    for c in countries:
        rid = c.pop("_id", None)
        try:
            data = get("/api/v0/stats/locations/%s?limit=50&start=%s&end=%s" % (urllib.parse.quote(str(rid)), start, end), token)
        except Exception as err:
            if not shown:
                print("Regions are not available (%s)." % err)
                shown = True
            continue
        regs = [{"name": r.get("name") or "", "count": int(r.get("count") or 0)} for r in (data.get("stats") or []) if int(r.get("count") or 0) > 0 and r.get("name")]
        if regs:
            c["regions"] = regs
        if not shown:
            print("Regions answer for %s: %s" % (c["name"], json.dumps(data)[:300]))
            shown = True


def main():
    token = os.environ.get("GOATCOUNTER_TOKEN", "").strip()
    if not token:
        print("GOATCOUNTER_TOKEN is not set; nothing to do.")
        return 0
    end = datetime.datetime.now(datetime.timezone.utc).replace(minute=0, second=0, microsecond=0)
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
    add_regions(countries, START, end_s, token)
    for c in recent:
        c.pop("_id", None)
    result = {"total": sum(c["count"] for c in countries), "countries": countries, "recent": recent}

    old = None
    try:
        with open(OUT, encoding="utf-8") as fh:
            old = json.load(fh)
    except (OSError, ValueError):
        pass
    if old is not None and old.get("countries") == countries and old.get("recent") == recent:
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