# CarPlay capability verification — updated November 28, 2026

The separate **BKG CarPlay Test**, 1.6.1 (1), is **installed and launched on the physical Duo**. Developer Mode is enabled. Its process remained running after launch and its actual app container persisted **3,955 catalog tracks**, verified reachable through both browse tabs. The production app remains 1.6.1 build 45 with exactly unchanged inventory metadata and installation location. Jeff reported successful wireless CarPlay on November 28; the scope of that owner report is recorded below.

The separately authorized **production 1.6.2 (46)** release has passed production-target, actual App Store profile and signature checks, uploaded/processed, and been submitted. App Store Connect shows **Waiting for Review**, with automatic release after approval. [The release record](CARPLAY_RELEASE.md) contains the exact build and submission IDs. Existing **1.6.1 build 45** and its version record, production phone app/data and Android remain unchanged. No new certificate was created or revoked; temporary private signing material has been removed.

## Entitlement and production provisioning

Jeff manually submitted Apple's CarPlay request November 24; do not resubmit it. Apple's November 25 email confirmed account assignment. Signed-in portal verification established CarPlay Audio eligibility for the explicit production App ID `com.isckon.birkrishnagoswami`, team Jeff Swicegood — `VVJY9GX35J`. The capability permits **Ad hoc, App Store Connect, and Development**, entitlement `com.apple.developer.carplay-audio`.

After Jeff explicitly approved profile invalidation/regeneration, CarPlay was enabled and saved on that exact App ID. Reopening it showed CarPlay checked and Save disabled. Push Notifications and In-App Purchase remained enabled. Three existing profiles were regenerated, retaining their names and the existing current Jeff Swicegood iOS Distribution certificate, through November 13, 2027:

| Profile suffix (all begin `*[expo] com.isckon.birkrishnagoswami`) | Portal ID | Result |
| --- | --- | --- |
| AppStore 2026-11-13T14:55:59.716Z | `KD9VUF2D56` | Regenerated |
| AdHoc 1756664757866 | `234656L2Y7` | Regenerated; existing iPhone 15 Pro Max retained |
| AppStore 2024-04-09T01:00:55.036Z | `3FKMZ64Z52` | Regenerated |

Historical AdHoc 1715613445585 remains expired with zero eligible devices selected; it was not changed. No devices were added during production-profile renewal. Profiles for other bundle identifiers were untouched.

The saved production ad hoc profile `/Users/jaga/Documents/expo_comisckonbirkrishnagoswami_AdHoc_1756664757866.mobileprovision` was decoded: UUID `5fdeba5a-c90d-4e39-a608-843a74ea73c5`, created November 25, 2026 at 22:57:49 UTC, expires November 13, 2027. Team, production application identifier, CarPlay, existing certificate, push, and keychain permissions match. Its single registered device **is not the Duo**. The production App Store profile has no registered devices. Neither can sign the separate test app. A CarPlay entitlement alone does not establish app identity or device coverage.

## Separate App ID, annual review, and Duo registration

Jeff explicitly approved registering his Duo and creating a separate test App ID/profile to preserve the installed production app. **BKG CarPlay Test** is registered as `com.isckon.birkrishnagoswami.carplaytest`, portal ID `4G8BRF3BNC`, team `VVJY9GX35J`. CarPlay eligibility and permitted channels were checked on this separate App ID, independently of production. Registration succeeded; reopening the saved record showed CarPlay checked and Save disabled. No additional Apple entitlement request was needed or submitted.

Jeff then explicitly approved the exact annual device review: retain active **Jeffs iPhone 15 Pro Max**, and allow removal of the already-disabled **iOS Device (added by Expo)** and **iPhone (7)**. The live set matched before confirmation; the review completed with the active phone retained. No other device was removed or re-enabled. Registration of **Jeffs iPhone Duo** then returned Apple's Registration Complete receipt.

The real Duo (`iPhone19,4`, iOS 27.2.1) is wired, paired, connected, and now reports Developer Mode enabled. Its identifier is compared privately and is not included in these notes.

## Saved Duo-only test profile verified

The profile **BKG CarPlay Test Duo Ad Hoc 2026-11-27**, portal ID `W3M6HZ74DL`, is Active through November 13, 2027. It uses the existing distribution certificate and only the registered Duo. Chrome blocked the automated download; Jeff subsequently saved the correct file manually. Its original filename was retained:

`/Users/jaga/Documents/BKG_CarPlay_Test_Duo_Ad_Hoc_2026-11-27.mobileprovision`

The CMS payload and the signed artifact's embedded copy both pass these checks:

| Check | Verified value |
| --- | --- |
| UUID | `0c93c6f8-3b53-4dfe-80f2-a545cc4c0a7c` |
| Application identifier | `VVJY9GX35J.com.isckon.birkrishnagoswami.carplaytest` |
| CarPlay Audio | true |
| get-task-allow | false (Ad hoc) |
| Devices | Exactly one; private comparison matches the actual Duo |
| Existing certificate SHA-1 | `B1F2CE0AE46F6BC824714751E1C30B1CFBDE3DD6` |
| Profile SHA-256 | `fe67dc0e51bbfb2f7daf868ad1859325cfa352c180dfea0cc2df819548043571` |

No user profile was renamed, overwritten, or removed. Evidence: `verification/carplay-test-profile-content-check.json`.

## Test configuration, builds, and signature

`BKG_CARPLAY_TEST=1` selects the test configuration. Unset returns the existing normal configuration unchanged; an invalid nonempty value throws. The test variant uses display name **BKG CarPlay Test**, build **1.6.1 (1)**, its separate bundle ID, URL scheme `bkgcarplaytest`, and only its own keychain group. It disables native Firebase messaging initialization and production push registration, removes production EAS linkage, and retains the CarPlay scenes. Three focused suites/eight tests and real Expo configuration introspection pass.

Both complete Release builds succeeded: arm64 iOS Simulator and arm64 **physical iOS**. Staging only the project/Pods metadata outside Documents resolved a sampled macOS file-coordination stall. Local copied metadata paths and fmt compatibility were corrected; dependency lockfiles match, and no shared dependency update was performed.

The actual test app launched in a fresh dedicated simulator container, kept its process alive, and persisted the current catalog. All **3,955 tracks** are reachable in both By Book and All Audio; 47 alias pairs, four item levels maximum. Native list paging and full-collection queues were separately exercised by the existing native harness. The simulator does not establish physical head-unit behavior.

The hardware build's Mach-O platform is **IOS**, not IOSSIMULATOR. Its bundled Expo config contains the test flag and test bundle identity, with no production EAS project. Existing Expo-managed distribution credentials were retrieved using authenticated read-only queries and restored only into a temporary task keychain. No remote credential was changed. The private P12 was removed immediately after import. Nested code and the app were signed using the existing certificate, then strict/deep signature, certificate, embedded-profile, CarPlay entitlement, app identity, isolated keychain, and actual Duo coverage all passed verification. Temporary signing keychain and private session removal are confirmed. Installation needs no further private-key restoration.

Evidence: `verification/carplay-test-local-simulator-build-retry3.log`, `verification/carplay-test-device-build.log`, `verification/carplay-test-simulator-smoke.json`, `verification/carplay-test-runtime-catalog-check.json`, `verification/carplay-signed-device-artifact.json`, and `verification/carplay-signing-session.json`.

## Physical-device result and parked-car verification

After Jeff unlocked the phone, the production inventory succeeded and established 1.6.1 build 45 before installation. The signed test artifact and its Duo-only profile were checked again, then `devicectl` successfully installed only `com.isckon.birkrishnagoswami.carplaytest` and launched it in the foreground. A later process inventory confirmed it remained running. Production inventory before/after is exactly equal, including its original installation URL; the test app has its own installation location. No production data was read or modified.

Only the test app's public cached catalog was copied from its actual container. It contains 3,955 tracks and 47 alias pairs; the existing browse-tree verifier reaches all 3,955 in **both** tabs, with four item levels maximum. Evidence: `verification/carplay-device-install.json`, `verification/carplay-device-launch.json`, `verification/carplay-device-process.json`, `verification/carplay-production-before-install.json`, `verification/carplay-production-after-install.json`, `verification/carplay-test-device-smoke.json`, and `verification/carplay-test-device-runtime-catalog-check.json`.

### Owner-reported wireless CarPlay success — November 28

Jeff reported: **“Bir Krishna Goswami works wireless CarPlay”.** Record this as an owner-reported successful real wireless CarPlay check for the current BKG test effort. The agent did not observe it. The report does not name an app variant/build, vehicle/head unit, playback sequence, or particular controls. It does not verify production build 45's CarPlay behavior or approve distribution. Evidence: `verification/carplay-owner-wireless-report-2026-11-28.json`.

The individual steps in the original parked-car checklist remain unconfirmed by that brief report:

1. Connect CarPlay and open **BKG CarPlay Test** from the car, including a later cold launch with the phone app closed/locked. Browse both tabs and select a track deep in a large collection.
2. Verify car audio routing and Now Playing, play/pause, seek, next/previous, and queue continuity across browse-page boundaries.
3. Open the test app on the phone and confirm shared queue/position. Exercise locked/background playback, phone-call/navigation interruptions, disconnect/reconnect, steering-wheel controls, wireless reconnection, and vehicle list limits.

Physical installation, foreground launch, process survival, and catalog startup were directly verified on November 27. Wireless CarPlay success is now owner-reported. Phone UI appearance, specific playback/controls, and the head-unit display have not been visually reviewed by the agent. Device Hub computer capture previously failed; simulator/CLI evidence does not expand the scope of the owner report.

## Isolated work and approval history

Work is in `/Users/jaga/Documents/Codex/2026-11-24/task/bkg-carplay-work`, branch `carplay-audio`, based on Duo commit `90cd9d5`. Source `app.json`, `eas.json`, and the original CarPlay plugin remain unchanged. Ignored generated native files intentionally use the test identity; switching the environment variable alone does not reset them. Any future normal local build requires a clean native prebuild and artifact verification. A new production CarPlay release was authorized on November 28; see [the separate release workflow](CARPLAY_RELEASE.md).

The first production capability confirmation was rejected by automatic approval review because profile invalidation had not been explicitly approved; it did not execute. After an explicit explanation, Jeff replied **Proceed**, and the authorized confirmation succeeded. There is no pending capability approval now. Subsequent explicit approvals cover the separate App ID, Duo, profile, exact annual review, signing, installation, and launch. Physical installation and launch are complete. Wireless CarPlay success is owner-reported; detailed head-unit behavior remains unspecified.

Current machine-readable state is in `verification/carplay-test-app-registration-status.json` and `verification/carplay-entitlement-request-status.json`; older readiness files are historical observations. Apple's confirmation email is November 25, 2026, 16:56 UTC, subject “CarPlay Audio App (CarPlay framework) entitlement confirmation.”, Gmail message ID `1a213a31b3d96d36`.

Apple references: [managed-capability provisioning](https://developer.apple.com/help/account/reference/provisioning-with-managed-capabilities/), [registered-device distribution](https://developer.apple.com/documentation/xcode/distributing-your-app-to-registered-devices/), [Developer Mode](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device), and [App ID changes and deployed apps](https://developer.apple.com/library/archive/qa/qa1878/_index.html).
