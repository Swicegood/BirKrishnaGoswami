jest.mock('react-native', () => ({ Platform: { OS: 'android' } }));
jest.mock('@rntp/player', () => ({ __esModule: true, default: { setBrowseTree: jest.fn() } }));
jest.mock('../../app/api/apiWrapper', () => ({ getAllFiles: jest.fn() }));
jest.mock('../../utils/logger', () => ({ __esModule: true, default: { info: jest.fn(), warn: jest.fn() } }));
import { Platform } from 'react-native';
import TrackPlayer from '@rntp/player';
import { getAllFiles } from '../../app/api/apiWrapper';
import { refreshAndroidAutoCatalog } from '../androidAuto';
const url = 'https://audio.example/Book/Track.mp3';
beforeEach(() => { jest.clearAllMocks(); Platform.OS = 'android'; });
test('publishes the catalog without changing phone playback', async () => {
  getAllFiles.mockImplementation(async id => id === 'audioFilesList' ? [url] : []);
  await refreshAndroidAutoCatalog();
  expect(TrackPlayer.setBrowseTree).toHaveBeenCalledTimes(1);
  expect(TrackPlayer.setBrowseTree.mock.calls[0][0][1].items[0].children[0].url).toBe(url);
});
test('failed or empty refresh retains the native seed', async () => {
  getAllFiles.mockResolvedValue(undefined);
  await refreshAndroidAutoCatalog();
  expect(TrackPlayer.setBrowseTree).not.toHaveBeenCalled();
});
test.each(['ios', 'web'])('%s phone path never publishes an Android catalog', async platform => {
  Platform.OS = platform;
  await refreshAndroidAutoCatalog();
  expect(getAllFiles).not.toHaveBeenCalled();
  expect(TrackPlayer.setBrowseTree).not.toHaveBeenCalled();
});
