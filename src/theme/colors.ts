export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  primary: string;
  primaryDark: string;
  onPrimary: string;
  secondary: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  borderLight: string;
  error: string;
  errorBackground: string;
  success: string;
  successBackground: string;
  warning: string;
  favorite: string;
  disabled: string;
  overlay: string;
}

export const lightColors: ThemeColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceElevated: '#F1F5F9',
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  onPrimary: '#FFFFFF',
  secondary: '#4F46E5',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  error: '#DC2626',
  errorBackground: '#FEF2F2',
  success: '#16A34A',
  successBackground: '#F0FDF4',
  warning: '#D97706',
  favorite: '#E11D48',
  disabled: '#94A3B8',
  overlay: 'rgba(15, 23, 42, 0.5)',
};

export const darkColors: ThemeColors = {
  background: '#0B1120',
  surface: '#111827',
  surfaceElevated: '#1E293B',
  primary: '#60A5FA',
  primaryDark: '#3B82F6',
  onPrimary: '#0B1120',
  secondary: '#818CF8',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  border: '#334155',
  borderLight: '#1E293B',
  error: '#F87171',
  errorBackground: '#450A0A',
  success: '#4ADE80',
  successBackground: '#052E16',
  warning: '#FBBF24',
  favorite: '#FB7185',
  disabled: '#475569',
  overlay: 'rgba(0, 0, 0, 0.7)',
};
