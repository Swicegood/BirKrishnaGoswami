// Pure catalog construction, shared by the bundled seed and launch-time refresh.
// Keep the real stream URL even when the phone catalog assigns a display alias.
const PAGE_SIZE = 60;
const ROOT = 'His_Holiness_Bir_Krishna_Goswami/';

function label(value) {
  try { value = decodeURIComponent(value); } catch (_) { /* keep malformed names readable */ }
  return value.replace(/\.mp3$/i, '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
}

function audioUrl(value) {
  return typeof value === 'string' && /^https:\/\/.+\.mp3(?:\?.*)?$/i.test(value.trim());
}

function compareTracks(a, b) {
  // This book repeats the leading chapter number; its suffix gives chapter/part order.
  // Match the existing phone correction without modifying the phone catalog.
  const sequence = url => url.match(/\/Ananda_Vrindavan_Campu\/[^/]+_(\d+)(?:-(\d+))?\.mp3$/i);
  const first = sequence(a.url);
  const second = sequence(b.url);
  if (first && second) {
    const difference = Number(first[1]) - Number(second[1]) || Number(first[2] || 0) - Number(second[2] || 0);
    if (difference) return difference;
  }
  return a.title.localeCompare(b.title, 'en', { numeric: true });
}

function buildAndroidAutoCatalog(files, renamesList = []) {
  if (!Array.isArray(files)) throw new Error('Audio catalog is unavailable');
  const renames = Array.isArray(renamesList)
    ? renamesList.map(x => x.trim()).filter(x => x && !x.startsWith('#')) : [];
  const aliases = new Map();
  if (renames.length % 2 === 0) {
    const half = renames.length / 2;
    for (let i = 0; i < half; i++) {
      aliases.set(renames[i].replace(/,$/, ''), renames[i + half].replace(/,$/, ''));
    }
  }
  const groups = new Map();
  const unique = [...new Set(files.filter(audioUrl).map(x => x.trim()))];
  const records = unique.map(url => {
    const displayUrl = aliases.get(url) || url;
    const path = displayUrl.includes(ROOT) ? displayUrl.split(ROOT)[1] : displayUrl.split('/').slice(3).join('/');
    const parts = path.split('?')[0].split('/').filter(Boolean);
    const folder = parts.slice(0, -1).map(label).join(' / ') || 'Other audio';
    const title = label(parts[parts.length - 1] || 'Audio');
    const date = title.match(/\b(\d{4}-\d{2}-\d{2})\b/)?.[1] || '';
    const record = { url, title, folder, date };
    if (!groups.has(folder)) groups.set(folder, []);
    groups.get(folder).push(record);
    return record;
  });
  if (!records.length) throw new Error('Audio catalog contains no playable tracks');

  const playable = (record, scope) => ({
    mediaId: `bkg:${scope}:${record.url}`,
    title: record.title,
    artist: 'Bir Krishna Goswami',
    url: record.url,
  });
  const items = [...groups].sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([folder, tracks]) => {
      tracks.sort(compareTracks);
      const leaves = tracks.map(track => playable(track, 'library'));
      // Bound browser responses and native sibling queues; never truncate a library.
      const children = leaves.length <= PAGE_SIZE ? leaves : Array.from(
        { length: Math.ceil(leaves.length / PAGE_SIZE) }, (_, page) => ({
          mediaId: `bkg:page:${folder}:${page}`,
          title: `Tracks ${page * PAGE_SIZE + 1}–${Math.min((page + 1) * PAGE_SIZE, leaves.length)}`,
          children: leaves.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
        })
      );
      return { mediaId: `bkg:folder:${folder}`, title: folder, children };
    });
  const recent = [...records].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
    .slice(0, 40).map(track => playable(track, 'recent'));
  return [
    { mediaId: 'bkg:recent', title: 'Recent audio', items: recent },
    { mediaId: 'bkg:library', title: 'Audio library', items },
  ];
}

module.exports = { buildAndroidAutoCatalog, PAGE_SIZE };
