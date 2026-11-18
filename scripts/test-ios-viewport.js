#!/usr/bin/env node
// Runs the actual Swift geometry helper against known folded and occluded frames.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'bkg-viewport-test-'));
const source = fs.readFileSync(path.join(__dirname, '../plugins/native/AdaptiveViewport.swift'), 'utf8')
  .split('@available')[0].replace('import UIKit', 'import Foundation\nimport CoreGraphics');
const cases = `
let bounds = CGRect(x: 0, y: 0, width: 1000, height: 700)
assert(bkgAvailableFrame(in: bounds, avoiding: []) == bounds)
assert(bkgAvailableFrame(in: bounds, avoiding: [CGRect(x: 490, y: 0, width: 20, height: 700)]) == CGRect(x: 0, y: 0, width: 490, height: 700))
assert(bkgAvailableFrame(in: bounds, avoiding: [CGRect(x: 0, y: 340, width: 1000, height: 20)]) == CGRect(x: 0, y: 0, width: 1000, height: 340))
assert(bkgAvailableFrame(in: bounds, avoiding: [CGRect(x: 1100, y: 0, width: 20, height: 700)]) == bounds)
let regions = [CGRect(x: 490, y: 0, width: 20, height: 700), CGRect(x: 0, y: 0, width: 40, height: 40)]
let frame = bkgAvailableFrame(in: bounds, avoiding: regions)
assert(frame.width > 0 && frame.height > 0 && bounds.contains(frame))
for region in regions { assert(frame.intersection(region).isEmpty || frame.intersection(region).isNull) }
print("5 adaptive viewport geometry cases passed")
`;
try {
  const file = path.join(directory, 'main.swift');
  fs.writeFileSync(file, source + cases);
  const result = spawnSync('xcrun', ['swift', '-module-cache-path', path.join(directory, 'cache'), file], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} finally {
  fs.rmSync(directory, { recursive: true, force: true });
}
