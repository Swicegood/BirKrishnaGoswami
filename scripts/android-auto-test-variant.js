#!/usr/bin/env node
// Build a side-by-side device-test APK. No install, upload, or store submission.
// Only ignored/generated Android files are temporarily changed and restored.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const root = path.join(__dirname, '..');
const appId = require('../app.json').expo.android.package;
const testId = `${appId}.androidautotest`;
const app = path.join(root, 'android/app');
const files = ['build.gradle', 'google-services.json', 'src/main/AndroidManifest.xml', 'src/main/res/values/strings.xml'];
const originals = new Map(files.map(name => [name, fs.readFileSync(path.join(app, name), 'utf8')]));
function write(name, text) { fs.writeFileSync(path.join(app, name), text); }
function replaceExactlyOnce(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`Expected exactly one ${from}`);
  return text.replace(from, to);
}
try {
  write('build.gradle', replaceExactlyOnce(originals.get('build.gradle'), `applicationId '${appId}'`, `applicationId '${testId}'`));
  const google = JSON.parse(originals.get('google-services.json'));
  const client = google.client.find(c => c.client_info.android_client_info.package_name === appId);
  if (!client) throw new Error('Missing local Firebase client configuration');
  const testClient = JSON.parse(JSON.stringify(client));
  testClient.client_info.android_client_info.package_name = testId;
  google.client = google.client.filter(c => c.client_info.android_client_info.package_name !== testId);
  google.client.push(testClient);
  write('google-services.json', JSON.stringify(google, null, 2));
  let manifest = originals.get('src/main/AndroidManifest.xml');
  manifest = replaceExactlyOnce(manifest, 'android:name=".MainApplication"', `android:name="${appId}.MainApplication"`);
  manifest = replaceExactlyOnce(manifest, 'android:name=".MainActivity"', `android:name="${appId}.MainActivity"`);
  manifest = manifest.replace('android:scheme="myapp"', 'android:scheme="bkgautotest"')
    .replace('android:scheme="exp+bir-krishna-goswami"', 'android:scheme="exp+bir-krishna-goswami-auto-test"');
  write('src/main/AndroidManifest.xml', manifest);
  write('src/main/res/values/strings.xml', originals.get('src/main/res/values/strings.xml')
    .replace(/(<string name="app_name">)[^<]+/, '$1BKG Auto Test'));
  const build = spawnSync('./gradlew', [':app:assembleRelease', ':app:assembleReleaseAndroidTest',
    '-PreactNativeArchitectures=arm64-v8a', '-Dorg.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g',
    '--max-workers=2', '--console=plain'], { cwd: path.join(root, 'android'), stdio: 'inherit', env: process.env });
  if (build.status !== 0) throw new Error(`Local Gradle build failed: ${build.status}`);
  const out = path.join(root, 'artifacts/android-auto');
  fs.mkdirSync(out, { recursive: true });
  fs.copyFileSync(path.join(app, 'build/outputs/apk/release/app-release.apk'), path.join(out, 'BKG-Android-Auto-Test-arm64.apk'));
  fs.copyFileSync(path.join(app, 'build/outputs/apk/androidTest/release/app-release-androidTest.apk'), path.join(out, 'BKG-Android-Auto-Test-instrumentation.apk'));
  console.log(`Built BKG Auto Test (${testId}); the installed production app is untouched.`);
} finally {
  for (const [name, text] of originals) write(name, text);
  console.log('Restored generated Android configuration.');
}
