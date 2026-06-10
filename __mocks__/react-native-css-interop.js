// Jest mock for react-native-css-interop.
// Prevents the real package from calling Appearance.getColorScheme() at
// module-load time, which fails in the jest-expo environment because the
// React Native Appearance module is not fully initialised when jest-expo's
// setup chain transforms node_modules files.
const React = require('react');

module.exports = {
  createInteropElement: React.createElement,
  createElement: React.createElement,
  cssInterop: (component) => component,
  remapProps: (component) => component,
  StyleSheet: { create: (styles) => styles },
  colorScheme: {
    get: () => 'light',
    set: () => {},
    getSystem: () => 'light',
  },
  useColorScheme: () => ({ colorScheme: 'light' }),
  rem: { get: () => 16 },
  vars: () => ({}),
  useSafeAreaEnv: () => ({}),
  useUnstableNativeVariable: () => undefined,
  wrapJSX: (jsx) => jsx,
};
