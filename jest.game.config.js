// Só a lógica do jogo, sem React Native: npx jest --config jest.game.config.js
const base = require('./jest.config');
module.exports = { ...base, testMatch: ['**/__tests__/core/**/*.test.ts'] };
