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

The saved distribution provisioning profile does **not** contain `com.apple.developer.carplay-audio`. Apple entitlement approval and a matching provisioning profile are required before the app can appear in a real CarPlay environment. The source contains the intended entitlement and scene manifest; no Apple account changes were made. Jeff has since reported submitting the entitlement request. The App ID and allowed provisioning channels have now been verified. Confirmation of capability activation is blocked pending explicit approval of the required profile invalidation; signing, uploads, review submissions, and releases remain on hold.

After obtaining that profile, verify on a physical iPhone and actual CarPlay head unit (or Device Hub's CarPlay Simulator): launch from the car with the phone app closed/locked, browse and select near the end of a large collection, cross page boundaries with Next/Previous, seek and pause/resume, unlock/open the phone and confirm the same queue, disconnect/reconnect, exercise network loss and navigation/phone-call audio interruptions, and change the vehicle's list restrictions. Physical locked-phone/background operation, sound routing, steering-wheel controls, Siri, and wireless reconnection are not established by the local harness. Device Hub computer control timed out during this task, so no visual CarPlay review is claimed.

Apple references: [Preparing for CarPlay development](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development), [runtime row limits](https://developer.apple.com/documentation/carplay/cplisttemplate/maximumitemcount), [CarPlay Simulator testing](https://developer.apple.com/documentation/carplay/testing-your-app-in-carplay-simulator).

## Entitlement request follow-up — 2026-11-24

Jeff reports that he manually submitted Apple's CarPlay entitlement request on November 24. The form did not ask which app. Treat the request as already submitted and do not submit it again. The agent has not inspected a receipt, the actual submitted answers, or actual entitlement availability. The previous Apple sign-in blocker is historical and is no longer a step to resume.

Entitlement configuration, App ID/profile changes, signing, uploads, and distribution changes remain on hold pending verified entitlement availability and any required approval. No automatic monitoring was created and Safari was not reopened. Approved build 45 and its distribution remain untouched. The prepared content and current status are preserved in [CARPLAY_ENTITLEMENT_REQUEST.md](CARPLAY_ENTITLEMENT_REQUEST.md) and `verification/carplay-entitlement-request-status.json`.

## Account assignment verified — 2026-11-25

Apple's confirmation email verifies account-level assignment of CarPlay Audio App (CarPlay framework). The intended App ID's capability and permitted distribution types remain unverified: the accessible developer portal opened to Sign in to Apple Developer. The existing distribution profile still lacks the CarPlay entitlement. No capability, profile, signing, App Store, or build 45 change was made. Read-only findings and the approval-gated fresh-provisioning plan are in [CARPLAY_CAPABILITY_VERIFICATION.md](CARPLAY_CAPABILITY_VERIFICATION.md).

## App ID verified; profile-invalidation approval pending

The portal now confirms CarPlay Audio availability for team `VVJY9GX35J`, explicit App ID `com.isckon.birkrishnagoswami`, with Ad hoc, App Store Connect, and Development provisioning support. CarPlay is still disabled on the saved App ID. Apple's confirmation requires invalidating and regenerating the App ID's existing profiles; automatic approval review rejected Confirm because that specific consequence was not explicitly approved. The pending confirmation is preserved and the user has been asked for that approval. No capability/profile/signing/App Store/build 45 change occurred. See [CARPLAY_CAPABILITY_VERIFICATION.md](CARPLAY_CAPABILITY_VERIFICATION.md).
