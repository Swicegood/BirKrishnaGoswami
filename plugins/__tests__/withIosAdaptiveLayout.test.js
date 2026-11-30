const fs = require('fs');
const path = require('path');
const { addSceneSupport } = require('../withIosSceneDelegate');
const { addAdaptiveLayout } = require('../withIosAdaptiveLayout');

it('installs one state-preserving viewport after scene startup and is idempotent', () => {
  const template = fs.readFileSync(path.join(__dirname, 'fixtures/AppDelegate.swift'), 'utf8');
  const updated = addAdaptiveLayout(addSceneSupport(template));
  expect(updated).toContain('if #available(iOS 27.1, *), let content = window.rootViewController');
  expect(updated).toContain('reservedRegions(kind: .division)');
  expect(updated).toContain('reservedRegions(kind: .occlusion)');
  expect(updated).toContain('override func updateConstraints()');
  expect(updated.match(/factory\.startReactNative\(/g)).toHaveLength(1);
  expect(addAdaptiveLayout(updated)).toBe(updated);
});

it('rejects a missing scene lifecycle rather than silently skipping fold support', () => {
  expect(() => addAdaptiveLayout('class AppDelegate {}')).toThrow('requires withIosSceneDelegate');
});
