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

## Prepared production-preserving test path

This proposal is concrete but **not executed**; it needs approval for the new Apple account/device/profile scope.

| Setting | Proposed value |
| --- | --- |
| Display name | BKG CarPlay Test |
| Explicit test bundle ID | `com.isckon.birkrishnagoswami.carplaytest` |
| Test URL scheme | `bkgcarplaytest` |
| Team | `VVJY9GX35J` |
| Profile | Ad hoc, CarPlay enabled, this physical Duo only |
| Certificate | Reuse the existing distribution certificate and matching private key; no new/revoked/regenerated credentials |
| Production app | Keep `com.isckon.birkrishnagoswami` installed with its existing data |

After approval, register the Duo's device name/hardware ID with Apple's Developer account if needed, create or verify the separate explicit test App ID and CarPlay capability, and create a profile scoped to it and this phone. Availability of the proposed test identifier and managed capability must be verified in the portal before saving. Do not modify the approved production profile or distribution for this path.

Restore the existing matching private signing identity through the normal secure flow; stop for any required account-holder sign-in or confirmation. The user must unlock the phone and personally enable Developer Mode, including its restart and confirmation. A separate local test configuration must also isolate the URL scheme, app/keychain container, and push behavior before building. None of these account or configuration changes was made in this precheck.

Before installation, inspect the signed test app and embedded profile for the separate identifier, CarPlay entitlement, correct certificate/team, and actual Duo coverage. Read the production app metadata while the phone is unlocked. Install **only** the separate test app, verify production remains installed, launch the test app, and confirm the audio catalog loads. Signed launch is **not verified yet**.

The installed old profile UUID `00abb770-6641-40a1-bcb3-5e09493aecdf` still lacks CarPlay and must not be reused. The downloaded ad hoc file is valid for its own listed phone, not this Duo.

## Remaining parked-car verification

After a signed test app launches successfully on this Duo:

1. With the car parked, connect CarPlay and launch the test app from the car while the phone app is closed/locked. Verify By Book and All Audio browsing and select a track deep in a large collection.
2. Verify sound routes to the car, Now Playing appears, and play/pause, seek, next/previous, and transitions across browse-page boundaries use the full collection queue.
3. Open the phone app after CarPlay starts and confirm it shares the same queue and position. Check navigation/phone-call interruptions, background/locked playback, disconnect/reconnect, and the head unit's list limits.

The simulator/native harness already exercises its documented boundaries. It does not establish the real phone/head-unit launch, audio routing, interruptions, or wireless reconnection. No parked-car result is claimed.

Apple references: [device registration](https://developer.apple.com/help/account/devices/register-a-single-device/), [registered-device distribution](https://developer.apple.com/documentation/xcode/distributing-your-app-to-registered-devices/), and [Developer Mode](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device).

## Local project and next verification

Work remains isolated in `/Users/jaga/Documents/Codex/2026-11-24/task/bkg-carplay-work`, branch `carplay-audio`; workspace `ios/BirKrishnaGoswami.xcworkspace`, scheme `BirKrishnaGoswami`. The source plugin already declares the entitlement. SHA-256 checks confirm that app.json, eas.json, the plugin, generated entitlements, and generated Xcode signing settings did not change during portal work. The local baseline remains 1.6.1 build 44, separate from approved build 45.

1. The downloaded profile contents are verified, and its device mismatch with the physical Duo is confirmed. The separate test App ID/profile proposal above is the production-preserving next path.
2. Obtain approval for the new test App ID/device/profile scope, then restore the existing matching identity, prepare the isolated test configuration, and verify the signed artifact before any separate-app installation.
3. Choose a new build identifier before any future distribution build. Validate a signed app on the intended iPhone and actual CarPlay system, including cold launch from CarPlay, large-collection selection, shared phone queue, interruptions, and reconnects. Existing simulator/native harness results do not establish real head-unit behavior.

Approved **1.6.1 build 45**, its artifact, App Store state, and distribution remain untouched. No build was uploaded, submitted, or released. No signing settings were changed. Subsequent delegation conditionally authorized testing if the profile covered the Duo, but the comparison now proves it does not. It also requires preserving the installed production app/data and prohibits an unapproved overwrite/downgrade. No App Store submission or release is authorized.

## Approval and evidence history

The first Confirm attempt was rejected by automatic approval review because profile invalidation was not yet explicitly approved; it did not execute. Jeff then received the precise profile-invalidation/regeneration question, asked about phone functionality, received the explanation, and replied **Proceed**. The new approval allowed the subsequent Confirm, which succeeded. There is no pending capability confirmation now.

Current machine-readable evidence: ignored `verification/carplay-duo-connected-precheck.json`, `verification/carplay-downloaded-profile-verified.json`, `verification/carplay-enabled-profiles-renewed.json`, and `verification/carplay-entitlement-request-status.json`. Earlier pending-approval and sign-in JSON files are historical observations, not current state. Apple email: November 25, 2026, 16:56 UTC, subject “CarPlay Audio App (CarPlay framework) entitlement confirmation.”, Gmail message ID `1a213a31b3d96d36`.

Apple references: [managed-capability provisioning](https://developer.apple.com/help/account/reference/provisioning-with-managed-capabilities/), [profile regeneration](https://developer.apple.com/help/account/provisioning-profiles/edit-download-or-delete-profiles/), and [App ID changes do not affect already deployed apps](https://developer.apple.com/library/archive/qa/qa1878/_index.html).
