// Run after expo prebuild. Adds only an instrumentation APK, never production code.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const gradle = path.join(root, 'android/app/build.gradle');
let source = fs.readFileSync(gradle, 'utf8');
if (!source.includes('testBuildType "release"')) source = source.replace('android {', 'android {\n    testBuildType "release"');
if (!source.includes('BkgAutoInstrumentation"')) source = source.replace('defaultConfig {',
  'defaultConfig {\n        testInstrumentationRunner "com.iskcon.birkrishnagoswami.BkgAutoInstrumentation"');
fs.writeFileSync(gradle, source);
const destination = path.join(root, 'android/app/src/androidTest/java/com/iskcon/birkrishnagoswami');
fs.mkdirSync(destination, { recursive: true });
fs.copyFileSync(path.join(root, 'tests/androidAuto/BkgAutoInstrumentation.java'), path.join(destination, 'BkgAutoInstrumentation.java'));
