const { resolve } = require('path');

module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app.config.{js,ts}',
  ],
  presets: ['nativewind/expo'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF5F5',
          100: '#FFE3E3',
          200: '#FFC9C9',
          300: '#FFA8A8',
          400: '#FF8787',
          500: '#FF6B6B',
          600: '#FF5252',
          700: '#FF3D3D',
          800: '#FF2B2B',
          900: '#FF1A1A',
        },
        safety: {
          red: '#FF4757',
          darkRed: '#C0392B',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#111111',
          amoled: '#000000',
        },
      },
      fontFamily: {
        sans: ['System', 'San Francisco', 'Roboto'],
      },
    },
  },
  plugins: [],
};
