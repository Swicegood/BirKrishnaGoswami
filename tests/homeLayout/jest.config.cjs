const path = require('path');

module.exports = {
  preset: 'jest-expo',
  rootDir: path.resolve(__dirname, '../..'),
  testMatch: ['<rootDir>/tests/homeLayout/*.test.js'],
  watchman: false,
  moduleNameMapper: {
    '^@home-under-test$': process.env.BKG_HOME_LAYOUT_SOURCE || '<rootDir>/app/(drawer)/index.tsx',
  },
};
