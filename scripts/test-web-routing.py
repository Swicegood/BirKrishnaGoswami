#!/usr/bin/env python3
"""Check an Apache deployment against the actual Expo export's route list."""
import argparse
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("base_url")
parser.add_argument("--export-dir", default="dist")
parser.add_argument("--host", help="Host header for an isolated local Apache")
args = parser.parse_args()
export = Path(args.export_dir)
headers = {"Host": args.host} if args.host else {}
checks = 0


def get(path):
    request = Request(args.base_url.rstrip("/") + path, headers=headers)
    try:
        with urlopen(request, timeout=30) as response:
            return response.status, response.read()
    except HTTPError as error:
        return error.code, error.read()


def same_page(clean, html):
    global checks
    expected = get(html)
    actual = get(clean)
    assert expected[0] == 200, (html, expected[0])
    assert actual == expected, (clean, actual[0], "must serve its own exported HTML")
    checks += 1


pages = sorted(export.rglob("*.html"))
assert pages, "Export the web app before checking routing"
for page in pages:
    path = "/" + quote(page.relative_to(export).as_posix(), safe="/()")
    same_page(path[:-5], path)

same_page("/", "/index.html")
same_page("/MemoriesScreen/", "/MemoriesScreen.html")
same_page("/MemoriesScreen?year=2026&source=refresh", "/MemoriesScreen.html")
same_page("/MemoriesScreen/?year=2026", "/MemoriesScreen.html")

for path in ("/no-such-route-refresh-check", "/assets/no-such-file.js", "/_expo/no-such-file.js"):
    assert get(path)[0] == 404, (path, "must remain a 404")
    checks += 1

asset = next(export.glob("_expo/static/js/web/index-*.js"))
path = "/" + asset.relative_to(export).as_posix()
status, content = get(path)
assert status == 200 and content == asset.read_bytes(), "JavaScript asset changed or failed"
checks += 1
print(f"Passed {checks} HTTP checks across {len(pages)} exported HTML routes; assets and 404s preserved.")
