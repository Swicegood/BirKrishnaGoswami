const fs = require('fs');
const ts = require('typescript');
// Compile only these pure TS utilities; preserve Set iteration in modern JS.
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(
  fs.readFileSync(filename, 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } },
).outputText, filename);
const { buildCarPlayCatalog } = require('../utils/carPlayCatalog.ts');
const lines = filename => fs.readFileSync(filename, 'utf8').split('\n')
  .map(line => line.trim()).filter(line => line && !line.startsWith('#'));
if (!process.argv[2]) throw new Error('Usage: node scripts/test-carplay-catalog.js <feed.txt> [renames.txt]');
const files = lines(process.argv[2]);
const aliases = process.argv[3] ? lines(process.argv[3]) : [];
const categories = buildCarPlayCatalog(files, aliases);
let maxDepth = 0, maxRows = 0;
function visit(items, depth) {
  maxDepth = Math.max(maxDepth, depth); maxRows = Math.max(maxRows, items.length);
  return items.flatMap(item => item.url ? [item] : visit(item.children || [], depth + 1));
}
const tabs = categories.map(category => {
  const tracks = visit(category.items, 1);
  const actual = new Set(tracks.map(item => item.url));
  if (actual.size !== new Set(files).size || files.some(url => !actual.has(url))) {
    throw new Error('A catalog track became unreachable in ' + category.title);
  }
  return { title: category.title, tracks: tracks.length };
});
if (!tabs.length || maxDepth > 4 || maxRows > 100) throw new Error('Invalid CarPlay tree limits');
console.log(JSON.stringify({ inputFiles: files.length, aliasPairs: aliases.length / 2, maxDepth, maxRows, tabs }, null, 2));
