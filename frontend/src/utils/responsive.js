// Responsive utility functions
import { useMediaQuery, useTheme } from '@mui/material';

export const useIsMobile = () => {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.down('sm'));
};

export const useIsTablet = () => {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.between('sm', 'md'));
};

export const useIsDesktop = () => {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.up('md'));
};

// Responsive grid columns
export const getGridColumns = (isMobile, isTablet) => {
  if (isMobile) return 12; // Full width on mobile
  if (isTablet) return 6;  // 2 columns on tablet
  return 4; // 3 columns on desktop
};

