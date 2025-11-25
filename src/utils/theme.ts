export interface Theme {
  bg: string;
  cardBg: string;
  text: string;
  textSecondary: string;
  border: string;
}

export const getTheme = (isDark: boolean): Theme => {
  return isDark
    ? {
        bg: 'linear-gradient(to bottom, #111827, #1f2937)',
        cardBg: '#1f2937',
        text: '#f9fafb',
        textSecondary: '#9ca3af',
        border: '#374151',
      }
    : {
        bg: 'linear-gradient(to bottom, #f9fafb, #e5e7eb)',
        cardBg: '#ffffff',
        text: '#111827',
        textSecondary: '#6b7280',
        border: '#e5e7eb',
      };
};