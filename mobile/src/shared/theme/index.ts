import { Platform } from 'react-native'

export const colors = {
  bg: '#12100e',
  bgSoft: '#1c1815',
  panel: '#211c18',
  panel2: '#2a241f',
  text: '#f5f1ea',
  muted: '#b8ab9d',
  line: 'rgba(232, 216, 195, 0.14)',
  accent: '#c89b6d',
  accent2: '#e8d8c3',
  ink: '#1a1410',
  success: '#7fb07a',
  danger: '#d45d4f',
  black: '#0b0907',
} as const

export const fonts = {
  serif:
    Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' }) ?? 'serif',
  sans:
    Platform.select({ ios: 'Avenir Next', android: 'sans-serif', default: 'sans-serif' }) ??
    'sans-serif',
} as const

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  full: 999,
} as const
