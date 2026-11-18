import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDoc } from 'firebase/firestore';
import { getAllFiles } from '../../app/api/apiWrapper';
import filenames from './fixtures/anandaVrindavanCampu.json';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));
jest.mock('firebase/firestore', () => ({
  doc: jest.fn(),
  getDoc: jest.fn(),
}));
jest.mock('../../app/api/firebase', () => ({ db: {} }));

const base = 'https://audio.iskcondesiretree.com/Audio_Books/Ananda_Vrindavan_Campu/';
const feed = filenames.map(name => base + name);
const originalFetch = global.fetch;

beforeEach(() => {
  jest.clearAllMocks();
  getDoc.mockResolvedValue({ exists: () => true, data: () => ({ url: 'https://example.com/all_files.txt' }) });
  global.fetch = jest.fn().mockResolvedValue({ text: async () => feed.join('\n') });
});

afterEach(() => {
  global.fetch = originalFetch;
});

it('corrects an unexpired mobile cache immediately without fetching or erasing it', async () => {
  AsyncStorage.getItem.mockResolvedValue(JSON.stringify({ files: feed, expiration: Date.now() + 86400000 }));

  const files = await getAllFiles('audioFilesList', 'mp3Files');

  expect(files[0]).toBe(base + filenames.find(name => name.includes('Prayers_01-01')));
  expect(files[1]).toBe(base + filenames.find(name => name.includes('Vrindavan_01-02')));
  expect(files).toHaveLength(53);
  expect(global.fetch).not.toHaveBeenCalled();
  expect(AsyncStorage.setItem).not.toHaveBeenCalled();
});

it.each([null, JSON.stringify({ files: feed, expiration: 0 })])(
  'corrects a freshly fetched feed with missing or expired cache (%s)', async cached => {
    AsyncStorage.getItem.mockResolvedValue(cached);
    const files = await getAllFiles('audioFilesList', 'mp3Files');
    expect(files[0]).toContain('Prayers_01-01.mp3');
    expect(files[1]).toContain('Vrindavan_01-02.mp3');
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(AsyncStorage.setItem).toHaveBeenCalledWith('mp3Files', expect.any(String));
  }
);

it('preserves renames-list positions even when they contain matching book URLs', async () => {
  AsyncStorage.getItem.mockResolvedValue(JSON.stringify({ files: feed, expiration: Date.now() + 86400000 }));
  expect(await getAllFiles('renamesList', 'renames')).toEqual(feed);
});
