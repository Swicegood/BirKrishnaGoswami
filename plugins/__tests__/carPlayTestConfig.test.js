const configure = require('../../app.config');
const { testInfo, testEntitlements } = require('../withIosCarPlayTest');
const baseline = require('../../app.json').expo;
const previous = process.env.BKG_CARPLAY_TEST;
afterEach(() => {
  if (previous === undefined) delete process.env.BKG_CARPLAY_TEST;
  else process.env.BKG_CARPLAY_TEST = previous;
});

it('keeps the default app config identical and rejects a mistyped test switch', () => {
  delete process.env.BKG_CARPLAY_TEST;
  expect(configure({ config: baseline })).toBe(baseline);
  process.env.BKG_CARPLAY_TEST = 'true';
  expect(() => configure({ config: baseline })).toThrow('must be 1 or unset');
});

it('separates the test app identity, URL handler, push behavior, and keychain access', () => {
  process.env.BKG_CARPLAY_TEST = '1';
  const original = JSON.parse(JSON.stringify(baseline));
  const config = configure({ config: baseline });
  expect(config.ios.bundleIdentifier).toBe('com.isckon.birkrishnagoswami.carplaytest');
  expect(config.ios.buildNumber).toBe('1');
  expect(config.extra.carPlayTest).toBe(true);
  expect(config.extra.eas).toBeUndefined();
  expect(config.plugins.at(-1)).toBe('./plugins/withIosCarPlayTest');
  const info = testInfo({ UIBackgroundModes: ['audio'], CFBundleURLTypes: [{ CFBundleURLSchemes: ['myapp'] }] });
  expect(info.CFBundleURLTypes).toEqual([{ CFBundleURLSchemes: ['bkgcarplaytest'] }]);
  expect(info.UIBackgroundModes).toEqual(['audio']);
  expect(info.FirebaseMessagingAutoInitEnabled).toBe(false);
  const entitlements = testEntitlements({ 'aps-environment': 'production', 'com.apple.security.application-groups': ['group.production'] });
  expect(entitlements['com.apple.developer.carplay-audio']).toBe(true);
  expect(entitlements['aps-environment']).toBeUndefined();
  expect(entitlements['com.apple.security.application-groups']).toBeUndefined();
  expect(entitlements['keychain-access-groups']).toEqual(['$(AppIdentifierPrefix)com.isckon.birkrishnagoswami.carplaytest']);
  expect(testInfo(info)).toEqual(info);
  expect(testEntitlements(entitlements)).toEqual(entitlements);
  expect(baseline.ios.bundleIdentifier).toBe('com.isckon.birkrishnagoswami');
  expect(baseline).toEqual(original);
  expect(baseline.extra.carPlayTest).toBeUndefined();
});
