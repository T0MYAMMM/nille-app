export const colors = {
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
  sand: {
    50: '#FBF8F2',
    100: '#F2EBDC',
    200: '#E2D5B7',
    300: '#CDB789',
    400: '#B0975F',
    500: '#8E7740',
    600: '#6C5A31',
  },
  mangrove: {
    400: '#5A9A7A',
    500: '#3D7E5C',
    600: '#2C5E45',
  },
  surface: {
    DEFAULT: '#FFFFFF',
    muted: '#F6F8FB',
    subtle: '#EEF2F7',
    ink: '#0B2A4A',
    inkMuted: '#516379',
  },
} as const;

export type ColorToken = typeof colors;
