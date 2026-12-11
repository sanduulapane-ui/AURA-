/**
 * Aura Market - Design System / Color Palette
 * Supports both Light Mode and Dark Mode cleanly.
 */

export const LightColors = {
  // Backgrounds
  background: '#F8FAFC',
  surface: '#FFFFFF',

  // Primary - Royal Blue
  primary: '#1374EB',
  primaryLight: '#E2E6F3',
  primaryDark: '#0F5BB8',

  // Accent - Mint
  accent: '#10B981',
  accentLight: '#D1FAE5',
  accentDark: '#059669',

  // Text
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textOnPrimary: '#FFFFFF',
  textMuted: '#94A3B8',

  // Borders & dividers
  border: '#E2E8F0',
  borderLight: '#C1C9D0',

  // Glassmorphism tokens
  glassBg: 'rgba(255, 255, 255, 0.86)',
  glassBorder: 'rgba(255, 255, 255, 0.95)',
  glassIconBg: 'rgba(248, 250, 252, 0.92)',
  drawerBg: 'rgba(255, 255, 255, 0.96)',

  // Status colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  shadowColor: '#0F172A',

  category: {
    Smartphones: '#3B82F6',
    Laptops: '#8B5CF6',
    Audio: '#10B981',
    Accessories: '#F59E0B',
  },
};

export const DarkColors = {
  // Backgrounds
  background: '#0B1120',
  surface: '#162033',

  // Primary - Royal Blue (brightened slightly for dark contrast)
  primary: '#3B82F6',
  primaryLight: '#1E293B',
  primaryDark: '#60A5FA',

  // Accent - Mint
  accent: '#10B981',
  accentLight: '#064E3B',
  accentDark: '#34D399',

  // Text
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textOnPrimary: '#FFFFFF',
  textMuted: '#64748B',

  // Borders & dividers
  border: '#263449',
  borderLight: '#334155',

  // Glassmorphism tokens
  glassBg: 'rgba(22, 32, 51, 0.86)',
  glassBorder: 'rgba(59, 130, 246, 0.25)',
  glassIconBg: 'rgba(30, 41, 59, 0.92)',
  drawerBg: 'rgba(15, 23, 42, 0.97)',

  // Status colors
  success: '#10B981',
  error: '#F87171',
  warning: '#FBBF24',
  info: '#60A5FA',

  shadowColor: '#000000',

  category: {
    Smartphones: '#60A5FA',
    Laptops: '#A78BFA',
    Audio: '#34D399',
    Accessories: '#FBBF24',
  },
};

// Keep Colors exported for existing StyleSheets
export const Colors = { ...LightColors };

export default Colors;