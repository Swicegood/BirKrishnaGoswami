// Read only public catalog sources. Does not build, upload, or publish the app.
const fs = require('fs');
const path = require('path');
const { buildAndroidAutoCatalog } = require('../utils/androidAutoCatalog');
const base = 'https://firestore.googleapis.com/v1/projects/birkrishnagoswami-b7360/databases/(default)/documents/files-urls/';
async function loadList(document) {
  const metadata = await fetch(base + document);
  if (!metadata.ok) throw new Error(`Catalog metadata HTTP ${metadata.status}`);
  const url = (await metadata.json()).fields.url.stringValue;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`);
  return (await response.text()).split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('#'));
}
async function main() {
  const [files, renames] = await Promise.all([loadList('audioFilesList'), loadList('renamesList')]);
  const categories = buildAndroidAutoCatalog(files, renames);
  fs.writeFileSync(path.join(__dirname, '../assets/android-auto/catalog.json'), JSON.stringify({ categories }));
  console.log(`Bundled Android Auto catalog: ${files.length} tracks, ${categories[1].items.length} folders`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
