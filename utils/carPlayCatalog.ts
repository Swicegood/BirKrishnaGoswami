import type { BrowseCategory, BrowseItem } from '@rntp/player';
import { orderAudioFiles } from './audioFileOrder';

// Bound the JS tree's breadth; native paging also follows each vehicle's row limit.
export const CARPLAY_PAGE_SIZE = 100;
const display = (value: string) => value.replace(/_/g, ' ');
function decode(value: string): string {
  try { return decodeURIComponent(value); } catch { return value; }
}

function audioUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https?:\/\/[^\s/]+\/.+\.mp3(?:[?#].*)?$/i.test(value.trim());
}

export function catalogTracks(files: readonly string[], renames: readonly string[] = []) {
  const aliases = new Map<string, string>();
  if (renames.length % 2 === 0) {
    const half = renames.length / 2;
    renames.slice(0, half).forEach((url, i) => {
      if (audioUrl(url) && audioUrl(renames[half + i])) aliases.set(url.trim(), renames[half + i].trim());
    });
  }
  const urls = [...new Set(files.filter(audioUrl).map(url => url.trim()))];
  return orderAudioFiles(urls).map(url => {
    const path = (aliases.get(url) || url).split(/[?#]/)[0];
    const segments = path.replace(/^https?:\/\/[^/]+\//i, '').split('/').filter(Boolean).map(decode);
    const speakerIndex = segments.findIndex(segment => segment === 'His_Holiness_Bir_Krishna_Goswami');
    const folders = segments.slice(speakerIndex >= 0 ? speakerIndex + 1 : 0, -1);
    const folder = folders.map(display).join(' / ') || 'Other Audio';
    const filename = segments[segments.length - 1] || 'Audio';
    const item: BrowseItem = {
      mediaId: url,
      url, // Aliases affect presentation only. Never stream the renamed path.
      title: display(filename.replace(/\.mp3$/i, '')),
      artist: 'Bir Krishna Goswami',
      extras: { source: 'carplay', folder },
    };
    return { folder, item };
  });
}

function pages(items: BrowseItem[], id: string): BrowseItem[] {
  if (items.length <= CARPLAY_PAGE_SIZE) return items;
  // Each level contains at most 100 rows, including very large catalogues.
  let span = CARPLAY_PAGE_SIZE;
  while (Math.ceil(items.length / span) > CARPLAY_PAGE_SIZE) span *= CARPLAY_PAGE_SIZE;
  const result: BrowseItem[] = [];
  for (let start = 0; start < items.length; start += span) {
    const end = Math.min(start + span, items.length);
    const mediaId = `${id}:${start}-${end}`;
    result.push({ mediaId, title: `${start + 1}–${end}`, children: pages(items.slice(start, end), mediaId) });
  }
  return result;
}

export function buildCarPlayCatalog(files: readonly string[], renames: readonly string[] = []): BrowseCategory[] {
  const tracks = catalogTracks(files, renames);
  if (!tracks.length) return [];
  const folders = new Map<string, BrowseItem[]>();
  tracks.forEach(({ folder, item }) => {
    if (!folders.has(folder)) folders.set(folder, []);
    folders.get(folder)!.push({ ...item, extras: { ...item.extras, bkgQueueId: `book:${folder}` } });
  });
  const books = [...folders].sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([folder, items]) => {
    const mediaId = `folder:${folder}`;
    return { mediaId, title: folder, children: pages(items, mediaId) };
  });
  return [
    { mediaId: 'by-book', title: 'By Book', items: pages(books, 'books') },
    { mediaId: 'all-audio', title: 'All Audio', items: pages(tracks.map(({ item }) => ({ ...item, extras: { ...item.extras, bkgQueueId: 'all-audio' } })), 'all') },
  ];
}

export function carPlayStatus(title: string, detail: string): BrowseCategory[] {
  return [{ mediaId: 'audio-status', title: 'Audio', items: [
    { mediaId: 'status', title, artist: detail, children: [] },
  ] }];
}
