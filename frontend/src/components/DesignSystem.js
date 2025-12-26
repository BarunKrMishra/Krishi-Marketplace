// Design System Constants
// This file contains design tokens and reusable styles

export const colors = {
  primary: {
    main: '#2e7d32', // Green - agriculture theme
    light: '#4caf50',
    dark: '#1b5e20',
    contrast: '#ffffff'
  },
  secondary: {
    main: '#ff6f00', // Orange accent
    light: '#ff9800',
    dark: '#e65100',
    contrast: '#ffffff'
  },
  success: '#4caf50',
  error: '#f44336',
  warning: '#ff9800',
  info: '#2196f3',
  background: {
    default: '#f5f5f5',
    paper: '#ffffff'
  },
  text: {
    primary: 'rgba(0, 0, 0, 0.87)',
    secondary: 'rgba(0, 0, 0, 0.6)',
    disabled: 'rgba(0, 0, 0, 0.38)'
  }
};

export const typography = {
  fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: '2.5rem',
    fontWeight: 500,
    lineHeight: 1.2
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 500,
    lineHeight: 1.3
  },
  h3: {
    fontSize: '1.75rem',
    fontWeight: 500,
    lineHeight: 1.4
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 500,
    lineHeight: 1.4
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 500,
    lineHeight: 1.5
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 500,
    lineHeight: 1.6
  },
  body1: {
    fontSize: '1rem',
    lineHeight: 1.5
  },
  body2: {
    fontSize: '0.875rem',
    lineHeight: 1.43
  },
  button: {
    fontSize: '0.875rem',
    fontWeight: 500,
    textTransform: 'uppercase'
  }
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px'
};

export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920
};

export const shadows = {
  sm: '0 1px 2px rgba(0,0,0,0.05)',
  md: '0 2px 4px rgba(0,0,0,0.1)',
  lg: '0 4px 8px rgba(0,0,0,0.15)',
  xl: '0 8px 16px rgba(0,0,0,0.2)'
};

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  round: '50%'
};

// Component styles
export const componentStyles = {
  card: {
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    boxShadow: shadows.md,
    backgroundColor: colors.background.paper
  },
  button: {
    primary: {
      backgroundColor: colors.primary.main,
      color: colors.primary.contrast,
      padding: `${spacing.sm} ${spacing.lg}`,
      borderRadius: borderRadius.md,
      border: 'none',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: colors.primary.dark
      }
    },
    secondary: {
      backgroundColor: colors.secondary.main,
      color: colors.secondary.contrast,
      padding: `${spacing.sm} ${spacing.lg}`,
      borderRadius: borderRadius.md,
      border: 'none',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: colors.secondary.dark
      }
    }
  },
  input: {
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    border: `1px solid ${colors.text.disabled}`,
    fontSize: typography.body1.fontSize,
    '&:focus': {
      outline: 'none',
      borderColor: colors.primary.main
    }
  }
};

// Accessibility
export const accessibility = {
  focusVisible: {
    outline: `2px solid ${colors.primary.main}`,
    outlineOffset: '2px'
  },
  minTouchTarget: '44px', // Minimum touch target size
  colorContrast: {
    normal: 4.5, // WCAG AA
    large: 3.0 // WCAG AA for large text
  }
};

export default {
  colors,
  typography,
  spacing,
  breakpoints,
  shadows,
  borderRadius,
  componentStyles,
  accessibility
};

