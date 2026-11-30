Bir Krishna Goswami — internal TestFlight upload 1.6.1 (44)

Latest outcome (2026-11-23): Jeff reports that the update works on a real iPhone Duo: “Not perfect, but it works.” This confirms a successful physical-device test as reported by Jeff. The remaining imperfections have not been described. The exact installed build and iOS version were not independently inspected; this feedback concerns the active 1.6.1 (44) update in this conversation. Detailed audio/background playback, interruptions, push, fold and navigation cases remain subject to their individual checklist results.

The upload was independently verified in Transporter: UPLOAD SUCCEEDED with no errors. Jeff completed Deliver after a computer-control handoff. The delivered card and log identify Bir Krishna Goswami, app 6483929882, version 1.6.1 (44), provider Jeff Swicegood, delivered November 23 at 1:07 PM. Delivery UUID: 308c8ac0-3787-412e-b647-c1b44263aa1f. The log records 32,211,971 bytes transferred in 8.649 seconds, completed at 2026-11-23 13:07:59.669 in Transporter's local log.

The last independently observed Apple status was Processing. Jeff's subsequent successful physical-device test supersedes processing as an installation blocker for him. App Store Connect status, exact installed build and availability to every existing internal tester were not rechecked. No delivery retry is needed.

The physical iPhoneOS Release archive and signed IPA exported successfully. Strict code-signature verification passed from a clean temporary extraction. The package is arm64, version 1.6.1 build 44, bundle com.isckon.birkrishnagoswami, team VVJY9GX35J, minimum iOS 16.0. Export used testFlightInternalTestingOnly=true and preserved the version/build number. The transferred byte count matches the verified IPA.

The existing Expo-managed distribution certificate and App Store profile were reused. No remote certificate/profile was created or changed. Task-created private credential files and the temporary signing keychain were removed after export; existing user keychains and the signed IPA were preserved.

Before delivery, the uncertain earlier card click was reconciled: Transporter displayed build 44 as Active with Deliver available, and refreshed authenticated App Store Connect Build Uploads (All Statuses) showed no build 44. The existing internal group has four testers and already includes Jeff; its group/tester settings were not changed. Internal group UUID: 1b7335a8-bb50-4c5c-894b-3290c1fc251c. An external group has the same display name.

Scope remains internal TestFlight only. Jeff's functional test report is not authorization for App Store review, public release, external testing or new invitations. No such actions or website changes were performed.

Signed IPA: verification/ios-internal-testflight44/BirKrishnaGoswami.ipa
SHA-256: fba8c3d6f37f99105a3c139d0c771d13929087098930726a17a2472df64b1cfd
Physical-device feedback: verification/physical-duo-user-feedback44.json
Receipt: verification/transporter-delivery44-receipt.json
Verification: verification/ipa-build44-verification.json
Current status: verification/internal-testflight-44-upload-status.json
Private-signing cleanup: verification/signing-private-cleanup44.json

Distribution follow-up (2026-11-23): Jeff subsequently authorized an App Store eligible re-export and upload. The same archive was exported as 1.6.1 (45), with the internal-only marker removed. Xcode upload succeeded, and build 45 is enabled in the refreshed App Store version1.6.1 Add Build picker while build44 remains disabled. This supersedes the internal-only scope for build45’s upload; build44 remains internal only. No release draft selection, review submission or release was performed. See DUO_UPDATE.md and verification/app-store-eligible-45-status.json.
