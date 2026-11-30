const { createRunOncePlugin, withMainApplication } = require('@expo/config-plugins');

const HERMES_OVERRIDE =
  'override val isHermesEnabled: Boolean = BuildConfig.IS_HERMES_ENABLED';

const withHermesEnabled = (config) => {
  return withMainApplication(config, (config) => {
    let contents = config.modResults.contents;

    if (!contents.includes(HERMES_OVERRIDE)) {
      contents = contents.replace(
        /override val isNewArchEnabled: Boolean = BuildConfig\.IS_NEW_ARCHITECTURE_ENABLED/,
        `override val isNewArchEnabled: Boolean = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED\n          ${HERMES_OVERRIDE}`
      );
    }

    // RN 0.79 does not generate ReactNativeApplicationEntryPoint. Keep the 0.79
    // SoLoader + DefaultNewArchitectureEntryPoint.load() startup path.
    if (contents.includes('ReactNativeApplicationEntryPoint.loadReactNative')) {
      contents = contents.replace(
        /import com\.facebook\.react\.ReactNativeApplicationEntryPoint\.loadReactNative\n/,
        `import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.load\nimport com.facebook.react.soloader.OpenSourceMergedSoMapping\nimport com.facebook.soloader.SoLoader\n`
      );
      contents = contents.replace(
        /loadReactNative\(this\)/,
        `SoLoader.init(this, OpenSourceMergedSoMapping)\n    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {\n      load()\n    }`
      );
    }

    config.modResults.contents = contents;
    return config;
  });
};

module.exports = createRunOncePlugin(withHermesEnabled, 'with-hermes-enabled', '1.0.0');
