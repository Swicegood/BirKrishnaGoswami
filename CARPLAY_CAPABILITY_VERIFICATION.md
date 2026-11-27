# CarPlay capability verification — updated November 27, 2026

CarPlay Audio is now **enabled and saved** for the intended explicit App ID `com.isckon.birkrishnagoswami`, team Jeff Swicegood — `VVJY9GX35J`. After Jeff explicitly approved the profile invalidation/regeneration, Apple's confirmation completed. Reopening the exact App ID showed CarPlay checked and Save disabled. Push Notifications and In-App Purchase remained enabled.

Apple's November 25 email confirmed the account assignment. The exact capability row permits **Ad hoc, App Store Connect, and Development**, with entitlement `com.apple.developer.carplay-audio`. Jeff manually submitted the entitlement request November 24; do not submit it again.

## Provisioning results

These existing profiles were regenerated through Apple's Edit → Save workflow, retaining their names and app identity. Apple's Download and Install result appeared for each; the final list showed November 13, 2027 expiration instead of Invalid.

| Existing profile | Portal ID | Result |
| --- | --- | --- |
| AppStore 2026-11-13T14:55:59.716Z | `KD9VUF2D56` | Regenerated; existing checked distribution certificate retained |
| AdHoc 1756664757866 | `234656L2Y7` | Regenerated using the existing current distribution certificate; already selected Jeffs iPhone 15 Pro Max retained |
| AppStore 2024-04-09T01:00:55.036Z | `3FKMZ64Z52` | Regenerated using the existing current distribution certificate |

All three full names begin `*[expo] com.isckon.birkrishnagoswami`. The reused certificate is Jeff Swicegood (iOS Distribution), expires November 13, 2027. No certificate was created or revoked. No device was registered or added to a profile. The two older profiles' former certificates were no longer selected/available; the single existing current certificate was selected.

The historical **AdHoc 1715613445585** profile remains expired (May 11, 2025). Its edit screen showed **0 of 1 eligible devices selected** and Save disabled. It was left unchanged rather than adding a device to its permissions. The current ad hoc profile above provides the existing selected-device route. Profiles belonging to other bundle identifiers were untouched.

## Saved ad hoc profile verified — November 27

Jeff saved the renewed ad hoc profile at `/Users/jaga/Documents/expo_comisckonbirkrishnagoswami_AdHoc_1756664757866.mobileprovision`. Its filename retains the historical timestamp; the CMS payload confirms **creation November 25, 2026, 22:57:49 UTC** and expiry **November 13, 2027, 14:45:43 UTC**. UUID: `5fdeba5a-c90d-4e39-a608-843a74ea73c5`.

Content checks passed: exact application identifier `VVJY9GX35J.com.isckon.birkrishnagoswami`, team `VVJY9GX35J`, `com.apple.developer.carplay-audio=true`, `get-task-allow=false`, and one registered device. The existing distribution certificate fingerprint matches `B1F2CE0AE46F6BC824714751E1C30B1CFBDE3DD6`. Push remains `aps-environment=production`, and keychain access groups match the existing profile. No feature permission was removed by this comparison. This ad hoc profile has no App Store beta-reports entitlement, as expected for this different distribution channel.

## Physical Duo connected: profile mismatch confirmed

The Mac now sees the **real iPhone Duo (`iPhone19,4`) over a wired, paired connection**, running iOS 27.2.1. A private comparison of its hardware identifier with the saved ad hoc profile gives a **definite mismatch**. The single device in that profile is not this Duo. The valid CarPlay entitlement, correct team, and matching certificate do not grant installation on an unlisted phone. Hardware identifiers are not included in tracked notes.

Developer Mode is **disabled**. A read-only attempt to inspect the installed Bir Krishna Goswami app failed because the device was **locked**, so the developer disk image could not mount. Its installed version and container were not inspected. No app was installed, removed, replaced, downgraded, or launched. `security find-identity -v -p codesigning` still reports **0 valid identities**. No credential was created, imported, revoked, regenerated, or exposed.

The source baseline uses the production bundle ID and build 44. Installing it as-is could replace the user's installed app with an older candidate. The latest instruction requires preserving the production app and data, so the proposed test path is a **separate app identity**. App Store profiles cannot substitute for an ad hoc profile covering this physical phone.

## Separate test App ID registered and CarPlay eligibility verified

Jeff explicitly approved registering the Duo and creating a separate test App ID/profile. **BKG CarPlay Test** is now registered as explicit bundle ID `com.isckon.birkrishnagoswami.carplaytest`, portal record `4G8BRF3BNC`, team `VVJY9GX35J`.

CarPlay eligibility was checked on this separate App ID's registration form, not inferred from production. Its enabled CarPlay checkbox and capability information listed **Ad hoc, App Store Connect, and Development**, entitlement key `com.apple.developer.carplay-audio`. Registration succeeded. Reopening this exact test App ID showed **CarPlay checked and Save disabled**, verifying the saved state. No separate Apple entitlement request was needed or submitted. No production App ID setting was changed.

## Annual review completed and Duo registered

Jeff explicitly approved the exact annual review: retain **Jeffs iPhone 15 Pro Max** and allow Apple to remove the already-disabled **iOS Device (added by Expo)** and **iPhone (7)**. The live set was checked again and matched. The review/reset completed; the subsequent table retained the active iPhone 15 Pro Max and the Add new device control appeared. No other device was removed, disabled, or re-enabled.

The physical Duo was then registered under **Jeffs iPhone Duo**, using the hardware identifier already verified privately. Apple displayed **Registration Complete** and confirmed it can be included in development/installation profiles.

## Duo-only test profile active; file download blocked

The separate profile **BKG CarPlay Test Duo Ad Hoc 2026-11-27**, portal record `W3M6HZ74DL`, is **Active** through **November 13, 2027**. It belongs to `com.isckon.birkrishnagoswami.carplaytest` and lists CarPlay Audio and In-App Purchase. The existing Jeff Swicegood iOS Distribution certificate was selected; **only Jeffs iPhone Duo** was selected from the two available phones. Mac devices were not included. No certificate was created, revoked, or regenerated.

The official Download link led to a Chrome page saying **developer.apple.com is blocked**, `ERR_BLOCKED_BY_CLIENT`. No alternate authenticated download or security bypass was attempted. The portal's active profile page is preserved for a manual download. No downloaded UUID or CMS entitlement/device/certificate verification is claimed for this new test profile yet. The old production-bundle ad hoc file in Documents is a different file and cannot sign this separate test app.

The next manual step is to download this named profile and save it in Documents. Afterward, decode it and confirm the separate application identifier, actual Duo hardware match, CarPlay entitlement, and existing certificate before signing.

## User follow-up verified: Developer Mode enabled; saved profiles are production

After Jeff reported completion, the connected physical Duo now reports **Developer Mode enabled**. The read-only production-app inventory still failed because the phone was **locked**, preventing the DDI from mounting. The installed production version remains unverified. No app was installed or launched.

The saved `.mobileprovision` files in Documents were decoded by contents, including the newly saved original App Store filename. Both contain CarPlay but identify **`VVJY9GX35J.com.isckon.birkrishnagoswami`**, the production app. The ad hoc file covers a different phone; the App Store file has no registered devices. **Neither has the separate test App ID or covers this Duo.** The recursive Documents/Downloads search found no matching test profile. No existing file was renamed, overwritten, or removed.

The obsolete task-created production profile browser tab was closed, and the exact **BKG CarPlay Test Duo Ad Hoc 2026-11-27** profile (`W3M6HZ74DL`) was opened and verified Active. This is the profile to download, keeping its original filename. The user needs to keep the Duo unlocked and connected for app inspection and launch. Local signing identities still number zero; restoration of the existing private identity remains deferred until a matching test profile is available.

## Local test configuration prepared and checked

`BKG_CARPLAY_TEST=1` selects the separate local test configuration in `app.config.js`. With the variable unset, the existing app configuration is returned unchanged; an invalid nonempty value throws instead of silently selecting production. The test build uses:

| Setting | Verified value |
| --- | --- |
| Display name | BKG CarPlay Test |
| Bundle ID | `com.isckon.birkrishnagoswami.carplaytest` |
| URL scheme | `bkgcarplaytest` only |
| Local test build | 1.6.1 (1), separate identity |
| Keychain group | Only the separate test app's group |
| Native CarPlay scene/entitlement | Preserved and enabled |
| Push behavior | Permission/token registration skipped; no token written to production Firestore |
| Native messaging auto-init | Disabled in this test variant |
| Production EAS link | Omitted from this local-only variant |

Expo's actual introspection output confirms the generated test Info.plist, entitlement, scene, URL and keychain settings. A second introspection with the switch unset confirms the production bundle ID, build 44 source baseline, original EAS project, and absence of the test plugin/flag. app.json, eas.json, and the existing CarPlay plugin remain byte-for-byte unchanged. The ignored native iOS project has now been regenerated specifically for the separate test identity; both Xcode configurations use the test bundle ID, and its actual Info.plist/entitlements have the isolated name, URL scheme, keychain group, and CarPlay scene. Three focused Jest suites passed **8 tests**, including normal physical-phone push registration and the physical test app's early return before permissions/token/backend writes. These are configuration/runtime checks, not a signed physical launch.

Duo registration and test-profile generation are complete. Download and decode the new test profile to verify its application identifier, CarPlay entitlement, exact device coverage, and certificate match. No signing certificate may be created, revoked, or regenerated. Read-only `eas whoami` confirms the existing Expo-managed credential account is accessible, but no private credential was downloaded or imported yet.

Developer Mode is now verified enabled. The user needs to keep the phone unlocked and connected. Once signing is possible, inspect the signed artifact and embedded profile before installing **only the separate test app**. Read production app metadata while unlocked, verify production remains installed, then launch the test app and verify the catalog. No signed test build, physical-device installation, or physical launch has happened. An unsigned Release simulator build of the separate variant is running. The first attempt stalled in macOS file coordination while opening the project under Documents and was cancelled. The first local retry reached compilation but failed in ReactCodegen because a relocated temporary path combined an installation root with an absolute React Native directory. That temporary metadata path was corrected, and the resumed unsigned build log is `verification/carplay-test-local-simulator-build-retry.log`. No build success or simulator launch is claimed until completion and artifact verification.

## Remaining parked-car verification

After a signed test app launches successfully on this Duo:

1. With the car parked, connect CarPlay and launch the test app from the car while the phone app is closed/locked. Verify By Book and All Audio browsing and select a track deep in a large collection.
2. Verify sound routes to the car, Now Playing appears, and play/pause, seek, next/previous, and transitions across browse-page boundaries use the full collection queue.
3. Open the phone app after CarPlay starts and confirm it shares the same queue and position. Check navigation/phone-call interruptions, background/locked playback, disconnect/reconnect, and the head unit's list limits.

The simulator/native harness already exercises its documented boundaries. It does not establish the real phone/head-unit launch, audio routing, interruptions, or wireless reconnection. No parked-car result is claimed.

Apple references: [device registration](https://developer.apple.com/help/account/devices/register-a-single-device/), [registered-device distribution](https://developer.apple.com/documentation/xcode/distributing-your-app-to-registered-devices/), and [Developer Mode](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device).

## Local project and next verification

Work remains isolated in `/Users/jaga/Documents/Codex/2026-11-24/task/bkg-carplay-work`, branch `carplay-audio`; workspace `ios/BirKrishnaGoswami.xcworkspace`, scheme `BirKrishnaGoswami`. The source plugin already declares the entitlement. SHA-256 checks confirm that app.json, eas.json, and the existing CarPlay plugin remain unchanged. The ignored generated iOS project is now intentionally the separate test app, 1.6.1 (1); the normal app.json source baseline remains 1.6.1 (44), separate from approved build 45. Do not switch the environment variable and build stale native files: switching back to a normal local build requires a clean native prebuild and renewed artifact checks, because native test settings can persist in generated files. No normal/release build is authorized by this task.

1. The separate test App ID, exact approved annual review, Duo registration, and Duo-only profile generation are complete. Download and verify the new test profile; Chrome blocked the automated file transfer.
2. With the verified profile and Developer Mode enabled, restore the existing matching private identity securely and verify the signed separate artifact before installation.
3. Choose a new build identifier before any future distribution build. Validate a signed app on the intended iPhone and actual CarPlay system, including cold launch from CarPlay, large-collection selection, shared phone queue, interruptions, and reconnects. Existing simulator/native harness results do not establish real head-unit behavior.

Approved **1.6.1 build 45**, its artifact, App Store state, and distribution remain untouched. No build was uploaded, submitted, or released. The ignored generated native project was changed only to the approved separate test identity; production source settings and signing credentials were not changed. Subsequent delegation explicitly approved the separate App ID/device/profile scope and then the exact annual-review removal consequence, which is now completed. The production app/data must be preserved; overwrite/downgrade is prohibited without specific approval. No App Store submission or release is authorized.

## Approval and evidence history

The first Confirm attempt was rejected by automatic approval review because profile invalidation was not yet explicitly approved; it did not execute. Jeff then received the precise profile-invalidation/regeneration question, asked about phone functionality, received the explanation, and replied **Proceed**. The new approval allowed the subsequent Confirm, which succeeded. There is no pending capability confirmation now.

Current machine-readable evidence: ignored `verification/carplay-ready-check.json`, `verification/carplay-test-app-registration-status.json`, `verification/carplay-duo-connected-precheck.json`, `verification/carplay-downloaded-profile-verified.json`, `verification/carplay-enabled-profiles-renewed.json`, and `verification/carplay-entitlement-request-status.json`. Earlier pending-approval and sign-in JSON files are historical observations, not current state. Apple email: November 25, 2026, 16:56 UTC, subject “CarPlay Audio App (CarPlay framework) entitlement confirmation.”, Gmail message ID `1a213a31b3d96d36`.

Apple references: [managed-capability provisioning](https://developer.apple.com/help/account/reference/provisioning-with-managed-capabilities/), [profile regeneration](https://developer.apple.com/help/account/provisioning-profiles/edit-download-or-delete-profiles/), and [App ID changes do not affect already deployed apps](https://developer.apple.com/library/archive/qa/qa1878/_index.html).
