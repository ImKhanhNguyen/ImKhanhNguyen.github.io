#!/usr/bin/env python3
"""Read the visitor counts per country from GoatCounter and write assets/data/visitors.json.

Needs the environment variable GOATCOUNTER_TOKEN (a read-only API key, kept in GitHub Secrets).
The file is only rewritten when the numbers change, so the workflow does not make empty commits.
"""
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

SITE = "https://imkhanhnguyen.goatcounter.com"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "data", "visitors.json")
START = "2020-01-01T00:00:00Z"


def get(path, token):
    req = urllib.request.Request(SITE + path, headers={"Authorization": "Bearer " + token, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main():
    token = os.environ.get("GOATCOUNTER_TOKEN", "").strip()
    if not token:
        print("GOATCOUNTER_TOKEN is not set; nothing to do.")
        return 0
    end = datetime.datetime.now(datetime.timezone.utc).replace(minute=0, second=0, microsecond=0)
    end_s = end.strftime("%Y-%m-%dT%H:%M:%SZ")
    rows, offset = [], 0
    while True:
        try:
            data = get("/api/v0/stats/locations?limit=100&offset=%d&start=%s&end=%s" % (offset, START, end_s), token)
        except urllib.error.HTTPError as err:
            print("GoatCounter answered HTTP %d; keeping the old file." % err.code)
            return 0
        except Exception as err:  # network problems must not fail the workflow
            print("Could not reach GoatCounter (%s); keeping the old file." % err)
            return 0
        stats = data.get("stats") or []
        rows.extend(stats)
        if not data.get("more") or not stats:
            break
        offset += len(stats)

    countries = []
    for row in rows:
        code = str(row.get("id") or "").strip().upper()
        count = int(row.get("count") or 0)
        if count > 0:
            countries.append({"code": code, "name": row.get("name") or code, "count": count})
    countries.sort(key=lambda c: (-c["count"], c["name"]))
    result = {"total": sum(c["count"] for c in countries), "countries": countries}

    old = None
    try:
        with open(OUT, encoding="utf-8") as fh:
            old = json.load(fh)
    except (OSError, ValueError):
        pass
    if old is not None and old.get("countries") == result["countries"]:
        print("No change.")
        return 0
    result["updated"] = end_s
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(result, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print("Wrote %d countries, %d visitors." % (len(countries), result["total"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
