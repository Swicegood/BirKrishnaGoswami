jest.mock('expo-device', () => ({ __esModule: true, isDevice: false }));
jest.mock('expo-notifications', () => ({
  setNotificationChannelAsync: jest.fn().mockResolvedValue(undefined),
  getPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  requestPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  getExpoPushTokenAsync: jest.fn().mockResolvedValue({ data: 'test-token' }),
}));
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: { extra: { eas: { projectId: 'test-project' } } } },
}));
jest.mock('firebase/firestore', () => ({
  doc: jest.fn(() => ({ id: 'test-token' })),
  getDoc: jest.fn().mockResolvedValue({ exists: () => false }),
  setDoc: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('../../app/api/firebase', () => ({ db: {} }));

const Constants = require('expo-constants').default;
const Device = require('expo-device');
const Notifications = require('expo-notifications');
const { setDoc } = require('firebase/firestore');
const { registerForPushNotificationsAsync } = require('../../app/api/notifications');

beforeEach(() => {
  jest.clearAllMocks();
  delete Constants.expoConfig.extra.carPlayTest;
  Device.isDevice = false;
  global.alert = jest.fn();
  Notifications.getPermissionsAsync.mockResolvedValue({ status: 'granted' });
});

it('does not block simulator navigation with a push registration alert', async () => {
  await expect(registerForPushNotificationsAsync()).resolves.toBeUndefined();
  expect(global.alert).not.toHaveBeenCalled();
  expect(Notifications.getPermissionsAsync).not.toHaveBeenCalled();
  expect(Notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
  expect(setDoc).not.toHaveBeenCalled();
});

it('preserves registration on a physical phone with permission', async () => {
  Device.isDevice = true;
  await expect(registerForPushNotificationsAsync()).resolves.toBe('test-token');
  expect(Notifications.requestPermissionsAsync).not.toHaveBeenCalled();
  expect(Notifications.getExpoPushTokenAsync).toHaveBeenCalledWith({ projectId: 'test-project' });
  expect(setDoc).toHaveBeenCalledWith({ id: 'test-token' }, { token: 'test-token' });
});

it('preserves the existing denial response on a physical phone', async () => {
  Device.isDevice = true;
  Notifications.getPermissionsAsync.mockResolvedValue({ status: 'undetermined' });
  Notifications.requestPermissionsAsync.mockResolvedValueOnce({ status: 'denied' });
  await expect(registerForPushNotificationsAsync()).resolves.toBeUndefined();
  expect(global.alert).toHaveBeenCalledWith('Failed to get push token for push notification!');
  expect(Notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
  expect(setDoc).not.toHaveBeenCalled();
});

it('does not ask permission or register a production push token in the separate test app on a real phone', async () => {
  Device.isDevice = true;
  Constants.expoConfig.extra.carPlayTest = true;
  Notifications.getPermissionsAsync.mockResolvedValue({ status: 'undetermined' });
  await expect(registerForPushNotificationsAsync()).resolves.toBeUndefined();
  expect(Notifications.getPermissionsAsync).not.toHaveBeenCalled();
  expect(Notifications.requestPermissionsAsync).not.toHaveBeenCalled();
  expect(Notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
  expect(setDoc).not.toHaveBeenCalled();
});
