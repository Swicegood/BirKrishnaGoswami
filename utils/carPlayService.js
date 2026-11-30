import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TrackPlayer from '@rntp/player';
import { getAllFiles } from '../app/api/apiWrapper';
import { buildCarPlayCatalog, carPlayStatus } from './carPlayCatalog';
import { initializePlayer } from './playerSetup';
import logger from './logger';

export const CARPLAY_CACHE_KEY = '@bkg/carplay-catalog/v1';

// Independent of navigation, fonts, and AudioScreen. No queue changes or autoplay.
export function startCarPlayCatalog() {
  initializePlayer();
  let disposed = false;
  let hasCatalog = false;
  let signature;
  let lastRenames = [];
  let inFlight = null;
  let retryTimer;
  const timers = new Set();
  const publish = (files, renames = []) => {
    const tree = buildCarPlayCatalog(files, renames);
    if (!tree.length || disposed) return false;
    const nextSignature = JSON.stringify(tree);
    if (nextSignature !== signature) TrackPlayer.setBrowseTree(tree);
    signature = nextSignature;
    lastRenames = renames;
    hasCatalog = true;
    return true;
  };
  const status = (title, detail) => {
    if (!hasCatalog && !disposed) TrackPlayer.setBrowseTree(carPlayStatus(title, detail));
  };
  const bounded = promise => new Promise((resolve, reject) => {
    const timer = setTimeout(() => { timers.delete(timer); reject(new Error('Audio catalog timed out')); }, 12000);
    timers.add(timer);
    promise.then(resolve, reject).finally(() => { clearTimeout(timer); timers.delete(timer); });
  });
  const refresh = () => {
    if (disposed) return Promise.resolve();
    if (inFlight) return inFlight;
    clearTimeout(retryTimer);
    inFlight = (async () => {
      try {
        // Renames are optional; an unavailable alias list must not hide audio.
        const [files, renames] = await Promise.all([
          bounded(getAllFiles('audioFilesList', 'mp3Files')),
          bounded(getAllFiles('renamesList', 'renames')).catch(() => null),
        ]);
        const aliases = Array.isArray(renames) ? renames : lastRenames;
        if (!Array.isArray(files) || !publish(files, aliases)) {
          throw new Error('No audio catalog available');
        }
        try {
          await AsyncStorage.setItem(CARPLAY_CACHE_KEY, JSON.stringify({ files, renames: aliases }));
        } catch (error) {
          logger.warn('CarPlay catalog cache could not be saved', { error: String(error) }, 'CarPlay');
        }
      } catch (error) {
        logger.warn('CarPlay catalog refresh unavailable', { error: String(error), hasCatalog }, 'CarPlay');
        status('Audio unavailable', 'Check your connection. Retrying automatically.');
        if (!disposed) retryTimer = setTimeout(refresh, 30000);
      } finally { inFlight = null; }
    })();
    return inFlight;
  };
  status('Loading audio…', 'Your audio library will appear here.');
  const ready = (async () => {
    try {
      const [saved, legacyFiles, legacyRenames] = await AsyncStorage.multiGet([CARPLAY_CACHE_KEY, 'mp3Files', 'renames']);
      const read = pair => { try { return JSON.parse(pair?.[1] || 'null'); } catch { return null; } };
      const cached = read(saved);
      const files = read(legacyFiles);
      const renames = read(legacyRenames);
      if (Array.isArray(cached?.files)) publish(cached.files, Array.isArray(cached.renames) ? cached.renames : []);
      if (!hasCatalog && Array.isArray(files?.files)) publish(files.files, Array.isArray(renames?.files) ? renames.files : []);
    } catch (error) {
      logger.warn('CarPlay catalog cache unavailable', { error: String(error) }, 'CarPlay');
    }
    await refresh();
  })();
  const subscription = AppState.addEventListener('change', state => {
    if (state === 'active') ready.then(refresh);
  });
  return { ready, refresh, stop() {
    disposed = true;
    clearTimeout(retryTimer);
    timers.forEach(clearTimeout);
    subscription.remove();
  } };
}
