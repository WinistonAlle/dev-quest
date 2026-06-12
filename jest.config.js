module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['./jest.setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^react-native-css-interop/jsx-runtime$': 'react/jsx-runtime',
    '^react-native-css-interop/jsx-dev-runtime$': 'react/jsx-dev-runtime',
    '^react-native-css-interop(/.+)?$': '<rootDir>/__mocks__/react-native-css-interop.js',
    '^nativewind/jsx-runtime$': 'react/jsx-runtime',
    '^nativewind/jsx-dev-runtime$': 'react/jsx-dev-runtime',
    '^react-native-url-polyfill/auto$': '<rootDir>/__mocks__/react-native-url-polyfill.js',
    '^expo-linear-gradient$': '<rootDir>/__mocks__/expo-linear-gradient.js',
  },
};
