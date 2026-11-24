import { startCarPlayCatalog, CARPLAY_CACHE_KEY } from '../carPlayService';
import TrackPlayer from '@rntp/player';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAllFiles } from '../../app/api/apiWrapper';

jest.mock('@rntp/player', () => ({ __esModule: true, default: {
  setupPlayer: jest.fn(), setCommands: jest.fn(), setBrowseTree: jest.fn(),
  setMediaItems: jest.fn(), play: jest.fn(),
}, PlayerCommand: { PlayPause: 'playPause', Next: 'next', Previous: 'previous', Seek: 'seek' } }));
jest.mock('@react-native-async-storage/async-storage', () => ({ multiGet: jest.fn(), setItem: jest.fn() }));
jest.mock('../../app/api/apiWrapper', () => ({ getAllFiles: jest.fn() }));
jest.mock('../logger', () => ({ info: jest.fn(), warn: jest.fn() }));

const url = 'https://audio.example.com/Audio_Books/Book/Track.mp3';
const flat = tree => tree.flatMap(cat => {
  const visit = rows => rows.flatMap(item => item.url ? [item] : visit(item.children || []));
  return visit(cat.items);
});
let session;
beforeEach(() => {
  jest.useFakeTimers(); jest.clearAllMocks();
  AsyncStorage.multiGet.mockResolvedValue([]);
  AsyncStorage.setItem.mockResolvedValue();
  getAllFiles.mockImplementation(async id => id === 'audioFilesList' ? [url] : []);
});
afterEach(() => { session?.stop(); jest.useRealTimers(); });

it('publishes a playable catalog without mounting any phone screen or starting audio', async () => {
  session = startCarPlayCatalog(); await session.ready;
  expect(flat(TrackPlayer.setBrowseTree.mock.calls.at(-1)[0]).map(item => item.url)).toContain(url);
  expect(TrackPlayer.play).not.toHaveBeenCalled();
  expect(TrackPlayer.setMediaItems).not.toHaveBeenCalled();
  expect(AsyncStorage.setItem).toHaveBeenCalledWith(CARPLAY_CACHE_KEY, expect.any(String));
});

it('publishes stale mobile cache before a stalled network then keeps browsing available', async () => {
  AsyncStorage.multiGet.mockResolvedValue([
    [CARPLAY_CACHE_KEY, null], ['mp3Files', JSON.stringify({ files: [url], expiration: 0 })], ['renames', null],
  ]);
  getAllFiles.mockImplementation(() => new Promise(() => {}));
  session = startCarPlayCatalog();
  await Promise.resolve(); await Promise.resolve();
  expect(flat(TrackPlayer.setBrowseTree.mock.calls.at(-1)[0])).toHaveLength(2);
  await jest.advanceTimersByTimeAsync(12000); await session.ready;
  expect(flat(TrackPlayer.setBrowseTree.mock.calls.at(-1)[0])).toHaveLength(2);
});

it('recovers after an offline first launch and ignores corrupt caches', async () => {
  AsyncStorage.multiGet.mockResolvedValue([[CARPLAY_CACHE_KEY, '{'], ['mp3Files', '{'], ['renames', null]]);
  getAllFiles.mockResolvedValue(undefined);
  session = startCarPlayCatalog(); await session.ready;
  expect(TrackPlayer.setBrowseTree.mock.calls.at(-1)[0][0].items[0].title).toBe('Audio unavailable');
  getAllFiles.mockImplementation(async id => id === 'audioFilesList' ? [url] : []);
  await jest.advanceTimersByTimeAsync(30000);
  expect(flat(TrackPlayer.setBrowseTree.mock.calls.at(-1)[0])).toHaveLength(2);
});

it('does not let a missing alias list hide valid audio', async () => {
  getAllFiles.mockImplementation(async id => { if (id === 'renamesList') throw new Error('offline'); return [url]; });
  session = startCarPlayCatalog(); await session.ready;
  expect(flat(TrackPlayer.setBrowseTree.mock.calls.at(-1)[0])).toHaveLength(2);
  const count = TrackPlayer.setBrowseTree.mock.calls.length;
  await session.refresh();
  expect(TrackPlayer.setBrowseTree).toHaveBeenCalledTimes(count);
});

it('ignores late network results after stopping', async () => {
  const pending = [];
  getAllFiles.mockImplementation(() => new Promise(resolve => pending.push(resolve)));
  session = startCarPlayCatalog();
  await Promise.resolve(); await Promise.resolve();
  session.stop();
  const count = TrackPlayer.setBrowseTree.mock.calls.length;
  pending.forEach(resolve => resolve([url]));
  await session.ready;
  expect(TrackPlayer.setBrowseTree).toHaveBeenCalledTimes(count);
});
