import { createTheme, type Shadows } from '@mui/material/styles';

const appShadows: Shadows = [
  'none',
  '0 2px 8px rgba(15, 23, 42, 0.04)',
  '0 8px 24px rgba(15, 23, 42, 0.08)',
  '0 14px 40px rgba(15, 23, 42, 0.10)',
  '0 18px 48px rgba(15, 23, 42, 0.12)',
  ...Array<string>(20).fill('0 18px 48px rgba(15, 23, 42, 0.12)')
] as Shadows;

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3949ab'
    },
    secondary: {
      main: '#0f766e'
    },
    background: {
      default: '#f5f7fb',
      paper: '#ffffff'
    }
  },
  shape: {
    borderRadius: 18
  },
  typography: {
    fontFamily: 'Aptos, Segoe UI, sans-serif',
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.04em'
    },
    h6: {
      fontWeight: 700
    },
    button: {
      textTransform: 'none',
      fontWeight: 700
    }
  },
  shadows: appShadows,
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(15, 23, 42, 0.08)'
        }
      }
    }
  }
});
