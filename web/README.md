# Apache routing for the Expo web export

The export produces files such as `MemoriesScreen.html`, while the app navigates
to `/MemoriesScreen`. The root `.htaccess` internally serves the matching HTML
file, including on refresh, with query strings and optional trailing slashes.
Existing files, directories and missing routes retain Apache's normal behavior.
The rule is limited to `bkgoswami.com` and `www.bkgoswami.com` because Virtualmin
shares this document root with other aliases.

Publish through the existing GitHub → Semaphore pipeline. Its explicit routing
step is necessary because `scp dist/*` does not include hidden files. The remote
installer allows an identical existing `.htaccess` and otherwise refuses to
replace one. If it reports a conflict, inspect and reconcile that host file before
retrying; do not remove unrelated directives. No Apache restart is needed.

After exporting, run `python3 scripts/test-web-routing.py https://bkgoswami.com`.
For an isolated Apache serving the same export and this `.htaccess`, use
`python3 scripts/test-web-routing.py http://127.0.0.1:8881 --host bkgoswami.com`.
The check compares every clean route with its actual HTML file and verifies
trailing slashes, query strings, JavaScript bytes and missing-route/asset errors.
