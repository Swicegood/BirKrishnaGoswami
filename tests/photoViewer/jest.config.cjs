const path = require('path');

module.exports = {
  preset: 'jest-expo',
  rootDir: path.resolve(__dirname, '../..'),
  testMatch: ['<rootDir>/tests/photoViewer/*.test.js'],
  watchman: false,
  ...(process.env.BKG_PHOTO_VIEWER_LIBRARY_ROOT ? {
    moduleNameMapper: {
      '^react-native-image-gallery/(.*)$': `${process.env.BKG_PHOTO_VIEWER_LIBRARY_ROOT}/$1`,
    },
  } : {}),
};
