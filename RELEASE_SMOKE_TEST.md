Bir Krishna Goswami — release smoke-test checklist

Checked on 2026-11-18 UTC. This checklist applies to the local Duo candidate, not an already released update. No upload, submission, release, App Store metadata edit, or website change is authorized by this checklist.

| Identity | Verified value |
| --- | --- |
| Public app | Bir Krishna Goswami, App Store ID 6483929882, version **1.6.0**. Confirmed on the [public App Store page](https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882) and Apple's lookup response for the exact bundle ID. |
| Local candidate | **1.6.1 (44)**, confirmed from the installed Duo simulator app's Info.plist. |
| Bundle ID | `com.isckon.birkrishnagoswami` for both the public app and local candidate. |

Do not infer that the Duo candidate is live from a successful local test. Reconfirm these identities before any separately authorized release action.

Completed checks:

- [x] Follow the public App Store privacy-policy link. It resolves to [the existing privacy-policy URL](https://atourcity.com/bkgoswami.com/privacy-policy/), returns HTTP 200, and displays the Privacy Policy page. This is an availability check.
- [x] Inspect the app's Home → VP BOOKS wiring. All three Home layout variants target the native `../VPBooksScreen` route, registered in the root stack. The route renders `EbooksScreen` with `vponly={true}` and queries the `ebooks` collection; it does not request the public website's `/VPBooksScreen` page.
- [x] Open the existing native route `myapp:///VPBooksScreen` on the iPhone Duo simulator, iOS 27.1, installed build 1.6.1 (44). The catalog loads book covers, titles including `BKGVP25.pdf` and `BKGVP24.pdf`, and READ NOW controls. Evidence: `verification/duo-vpbooks-outer.png`.
- [x] Record public direct-link behavior separately. The [public homepage](https://bkgoswami.com/) links VP BOOKS to `https://bkgoswami.com/VPBooksScreen`; both following that link with the web fetch tool and a direct HTTP GET return 404. This records public direct-request behavior. It does not establish a native-app failure, and browser-side client navigation was not tested.

Physical-device follow-up (2026-11-23): Jeff reports the update works on a real iPhone Duo, with imperfections not yet described. This records general physical-device functionality. The detailed flows below remain unchecked because their individual results were not provided. See `verification/physical-duo-user-feedback44.json`.

Repeat on the final release candidate:

- [ ] On a physical Duo, open the public App Store privacy-policy link in Safari, confirm the same policy page loads, and return to the app.
- [ ] Tap Home → VP BOOKS, open a book using READ NOW, confirm the PDF viewer loads, and return to the catalog and Home.
- [ ] Repeat that flow on the outer display, fully open in both orientations, and partially folded. Confirm readable controls and preserved navigation.
- [ ] Recheck public homepage/client navigation and direct-request behavior; escalate only if the Duo app's navigation, content, or a release requirement actually depends on the failing web path. Do not change the website as part of this task.
- [ ] Complete the existing release checks in [DUO_UPDATE.md](DUO_UPDATE.md), including Split View, arbitrary resizing, active inner-camera occlusion, physical playback/interruptions, push registration, and the final older-iOS startup check.

QA disposition: no Duo release issue was established by these link checks. The native VP BOOKS catalog loaded successfully. The Home-button tap and READ NOW/PDF interaction remain unchecked in this pass: opening Device Hub through Computer Use failed twice with `ScreenCaptureKit.SCStreamErrorDomain` code `-3812` (invalid parameter), so no UI click was executed. The command-line native-route check completed independently.

Evidence is in `verification/release-link-checks.json`, `verification/vpbooks-smoke-launch.json`, and the VP BOOKS screenshots. The source code and the existing build archive were unchanged during this follow-up.

QA evidence root: `/Users/jaga/Documents/Codex/2026-11-18/task/bkg-duo/verification/`. Evidence filenames in these notes refer to that review checkout.
