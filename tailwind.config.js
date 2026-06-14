/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'pixel-bg': '#0d0e16',
        'pixel-surface': '#10162e',
        'pixel-primary': '#232742',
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
