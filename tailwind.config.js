/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'pixel-bg': '#1a1a2e',
        'pixel-surface': '#16213e',
        'pixel-primary': '#0f3460',
        'pixel-accent': '#e94560',
        'pixel-gold': '#ffd700',
        'pixel-green': '#00ff88',
        'pixel-text': '#e0e0e0',
      },
      fontFamily: {
        pixel: ['PressStart2P_400Regular'],
      },
    },
  },
  plugins: [],
};
