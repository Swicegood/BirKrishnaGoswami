# CarPlay audio entitlement request — submitted by Jeff

Current status, updated 2026-11-27: Apple's confirmation email verifies account assignment of **CarPlay Audio App (CarPlay framework)**. After Jeff explicitly approved profile invalidation/regeneration, CarPlay was enabled for `com.isckon.birkrishnagoswami` in team `VVJY9GX35J`. Three existing profiles were regenerated. The saved ad hoc profile contents passed verification November 27. The now-connected physical Duo is not included in it. The approved separate test App ID is now registered with independently verified CarPlay eligibility and saved activation. The exact annual review was approved and completed, the Duo is registered, and its separate test profile is Active. Chrome blocked downloading the new profile, so its CMS contents are still unverified. The existing private signing identity remains unavailable. Developer Mode is now enabled, but the saved profile files decode as production profiles, so the correct separate test profile is still needed. Distribution remains on hold. See [CARPLAY_CAPABILITY_VERIFICATION.md](CARPLAY_CAPABILITY_VERIFICATION.md).

History: Jeff manually submitted the request on November 24 and reported that the form did not ask which app. Treat it as already submitted and **do not submit it again**. The original submission answers and a request receipt were not inspected. The agent's earlier sign-in blocker before Jeff's manual submission is historical.

## Local target-app reference

| Field | Prepared value |
| --- | --- |
| App | Bir Krishna Goswami |
| Request type | CarPlay Audio App using the CarPlay framework |
| Entitlement | `com.apple.developer.carplay-audio` |
| Existing bundle identifier | `com.isckon.birkrishnagoswami` |
| Existing Apple app ID | `6483929882` |
| Developer/seller | Jeff Swicegood, as shown on the public App Store listing |
| Expected developer team | `VVJY9GX35J`, from the app's existing provisioning profile |
| App Store URL | https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882 |
| Official request URL | https://developer.apple.com/contact/carplay/ |

These details identify the intended local app. The form did not establish app-specific enablement; later signed-in portal verification and the approved activation confirmed it for this exact bundle identifier. The text below is the previously prepared content; it is not a record of the actual submitted answers.

## Prepared app description and CarPlay use case

Bir Krishna Goswami is an existing iOS app with an audio archive of recorded spiritual lectures, devotional songs, and audio books. We are requesting the CarPlay audio entitlement so listeners can browse the archive and select recordings directly on their vehicle's CarPlay display.

The CarPlay interface provides By Book and All Audio browsing using native CarPlay list and tab templates, with the system's Now Playing controls. It supports play/pause, next/previous, and seeking through the app's shared native audio player. List paging adapts to the vehicle's row limits, and playback continues across browse pages. The current catalog contains 3,952 recordings, verified on November 24, 2026.

The proposed CarPlay experience is limited to audio browsing and playback. The phone app's video, photo, blog, and news features are not presented in the CarPlay interface. A separate implementation has passed local catalog, native handler/AVPlayer, and Release simulator checks. We are seeking the entitlement to proceed with validation on a physical iPhone and CarPlay system.

## Hold and next step

The request is already submitted; do not repeat it. Account assignment, exact App ID eligibility, and allowed provisioning channels are verified. Approved capability activation and profile regeneration are complete. The saved ad hoc profile contents are verified. The connected Duo is a confirmed mismatch. The separate test App ID is approved and registered. The exact annual review, Duo registration, and separate profile generation are complete. Download/verify the new test profile, then restore the existing signing identity securely before a separate test-app installation that preserves production. No upload, submission, or release is authorized.

Approved iOS 1.6.1 build 45 and its distribution remain untouched. No automatic availability monitoring has been created.

## Sources and evidence

- [Official Apple request channel](https://developer.apple.com/contact/carplay/).
- [Apple's CarPlay development instructions](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development), which identify the request channel and Terms and Conditions step.
- [Existing app and developer identity](https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882).
- Local implementation notes: [CARPLAY.md](CARPLAY.md).
- Machine-readable state: `verification/carplay-entitlement-request-status.json`.
