/**
 * Single source of truth for Design System A (Netflix Careers)
 * and Design System B (Rahul A Dharwadkar).
 * All components import tokens from here — zero hardcoded hex/px anywhere.
 */

export const netflix = {
  bg: '#201C1B',
  accent: '#E50914',
  textSecondary: '#979494',
  textLight: '#F7F5F5',
  white: '#FFFFFF',
  fonts: {
    sans: "'Netflix Sans', 'Arial Black', 'Helvetica Neue', Arial, sans-serif",
    condensed: "'Netflix Sans Condensed', 'Arial Black', 'Helvetica Neue', Arial, sans-serif",
    serif: "'Times New Roman', serif",
  },
  type: {
    xs: '10px',
    sm: '13px',
    base: '16px',
    lg: '18px',
    xl: '19px',
    '2xl': '27px',
    '3xl': '93px',
    '4xl': '234px',
  },
  weight: {
    regular: 400,
    bold: 700,
    black: 900,
  },
  spacing: {
    s1: '1px',
    s2: '2px',
    s5: '5px',
    s6: '6px',
    s8: '8px',
    s10: '10px',
    s12: '12px',
    s20: '20px',
    s23: '23px',
    s24: '24px',
    s29: '29px',
    s30: '30px',
    s32: '32px',
    s58: '58px',
    s60: '60px',
    s156: '156px',
  },
  radius: {
    sm: '4px',
    md: '5px',
    lg: '10px',
    circle: '50%',
    pill: '60px',
  },
} as const;

export const rahul = {
  bg: '#FAFAF9',
  text: '#0E0E0C',
  text2: '#666666',
  border: '#E5E7EB',
  dark1: '#70705C',
  dark2: '#8C8C73',
  light1: '#AEAE9D',
  light2: '#D1D1C7',
  light3: '#E8E8E3',
  fonts: {
    body: "var(--font-general-sans), 'GeneralSans-Variable', ui-sans-serif, sans-serif",
    display: "var(--font-cabinet-grotesk), 'CabinetGrotesk-Variable', ui-sans-serif, sans-serif",
  },
  type: {
    xs: '16px',
    sm: '18px',
    base: '21px',
    lg: '24px',
    xl: '160px',
    '2xl': '243px',
  },
  weight: {
    regular: 400,
    medium: 500,
    bold: 700,
  },
  spacing: {
    s4: '4px',
    s6: '6px',
    s8: '8px',
    s12: '12px',
    s20: '20px',
    s24: '24px',
    s28: '28px',
    s32: '32px',
    s36: '36px',
    s40: '40px',
    s64: '64px',
    s80: '80px',
    s112: '112px',
    s279: '279px',
  },
  radius: {
    sm: '6px',
    full: '9999px',
  },
} as const;

export const easeBase = [0.4, 0, 0.2, 1] as const;
export const easeSlow = [0.33, 0, 0.2, 1] as const;
