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

## Device compatibility and signing blocker

The profile covers one hardware device. Its historical portal label was **Jeffs iPhone 15 Pro Max**; a label alone cannot establish whether the real Duo is covered. Private comparison against current `devicectl` and `xcdevice` inventories found **no physical iPhone**. The Duo entries are explicitly simulators; they cannot establish hardware-device coverage or substitute for the real phone's UDID. Compatibility with Jeff's actual Duo therefore remains **unverified**, rather than a confirmed match or mismatch. Device identifiers are kept out of tracked notes.

Connect and unlock the real Duo on this Mac, then compare its hardware UDID privately with the profile. If it is not included, direct device testing needs an ad hoc/development profile covering that exact device. This is distinct from downloading an App Store profile: an App Store profile cannot replace the device-specific direct-install route. Do not broaden device registration or profile scope without the applicable approval.

`security find-identity -v -p codesigning` still reports **0 valid identities**. Signed testing also requires restoration of the matching existing private signing identity. The parent delegation authorizes use for the existing device-testing work if compatible; device availability/coverage and signing material are the present blockers. No new certificate, signing setting, or physical-device installation was created or attempted in this verification pass.

The installed old profile UUID `00abb770-6641-40a1-bcb3-5e09493aecdf` still lacks CarPlay and must not be reused for this feature. The newly verified file remains in Documents; it has not been installed into Xcode. Renewed App Store profile downloads and contents are still unconfirmed and are not needed merely to establish this ad hoc file's validity.

## Local project and next verification

Work remains isolated in `/Users/jaga/Documents/Codex/2026-11-24/task/bkg-carplay-work`, branch `carplay-audio`; workspace `ios/BirKrishnaGoswami.xcworkspace`, scheme `BirKrishnaGoswami`. The source plugin already declares the entitlement. SHA-256 checks confirm that app.json, eas.json, the plugin, generated entitlements, and generated Xcode signing settings did not change during portal work. The local baseline remains 1.6.1 build 44, separate from approved build 45.

1. Ad hoc profile content verification is complete. Establish the actual Duo hardware match; do not infer coverage from the correct team, bundle ID, CarPlay flag, or a similarly named simulator.
2. Once device coverage is established, continue the conditionally authorized device work by restoring the existing signing identity and selecting the verified profile in this separate feature checkout. Avoid cached pre-CarPlay profiles in Xcode or Expo.
3. Choose a new build identifier before any future distribution build. Validate a signed app on the intended iPhone and actual CarPlay system, including cold launch from CarPlay, large-collection selection, shared phone queue, interruptions, and reconnects. Existing simulator/native harness results do not establish real head-unit behavior.

Approved **1.6.1 build 45**, its artifact, App Store state, and distribution remain untouched. No build was uploaded, submitted, or released. No signing settings were changed. Subsequent delegation conditionally authorizes the existing device-testing work if the saved profile covers the real Duo; it does not authorize an App Store submission or release.

## Approval and evidence history

The first Confirm attempt was rejected by automatic approval review because profile invalidation was not yet explicitly approved; it did not execute. Jeff then received the precise profile-invalidation/regeneration question, asked about phone functionality, received the explanation, and replied **Proceed**. The new approval allowed the subsequent Confirm, which succeeded. There is no pending capability confirmation now.

Current machine-readable evidence: ignored `verification/carplay-downloaded-profile-verified.json`, `verification/carplay-enabled-profiles-renewed.json`, and `verification/carplay-entitlement-request-status.json`. Earlier pending-approval and sign-in JSON files are historical observations, not current state. Apple email: November 25, 2026, 16:56 UTC, subject “CarPlay Audio App (CarPlay framework) entitlement confirmation.”, Gmail message ID `1a213a31b3d96d36`.

Apple references: [managed-capability provisioning](https://developer.apple.com/help/account/reference/provisioning-with-managed-capabilities/), [profile regeneration](https://developer.apple.com/help/account/provisioning-profiles/edit-download-or-delete-profiles/), and [App ID changes do not affect already deployed apps](https://developer.apple.com/library/archive/qa/qa1878/_index.html).
