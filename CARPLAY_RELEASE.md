# Production CarPlay release — November 28, 2026

Jeff instructed: **“Continue with App Store release.”** This authorizes work toward a new production CarPlay release for Bir Krishna Goswami, App Store ID `6483929882`, bundle `com.isckon.birkrishnagoswami`, team `VVJY9GX35J`. It does not select or re-release existing 1.6.1 build 45, or distribute the separate `carplaytest` app.

## Verified prerequisites

- Live Apple Developer portal: the exact production App ID `47DP5A855S` has CarPlay Audio checked and Save disabled. Push Notifications and In-App Purchase remain enabled; no portal setting was changed.
- Live App Store profile `KD9VUF2D56` is Active, App Store type, through November 13, 2027, showing CarPlay Audio, In-App Purchase and Push Notifications for the production bundle.
- The saved profile's CMS payload independently verifies production application identifier `VVJY9GX35J.com.isckon.birkrishnagoswami`, CarPlay Audio true, App Store beta-reports entitlement, get-task-allow false, no device list, production push, and the existing distribution certificate. UUID `3f17ad44-0ce0-4360-b44a-c9282e0a50e5`.
- Runtime source is unchanged since `2b3be11`; later commits only update CarPlay documentation. Production Expo configuration contains the CarPlay plugin and production bundle with no test flag. Generated native files currently still use the separate test identity and must be regenerated cleanly in an isolated production build workspace before validation or archiving.
- The separate test app passed physical install, launch, process and 3,955-track catalog checks. On November 28 Jeff reported **“Bir Krishna Goswami works wireless CarPlay”**. This is owner-reported wireless success for the current test effort; app variant/build, vehicle/head unit, playback steps and individual controls were not specified. It is not production-build verification.

## Current blocker

Chrome displays the App Store Connect sign-in form. The developer-portal session is valid, but App Store Connect requires separate authentication. Safari inspection failed with a native screen-capture error. Read-only Expo checks confirm no configured submission key and no existing account API keys; no credentials were created or changed. No authenticated live App Store Connect version/build/status or prior release preference can yet be verified.

The public App Store listing shows **1.6.1** ([listing](https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882)); it does not establish private drafts or build numbers. New version/build numbering has deliberately not been chosen. No new production archive, upload, submission or release has occurred. Build 45, installed apps/data, Android and distribution are unchanged.

## Resume after sign-in

1. Verify the exact production app's live versions, builds, statuses, agreements and established release preference. Choose a new eligible version/build without modifying an unrelated version.
2. Generate only the production iOS target cleanly in an isolated workspace. Verify production identity, normal URL/push/keychain configuration, absence of test markers, CarPlay entitlement/scenes and the exact tested playback/browse implementation. Preserve the existing test artifact and production phone app/data.
3. Validate the production target's startup, browsing and playback, then create and verify a suitable signed iOS archive with the existing certificate and verified production profile. Export for App Store Connect with internal-only testing disabled; do not reuse the old build 45 artifact or export options/profile UUID.
4. Upload the exact new candidate once; record delivery and processing separately, reconciling server state before any retry. Prepare accurate metadata and review notes, carry forward the established release control, submit this exact new version when eligible, and verify the resulting state. Stop only for a concrete account-holder action or platform gate.

## Review-note draft (to finalize against the validated production candidate)

This version adds CarPlay audio browsing using By Book and All Audio, with the app's shared native player and system Now Playing controls. The audio catalog is public and streamed, so a network connection is required. Connect an iPhone to CarPlay, open Bir Krishna Goswami from the CarPlay screen, browse either tab, and select a recording.

Testing record: the owner reported on November 28 that “Bir Krishna Goswami works wireless CarPlay”. The report did not specify the app build, vehicle/head unit, individual controls or playback sequence. Production-target validation and final archive/signing results must be added after completion; no broader owner test is claimed.

Machine-readable current status: ignored `verification/carplay-app-store-release-status.json`. Earlier no-release authorizations in test/provisioning notes are historical and superseded only for this newly requested production CarPlay release.
