# CarPlay audio support

This work is on `carplay-audio`, based on Duo commit `90cd9d5`. The original implementation was kept separate from 1.6.1 build 45. After Jeff authorized a new production release, **1.6.2 (46)** was built, validated, signed with the actual production CarPlay App Store profile, uploaded, processed and **submitted November 28, 2026**. App Store Connect shows **Waiting for Review**, with automatic release after approval matching the previous version. Existing build 45, the production phone app/data, original source checkout and Android remain unchanged. See [the complete release record](CARPLAY_RELEASE.md).

## Behavior

CarPlay offers **By Book** and **All Audio**, using the same public audio catalog, logical folder aliases, original stream URLs, and corrected book chapter order as the phone app. Folder paths are compressed into readable labels to keep the navigation stack within four item levels. The JS tree uses range folders for large collections; native Previous Page/Next Page rows adapt to `CPListTemplate.maximumItemCount` without adding stack levels. Vehicle restriction changes rebuild the lists at the new limit. Extremely restrictive lists that permit fewer than three rows display a disabled explanation.

Selecting a track starts the shared native player. The playback queue covers the entire selected book/folder or All Audio collection, including tracks on other browse pages. Native play/pause, next, previous, and seek commands are configured before any phone screen mounts. The phone player observes native queue changes. Connecting CarPlay first starts one React Native host in a hidden staging window; a later phone scene uses that same root. Disconnecting the car display removes observers and preserves playback.

Catalog browsing is cached separately and can also reuse the phone's existing stale cache before a network request finishes. Network failure keeps a usable cached catalog; first-launch failure shows status and retries automatically. Audio remains streamed and needs network access unless already cached by the player. Loading the catalog does not start audio. Repeated identical refreshes preserve the current browse screen.

The existing `@rntp/player` is pinned to 5.9.2. Its existing patch-package patch now also corrects the iOS disconnect selector, provides runtime list paging, and resolves full collection queues from each track's `extras.bkgQueueId`. These changes are applied to an isolated local copy while developing, so the approved release's shared node_modules are untouched.

## Verification

- Focused Jest suite: catalog reachability and ordering, aliases, stale/corrupt caches, timeouts and recovery, startup through `index.js`, plugin idempotence, scene manifests, and existing audio screen checks.
- Live feed: all 3,952 tracks reachable in both tabs, 47 alias pairs, four item levels maximum. An existing public MP3 responded HTTP 200 with `audio/mpeg`.
- Native simulator harness invokes the actual app CarPlay scene delegate and RNTP list handlers, native AudioPlayer, AVPlayerEngine, and UIKit/CarPlay templates. It verifies track 501 is reachable, original selection indexes, Next/Previous across pages, phone-after-CarPlay host reuse, disconnect/reconnect cleanup, changing the vehicle row limit from 12 to five, and actual local audio play/pause/resume. The simulated boundaries are the vehicle controller transport, React Native factory startup, and remote audio replaced by a local PCM fixture. The actual JS entry is verified separately by Jest.
- An unsigned Release simulator build of the whole app verifies integration with Expo/React Native and the generated scenes. The complete Release app then started its actual React Native host on the dedicated simulator and persisted all 3,952 catalog tracks and 47 alias pairs. Xcode 27 requires the existing dependency compatibility steps below.
- Full-project TypeScript checking has existing unrelated errors. CarPlay production source has no diagnostics; new tests are JavaScript to avoid adding missing Jest-type errors.

Evidence is under ignored `verification/`: `carplay-jest.log`, `carplay-live-catalog-result.json`, `carplay-native-result.json`, `carplay-simulator-build.log`, `carplay-stream-probe.json`, `carplay-app-smoke-result.json`, `carplay-signing-precheck.json`, and `carplay-verification-summary.json`.

## Reproduce locally

Use the isolated checkout. With dependencies installed and patch-package applied:

```sh
CI=1 node node_modules/expo/bin/cli prebuild --platform ios --no-install
pod install --project-directory=ios
node scripts/prepare-carplay-ios.js
```

For the installed Xcode 27 toolchain, build a simulator destination with `IPHONEOS_DEPLOYMENT_TARGET=16.0`, `ONLY_ACTIVE_ARCH=YES`, `ARCHS=arm64`, `CODE_SIGNING_ALLOWED=NO`, `CODE_SIGNING_REQUIRED=NO`, and `GCC_PREPROCESSOR_DEFINITIONS='$(inherited) FMT_USE_CONSTEVAL=0'`. The preparation script only adjusts the generated local fmt 11 header so it respects this override. The Metro config supports external dependencies in linked worktrees.

Run the focused Jest tests with `--runInBand --watch=false --watchman=false` and the `carPlay*`, iOS scene/adaptive plugin, and existing audio test files. Run `node scripts/test-carplay-catalog.js <feed.txt> <renames.txt>` to verify a real feed. With a dedicated booted simulator, run:

```sh
python3 scripts/test-carplay-native.py --device <SIMULATOR_UDID>
```

The native harness uses its own app ID (`com.isckon.bkg.carplay-native-tests`) and temporary app bundle. It does not install the production app on a physical device.

## Current device-test status — updated 2026-11-28

Apple's account assignment, capability activation, approved profile renewal, separate test App ID, annual review, Duo registration, and Duo-only test profile are complete. Jeff saved the correct profile, whose decoded contents and embedded signed copy match the test app, real Duo, CarPlay entitlement, and existing certificate. Developer Mode is enabled. Full separate Release simulator and physical-iOS builds passed. The actual test app started in a fresh simulator container and cached all **3,955 current tracks**, verified reachable in both tabs with 47 alias pairs.

The separate **BKG CarPlay Test**, 1.6.1 (1), hardware artifact is signed and verified, including its IOS platform, test identity, CarPlay entitlement, isolated keychain, certificate, and Duo-only embedded profile. The existing signing identity was temporarily restored without changing server credentials; the private archive, temporary keychain, and private session have been removed. No new certificate was created or revoked.

**BKG CarPlay Test is installed and launched on the real Duo.** The process remained running after launch, and its actual cache contains all 3,955 tracks, reachable in both browse tabs. Production 1.6.1 build 45 remains installed with exactly unchanged inventory metadata and original installation location; no production data was accessed or modified. The existing 1.6.1 version record remains unchanged. The separately authorized production release **1.6.2 (46)** is now **Waiting for Review**; [the release record](CARPLAY_RELEASE.md) contains its signing, validation and submission receipts.

**Owner report, November 28:** Jeff said, “Bir Krishna Goswami works wireless CarPlay”. This records a successful real wireless CarPlay check reported by the owner for the current BKG test effort. The report does not identify the app variant/build, vehicle/head unit, playback steps, or individual controls. It does not establish a CarPlay result for production build 45 or authorize distribution.

Specific browsing/selection steps, full queues across pages, shared phone state, sound routing, locked cold launch/background playback, interruptions, reconnects, steering-wheel controls, Siri, and wireless reconnection were not detailed in the report. The earlier simulator/native harness evidence remains separate. See [current capability and device evidence](CARPLAY_CAPABILITY_VERIFICATION.md). The [original entitlement request](CARPLAY_ENTITLEMENT_REQUEST.md) was already submitted by Jeff; do not resubmit it.

Current additional evidence: ignored `verification/carplay-test-profile-content-check.json`, `verification/carplay-test-device-build.log`, `verification/carplay-test-simulator-smoke.json`, `verification/carplay-test-runtime-catalog-check.json`, `verification/carplay-signed-device-artifact.json`, `verification/carplay-signing-session.json`, `verification/carplay-test-device-smoke.json`, and `verification/carplay-test-device-runtime-catalog-check.json`, and `verification/carplay-owner-wireless-report-2026-11-28.json`.

## Local test variant

Use `BKG_CARPLAY_TEST=1` for Expo configuration/prebuild/bundling of the separately registered test app. Leave it unset for the normal app configuration. After generating the test native project, a normal local build requires a clean prebuild and artifact verification; changing the variable alone does not reset generated native files. The test variant has the native display name BKG CarPlay Test, a separate bundle ID/URL/keychain scope, and no production push registration or EAS link. Verify the built product's identity and embedded profile before any device installation; the variant switch alone is not an installation safeguard. Do not install the production bundle over the user's current app.
