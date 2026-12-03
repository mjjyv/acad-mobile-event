import { Platform } from 'react-native';

export const COLORS = {
  primary: '#5669FF',
  primaryDark: '#3D56F0',
  primaryDeep: '#4A43EC',
  primarySoft: '#EEF0FF',
  primaryLight: '#E8EBFF',
  accentCyan: '#00F8FF',
  accentCyanText: '#00D1EB',
  accentCyanSoft: '#E3FCFF',

  // Semantic category & tag colors
  sports: '#F0635A',
  music: '#F59762',
  food: '#29D697',
  art: '#46CDFB',
  purpleTag: '#8C62F5',
  indigoTag: '#6B7AED',
  starGold: '#FBBE47',
  badgeOrange: '#FF8D5D',

  // Neutrals
  white: '#FFFFFF',
  background: '#FFFFFF',
  surfaceLight: '#F8F8FA',
  surfaceMuted: '#F4F4F6',
  textPrimary: '#120D26',
  textSecondary: '#747688',
  textMuted: '#9D9898',
  textSubtle: '#B0B0C3',
  border: '#E4DFDF',
  borderLight: '#F0F0F5',
  divider: '#E6E6EB',

  // Overlays & status
  backdrop: 'rgba(18, 13, 38, 0.48)',
  glassDark: 'rgba(255, 255, 255, 0.28)',
  glassLight: 'rgba(255, 255, 255, 0.85)',
  success: '#29D697',
  danger: '#F0635A',
} as const;

export const FONTS = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 15,
  xl: 18,
  xxl: 24,
  sheet: 36,
  pill: 999,
} as const;

export const SHADOWS = {
  card: Platform.select({
    ios: {
      shadowColor: '#505588',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }),
  soft: Platform.select({
    ios: {
      shadowColor: '#535990',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.07,
      shadowRadius: 12,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }),
  primaryButton: Platform.select({
    ios: {
      shadowColor: '#5669FF',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.28,
      shadowRadius: 18,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#2E2E4F',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.14,
      shadowRadius: 24,
    },
    android: {
      elevation: 10,
    },
    default: {},
  }),
} as const;
