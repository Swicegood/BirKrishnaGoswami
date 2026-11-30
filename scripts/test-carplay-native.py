#!/usr/bin/env python3
"""Run real CarPlay list handlers and AVPlayer in a dedicated iOS simulator.
Only the vehicle transport, RN factory, and remote audio source are simulated.
"""
import argparse, json, plistlib, shutil, subprocess, tempfile, wave
from pathlib import Path

args = argparse.ArgumentParser()
args.add_argument('--device', required=True, help='Dedicated booted simulator UDID')
args.add_argument('--player', default='node_modules/@rntp/player')
options = args.parse_args()
root = Path(__file__).resolve().parents[1]
output = root / 'verification/carplay-native-harness'
staging = Path(tempfile.mkdtemp(prefix='bkg-carplay-native-'))
app = staging / 'BKGCarPlayNativeTests.app'
app.mkdir(parents=True, exist_ok=True)
player = (root / options.player).resolve()
sdk = Path(subprocess.check_output(['xcrun', '--sdk', 'iphonesimulator', '--show-sdk-path'], text=True).strip())
target = 'arm64-apple-ios16.0-simulator'
identifier = 'com.isckon.bkg.carplay-native-tests'
fixture = r"""
const fs=require('fs'),ts=require('typescript');
require.extensions['.ts']=(m,p)=>m._compile(ts.transpileModule(fs.readFileSync(p,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,p);
const {buildCarPlayCatalog}=require('./utils/carPlayCatalog.ts');
const urls=Array.from({length:501},(_,i)=>`https://example.com/Audio_Books/Test/Track_${i}.mp3`);
fs.writeFileSync(process.argv[1],JSON.stringify(buildCarPlayCatalog(urls)));
"""
subprocess.run(['node', '-e', fixture, str(app / 'catalog.json')], cwd=root, check=True)
with wave.open(str(app / 'sample.wav'), 'wb') as sound:
    sound.setnchannels(1); sound.setsampwidth(2); sound.setframerate(8000)
    sound.writeframes(bytes(8000 * 2 * 60))
(app / 'Info.plist').write_bytes(plistlib.dumps({
    'CFBundleIdentifier': identifier, 'CFBundleExecutable': 'BKGCarPlayNativeTests',
    'CFBundleName': 'CarPlay Native Tests', 'CFBundlePackageType': 'APPL',
    'CFBundleVersion': '1', 'CFBundleShortVersionString': '1.0',
    'MinimumOSVersion': '16.0', 'UIDeviceFamily': [1],
    'LSRequiresIPhoneOS': True, 'UIBackgroundModes': ['audio'],
    'UILaunchScreen': {},
}))
boundary = root / 'scripts/carplay-tests'
with (output / 'compile.log').open('w') as log:
    subprocess.run(['xcrun', 'clang', '-target', target, '-isysroot', str(sdk), '-fobjc-arc',
        '-c', str(boundary / 'VehicleBoundary.m'), '-o', str(output / 'VehicleBoundary.o')],
        stdout=log, stderr=log, check=True)
    sources = sorted((player / 'ios/player').glob('*.swift')) + [
        player / 'ios/models/MediaItem.swift', player / 'ios/models/MediaURL.swift',
        player / 'ios/CarPlay/BrowseTreeStore.swift', player / 'ios/CarPlay/RNTPCarPlaySceneDelegate.swift',
        root / 'plugins/native/CarPlay.swift', boundary / 'NativeEntry.swift',
    ]
    subprocess.run(['xcrun', 'swiftc', '-parse-as-library', '-target', target, '-sdk', str(sdk),
        '-module-name', 'BKGCarPlayNativeTests', '-import-objc-header', str(boundary / 'VehicleBoundary.h'),
        *map(str, sources), str(output / 'VehicleBoundary.o'), '-o', str(app / 'BKGCarPlayNativeTests')],
        stdout=log, stderr=log, check=True)
subprocess.run(['codesign', '--force', '--sign', '-', str(app)], check=True, capture_output=True)
subprocess.run(['xcrun', 'simctl', 'terminate', options.device, identifier], capture_output=True)
subprocess.run(['xcrun', 'simctl', 'install', options.device, str(app)], check=True)
container = Path(subprocess.check_output(['xcrun', 'simctl', 'get_app_container', options.device, identifier, 'data'], text=True).strip())
result_path = container / 'Documents/carplay-native-result.json'
# A crash or failed launch must never reuse a prior successful test result.
result_path.unlink(missing_ok=True)
(container / 'Documents/carplay-native-trace.txt').unlink(missing_ok=True)
try:
    run = subprocess.run(['xcrun', 'simctl', 'launch', '--console', options.device, identifier],
        text=True, capture_output=True, timeout=45)
    (output / 'run.log').write_text(run.stdout + run.stderr)
except subprocess.TimeoutExpired as error:
    raw = (error.stdout or b'') + (error.stderr or b'')
    (output / 'run.log').write_bytes(raw if isinstance(raw, bytes) else raw.encode())
    subprocess.run(['xcrun', 'simctl', 'terminate', options.device, identifier], capture_output=True)
if not result_path.exists():
    raise RuntimeError('Native app did not produce a result; inspect ' + str(output / 'run.log'))
shutil.copy2(result_path, root / 'verification/carplay-native-result.json')
result = json.loads(result_path.read_text())
print(json.dumps(result, indent=2))
shutil.rmtree(staging)
if not result['passed']:
    raise SystemExit(1)
