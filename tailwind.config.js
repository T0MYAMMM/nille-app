/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Deep ocean — primary brand, inspired by Indonesian deep-water reefs
        ocean: {
          50: '#EAF3FB',
          100: '#C9DEF1',
          200: '#94BCE2',
          300: '#5E99D2',
          400: '#2E78BD',
          500: '#0B5C9E',
          600: '#0B4A7E',
          700: '#0B3A62',
          800: '#0B2A4A',
          900: '#071B30',
        },
        // Reef accent — coral / sunset over Raja Ampat
        reef: {
          50: '#FFF1ED',
          100: '#FFD8CB',
          200: '#FFB59C',
          300: '#FF8E6A',
          400: '#F26A45',
          500: '#D44E2C',
          600: '#A93B21',
          700: '#7E2B18',
        },
        // Earthy tones — bamboo, sand, batik neutrals
        sand: {
          50: '#FBF8F2',
          100: '#F2EBDC',
          200: '#E2D5B7',
          300: '#CDB789',
          400: '#B0975F',
          500: '#8E7740',
          600: '#6C5A31',
        },
        // Mangrove green — biodiversity accent
        mangrove: {
          400: '#5A9A7A',
          500: '#3D7E5C',
          600: '#2C5E45',
        },
        // Semantic surfaces
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F6F8FB',
          subtle: '#EEF2F7',
          ink: '#0B2A4A',
          'ink-muted': '#516379',
        },
      },
      fontFamily: {
        sans: ['Inter_400Regular'],
        medium: ['Inter_500Medium'],
        semibold: ['Inter_600SemiBold'],
        bold: ['Inter_700Bold'],
        display: ['PlusJakartaSans_700Bold'],
      },
      borderRadius: {
        xl2: '20px',
        xl3: '28px',
      },
    },
  },
  plugins: [],
};
