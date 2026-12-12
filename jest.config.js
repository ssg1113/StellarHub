module.exports = {
  preset: '@react-native/jest-preset',
  testTimeout: 15000,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(?:.*node_modules[\\\\/])?((jest-)?react-native|@react-native(-community)?|@react-native-vector-icons|@react-navigation|react-native-screens|react-native-safe-area-context|react-redux|@reduxjs/toolkit|redux|redux-thunk|immer|reselect)[\\\\/])',
  ],
};
