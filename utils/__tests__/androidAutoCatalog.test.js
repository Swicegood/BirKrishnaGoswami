const { buildAndroidAutoCatalog, PAGE_SIZE } = require('../androidAutoCatalog');
const prefix = 'https://audio.example/His_Holiness_Bir_Krishna_Goswami/';
const flatten = items => items.flatMap(item => item.url ? [item] : flatten(item.children || item.items || []));

test('every unique stream is browsable, pages never drop tracks or change URLs', () => {
  const files = Array.from({ length: PAGE_SIZE * 2 + 3 }, (_, i) => `${prefix}Book/Canto/Track_${i}.mp3`);
  const tree = buildAndroidAutoCatalog([...files, files[0], 'https://example.org/not-a-track.html']);
  const library = flatten(tree[1].items);
  expect(library).toHaveLength(files.length);
  expect(new Set(library.map(i => i.url))).toEqual(new Set(files));
  expect(tree[1].items[0].children).toHaveLength(3);
  tree[1].items[0].children.forEach(page => expect(page.children.length).toBeLessThanOrEqual(PAGE_SIZE));
});

test('display renames preserve real playback URLs and stable category-specific media IDs', () => {
  const real = `${prefix}Bhajans/Old.mp3`;
  const alias = `${prefix}Music/New_Title.mp3`;
  const tree = buildAndroidAutoCatalog([real], [real, alias]);
  expect(tree[1].items[0].title).toBe('Music');
  const item = flatten(tree[1].items)[0];
  expect(item).toMatchObject({ title: 'New Title', url: real });
  expect(item.mediaId).not.toBe(tree[0].items[0].mediaId);
  expect(flatten(buildAndroidAutoCatalog([real])[1].items)[0].mediaId).toBe(item.mediaId);
});

test('natural order, malformed escapes, whitespace and missing renames remain usable', () => {
  const files = ['Track_10', 'Track_2', 'Bad%ZZ'].map(n => ` ${prefix}Book/${n}.mp3 `);
  const library = flatten(buildAndroidAutoCatalog(files)[1].items);
  expect(library.map(i => i.title)).toEqual(['Bad%ZZ', 'Track 2', 'Track 10']);
  expect(library.every(i => !i.url.startsWith(' '))).toBe(true);
});

test('empty or failed responses cannot replace a working native catalog', () => {
  expect(() => buildAndroidAutoCatalog()).toThrow();
  expect(() => buildAndroidAutoCatalog([])).toThrow();
  expect(() => buildAndroidAutoCatalog(['error page'])).toThrow();
});

test('bundled cold-start catalog contains the complete snapshot and unique resolvable IDs', () => {
  const { categories } = require('../../assets/android-auto/catalog.json');
  const library = flatten(categories[1].items);
  expect(library).toHaveLength(3952);
  const all = categories.flatMap(c => flatten(c.items));
  expect(new Set(all.map(i => i.mediaId)).size).toBe(all.length);
  expect(categories[0].items).toHaveLength(40);
});


test('Ananda Vrindavan Campu follows chapter/part suffixes like the corrected phone catalog', () => {
  const files = ['Govardhan_01-05', 'Nandisvara_01-06', 'Prayers_01-01'].map(name =>
    `${prefix}Audio_Books/Ananda_Vrindavan_Campu/01_-_BKG_${name}.mp3`);
  expect(flatten(buildAndroidAutoCatalog(files)[1].items).map(i => i.url)).toEqual([files[2], files[0], files[1]]);
});
