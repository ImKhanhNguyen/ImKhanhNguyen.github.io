"""Reads the public Google Scholar profile and writes assets/data/scholar.json.

Run by the GitHub Action in .github/workflows/update-scholar.yml (weekly).
Only the Python standard library is used. If Google answers with a check page or the
layout is not what is expected, the script exits with an error and leaves the file as it is,
so the website keeps showing the last good numbers.
"""
import datetime
import json
import pathlib
import re
import sys
import urllib.request

USER = "eLWqA6QAAAAJ"
URL = f"https://scholar.google.com/citations?user={USER}&hl=en"
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "data" / "scholar.json"


def fetch():
    req = urllib.request.Request(URL, headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
    })
    with urllib.request.urlopen(req, timeout=40) as resp:
        return resp.read().decode("utf-8", "replace")


def main():
    page = fetch()
    stats = re.findall(r'class="gsc_rsb_std">(\d+)<', page)       # all, since: citations, h-index, i10-index
    years = [int(y) for y in re.findall(r'class="gsc_g_t"[^>]*>(\d{4})<', page)]
    cites = [int(c) for c in re.findall(r'class="gsc_g_al">(\d+)<', page)]
    if len(stats) < 6 or not years or len(years) != len(cites):
        sys.exit("Google Scholar did not return the expected page (check page or layout change); keeping the old numbers.")

    new = {
        "updated": datetime.date.today().isoformat(),
        "citations": int(stats[0]),
        "hIndex": int(stats[2]),
        "i10Index": int(stats[4]),
        "years": years,
        "cites": cites,
    }
    if OUT.exists():
        old = json.loads(OUT.read_text(encoding="utf-8"))
        if new["citations"] < 0.9 * old.get("citations", 0):
            sys.exit("New citation count is much lower than the stored one; refusing to overwrite.")
        keep = {k: v for k, v in old.items() if k != "updated"}
        if keep == {k: v for k, v in new.items() if k != "updated"}:
            print("No change.")
            return
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(new, indent=2) + "\n", encoding="utf-8")
    print("Updated:", new)


if __name__ == "__main__":
    main()
