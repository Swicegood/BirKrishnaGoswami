# CarPlay audio entitlement request — submitted by Jeff

Current status, 2026-11-24: Jeff reports that he manually submitted Apple's CarPlay entitlement request today. Treat the request as already submitted and **do not submit it again**. Jeff reports that the form did not ask which app. No confirmation receipt or entitlement availability has been independently inspected by the agent, and the actual submitted answers are not recorded here.

The earlier sign-in blocker is historical: the agent had stopped at Apple's sign-in page before Jeff completed submission himself. Safari does not need to be reopened for this update.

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

These details identify the intended local app. Because Jeff reports that the form did not ask which app, this table does not establish that Apple tied the request to app ID 6483929882 or enabled any capability for it. The text below is the previously prepared content; it is not a record of the actual submitted answers.

## Prepared app description and CarPlay use case

Bir Krishna Goswami is an existing iOS app with an audio archive of recorded spiritual lectures, devotional songs, and audio books. We are requesting the CarPlay audio entitlement so listeners can browse the archive and select recordings directly on their vehicle's CarPlay display.

The CarPlay interface provides By Book and All Audio browsing using native CarPlay list and tab templates, with the system's Now Playing controls. It supports play/pause, next/previous, and seeking through the app's shared native audio player. List paging adapts to the vehicle's row limits, and playback continues across browse pages. The current catalog contains 3,952 recordings, verified on November 24, 2026.

The proposed CarPlay experience is limited to audio browsing and playback. The phone app's video, photo, blog, and news features are not presented in the CarPlay interface. A separate implementation has passed local catalog, native handler/AVPlayer, and Release simulator checks. We are seeking the entitlement to proceed with validation on a physical iPhone and CarPlay system.

## Hold and next step

The entitlement request is already submitted. Do not repeat submission or reopen Safari for that purpose. Actual CarPlay entitlement availability remains unverified. Hold entitlement configuration, App ID/profile changes, signing, uploads, and distribution changes until that availability is verified and any required approval is obtained.

Approved iOS 1.6.1 build 45 and its distribution remain untouched. No automatic availability monitoring has been created.

## Sources and evidence

- [Official Apple request channel](https://developer.apple.com/contact/carplay/).
- [Apple's CarPlay development instructions](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development), which identify the request channel and Terms and Conditions step.
- [Existing app and developer identity](https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882).
- Local implementation notes: [CARPLAY.md](CARPLAY.md).
- Machine-readable state: `verification/carplay-entitlement-request-status.json`.
