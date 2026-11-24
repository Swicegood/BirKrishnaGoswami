jest.mock('react-native', () => ({ Platform: { OS: 'ios' } }));
jest.mock('@rntp/player', () => ({ __esModule: true, default: {
  registerPlaybackSession: jest.fn(session => session()),
} }));
jest.mock('../playerSetup', () => ({ initializePlayer: jest.fn() }));
jest.mock('../../service', () => ({}));
jest.mock('../carPlayService', () => ({ startCarPlayCatalog: jest.fn() }));
jest.mock('expo-router/entry', () => ({}));

it('starts player and catalog from the actual iOS entry before loading any phone route', () => {
  require('../../index');
  const { initializePlayer } = require('../playerSetup');
  const { startCarPlayCatalog } = require('../carPlayService');
  expect(initializePlayer).toHaveBeenCalledTimes(1);
  expect(startCarPlayCatalog).toHaveBeenCalledTimes(1);
  expect(initializePlayer.mock.invocationCallOrder[0]).toBeLessThan(startCarPlayCatalog.mock.invocationCallOrder[0]);
});
