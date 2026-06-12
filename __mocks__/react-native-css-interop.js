// Jest mock for react-native-css-interop.
// Prevents the real package from calling Appearance.getColorScheme() at
// module-load time, which fails in the jest-expo environment.
//
// IMPORTANT: This file is processed by babel (including the nativewind babel
// plugin), which would replace any `React.createElement(...)` call with
// `_ReactNativeCSSInterop.createInteropElement(...)` — causing infinite
// recursion. We use `jest.requireActual` to obtain the real createElement
// reference BEFORE babel's interop layer is involved, and store it at
// module-load time (requireActual is evaluated before the babel transform
// replaces call sites, because jest.requireActual bypasses moduleNameMapper).
/* eslint-disable */
const _actualReact = jest.requireActual('react');
const _realCreateElement = _actualReact.createElement.bind(_actualReact);

function createInteropElement() {
  return _realCreateElement.apply(null, arguments);
}

module.exports = {
  createInteropElement,
  createElement: createInteropElement,
  cssInterop: function(component) { return component; },
  remapProps: function(component) { return component; },
  StyleSheet: { create: function(styles) { return styles; } },
  colorScheme: {
    get: function() { return 'light'; },
    set: function() {},
    getSystem: function() { return 'light'; },
  },
  useColorScheme: function() { return { colorScheme: 'light' }; },
  rem: { get: function() { return 16; } },
  vars: function() { return {}; },
  useSafeAreaEnv: function() { return {}; },
  useUnstableNativeVariable: function() { return undefined; },
  wrapJSX: function(jsx) { return jsx; },
};
