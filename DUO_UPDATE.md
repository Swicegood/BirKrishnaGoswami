Bir Krishna Goswami iPhone Duo update — 1.6.1 (44)

The update is applied to `/Users/jaga/BKGOneStopShop` for all iPhone Duo users. A reviewable checkout lives here on branch `iphone-duo-layout`, code commit `0d35cf0`. The prior build 43 source and uncommitted fixes were captured as local baseline `8fc0922` before editing. All 52 applied files matched this checkout byte for byte after integration. Nothing was uploaded, submitted, or released.

The app now reads live viewport bounds at each navigation level, including the space remaining after headers and tab bars. Width-only and height-only changes update layouts without remounting the player or navigation. The duplicated screen-size and device-shape assumptions were removed. Media sizing, audio controls, galleries and grids resize with the available area; grids use even column counts. Detail routes use native stack headers.

On iOS 27.1 and later, a generated UIKit container queries active fold and camera regions in `updateConstraints`, so UIKit invalidates the layout when a reserved region changes even if window bounds do not. The app uses one continuous usable pane while partially folded, keeping the existing single-pane experience and the same React controller. When fully open it uses the available safe area. Older iOS versions retain the existing scene startup path.

Verification completed:

- 19 Jest tests in six suites passed, including existing audio order/API/files-screen and scene-startup regressions, width-only and height-only resizing, player-state preservation, nested viewport measurements, square layouts, and fitted media bounds.
- Five tests run the actual Swift frame helper against full, vertical-fold, horizontal-fold, outside-region and combined fold/camera cases.
- The native container typechecks against the iOS 27.2 simulator SDK with minimum deployment target iOS 16.
- Expo native configuration and repeat generation passed. There is one React Native startup, the scene manifest is preserved, and the adaptive plugin is idempotent.
- TypeScript diagnostics fell from 170 in the captured baseline to 146. No new diagnostics were introduced; existing project type errors remain.
- Full unsigned Release simulator build succeeded with iOS 27.2 SDK, arm64, minimum iOS 16. Build 44 installed and launched on iOS 27.0 and iOS 18.5, with home screens visually verified. Both show the pre-existing simulator-only physical-device push-notification alert. Navigation is unverified: the alert blocks interaction, and the cold-link command timed out and eventually settled at home with that alert.

Detailed logs are in `verification/`. The local native build uses the existing build 43 Apple Clang/fmt compatibility patch in its isolated CocoaPods tree. The isolated Metro configuration disables Watchman and indexes the shared dependencies directly to work around a stalled asset build; this temporary setting was not applied to the main project and has been restored in this checkout. Three generated splash PNGs were empty; the isolated asset catalog was repaired with the existing valid SplashScreenLegacy PNGs before the successful build. Check generated splash assets after a fresh prebuild. See `verification/verification-summary.json` for the complete result and artifact path.

Remaining validation:

The installed iOS 27.0 simulator runtime rejects the iPhone Duo device type. The required iOS 27.1 runtime is not installed. An Apple download was attempted and stopped after slow progress on its 7.85 GB download. Actual Duo fold poses, active-camera occlusion, Split View and playback continuity across the fold therefore remain unverified. These checks are required before treating the candidate as release-ready.

Computer Use access to Device Hub is also pending. Opening `com.apple.dt.Devices` timed out after the access card was published; no Device Hub UI operation completed. The pending card is `blue-truth-07891629` (room message `Sentinel_cabd4daf9ac08191b57162bef3c2414a`). Command-line simulator tools remain usable independently.

Useful reruns:

```sh
node node_modules/jest/bin/jest.js --runInBand --watchAll=false --watchman=false --ci hooks/__tests__/useAppLayout.test.js plugins/__tests__ utils/__tests__
node scripts/test-ios-viewport.js
```

Apple guidance used: [Preparing your app for iPhone Duo](https://developer.apple.com/documentation/technologyoverviews/preparing-your-app-for-iphone-duo), [resizability patterns](https://developer.apple.com/iphone-duo/prepare/), and [reserved-region change tracking](https://developer.apple.com/documentation/uikit/uiview/reservedregions(kind:options:)).
