import { Platform } from 'react-native';
import TrackPlayer from '@rntp/player';
import { getAllFiles } from '../app/api/apiWrapper';
import { buildAndroidAutoCatalog } from '../utils/androidAutoCatalog';
import logger from '../utils/logger';

export async function refreshAndroidAutoCatalog() {
  if (Platform.OS !== 'android') return;
  try {
    const [files, renames] = await Promise.all([
      getAllFiles('audioFilesList', 'mp3Files'),
      getAllFiles('renamesList', 'renames').catch(() => []),
    ]);
    TrackPlayer.setBrowseTree(buildAndroidAutoCatalog(files, renames));
    logger.info('Android Auto catalog refreshed', { trackCount: files.length }, 'AndroidAuto');
  } catch (error) {
    // Native seed / last successful tree remains usable when offline or on bad data.
    logger.warn('Android Auto catalog refresh unavailable', { error: String(error) }, 'AndroidAuto');
  }
}
