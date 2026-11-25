# CarPlay capability verification — November 25, 2026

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

## Download and signing blocker

Portal generation succeeded, but browser downloads did not complete: the first download/event wait stalled and a supported direct download attempt timed out. A read-only file check found no new `.mobileprovision` in Downloads, temporary download locations, or Xcode's profile directory. No new profile UUID or decoded CarPlay entitlement is claimed yet. The remaining browser step is to download the regenerated current App Store and ad hoc profiles from their detail pages.

The installed old profile UUID `00abb770-6641-40a1-bcb3-5e09493aecdf` was decoded again and still lacks `com.apple.developer.carplay-audio`. It has the correct app/team and `aps-environment=production`. **Do not use that stale local file for a CarPlay build**, even though the identically named portal profile is now regenerated. Portal capability metadata alone does not verify the downloaded profile's contents.

`security find-identity -v -p codesigning` still reports **0 valid identities**. A later signed-device build needs the existing private signing identity restored and the intended registered physical iPhone available. No new signing certificate is required by the portal work itself. A Development profile was not created because no appropriate development certificate/test-phone selection was established.

## Local project and next verification

Work remains isolated in `/Users/jaga/Documents/Codex/2026-11-24/task/bkg-carplay-work`, branch `carplay-audio`; workspace `ios/BirKrishnaGoswami.xcworkspace`, scheme `BirKrishnaGoswami`. The source plugin already declares the entitlement. SHA-256 checks confirm that app.json, eas.json, the plugin, generated entitlements, and generated Xcode signing settings did not change during portal work. The local baseline remains 1.6.1 build 44, separate from approved build 45.

1. Download fresh profile files; inspect their UUIDs, app/team identifiers, `com.apple.developer.carplay-audio=true`, certificate match, and preservation of existing push/keychain permissions. For ad hoc, verify only the existing intended device is present.
2. After authorization for signing/device testing, restore the existing signing identity and select the fresh profile in this separate feature checkout. Avoid cached pre-CarPlay profiles in Xcode or Expo.
3. Choose a new build identifier before any future distribution build. Validate a signed app on the intended iPhone and actual CarPlay system, including cold launch from CarPlay, large-collection selection, shared phone queue, interruptions, and reconnects. Existing simulator/native harness results do not establish real head-unit behavior.

Approved **1.6.1 build 45**, its artifact, App Store state, and distribution remain untouched. No build was uploaded, submitted, or released. Signing settings remain on hold; the approval in this stage covered capability activation and profile regeneration only.

## Approval and evidence history

The first Confirm attempt was rejected by automatic approval review because profile invalidation was not yet explicitly approved; it did not execute. Jeff then received the precise profile-invalidation/regeneration question, asked about phone functionality, received the explanation, and replied **Proceed**. The new approval allowed the subsequent Confirm, which succeeded. There is no pending capability confirmation now.

Current machine-readable evidence: ignored `verification/carplay-enabled-profiles-renewed.json` and `verification/carplay-entitlement-request-status.json`. Earlier pending-approval and sign-in JSON files are historical observations, not current state. Apple email: November 25, 2026, 16:56 UTC, subject “CarPlay Audio App (CarPlay framework) entitlement confirmation.”, Gmail message ID `1a213a31b3d96d36`.

Apple references: [managed-capability provisioning](https://developer.apple.com/help/account/reference/provisioning-with-managed-capabilities/), [profile regeneration](https://developer.apple.com/help/account/provisioning-profiles/edit-download-or-delete-profiles/), and [App ID changes do not affect already deployed apps](https://developer.apple.com/library/archive/qa/qa1878/_index.html).
