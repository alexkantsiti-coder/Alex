/**
 * Дизайн-токены для ООО «СМТ-ГРУПП»
 * Индустриальная дизайн-система для B2B-каталога промышленного оборудования
 */

export const colors = {
  // Основные цвета
  primary: {
    DEFAULT: '#0A2E5A', // Доверие, технологии
    light: '#1E4784',
    dark: '#061F3D',
  },
  secondary: {
    DEFAULT: '#6B7280', // Сталь, надежность
    light: '#9CA3AF',
    dark: '#4B5563',
  },
  accent: {
    DEFAULT: '#F97316', // CTA, внимание
    light: '#FB923C',
    dark: '#EA580C',
  },
  
  // Нейтральные
  background: {
    DEFAULT: '#FFFFFF',
    secondary: '#F9FAFB',
  },
  text: {
    primary: '#111827',
    secondary: '#4B5563',
    muted: '#9CA3AF',
  },
  
  // Семантические
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Границы и разделители
  border: {
    DEFAULT: '#E5E7EB',
    light: '#F3F4F6',
  },
} as const;

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
} as const;

export const typography = {
  fontFamily: {
    heading: 'var(--font-manrope), system-ui, sans-serif',
    body: 'var(--font-inter), system-ui, sans-serif',
  },
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',   // 4px
  md: '0.375rem',  // 6px
  lg: '0.5rem',    // 8px
  xl: '0.75rem',   // 12px
  '2xl': '1rem',   // 16px
  full: '9999px',
} as const;

export const boxShadow = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 4px 12px rgba(0, 0, 0, 0.08)', // Карточки оборудования
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
} as const;

export const transitions = {
  fast: '150ms ease',
  normal: '250ms ease',
  slow: '350ms ease',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  hidden: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  modal: 1200,
  popover: 1300,
  tooltip: 1400,
} as const;
