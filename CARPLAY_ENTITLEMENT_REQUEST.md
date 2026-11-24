# CarPlay audio entitlement request — prepared, not submitted

Status as of 2026-11-24: Jeff authorized preparation and submission of this request. Apple's official CarPlay URL opened in Safari and redirected to **Sign in to Apple Developer**. The account holder must sign in before the form is accessible. No form fields were entered, no Submit action occurred, and no receipt or request number exists. No terms were accepted.

## Verified request details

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

Use the organization and contact information verified in Jeff's Apple Developer account after sign-in. The authenticated form and its exact field labels have not been inspected; the text below is prepared content, not a record of submitted fields.

## Prepared app description and CarPlay use case

Bir Krishna Goswami is an existing iOS app with an audio archive of recorded spiritual lectures, devotional songs, and audio books. We are requesting the CarPlay audio entitlement so listeners can browse the archive and select recordings directly on their vehicle's CarPlay display.

The CarPlay interface provides By Book and All Audio browsing using native CarPlay list and tab templates, with the system's Now Playing controls. It supports play/pause, next/previous, and seeking through the app's shared native audio player. List paging adapts to the vehicle's row limits, and playback continues across browse pages. The current catalog contains 3,952 recordings, verified on November 24, 2026.

The proposed CarPlay experience is limited to audio browsing and playback. The phone app's video, photo, blog, and news features are not presented in the CarPlay interface. A separate implementation has passed local catalog, native handler/AVPlayer, and Release simulator checks. We are seeking the entitlement to proceed with validation on a physical iPhone and CarPlay system.

## Continuation

Jeff should sign in to Apple Developer in the Safari tab currently showing the sign-in page, using the account associated with the existing app and expected team above. After sign-in, continue this same task to inspect and fill Apple's actual form from this prepared content. If Apple requires personal acceptance of Terms and Conditions or an account-holder attestation, stop for Jeff to perform that step. Once submission is permitted, preserve Apple's confirmation/status and request number before claiming success.

This authorization covers the entitlement request only. Approved iOS 1.6.1 build 45, build uploads, App Store submissions, release/distribution settings, App ID capabilities, and provisioning profiles remain unchanged.

## Sources and evidence

- [Official Apple request channel](https://developer.apple.com/contact/carplay/).
- [Apple's CarPlay development instructions](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development), which identify the request channel and Terms and Conditions step.
- [Existing app and developer identity](https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882).
- Local implementation notes: [CARPLAY.md](CARPLAY.md).
- Machine-readable state: `verification/carplay-entitlement-request-status.json`.
