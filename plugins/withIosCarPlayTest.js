const { createRunOncePlugin, withInfoPlist, withEntitlementsPlist } = require('@expo/config-plugins');
const bundleId = 'com.isckon.birkrishnagoswami.carplaytest';

function testInfo(info) {
  return {
    ...info,
    CFBundleDisplayName: 'BKG CarPlay Test',
    CFBundleURLTypes: [{ CFBundleURLSchemes: ['bkgcarplaytest'] }],
    FirebaseMessagingAutoInitEnabled: false,
    FirebaseAppDelegateProxyEnabled: false,
    FirebaseDataCollectionDefaultEnabled: false,
  };
}

function testEntitlements(entitlements) {
  const result = { ...entitlements,
    'com.apple.developer.carplay-audio': true,
    'keychain-access-groups': [`$(AppIdentifierPrefix)${bundleId}`],
  };
  delete result['aps-environment'];
  delete result['com.apple.security.application-groups'];
  return result;
}

module.exports = createRunOncePlugin(config => {
  if (config.extra?.carPlayTest !== true || config.ios?.bundleIdentifier !== bundleId) {
    throw new Error('The CarPlay test plugin requires the separate test app identifier.');
  }
  config = withInfoPlist(config, value => {
    value.modResults = testInfo(value.modResults);
    return value;
  });
  return withEntitlementsPlist(config, value => {
    value.modResults = testEntitlements(value.modResults);
    return value;
  });
}, 'with-ios-carplay-test', '1.0.0');
module.exports.testInfo = testInfo;
module.exports.testEntitlements = testEntitlements;
