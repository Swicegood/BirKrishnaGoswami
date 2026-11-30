import TrackPlayer, { PlayerCommand } from '@rntp/player';

let initialized = false;

// Process-scoped: CarPlay can launch before the phone scene or its fonts load.
export function initializePlayer() {
  if (initialized) return;
  TrackPlayer.setupPlayer({
    contentType: 'speech',
    handleAudioBecomingNoisy: true,
    android: { wakeMode: 'network', taskRemovedBehavior: 'continue' },
  });
  TrackPlayer.setCommands({
    capabilities: [PlayerCommand.PlayPause, PlayerCommand.Next, PlayerCommand.Previous, PlayerCommand.Seek],
  });
  initialized = true;
}
