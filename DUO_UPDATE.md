Bir Krishna Goswami iPhone Duo update — 1.6.1 (44)

The update is applied to `/Users/jaga/BKGOneStopShop` for all iPhone Duo users. It uses available view bounds and system reserved regions, with no phone-specific identifier or account setting. The review checkout is on branch `iphone-duo-layout`, with code commits `0d35cf0`, `3aae8ba`, and `90cd9d5`. The prior build 43 source and uncommitted fixes were captured as local baseline `8fc0922` before editing. All 56 changed source and test files match the main project byte for byte. Build 1.6.1 (44) was subsequently delivered for internal TestFlight. Jeff reports that the update works on a real iPhone Duo, with imperfections still to identify. No App Store submission or release was performed.

App Store eligible follow-up (2026-11-23): the tested archive was re-exported and uploaded as **1.6.1 (45)**, with `testFlightInternalTestingOnly=false` and the `TFInternalTestingOnly` marker absent. No recompilation or source-code change was needed. The JavaScript, 238 unchanged app payload files, and compiled sections of the app and Hermes framework match build 44. Strict signature verification passed.

Xcode confirms upload success, delivery UUID `60cfcf72-0f8e-4f77-b035-3c1589d717a9`. After processing, the refreshed App Store version 1.6.1 Add Build picker displays **45 enabled** and **44 disabled**. Build 45 is ready to select for the existing release draft. No selection, draft save, review submission, release, external testing change, tester invitation or website change was performed. The build picker was left open with neither build selected.

Xcode warned that the Hermes dSYM UUID `B810DBCE-71AE-38CA-8FB4-3B671091C81B` was missing. The binary upload succeeded and App Store selection is enabled; the limitation is reduced Hermes crash symbolication. Temporary private signing credentials and the temporary keychain were removed. Evidence: `verification/ipa-build45-verification.json`, `verification/xcode-delivery45-receipt.json`, and `verification/app-store-build45-selectable.json`.

The app reads live viewport bounds at each navigation level, including the space remaining after headers and tab bars. Width-only and height-only changes update layouts without remounting the player or navigation. Duplicated screen-size and device-shape assumptions were removed. Media, audio controls, galleries and grids resize with the available area; grids use two or four columns. Detail routes use native stack headers.

On iOS 27.1 and later, a generated UIKit container queries active fold and camera regions in `updateConstraints`, so UIKit invalidates the layout when a reserved region changes even if window bounds do not. It keeps the existing single-pane interface within one continuous usable pane while partially folded, retaining the React controller and player. Fully open, it uses the available safe area. Earlier iOS versions keep the existing scene startup path.

Runtime testing found two additional issues, now fixed. Simulator push registration skips the physical-device warning so it no longer blocks the interface; physical-device registration behavior is covered by tests and preserved. Cold scene links now reach Expo's linking subscribers before JavaScript starts, allowing Expo Router to honor the initial route. Both custom URL and user-activity forwarding are covered.

Verification completed:

- 23 Jest tests in seven suites passed. Coverage includes existing audio order/API/files-screen behavior, scene startup and cold links, simulator and physical-device push registration, width-only and height-only resizing, nested viewport measurement, component-state preservation, square layouts, and fitted media bounds.
- Five cases execute the actual Swift geometry helper: full area, vertical fold, horizontal fold, outside region, and combined fold/camera.
- The native container typechecks against the iOS 27.2 simulator SDK with minimum deployment target iOS 16. Native configuration and repeat generation pass, with one React startup, preserved scene manifest, and idempotent plugins.
- TypeScript diagnostics fell from 170 in the captured baseline to 146, with no new diagnostics. Existing project type errors remain.
- A full unsigned Release arm64 simulator build succeeded using the iOS 27.2 SDK and minimum iOS 16. Its version is 1.6.1, build 44. The installed Duo app's binary and JavaScript bundle match the built product.

The iOS 27.1 runtime (24A94425) is installed, and the dedicated `BKG-Duo-Layout-Test` simulator was used for these visual and interaction checks:

| Check | Result and evidence in `verification/` |
| --- | --- |
| Outer display | Home and player render with controls inside the usable area: `duo-home-outer.png`, `duo-audio-closed.png`. |
| Fully open inner display | Player adapts across portrait and landscape: `duo-audio-open-inner.png`, `duo-audio-open-final-inner.png`. |
| Partial fold and rotation | Player fits a single pane beside a vertical fold and below a horizontal fold: `duo-audio-partial-inner.png`, `duo-audio-partial-rotated-inner.png`. |
| Playback continuity | The same silent local ten-minute track advances from 0:27 through 1:03, 1:33, 1:57 and 6:38 across pose changes. Final stored position was 403,371 ms. This verifies player progress and layout continuity; audible output was intentionally not tested. See `duo-playback-final-state.json`. |
| Library and navigation | Home → Audio → By-Book works. The grid changes from four columns when open and wide to two in the folded pane. See `duo-library-open-landscape-inner.png`, `duo-library-partial-inner.png`. Returning from the simulator Home Screen preserves the library route. |
| Cold-start link | After terminating the app, `myapp:///AudioStartScreen` opens Audio on Duo 27.1 and a regular iPhone on 27.0: `duo-cold-audio-start.png`, `ios27-cold-audio-fixed-settled.png`. |

The earlier candidate’s home startup was visually verified on iOS 18.5 before the notification and cold-link fixes. The final candidate installed successfully there, but its launch commands timed out after 60 seconds and 45 seconds. The delayed screenshot shows the system Home Screen rather than the app. A Device Hub fallback could not target the app icon (`windowNotFoundAtPosition`), so final-candidate startup on iOS 18.5 remains unverified. See `ios18-final-check.json` and `ios18-final-system-home.png`. The automated verification pass used simulators. Jeff subsequently reported successful testing on a real iPhone Duo; the exact installed build and iOS version were not independently inspected.

Detailed logs and the unsigned simulator archive are in `verification/`; the consolidated source patch is `../bkg-duo-update.patch`. `verification/verification-summary.json` records the build hash, integration check and remaining limits. The archive is for Apple Silicon simulators and cannot be installed on a physical iPhone.

The local native build uses the existing build 43 Apple Clang/fmt compatibility patch in its isolated Pods tree. During the build, a temporary isolated Metro configuration disabled Watchman and indexed shared dependencies directly; the source configuration is restored and the main project's Metro configuration was never changed. Three empty generated splash PNGs were repaired in the isolated asset catalog using the existing valid SplashScreenLegacy PNGs. Check generated splash assets after a fresh prebuild. Disposable build caches and the duplicate runtime export were cleared after verification; the installed runtime, built product, archive and logs remain available.

Remaining validation before release:

- Follow the version, privacy-policy and VP BOOKS checks in [RELEASE_SMOKE_TEST.md](RELEASE_SMOKE_TEST.md). The public version is 1.6.0; the local candidate remains 1.6.1 (44). The native VP BOOKS catalog was verified in the Duo build. No Duo issue was established from the public website's direct-request behavior.
- Actual Split View and arbitrary window sizes remain unverified. Device Hub resize mode entered, but entered dimensions reverted to 466 × 678 and captures did not establish a valid resized window. The subsequent App Library long press on Bir Krishna Goswami, needed to choose Open in Split View, was rejected by Computer Use with `cannotClickOffscreenElement`. No Split View action completed. These tool outcomes are not an app pass or failure.
- Final-candidate iOS 18.5 startup needs a repeat check after resolving the simulator launch/UI targeting problem described above.
- Active inner-camera occlusion still needs a runtime check. The geometry test covers combined camera/fold regions, but the live camera state was not exercised.
- Jeff reports that the update works on a real iPhone Duo: “Not perfect, but it works.” The remaining imperfections have not been described. Audible/background playback, interruptions, and notification registration still need explicit results; the general device report does not establish those individual cases. See `verification/physical-duo-user-feedback44.json`.

The previous Device Hub app-access wait is resolved; fold controls and app navigation were operated successfully. There is no pending app-access approval for the completed checks.

Useful reruns:

```sh
node node_modules/jest/bin/jest.js --runInBand --watchAll=false --watchman=false --ci hooks/__tests__/useAppLayout.test.js plugins/__tests__ utils/__tests__
node scripts/test-ios-viewport.js
```

Apple references: [Preparing your app for iPhone Duo](https://developer.apple.com/documentation/technologyoverviews/preparing-your-app-for-iphone-duo), [resizability guidance](https://developer.apple.com/iphone-duo/prepare/), [reserved-region tracking](https://developer.apple.com/documentation/uikit/uiview/reservedregions(kind:options:)), [Device Hub controls](https://developer.apple.com/documentation/xcode/interacting-with-your-app-in-device-hub), and [Split View on iPhone Duo](https://support.apple.com/en-ie/guide/iphone/iphrj13y9uxz/ios).

QA evidence root: `/Users/jaga/Documents/Codex/2026-11-18/task/bkg-duo/verification/`. Evidence filenames in these notes refer to that review checkout.
