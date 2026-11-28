# CarPlay audio entitlement request — submitted by Jeff

Current status, updated 2026-11-28: Apple's account assignment, approved capability activation/profile renewal, separate test App ID, exact annual device review, Duo registration, and Duo-only test profile are complete. Jeff's newly saved test profile is decoded and verified. The separate hardware test app is built, signed with the existing distribution certificate, and verified; temporary signing material has been removed. Developer Mode is enabled. The separate test app is installed and launched on the physical Duo, remained running, and cached all 3,955 tracks. Production build 45 metadata and its installation location remain unchanged. On November 28 Jeff reported, “Bir Krishna Goswami works wireless CarPlay”. This is owner-reported real wireless success for the current test effort; the app variant/build, vehicle/head unit, playback steps, and controls were not specified. It does not establish production build 45 CarPlay verification or authorize distribution. Approved build 45 and distribution remain untouched. See [CARPLAY_CAPABILITY_VERIFICATION.md](CARPLAY_CAPABILITY_VERIFICATION.md).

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

The request is already submitted; do not repeat it. Entitlement, App ID, device, profile, build, and signature checks are complete. The separate **BKG CarPlay Test** app is installed beside production and has passed physical launch/catalog checks. Jeff has reported successful wireless CarPlay; individual steps in the broader head-unit checklist remain unspecified. Jeff subsequently authorized a new production CarPlay release on November 28; see [the separate release workflow](CARPLAY_RELEASE.md) for current eligibility and the sign-in blocker.

Approved iOS 1.6.1 build 45 and its distribution remain untouched. No automatic availability monitoring has been created.

## Sources and evidence

- [Official Apple request channel](https://developer.apple.com/contact/carplay/).
- [Apple's CarPlay development instructions](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development), which identify the request channel and Terms and Conditions step.
- [Existing app and developer identity](https://apps.apple.com/us/app/bir-krishna-goswami/id6483929882).
- Local implementation notes: [CARPLAY.md](CARPLAY.md).
- Machine-readable state: `verification/carplay-entitlement-request-status.json`.
