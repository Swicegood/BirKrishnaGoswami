import { Platform } from 'react-native';
import TrackPlayer from '@rntp/player';
import { initializePlayer } from './utils/playerSetup';

if (Platform.OS !== 'web') {
  initializePlayer();
  TrackPlayer.registerPlaybackSession(() => {
    require('./service');
    if (Platform.OS === 'ios') require('./utils/carPlayService').startCarPlayCatalog();
  });
}

require('expo-router/entry');
