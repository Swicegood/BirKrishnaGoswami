const fs = require('fs');
const path = require('path');
const { withAndroidManifest, withMainApplication, withDangerousMod, withGradleProperties } = require('@expo/config-plugins');

module.exports = function withAndroidAuto(config) {
  config = withAndroidManifest(config, mod => {
    const application = mod.modResults.manifest.application[0];
    const metadata = application['meta-data'] || [];
    application['meta-data'] = metadata.filter(entry => entry.$['android:name'] !== 'com.google.android.gms.car.application');
    application['meta-data'].push({ $: {
      'android:name': 'com.google.android.gms.car.application',
      'android:resource': '@xml/automotive_app_desc',
    }});
    return mod;
  });
  config = withGradleProperties(config, mod => {
    // Release lint/codegen exceeds Expo's default 512 MB metaspace on this app.
    const memory = mod.modResults.find(entry => entry.type === 'property' && entry.key === 'org.gradle.jvmargs');
    if (memory) memory.value = memory.value.replace('-XX:MaxMetaspaceSize=512m', '-XX:MaxMetaspaceSize=1g');
    return mod;
  });
  config = withMainApplication(config, mod => {
    if (mod.modResults.language !== 'kt') throw new Error('Android Auto requires the Kotlin MainApplication');
    if (!mod.modResults.contents.includes('BkgAutoCatalog.initialize(this)')) {
      mod.modResults.contents = mod.modResults.contents.replace('super.onCreate()',
        'super.onCreate()\n    BkgAutoCatalog.initialize(this)');
      if (!mod.modResults.contents.includes('BkgAutoCatalog.initialize(this)')) {
        throw new Error('Could not initialize Android Auto before service startup');
      }
    }
    return mod;
  });
  return withDangerousMod(config, ['android', async mod => {
    const root = mod.modRequest.projectRoot;
    const main = path.join(mod.modRequest.platformProjectRoot, 'app/src/main');
    const write = (relative, contents) => {
      const destination = path.join(main, relative);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, contents);
    };
    write('res/xml/automotive_app_desc.xml', '<?xml version="1.0" encoding="utf-8"?>\n<automotiveApp><uses name="media" /></automotiveApp>\n');
    write('res/raw/bkg_audio_catalog.json', fs.readFileSync(path.join(root, 'assets/android-auto/catalog.json')));
    write('java/com/iskcon/birkrishnagoswami/BkgAutoCatalog.kt', fs.readFileSync(path.join(root, 'plugins/native/BkgAutoCatalog.kt')));
    return mod;
  }]);
};
