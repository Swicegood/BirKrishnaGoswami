# CarPlay capability verification — November 25, 2026

Apple's November 25 email confirms that **CarPlay Audio App (CarPlay framework)** was assigned to Jeff's account and may be configured for eligible apps. The account decision is verified from the email. Subsequent signed-in portal verification also confirmed the exact App ID and its permitted provisioning channels; the remaining blocker is explicit approval of profile invalidation. No request should be submitted again.

## Verified status and exact blocker

| Item | Status |
| --- | --- |
| Intended local app | Bir Krishna Goswami, Apple app ID `6483929882` |
| Explicit bundle identifier | `com.isckon.birkrishnagoswami` in app.json, generated Xcode target, and existing profile |
| Developer team | Jeff Swicegood — `VVJY9GX35J`, verified in the signed-in portal |
| Account-level CarPlay Audio assignment | Confirmed by Apple Developer email dated November 25, 2026, 16:56 UTC |
| Intended App ID's portal record | Verified: `com.isckon.birkrishnagoswami`, explicit |
| Managed capability available/enabled for that App ID | Available; saved enabled state is **false**. A prepared change awaits confirmation. |
| Permitted provisioning types | Ad hoc, App Store Connect, Development — from the exact capability information row in the portal |
| Existing distribution profile | UUID `00abb770-6641-40a1-bcb3-5e09493aecdf`; matches the intended app/team and does not contain `com.apple.developer.carplay-audio` |

The remaining blocker is Apple's **Modify App Capabilities** confirmation: enabling CarPlay will invalidate every provisioning profile containing this App ID and require regeneration for future use. Automatic approval review rejected Confirm because that specific consequence had not been explicitly approved. The confirmation remains pending, with no saved capability or profile change. The user has been asked to approve enabling CarPlay and invalidating/regenerating this App ID's profiles.

The previous sign-in blocker was resolved when Jeff signed in. The portal verification matched the intended team and explicit bundle identifier, found the available CarPlay Audio capability, and read its provisioning information. The App ID still had CarPlay unchecked before the prepared edit. Apple's information-popover method is documented in [Apple DTS instructions](https://developer.apple.com/forums/thread/721563).

Current evidence is in ignored `verification/carplay-app-id-verified-pending-profile-approval.json`. Earlier observations remain in `verification/carplay-capability-verification-2026-11-25.json` and `verification/carplay-project-read-only-check-2026-11-25.json`. The Apple account-assignment email is dated November 25, 2026, 16:56 UTC, subject “CarPlay Audio App (CarPlay framework) entitlement confirmation.”, Gmail message ID `1a213a31b3d96d36`.

## Current project and proposed steps after approval

The separate checkout is `/Users/jaga/Documents/Codex/2026-11-24/task/bkg-carplay-work`, branch `carplay-audio`. Workspace: `ios/BirKrishnaGoswami.xcworkspace`; app target/scheme: `BirKrishnaGoswami`.

The local feature's Expo plugin `plugins/withIosCarPlay.js` already declares `com.apple.developer.carplay-audio=true`, and the generated `ios/BirKrishnaGoswami/BirKrishnaGoswami.entitlements` contains that single CarPlay entitlement. Both target build configurations reference this file. This is a local declaration, not proof that the portal capability or a signing profile has been enabled. The generated project has no explicit `DEVELOPMENT_TEAM` or `PROVISIONING_PROFILE_SPECIFIER`. The local app.json and generated Info.plist remain at 1.6.1 build 44, inherited from the separate source baseline; they are not the approved build 45 artifact.

The following are a plan only; none were executed:

1. The App ID and permitted channels are now verified. After explicit profile-invalidation approval, enable **CarPlay Audio App (CarPlay framework)** for the existing explicit App ID if needed. Do not create a duplicate App ID or add the legacy playable-content entitlement. Apple's portal path is Capabilities → Enable → Save. [Apple capability instructions](https://developer.apple.com/help/account/capabilities/capability-requests/)
2. Create a **fresh** provisioning profile for the approved purpose. If Development is permitted, use an iOS App Development profile with the existing intended App ID, development certificate, and test iPhone. A later Ad Hoc or App Store Connect profile requires that exact channel to be permitted and separately approved for use. Retain the existing profile and approved build 45/archive as records; do not reuse the old profile for CarPlay, because it lacks the entitlement.
3. In the feature checkout's Xcode target, select the intended team and fresh profile after signing changes are approved. Manual profile selection gives an explicit review point. Xcode 15+ also supports automatic provisioning for managed CarPlay capabilities, but enabling it can configure the App ID and create profiles, so it was not invoked during this read-only task. New eligible profiles inherit enabled managed entitlements. [Apple managed-capability provisioning](https://developer.apple.com/help/account/reference/provisioning-with-managed-capabilities/)
4. Inspect the fresh profile's Entitlements and, after an authorized device build, the app's signed entitlements and embedded profile. Confirm the intended application identifier/team and `com.apple.developer.carplay-audio=true` agree. A source .entitlements file by itself is insufficient.
5. Choose an appropriate new build identifier only when a new device/distribution build is authorized. Validate the separate CarPlay build on an iPhone/head unit before any requested upload or release. No upload, App Store submission, or distribution action is part of this task.

All capability, provisioning, signing, upload, and distribution changes remain on hold. Approved 1.6.1 build 45 remains untouched.

## Signed-in verification completed; profile confirmation blocked

The signed-in portal has now verified Jeff Swicegood's team `VVJY9GX35J` and the exact explicit App ID `com.isckon.birkrishnagoswami`. **CarPlay Audio App (CarPlay framework)** is available for it. Its information tooltip lists **Ad hoc, App Store Connect, and Development** provisioning support, with entitlement key `com.apple.developer.carplay-audio`. The saved capability was unchecked.

The CarPlay checkbox was prepared and Save opened Apple's **Modify App Capabilities** confirmation. Apple states that adding/removing capabilities invalidates every provisioning profile containing this App ID and requires regeneration for future use. The Confirm action was rejected by automatic approval review because that specific profile-invalidation consequence had not been explicitly approved. The confirmation remains pending: no capability was saved, no existing profile was invalidated, and no replacement profile was created. The user has been asked explicitly whether to approve enabling CarPlay and invalidating/regenerating the App ID's profiles. Do not retry confirmation without materially new approval evidence.

A read-only local precheck found zero valid signing identities and no connected physical iPhone identifiable in the current device inventory. The earlier signed Release simulator checks remain valid, but a future physical-device signing/test step will also need an appropriate existing signing identity and the intended registered iPhone. No new certificate, device registration, or signing setting was created or changed.

Evidence: `verification/carplay-app-id-verified-pending-profile-approval.json`. Approved build 45, uploads, App Store state, and distribution remain unchanged.
