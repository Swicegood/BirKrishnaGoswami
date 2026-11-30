# Android Auto production release — 1.6.2 (43)

**Submitted November 30, 2026. Google Play Console shows Changes in review.** Google's quick checks are running; the change will be sent for review automatically when they complete successfully. Managed publishing is off, so the approved update will publish automatically. This is a review submission, not a claim that the public update is already live.

[Open publishing status](https://play.google.com/console/u/0/developers/9020289440891057438/app/4973579401502960256/publishing).

## Release identity

- App: Bir Krishna Goswami, `com.iskcon.birkrishnagoswami`, version **1.6.2 (43)**. The BKG Auto Test package is not the production artifact.
- Production release ID: **20**, full rollout **100%**, all **177** existing targeted countries. The submission contains exactly one change: Production / 43 (1.6.2) - Android Auto / Start full rollout.
- Internal release ID: **41**, verified **Available to internal testers**. Android Auto is now shown as **Active** under Advanced settings → Form factors. Existing tester and country settings were preserved.
- EAS build: `a6814ef4-af8b-4287-9977-465a3ea19c03`; production source `c2a3d3e80512ef4db747ebd108e2e42d57c78992`. The following documentation/instrumentation commit changes no production runtime source.
- Signed AAB: `artifacts/android-auto/release-43/BirKrishnaGoswami-1.6.2-43-production.aab`.
- AAB SHA-256: `d1a6dd0842561d5c6c980900236d1b56899b885f19993efd397e6d2d88bf05f9`.
- Signer SHA-256: `7e8d55fd6e626afdef5677c775ebedb6d9b091b1b92fe34a37407b62a123df8a`, matching the existing Play app and build 42.

## One shared source

The canonical checkout remains `/Users/jaga/BKGOneStopShop`, branch `main`. Existing phone/iPhone Duo work was captured without changing its contents in `abd8b88`; the tested Android Auto branch and the existing CarPlay release branch were then merged into this shared source. Both platform integrations and the phone fixes are in the same repository/history. The old feature/test checkouts are historical or temporary build workspaces, not separate products to maintain. Future feature work should start from this combined main; regenerate the appropriate native project with Expo prebuild when native configuration changes.

The separate CarPlay checkout and submitted iOS **1.6.2 (46)** were not changed, rebuilt, or submitted again. Android and iOS build numbers remain independent. No GitHub push was performed as part of this Play release.

## Validation

- 47 combined tests in 14 suites passed, covering phone layouts, audio ordering/API behavior, notification behavior, both catalogs, CarPlay setup, and Android Auto publishing.
- A clean Android prebuild verified the production package/version, automotive media descriptor, native catalog initialization, Hermes, and release Gradle memory settings. The dependency graph is locked, and native patches contain source changes rather than generated build outputs.
- EAS completed the signed store bundle successfully. Google's bundletool validated it; JAR signature verification passed. The manifest contains the production identity, exported media browser, and automotive media declaration, with no debug flag, instrumentation, or separate test-package marker. All **46** arm64/x86_64 native libraries passed 16 KB ELF alignment checks; all four ABIs are included.
- An isolated Android 16 emulator (API 36, SDK image 36.1, 16 KB pages) was upgraded from its earlier test APK using `install -r` after package/signature verification. Its data was preserved. Native media tests passed **64 browse**, **85 second-page playback**, and **80 car-to-phone** assertions. These include real stream progress/duration, seeking, pause/resume, next/previous, Recent selection, and opening the actual phone Activity without replacing the car queue or restarting its playback.
- The normal phone path Home → Audio → By-Book → Audio Books → Ananda Vrindavan Campu → second-track Play opened Vrindavan 01-02, Track 2 of 53, duration 14:10. UI pause/resume passed after waiting for rendered control state; native positions advanced across backgrounding and foreground return with the same track and queue. The initial rapid scripted toggle was not counted as a pass. No AndroidRuntime/ReactNativeJS errors were captured in the final check. Emulator audio was disabled, so these are playback-state/stream-progress checks, not a listening test.
- Jeff reported successful real-vehicle testing and requested publication. The earlier actual Pixel 3a / Android Auto DHU checks are recorded in ANDROID_AUTO.md. The individual Ranger cases were not independently observed in this publishing session.

Google Play showed no blocking validation errors or loss of supported devices. Two nonblocking warnings remain: per-device download size **47.9 MB**, **13.3 MB** larger than build 42; and no deobfuscation file, because this build does not obfuscate Java/Kotlin code. Native debug symbols are attached.

The existing EAS remote key signed the build. Automatic approval review rejected a local key download before execution; the remote-signing path completed without downloading private signing material or changing credentials. The physical phone's Play app/data and the separate test app were not replaced or cleared during this publishing session.

Detailed evidence is under the ignored `artifacts/android-auto/release-43/` directory, including `play-release-receipt.json`, `production-artifact-verification.json`, `production-manifest.xml`, native result files, phone UI screenshots, and `phone-playback-verification.json`. Google approval and completion of its automatic checks remain external dependencies; do not describe the public update as live until Play confirms that status.
