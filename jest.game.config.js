module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        diagnostics: false,
        tsconfig: {
          module: 'commonjs',
          moduleResolution: 'node',
          paths: { '@/*': ['./*'] },
          strict: true,
          esModuleInterop: true,
          skipLibCheck: true,
        },
      },
    ],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^react-native-url-polyfill/auto$': '<rootDir>/__mocks__/react-native-url-polyfill.js',
    '^react-native$': '<rootDir>/__mocks__/react-native-minimal.js',
    '^expo-secure-store$': '<rootDir>/__mocks__/expo-secure-store.js',
    '^expo-location$': '<rootDir>/__mocks__/expo-location.js',
  },
  setupFiles: ['<rootDir>/__mocks__/setupEnv.js'],
  testMatch: ['**/__tests__/lib/**/*.test.ts'],
};
