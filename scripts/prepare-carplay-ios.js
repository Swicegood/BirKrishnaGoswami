// Run after pod install when building this Expo SDK 53 project with Xcode 27.
// fmt 11.0.2 otherwise overwrites the FMT_USE_CONSTEVAL build flag.
const fs = require('fs');
const path = require('path');
const header = path.join(__dirname, '../ios/Pods/fmt/include/fmt/base.h');
let source = fs.readFileSync(header, 'utf8');
const start = '// Detect consteval, C++20 constexpr extensions and std::is_constant_evaluated.';
const end = '#if FMT_USE_CONSTEVAL\n#  define FMT_CONSTEVAL consteval';
if (!source.includes('#ifndef FMT_USE_CONSTEVAL\n' + start)) {
  if (!source.includes(start) || !source.includes(end)) {
    throw new Error('Unexpected fmt header; check whether this compatibility workaround is still necessary.');
  }
  source = source.replace(start, '#ifndef FMT_USE_CONSTEVAL\n' + start)
    .replace(end, '#endif // external FMT_USE_CONSTEVAL override\n' + end);
  fs.chmodSync(header, fs.statSync(header).mode | 0o200);
  fs.writeFileSync(header, source);
}
console.log('Local generated fmt header accepts the build flag override.');
