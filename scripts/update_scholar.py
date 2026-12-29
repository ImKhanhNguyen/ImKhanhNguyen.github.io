"""Reads the public Google Scholar profile and writes assets/data/scholar.json.

Run by the GitHub Action in .github/workflows/update-scholar.yml (every 3 hours).
Only the Python standard library is used. "updated" is the day of the last successful reading;
once a day is enough, so later scheduled runs of that day do nothing. Google often refuses GitHub's
computers: the script then leaves the file as it is (the website keeps the last good numbers) and only
warns. It fails (red in the Actions tab, e-mail from GitHub) when nothing could be read for MAX_AGE days.
"""
import datetime
import json
import os
import pathlib
import re
import sys
import urllib.request

USER = "eLWqA6QAAAAJ"
URL = f"https://scholar.google.com/citations?user={USER}&hl=en"
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "data" / "scholar.json"
MAX_AGE = 14      # days without a successful reading before the workflow turns red


def not_read(why, old):
    """Google gave no usable page: a warning, or an error when the numbers are getting old."""
    try:
        age = (datetime.date.today() - datetime.date.fromisoformat(old["updated"])).days
    except (KeyError, ValueError):
        age = MAX_AGE + 1
    if age > MAX_AGE:
        sys.exit("%s No successful reading for more than %d days." % (why, MAX_AGE))
    print("::warning::%s Keeping the numbers of %s; the next run tries again." % (why, old["updated"]))


def fetch():
    req = urllib.request.Request(URL, headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
    })
    with urllib.request.urlopen(req, timeout=40) as resp:
        return resp.read().decode("utf-8", "replace")


def main():
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    today = datetime.date.today().isoformat()
    if old.get("updated") == today and os.environ.get("GITHUB_EVENT_NAME") == "schedule":
        print("Already read today.")
        return
    try:
        page = fetch()
    except Exception as err:
        return not_read("Google Scholar could not be read (%s)." % err, old)
    stats = re.findall(r'class="gsc_rsb_std">(\d+)<', page)       # all, since: citations, h-index, i10-index
    years = [int(y) for y in re.findall(r'class="gsc_g_t"[^>]*>(\d{4})<', page)]
    cites = [int(c) for c in re.findall(r'class="gsc_g_al">(\d+)<', page)]
    if len(stats) < 6 or not years or len(years) != len(cites):
        return not_read("Google Scholar did not return the expected page (check page or layout change).", old)

    new = {
        "updated": today,
        "citations": int(stats[0]),
        "hIndex": int(stats[2]),
        "i10Index": int(stats[4]),
        "years": years,
        "cites": cites,
    }
    if new["citations"] < 0.9 * old.get("citations", 0):
        sys.exit("New citation count is much lower than the stored one; refusing to overwrite.")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(new, indent=2) + "\n", encoding="utf-8")
    print("Updated:", new)


if __name__ == "__main__":
    main()
