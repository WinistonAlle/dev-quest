module.exports = {
  requestForegroundPermissionsAsync: async () => ({ status: 'denied' }),
  getCurrentPositionAsync: async () => { throw new Error('not available in tests'); },
  Accuracy: { Low: 1 },
};
