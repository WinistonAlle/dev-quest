// Jest mock for expo-linear-gradient.
// The real package calls requireNativeViewManager which fails in jest-expo
// because the native module is not available in the test environment.
const React = require('react');

function LinearGradient({ children, style }) {
  return React.createElement('View', { style }, children);
}

module.exports = { LinearGradient };
