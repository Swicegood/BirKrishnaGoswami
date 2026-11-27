# CarPlay audio support

This is separate development on `carplay-audio`, based on Duo commit `90cd9d5`. The approved 1.6.1 build 45, App Store settings, distribution, source checkout, signing credentials, and shared installed dependencies were not changed. During implementation, no app was uploaded or submitted and the agent did not contact Apple. The later entitlement-request status is recorded below. A new version/build must be chosen before any future distribution; the existing app version fields were deliberately retained for local development.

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

## Remaining external gates

CarPlay is enabled on the correct App ID and three existing provisioning profiles were regenerated in Apple's portal after Jeff approved profile invalidation. Push Notifications and In-App Purchase remain enabled. The saved ad hoc profile was decoded and verified November 27: CarPlay is true, app/team/certificate match, and push/keychain permissions are preserved. The real Duo is now connected, but a private hardware-ID comparison confirms it is not in that profile. Developer Mode is now enabled, but the phone is locked and there are still zero valid local signing identities. The separate test App ID is now approved, registered, and independently verified with CarPlay enabled. Its local configuration is prepared and tested. The exact annual device review was approved and completed; the Duo is registered and its separate ad hoc profile is Active. Chrome blocked the automated profile download, so CMS content verification and secure restoration of the existing signing identity remain pending. Uploads, review submissions, and releases remain on hold. See [current capability and provisioning evidence](CARPLAY_CAPABILITY_VERIFICATION.md).

After obtaining that profile, verify on a physical iPhone and actual CarPlay head unit (or Device Hub's CarPlay Simulator): launch from the car with the phone app closed/locked, browse and select near the end of a large collection, cross page boundaries with Next/Previous, seek and pause/resume, unlock/open the phone and confirm the same queue, disconnect/reconnect, exercise network loss and navigation/phone-call audio interruptions, and change the vehicle's list restrictions. Physical locked-phone/background operation, sound routing, steering-wheel controls, Siri, and wireless reconnection are not established by the local harness. Device Hub computer control timed out during this task, so no visual CarPlay review is claimed.

Apple references: [Preparing for CarPlay development](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development), [runtime row limits](https://developer.apple.com/documentation/carplay/cplisttemplate/maximumitemcount), [CarPlay Simulator testing](https://developer.apple.com/documentation/carplay/testing-your-app-in-carplay-simulator).

## Entitlement and provisioning status — updated 2026-11-27

Jeff manually submitted the entitlement request November 24. Apple's November 25 email confirmed account assignment, and signed-in portal verification established the intended App ID and permitted channels. Following explicit approval, CarPlay was enabled and three existing profiles regenerated through November 13, 2027. One historical ad hoc profile remains expired with no eligible device selected; no device permissions were added.

Jeff saved the renewed ad hoc profile in Documents, and its contents passed verification on November 27. The actual Duo is connected but not covered by that profile. Developer Mode is now enabled; app inspection was blocked by the locked phone, and the matching signing identity is unavailable. The separate test App ID is registered with CarPlay enabled, but the approved annual review, Duo registration, and test-profile creation are complete. Chrome blocked downloading the new profile. The saved files were decoded and belong to the production app, not the separate test App ID; the correct test file is still needed. The test configuration isolates identity, links, keychain access, and push writes; 8 focused tests pass. No new certificate, signing setting, device installation, upload, App Store, or build 45 change occurred. The prepared request is retained in [CARPLAY_ENTITLEMENT_REQUEST.md](CARPLAY_ENTITLEMENT_REQUEST.md); do not resubmit. Current detailed status is [CARPLAY_CAPABILITY_VERIFICATION.md](CARPLAY_CAPABILITY_VERIFICATION.md) and ignored `verification/carplay-test-app-registration-status.json`.

## Local test variant

Use `BKG_CARPLAY_TEST=1` for Expo configuration/prebuild/bundling of the separately registered test app. Leave it unset for the normal app configuration. After generating the test native project, a normal local build requires a clean prebuild and artifact verification; changing the variable alone does not reset generated native files. The test variant has the native display name BKG CarPlay Test, a separate bundle ID/URL/keychain scope, and no production push registration or EAS link. Verify the built product's identity and embedded profile before any device installation; the variant switch alone is not an installation safeguard. Do not install the production bundle over the user's current app.
