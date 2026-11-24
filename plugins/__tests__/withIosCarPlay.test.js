const fs = require('fs');
const path = require('path');
const { addSceneSupport, addSceneManifest } = require('../withIosSceneDelegate');
const { addAdaptiveLayout } = require('../withIosAdaptiveLayout');
const { addCarPlaySupport, addCarPlayManifest } = require('../withIosCarPlay');
const template = fs.readFileSync(path.join(__dirname, 'fixtures/AppDelegate.swift'), 'utf8');

it('uses a single RN host for phone-first and CarPlay-first connections and survives prebuild reruns', () => {
  const source = addCarPlaySupport(addAdaptiveLayout(addSceneSupport(template)));
  expect(source.match(/factory\.startReactNative\(/g)).toHaveLength(1);
  expect(source).toContain('BKGReactNativeHost.shared.start(in: nil)');
  expect(source).toContain('if content == nil');
  expect(source).toContain('override func makeKeyAndVisible() {}');
  expect(source).toContain('window.rootViewController = BKGAdaptiveViewportController');
  expect(source).toContain('RNTPCarPlaySceneDelegate');
  expect(addCarPlaySupport(addAdaptiveLayout(addSceneSupport(source)))).toBe(source);
});

it('registers independent phone and car scenes and preserves background audio and links', () => {
  const info = addCarPlayManifest(addSceneManifest({ UIBackgroundModes: ['audio', 'fetch'], CFBundleURLTypes: ['links'] }));
  const manifest = info.UIApplicationSceneManifest;
  expect(manifest.UIApplicationSupportsMultipleScenes).toBe(true);
  expect(manifest.UISceneConfigurations.UIWindowSceneSessionRoleApplication[0].UISceneDelegateClassName).toContain('BKGSceneDelegate');
  expect(manifest.UISceneConfigurations.CPTemplateApplicationSceneSessionRoleApplication[0].UISceneDelegateClassName).toContain('BKGCarPlaySceneDelegate');
  expect(info.UIBackgroundModes).toEqual(['audio', 'fetch']);
  expect(info.CFBundleURLTypes).toEqual(['links']);
  expect(addCarPlayManifest(info)).toEqual(info);
});
