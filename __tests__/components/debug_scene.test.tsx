test('react-native module resolution', () => {
  const rn = require('react-native');
  console.log('typeof rn:', typeof rn);
  console.log('keys:', Object.keys(rn || {}).slice(0, 5).join(', '));
  expect(true).toBe(true);
});
