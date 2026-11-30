# Android Auto local development

Branch: `feature/android-auto`, based on `6f6b535`. Worktree: `/Users/jaga/BKGOneStopShop-android-auto`.
The original `/Users/jaga/BKGOneStopShop` checkout and its uncommitted phone/iOS changes were left intact.
No Google Play upload, submission, or release is part of this work.

## Behavior

Android Auto discovers the existing RNTP MediaLibraryService through the generated manifest and media-app descriptor.
Its root contains **Recent audio** and **Audio library**. The library covers the bundled 3,952-track snapshot in 105 book/topic folders. Large folders are divided into pages of at most 60 tracks. Selecting a track loads its playable siblings as the native queue; play/pause, next/previous, and seeking use RNTP's existing native media session.

`BkgAutoCatalog.initialize` runs in Application.onCreate before any Activity or media service can start. It seeds RNTP's persisted browse tree and initial speech/transport configuration on a fresh installation, including offline browsing. Audio streams require network access. On phone launch, a successful catalog refresh replaces the seed; failed/empty responses leave the working native catalog in place. Browsing updates do not replace the current phone queue or start playback. iOS and web do not publish this Android catalog.

RNTP is pinned to 5.9.2 because the native seed uses its persisted `TrackPlayerPrefs`/`browse_tree` schema. Recheck that contract and the native tests before upgrading. Catalog URLs remain the real audio URLs even when display names/folders are remapped. Ananda Vrindavan Campu uses its chapter/part suffix order, matching the existing phone correction; other folders use natural title order.

## Reproduce locally

Use Node and the installed Android SDK, with Android Studio's bundled Java runtime. The existing checkout's node_modules is currently symlinked into this worktree; a clean checkout can use `npm install` instead. Generated `android/` files and build artifacts are ignored; all production changes are in Expo configuration, plugin source, the catalog builder, and the launch-time refresh.

```sh
npm run test:android-auto
node scripts/update-android-auto-catalog.js   # optional: refresh bundled public snapshot
CI=1 npx expo prebuild --platform android --no-install
node scripts/prepare-android-auto-tests.js
cd android
JAVA_HOME='/Applications/Android Studio.app/Contents/jbr/Contents/Home' \
ANDROID_HOME=/Users/jaga/Library/Android/sdk \
./gradlew :app:assembleRelease :app:assembleReleaseAndroidTest -PreactNativeArchitectures=arm64-v8a \
  '-Dorg.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g' --max-workers=2
```

This produces a local debug-key-signed release-mode APK and a separate instrumentation APK. It does not run EAS or contact Google Play for publishing. The arm64 APK can run on a Pixel 3. The app's minimum Android API remains 24; current Android Auto requirements are stricter.

Install only on an isolated emulator or intended test device. A debug-signed APK cannot replace a production-signed install. Preserve real-device app data. Use a dedicated test device, or build with a different application ID if a production-signed install already exists; do not uninstall the user's existing app as a workaround.

```sh
adb -s DEVICE install -r android/app/build/outputs/apk/release/app-release.apk
adb -s DEVICE install -r android/app/build/outputs/apk/androidTest/release/app-release-androidTest.apk
# On a fresh test install, before opening the phone Activity:
adb -s DEVICE shell am instrument -w \
  com.iskcon.birkrishnagoswami.test/com.iskcon.birkrishnagoswami.BkgAutoInstrumentation
# For offline browse-only testing, disconnect networking, then:
adb -s DEVICE shell am instrument -w -e mode browse \
  com.iskcon.birkrishnagoswami.test/com.iskcon.birkrishnagoswami.BkgAutoInstrumentation
```

To select another folder/page, add `-e folder 'bkg:folder:Course / Bhagavad Gita' -e page 1` before the instrumentation component. Page indexes start at zero. `bkg:folder:Bhajans / Various Bhajans` page 1 exercises a one-track final page. Transport checks exercise seeking only when the native session advertises ACTION_SEEK_TO, and choose a point within the actual duration. Some source streams do not support native seeking; Android Auto must follow the session's available controls. A successful run prints PASS lines with no FAIL line.

The instrumentation uses Android's real MediaBrowser/MediaController entry point, not JavaScript mocks. It checks service startup without an Activity, populated categories/folders, second-track selection, decoded-stream progress/duration, seeking, pause/resume, next/previous siblings, and Recent selection. It is a media-service test, not a visual Android Auto display test.

## Pixel 3 / actual display acceptance

1. Check the phone runs Android 11 or later and update Android Auto through its Play Store. Google currently requires Android 11+ for wired Android Auto. Confirm USB debugging/authorization when connecting it to the Mac.
2. Enable Android Auto developer mode (tap version details 10 times), then **Unknown sources** for sideloaded media-app testing. No Play upload is needed.
3. Connect by USB to a compatible head unit while parked, or enable **Start head unit server**, run `adb forward tcp:5277 tcp:5277`, and start `$ANDROID_HOME/extras/google/auto/desktop-head-unit` on the Mac.
4. Open Bir Krishna Goswami on the car display; enter both categories, a small folder and a paged folder; choose a non-first track and verify audible playback/title, seek, next/previous, and pause/resume.
5. Repeat after app process death/reconnect and after locking/backgrounding the phone. Verify offline browsing with a seeded catalog; streaming should recover after reconnecting network.
6. Open the normal phone app, browse an audio folder, select a different track, and verify audio, navigation, lock-screen controls, resume position, and that returning from the car does not reset playback. Include a call/audio-focus interruption and disconnecting the car/headphones.

References: [Google car-app testing](https://developer.android.com/training/cars/testing), [Desktop Head Unit](https://developer.android.com/training/cars/testing/dhu), [current Android Auto phone requirements](https://support.google.com/androidauto/answer/6348019).

## Verification record

This is a dated record; the physical Pixel and Android Auto display checks below supersede the initial pending items.

Observed on 2026-11-24:

- **Unit/mocked checks:** 10 tests passed across catalog completeness, pagination, stable IDs/real URLs, natural and corrected audiobook order, malformed/failed data, and Android-only publishing.
- **Build:** local release-mode arm64 APK and separate instrumentation APK built successfully, including release lint. The first build exhausted Gradle's 512 MB metaspace during dependency lint; the documented 1 GB setting and two workers resolved it.
- **Native emulator:** fresh app data with airplane mode enabled and Wi-Fi disabled exposed both root categories and all 105 folders before any phone Activity opened. The bundled 3,952 unique library URLs are checked in the unit suite. The native result shows the corrected Campu chapter/part order.
- **Native streaming/controls:** selected non-first tracks, real stream progress/duration, correct sibling queues, seek on a seekable stream, pause/resume, next/previous, and Recent selection passed. Second-page selection in Course / Bhagavad Gita passed. A one-track final page in Bhajans / Various Bhajans played, paused/resumed, and switched to Recent; that source stream does not advertise ACTION_SEEK_TO, so the car has no native seek action for it.
- **Phone smoke check:** Home → Audio → year → month → track opened and played normally. Pause and resume worked. The same track continued in the background and on foreground return, with native positions advancing from 41.136 to 69.562 seconds. The captured AndroidRuntime/ReactNativeJS error log was empty. These phone checks preceded the final car-only audiobook ordering correction; no phone player/UI code changed.
- **Not yet verified:** a physical Pixel 3, audible output through a real car/DHU, visual Android Auto navigation, steering-wheel controls, calls/audio-focus interruptions, cable disconnect/reconnect, and stock Android 12 behavior. Only the isolated emulator was connected. Its Android Auto package is a stub (1.2.552680-stub); the Mac's Desktop Head Unit tool was installed, but a full Android Auto host is still needed. The emulator ran with audio output disabled, so native streaming progress is not a listening test.

Local artifacts (ignored by Git) are in `artifacts/android-auto/`: final app/test APKs, SHA256SUMS.txt, unit-tests.txt, offline-cold-start.txt, native-playback.txt, native-paged-playback.txt, native-single-track-page.txt, phone screenshots, and phone media-session snapshots. All four final native result files contain PASS lines and no FAIL lines. The available emulator uses a Pixel 3 hardware profile with an Android 16 (API 36, SDK image package 36.1) arm64 image; it is not a Pixel 3 running its stock Android 12 software.


## Physical Pixel 3a check — 2026-11-27

The connected phone identifies as **Pixel 3a (sargo)**, running Android 12 / API 32, with Android Auto 18.0.664264-release.

The phone already had the Play-installed `com.iskcon.birkrishnagoswami`, version code 42. Its signer SHA-256 is `7e8d55fd6e626afdef5677c775ebedb6d9b091b1b92fe34a37407b62a123df8a`. The original local APK is version code 35 and uses the debug signer `fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c`. It was not installed over the Play app, downgraded, uninstalled, or cleared.

Instead, the same code was built as **BKG Auto Test**, package `com.iskcon.birkrishnagoswami.androidautotest`, with a separate app-data sandbox, provider authorities, and deep-link scheme. The native namespace/classes remain unchanged. The companion instrumentation targets only this separate test package. The Play app remains version 42, with its original install path, last update time (2026-11-13 15:23:57), and data inode (45285) unchanged.

To reproduce the side-by-side build after the normal Android prebuild and test preparation:

```sh
JAVA_HOME='/Applications/Android Studio.app/Contents/jbr/Contents/Home' \
ANDROID_HOME=/Users/jaga/Library/Android/sdk \
node scripts/android-auto-test-variant.js
```

This script builds only local APKs, temporarily adjusts ignored/generated Android configuration, and restores those files in `finally`. It does not install or upload anything. It adds a local package alias to the generated Firebase client configuration so Google Services can build the test package; it does not register a new Firebase app remotely. Outputs are `artifacts/android-auto/BKG-Android-Auto-Test-arm64.apk` and `BKG-Android-Auto-Test-instrumentation.apk`. Verify their package and signer before installation. Do not install the original same-package local APK over a user's production app.

Observed on the physical phone:

- App and instrumentation installed under the separate test package; their package IDs, matching debug signatures, and unique provider authorities were checked first.
- Native first browse passed before opening the phone UI: both categories, 105 folders, corrected audiobook ordering, and playable tracks.
- Real stream selection, advancing playback position, duration, seek on the tested seekable track, pause/resume, next/previous, correct sibling queues, and Recent selection passed.
- The same playback/transport checks passed from the second page of Course / Bhagavad Gita. MediaBrowserService intent discovery resolves to the test package, and the packaged automotive descriptor declares media support.
- Android accepted the explicit launch of the test MainActivity, and the test process remained running. Its captured AndroidRuntime/ReactNativeJS error log was empty.
- The phone returned to its PIN lock screen. A request to unlock it on the phone is pending. Visual phone UI, Android Auto settings/Unknown sources, DHU projection, Ranger display, and audible car-speaker output are **not yet verified**. No PIN was entered or requested in chat.

Evidence and SHA-256 checksums: `artifacts/android-auto/pixel-3a-2026-11-27/`. The physical native result files are `native-first-browse.txt`, `native-playback.txt`, and `native-page-two.txt`; all contain PASS lines and no FAIL lines. This is actual device testing, separate from the earlier emulator checks. No Google Play upload, submission, or release occurred.

### Short parked Ranger test

1. Keep the Ranger parked. Unlock the Pixel, open **BKG Auto Test** once, then connect it to the Ranger's Android Auto USB data port using a data cable.
2. On the tested Pixel, Android Auto developer mode and Developer settings → Unknown sources are already enabled with Jeff’s approval (2026-11-30), and **BKG Auto Test** is checked in Customize launcher. Select **BKG Auto Test** for this test; the Play app is still installed separately. If it is absent, report that before changing other settings.
3. On the Ranger display: Audio library → Audio Books / Ananda Vrindavan Campu → the second track (Vrindavan 01-02). Confirm the displayed title and audible car-speaker sound; test next, previous, pause, and play. Test seeking only when the display offers it.
4. Select a different item in Recent audio, then test a second-page track in Course / Bhagavad Gita. Lock the phone and confirm car playback continues; disconnect/reconnect once and confirm the catalog and playback can be reached again.

Report which step failed, the displayed message/title, and whether sound came from the car or phone. This test does not require any Play Store upload.


## Ranger launcher diagnosis — 2026-11-29

Jeff reported that Bir Krishna Goswami was absent from the Ranger's Android Auto launcher. The same authorized Pixel 3a (sargo), Android 12, and Android Auto 18.0.664264-release were inspected again.

**Independent checks completed:**

- The installed **BKG Auto Test** APK exactly matches the previously verified local test APK (SHA-256 `96519d440bb1a20084440fc16982343495f6cb6a431899e8443020e179833f5b`). Its package is `com.iskcon.birkrishnagoswami.androidautotest`; it is installed, enabled, and not suspended/hidden. Android reports no installer package (`installer=null`), consistent with the ADB sideload.
- Its APK contains `com.google.android.gms.car.application`, a packaged `<automotiveApp><uses name="media"/></automotiveApp>` descriptor, and the exported RNTP service with both MediaLibraryService and legacy MediaBrowserService actions. Android's media-browser service query resolves that exact test component. The descriptor file is optimized to `res/oc.xml` in the APK; its resource-table entry remains `xml/automotive_app_desc`.
- The unchanged Play app is a different package/label, **Bir Krishna Goswami** (`com.iskcon.birkrishnagoswami`), with installer `com.android.vending`. Its installed base APK hash still matches the preserved Play APK. That base APK does not contain the new `car.application` declaration. Look for **BKG Auto Test** when testing this feature.
- The test app's current native browser still passes all 64 browse assertions, including both categories and 105 folders, without clearing any data. This verifies the media-service endpoint, not Android Auto launcher visibility.
- The official Desktop Head Unit 2.0 on the Mac connected to the exact Pixel through normal USB accessory negotiation (protocol 1.7, successful TLS handshake). Its actual Android Auto screen said **“When safe, check your phone to start Android Auto”**, connected to Pixel 3a. The phone's trust state remained `deviceLocked=1`; no PIN or protection was bypassed. DHU was stopped cleanly after capturing this blocker.

**Visibility diagnosis remains conditional:** Google explicitly requires a trusted install source for real-vehicle testing, with an Android Auto developer **Unknown sources** exception for sideloaded media apps. The test APK satisfies the documented media declarations, but its installer is not a trusted Play installer. This makes Android Auto source filtering a leading explanation, not proof that the phone's Unknown sources switch is off. Customize launcher visibility, its checkbox state, developer mode, and Unknown sources could not be inspected behind the PIN screen. No launcher/security setting or installer provenance was changed, and no APK was rebuilt/reinstalled during this diagnosis.

**Next step for Jeff:** unlock the Pixel with its PIN on the phone and leave it awake. Then inspect Android Auto → Customize launcher for **BKG Auto Test**. If it is present but unchecked, enable only that launcher entry. If it is absent, inspect Android Auto's developer settings. If **Unknown sources** is off, obtain Jeff's approval before changing that Android Auto setting, or have Jeff enable it himself. The documented one-time path is: Android Auto settings → About/Version details → tap the version-and-permission details 10 times → approve development settings → overflow menu → Developer settings → Unknown sources. This is the supported media-app testing route; do not spoof a Play installer or disable Android protections.

After access is available, reconnect DHU and verify the actual Android Auto launcher, open BKG Auto Test, browse both categories and a paged folder, select a non-first track, and verify Now Playing/transport controls. Only then mark Android Auto entry-point verification complete and repeat in the parked Ranger. Rebuilding the same valid APK alone does not address an unverified source/launcher gate.

A separate observation was recorded: the unchanged Play app logged an Expo background-fetch TaskBroadcastReceiver NullPointerException. The test package had no captured AndroidRuntime crash. The Play app was left intact; that receiver crash is separate from the test package's missing-launcher investigation.

Evidence is in `artifacts/android-auto/ranger-2026-11-29/`, including installed APK hash comparisons, media declarations/descriptor, current native browse output, the DHU phone-start prompt screenshot, and the separate crash log. Official guidance rechecked: [Android Auto media declaration](https://developer.android.com/training/cars/media/auto), [real-car testing / Unknown sources](https://developer.android.com/training/cars/testing#allow-unknown-sources), and [Desktop Head Unit](https://developer.android.com/training/cars/testing/dhu). No Play upload, submission, or release occurred.


## Android Auto launcher and display verified — 2026-11-30

The exact authorized Pixel 3a (`93DAY0A043`, sargo, Android 12 / API 32) was unlocked by Jeff. Its Android Auto version remains 18.0.664264-release. The installed **BKG Auto Test** package and APK are unchanged from the previously verified side-by-side build; no rebuild or reinstall was needed.

**Visibility cause and approved fix:** Customize launcher already contained **BKG Auto Test**, with its checkbox checked and A–Z sorting. The Android Auto developer menu was not yet enabled, and its **Unknown sources** setting was off. Jeff explicitly approved enabling both Android Auto developer mode and Unknown sources for this sideloaded media test. These two settings were enabled and remain enabled for the parked Ranger retest. All other visible developer checkboxes retained their previous values, and the launcher checkbox was left unchanged. No installer provenance, Play Protect setting, general Android unknown-app installation permission, lock setting, or app data was changed. This follows Google's [supported sideloaded media-app testing route](https://developer.android.com/training/cars/testing#allow-unknown-sources).

After that change, the real Android Auto launcher and media UI worked on this physical phone through Google's **Desktop Head Unit 2.0** on the Mac. These are Android Auto host interactions, distinct from the earlier native MediaBrowser instrumentation and from a physical Ranger test:

- The Android Auto app grid displayed **BKG Auto Test**, and opening that entry rendered Recent audio and Audio library.
- Audio library → Audio Books / Ananda Vrindavan Campu showed the corrected Prayers, Vrindavan, Seasons, Yamuna chapter order. Selecting the second track, **Vrindavan 01-02**, opened Now Playing and advanced to 0:05 of 14:10; the physical phone's native media session reported PLAYING.
- Tapping pause on the display produced native PAUSED state; resume worked. Next selected **Seasons 01-03** and previous returned to **Vrindavan 01-02**, with the expected titles, durations, and advancing positions.
- Course / Bhagavad Gita exposed pages **Tracks 1–60** and **Tracks 61–119**. The second item on the second page, **BG 09-06-08 — 2020-07-23 New Goloka**, played from the display (0:02 of 1:06:18, native PLAYING). This catches accidentally selecting the first track or using a first-page index for a later page.
- Recent audio selection played **SB 03-24-06 — 2026-06-25 ISKCON Alachua** (0:01 of 1:10:12, native PLAYING).
- A fresh USB DHU connection restored that BKG item on the dashboard and still showed **BKG Auto Test** in the app grid. Playback resumed under the phone's existing Start music automatically setting; it was paused before ending the test. Both successful DHU sessions exited cleanly.

An earlier stale USB accessory session caused DHU framing/connection failures. Resetting the transient USB gadget connection with the device's supported `svc usb resetUsbGadget`, waiting for the same authorized ADB serial to reconnect, and starting a fresh normal DHU USB session resolved it. No saved USB default was changed (`sys.usb.config` remains `adb`). The final successful connection completed normal accessory negotiation and TLS; no lock or trust protection was bypassed. After the host exited, the lingering accessory connection was reset and the same ADB device reconnected with no accessory functions active. Jeff tapped **Stop head unit server** in Android Auto settings; ADB then confirmed its temporary DeveloperHeadUnitNetworkService was absent and no port forwards remained. Only the two explicitly approved persistent Android Auto developer settings remain enabled.

The original Play app remains version code 42, installer `com.android.vending`, last update 2026-11-13 15:23:57, with data inode 45285 unchanged. Its separate app sandbox was never cleared, uninstalled, or replaced. The earlier phone smoke/native regression evidence still applies; this launcher fix changed no app code.

**Still requires the physical Ranger:** reconnect the Pixel to the Ranger's Android Auto data port while parked, open **BKG Auto Test**, select the second Campu track, and confirm audible car-speaker sound and pause/play/next/previous. Then try a Recent item, a second-page Course track, and one cable reconnect with the phone locked. Settings are already prepared; do not search for the unchanged Play app label **Bir Krishna Goswami** as the test entry. This session verifies real Pixel playback state and actual Android Auto UI through DHU, but does not establish audible Ranger output, steering-wheel controls, call/audio-focus handling, or all physical phone UI regression cases.

Evidence is in `artifacts/android-auto/launcher-2026-11-30/` (ignored by Git): `customize-launcher-before.png`, `unknown-sources-before.png`, `unknown-sources-after.png`, `dhu-launcher.png`, `dhu-playing.png`, `dhu-next-track.png`, `dhu-previous-track.png`, `dhu-course-pages.png`, `dhu-page-two-playing.png`, `dhu-recent-playing.png`, `dhu-reconnected.png`, `dhu-launcher-reconnected.png`, and matching native media-session snapshots. No Google Play upload, submission, or release occurred.


## Shared production release preparation — 2026-11-30

Jeff reports successful testing in the real vehicle and explicitly requested publication. That is owner-reported physical-car validation; the individual vehicle cases were not independently observed in this session.

The production Android candidate is **1.6.2 (43)**, package `com.iskcon.birkrishnagoswami`, from source commit `c2a3d3e80512ef4db747ebd108e2e42d57c78992`. The separate BKG Auto Test identity is not the release identity. The newer phone/iPhone Duo changes were preserved in commit `abd8b88`, and the existing CarPlay branch was imported and merged with Android Auto. The original `/Users/jaga/BKGOneStopShop` checkout's `main` branch was fast-forwarded to this combined source. Android and iOS therefore continue from one shared repository and history, with platform-specific integrations. The separate CarPlay checkout and its submitted iOS 1.6.2 (46) were not changed or submitted again.

All 47 tests in 14 combined phone, catalog, notification, CarPlay and Android Auto suites passed. Clean Android prebuild generation confirms the production package/version, media declaration, native catalog initializer and Hermes setting. The dependency lockfile is now tracked; native patches retain actual source changes while generated Android build outputs were removed. Release Gradle generation retains the previously proven 1 GB metaspace setting.

EAS production build `a6814ef4-af8b-4287-9977-465a3ea19c03` uses the existing remote signing key (certificate SHA-256 matches Play build 42). A local signing-key download was rejected by automatic approval review before execution, and no credentials file was downloaded. The remote-signing route keeps the private key on EAS without creating or changing credentials. Its build output and Play release status must be verified separately before calling this update published.


Production publishing follow-up: Google Play now shows **Changes in review** for **1.6.2 (43)**, with automatic full rollout after approval. Android Auto is Active and the same artifact is available to internal testers. See [ANDROID_AUTO_RELEASE.md](ANDROID_AUTO_RELEASE.md) for the signed artifact, combined source, verification evidence and remaining Google checks.

To repeat the actual car-to-phone handoff check on an isolated test device, run the instrumentation with `-e mode phone`. This additionally opens the real launcher Activity while a car-selected item is playing and verifies that its track, queue and advancing position are preserved.
