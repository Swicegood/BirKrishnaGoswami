# Production CarPlay release — 1.6.2 (46)

**Submitted November 28, 2026. App Store Connect: Waiting for Review.** Apple confirmed **1 Item Submitted**, whose sole item is **iOS App 1.6.2 (46)**. [Open the review submission](https://appstoreconnect.apple.com/apps/6483929882/distribution/reviewsubmissions/details/f6d50f6a-7e10-4130-8daa-ee33997124d9).

| Release identity | Verified value |
| --- | --- |
| App | Bir Krishna Goswami |
| App Store ID | `6483929882` |
| Production bundle | `com.isckon.birkrishnagoswami` |
| Developer team | `VVJY9GX35J` — Jeff Swicegood |
| Version/build | **1.6.2 (46)** |
| Apple build ID | `fca4d872-41da-46e9-8c0e-4870b9b92dff` |
| Review submission ID | `f6d50f6a-7e10-4130-8daa-ee33997124d9` |
| Release control | Automatically release after approval; matches the existing 1.6.1 setting |
| Automatic update rollout | All users immediately; the new draft's selected setting was retained |

Jeff instructed **“Continue with App Store release.”** The signed-in session, live previous version/build, latest uploads and existing automatic-release selection were verified before creating this new version. Build 45 was not uploaded again or substituted, and its existing version record was not edited. No Android build or configuration change was made. No production phone app was replaced or its data accessed. No new agreement or unchecked attestation was encountered during submission.

## Production entitlement and signing

The live production App ID `47DP5A855S` had CarPlay Audio checked and Save disabled. The exact production App Store profile `KD9VUF2D56` was Active through November 13, 2027, showing CarPlay Audio, In-App Purchase and Push Notifications.

The actual archive and exported IPA independently verify the production bundle/team, **IOS** Mach-O platform, version/build, native CarPlay scene, production Expo configuration, absence of test markers, and strict/deep signatures. The embedded App Store profile is UUID **`3f17ad44-0ce0-4360-b44a-c9282e0a50e5`**, with `com.apple.developer.carplay-audio=true`, `beta-reports-active=true`, `get-task-allow=false`, and no device list. This is the production App Store profile, distinct from the Duo-only test profile. The existing certificate SHA-1 is `B1F2CE0AE46F6BC824714751E1C30B1CFBDE3DD6`.

Prior production signing permissions and URL/Firebase settings were preserved. No certificate or remote credential was created, revoked or regenerated. The existing Expo-managed identity was restored only into a task keychain; its private P12 was removed immediately after import. After upload, the temporary keychain, private session and both canonical path aliases were removed, with unrelated user keychain entries preserved. The verified public production profile was added under its unique UUID in Xcode's profile cache; no existing profile was overwritten.

## Source and validation

The release uses source commit **`572420dafa1c5d64b2c9dd71d1a564abcfc5d16e`**, branch `carplay-audio`, based on Duo commit `90cd9d5`. Runtime changes were already present at `2b3be11`; subsequent source commits only document this task. A fresh isolated iOS target was generated at `/private/tmp/bkg-carplay-release-1.6.2-46`. Comparing all **285 tracked source files** confirms the only staging changes were the two release-number overrides in `app.json` and local packaging configuration in `metro.config.js`. Runtime code and assets were unchanged. The Android configuration stayed identical and no Android native directory was generated.

For this iOS release workspace only, `expo.version` was set to `1.6.2` and `expo.ios.buildNumber` to `46`. The original checkout's shared configuration was left untouched. Canonical `/private/tmp` entry paths and the existing patched player's watch folder resolved the local Metro packaging mismatch; these were build metadata adjustments. The complete resolved Pod dependency graph matches the tested build. No shared dependency update was performed.

Completed production checks:

- Complete Release simulator build and actual app startup in a fresh dedicated simulator container. Its process stayed alive and persisted all **3,955 tracks**, with **47 alias pairs**. All tracks are reachable in both By Book and All Audio, with four item levels maximum.
- Seven native checks invoke the actual CarPlay scene delegate, RNTP renderer/selection handlers, AudioPlayer, AVPlayerEngine and UIKit/CarPlay templates. They cover CarPlay-first startup without autoplay, selection of track 501, whole-collection queue/next/previous across pages, later phone-host reuse, disconnect/reconnect cleanup, reduction to five vehicle rows, and native play/pause/resume. Simulated boundaries are vehicle controller transport, React Native factory startup and remote audio replaced by local PCM.
- Complete physical-iOS archive, followed by manual production signing and App Store export. All **54 native loadable sections** and the complete JavaScript bundle in the verified exported IPA match the signed archive. Internal-only testing was explicitly disabled; no internal-only Info.plist marker is present.
- Xcode upload succeeded once. Apple showed build **46** under **1.6.2**, Ready to Submit, and its App Store build picker enabled this exact build. It was attached and saved to version 1.6.2, then the sole 1.6.2 (46) item was submitted. The final confirmation is **1 Item Submitted**, and the exact version is **Waiting for Review**.

On November 28 Jeff reported **“Bir Krishna Goswami works wireless CarPlay”**. This is firsthand owner-reported wireless success for the current test effort. The report did not identify the app variant/build, vehicle/head unit, playback sequence or particular controls. It is separate from the production simulator/native checks and does not establish every real playback, locked-launch, interruption or reconnect case.

The existing Firebase plist's bundle spelling differs from the production app ID, but its complete configuration is semantically identical to the verified build 45 IPA and was preserved. No unrelated Firebase registration change or push fix was attempted. The upload retained the existing **non-blocking missing Hermes dSYM warning**; production native/app signing and submission succeeded.

## Artifacts and receipts

Durable signed archive and verified exported IPA are under ignored `verification/ios-app-store-carplay-1.6.2-46/`. The exported IPA SHA-256 is:

`9965d4b4b0fa0996d5548b97a060090344da5c1ad5746773d096636a7f4a7249`

Upload used the same verified signed archive with fixed numbering and the same manual profile/certificate export settings; Xcode's upload path did not retain a separate IPA. The hash above identifies the verified exported IPA, not an independently captured upload transport package.

Current receipts: `verification/carplay-app-store-review-submission.json`, `verification/carplay-app-store-release-status.json`, `verification/carplay-production-ipa-verification.json`, `verification/carplay-production-archive-signed.json`, `verification/carplay-production-source-integrity.json`, `verification/carplay-production-simulator-smoke.json`, `verification/carplay-production-native-result.json`, and `verification/carplay-production-signing-session.json`. Export/upload attempts are recorded separately and guarded against duplicate execution. The durable archive's signature and IPA hash were verified after copying.

## Submitted metadata

What's New: Adds CarPlay support. Browse By Book and All Audio, select recordings from your car’s display, and use shared playback with Now Playing controls.

Review notes:

This version adds CarPlay Audio support using the CarPlay framework. The production App ID and App Store distribution profile have CarPlay Audio enabled.

To review: connect an iPhone to CarPlay, open Bir Krishna Goswami from the CarPlay screen, choose By Book or All Audio, and select a recording. The public audio archive is streamed and requires a network connection. No app sign-in is required. Playback uses the same native player as the phone app.

On November 28, the app owner reported: ‘Bir Krishna Goswami works wireless CarPlay.’ This is an owner-reported test result; the report did not specify the app build, vehicle/head unit, individual controls or playback sequence.

## Remaining external step

Apple App Review is pending. Automatic release after approval is selected. Do not repeat the upload or submission, change another version, or report this candidate publicly released before Apple's state confirms it. No future monitoring automation was created.
