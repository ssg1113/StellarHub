/* eslint-env jest */

jest.mock('react-native-config', () => ({
  __esModule: true,
  default: {
    AUTH_API_BASE_URL: 'https://dummyjson.com',
    ARTICLES_API_BASE_URL: 'https://api.spaceflightnewsapi.net/v4',
    API_TIMEOUT_MS: '10000',
  },
}));

jest.mock('react-native-keychain', () => ({
  ACCESSIBLE: {
    AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY:
      'AccessibleAfterFirstUnlockThisDeviceOnly',
  },
  setGenericPassword: jest.fn(() => Promise.resolve({ service: 'test' })),
  getGenericPassword: jest.fn(() => Promise.resolve(false)),
  resetGenericPassword: jest.fn(() => Promise.resolve(true)),
}));

jest.mock('react-native-mmkv', () => {
  const store = new Map();
  return {
    createMMKV: jest.fn(() => ({
      id: 'stellarhub-storage',
      getString: jest.fn(key => store.get(key)),
      set: jest.fn((key, value) => {
        store.set(key, String(value));
      }),
      remove: jest.fn(key => store.delete(key)),
      contains: jest.fn(key => store.has(key)),
      getAllKeys: jest.fn(() => Array.from(store.keys())),
      clearAll: jest.fn(() => store.clear()),
    })),
  };
});

jest.mock('react-native-image-picker', () => ({
  launchCamera: jest.fn(() => Promise.resolve({ didCancel: true })),
  launchImageLibrary: jest.fn(() => Promise.resolve({ didCancel: true })),
}));

jest.mock('react-native-permissions', () => ({
  PERMISSIONS: {
    ANDROID: {
      CAMERA: 'android.permission.CAMERA',
      READ_MEDIA_IMAGES: 'android.permission.READ_MEDIA_IMAGES',
      READ_EXTERNAL_STORAGE: 'android.permission.READ_EXTERNAL_STORAGE',
    },
    IOS: {
      CAMERA: 'ios.permission.CAMERA',
      PHOTO_LIBRARY: 'ios.permission.PHOTO_LIBRARY',
    },
  },
  RESULTS: {
    UNAVAILABLE: 'unavailable',
    DENIED: 'denied',
    LIMITED: 'limited',
    GRANTED: 'granted',
    BLOCKED: 'blocked',
  },
  check: jest.fn(() => Promise.resolve('granted')),
  request: jest.fn(() => Promise.resolve('granted')),
  openSettings: jest.fn(() => Promise.resolve()),
}));

jest.mock('@dr.pogodin/react-native-fs', () => ({
  DocumentDirectoryPath: '/mock/documents',
  copyFile: jest.fn(() => Promise.resolve()),
  exists: jest.fn(() => Promise.resolve(true)),
  mkdir: jest.fn(() => Promise.resolve()),
  unlink: jest.fn(() => Promise.resolve()),
}));

jest.mock('react-native-screens', () => ({
  enableScreens: jest.fn(),
  Screen: 'View',
  ScreenContainer: 'View',
  NativeScreen: 'View',
  NativeScreenContainer: 'View',
  ScreenStack: 'View',
  ScreenStackHeaderConfig: 'View',
  ScreenStackHeaderCenterView: 'View',
  ScreenStackHeaderLeftView: 'View',
  ScreenStackHeaderRightView: 'View',
  ScreenStackHeaderSearchBarView: 'View',
  SearchBar: 'View',
  FullWindowOverlay: 'View',
  ScreenFooter: 'View',
  ScreenContentWrapper: 'View',
  compatibilityFlags: {},
}));
