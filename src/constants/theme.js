export const COLORS = {
  primary: '#FF6436',     // Orange
  secondary: '#D5ECFA',   // Light Blue
  background: '#FEFEFE',  // Off White
  surface: '#F4F4F4',     // Light Gray
  dark: '#191A1F',        // Dark Gray/Black
  text: {
    primary: '#191A1F',
    secondary: '#666666',
    light: '#999999',
    white: '#FEFEFE'
  },
  gradient: {
    primary: ['#FF6436', '#FF8A65'],
    secondary: ['#D5ECFA', '#E3F2FD'],
    dark: ['#191A1F', '#2C2C2C']
  }
};

export const FONTS = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold'
};

export const SIZES = {
  // Font sizes
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  body: 16,
  caption: 14,
  small: 12,
  
  // Spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Border radius
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999
  }
};

export const SHADOWS = {
  light: {
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  medium: {
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5
  },
  heavy: {
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8
  }
};
