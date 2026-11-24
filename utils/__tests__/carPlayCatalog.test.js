import { buildCarPlayCatalog, catalogTracks, CARPLAY_PAGE_SIZE } from '../carPlayCatalog';
import filenames from './fixtures/anandaVrindavanCampu.json';

const base = 'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_A_to_C/His_Holiness_Bir_Krishna_Goswami/';
const leaves = items => items.flatMap(item => item.url ? [item] : leaves(item.children || []));
function inspect(items, depth = 1) {
  expect(items.length).toBeLessThanOrEqual(CARPLAY_PAGE_SIZE);
  expect(depth).toBeLessThanOrEqual(4);
  items.forEach(item => { if (item.children) inspect(item.children, depth + 1); });
}

it('makes the last track beyond native list limits reachable with the exact playback URL', () => {
  const urls = Array.from({ length: 12345 }, (_, i) => `${base}Various/Series_${i % 150}/Track_${i}.mp3`);
  const tree = buildCarPlayCatalog(urls);
  tree.forEach(category => {
    inspect(category.items);
    expect(new Set(leaves(category.items).map(item => item.url))).toEqual(new Set(urls));
  });
  expect(leaves(tree[1].items).at(-1).mediaId).toBe(urls.at(-1));
});

it('keeps renamed folders separate, decodes titles once and streams original URLs', () => {
  const urls = [`${base}Various/One/A%20%26%20B.mp3?token=abc`, `${base}Various/Two/A.mp3`];
  const renamed = `${base}Audio_Books/New_Book/Friendly_Title.mp3`;
  const tree = buildCarPlayCatalog([...urls, urls[0], '# comment', 'https://example.com/error.html'], [urls[0], renamed]);
  const first = leaves(tree[0].items).find(item => item.url === urls[0]);
  expect(first.title).toBe('Friendly Title');
  expect(first.url).toBe(urls[0]);
  expect(first.extras.folder).toBe('Audio Books / New Book');
  expect(leaves(tree[0].items)).toHaveLength(2);
  expect(catalogTracks([urls[0]])[0].item.title).toBe('A & B');
});

it('retains the corrected book chapter/part order', () => {
  const urls = filenames.map(name => `${base}Audio_Books/Ananda_Vrindavan_Campu/${name}`);
  const items = leaves(buildCarPlayCatalog(urls)[0].items);
  expect(items[0].url).toContain('Prayers_01-01.mp3');
  expect(items[1].url).toContain('Vrindavan_01-02.mp3');
  expect(items).toHaveLength(53);
});
