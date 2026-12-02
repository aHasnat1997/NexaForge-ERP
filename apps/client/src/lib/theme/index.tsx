'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: {
      main: '#0F766E',
      light: '#14B8A6',
      dark: '#115E59',
    },
    secondary: {
      main: '#F59E0B',
    },
    grey: {
      '400': 'rgba(162, 161, 168, 0.20)',
    },
    text: {
      primary: '#16151C',
      secondary: '#64748B',
    },
    success: {
      main: '#10B981',
    },
    warning: {
      main: '#F59E0B',
    },
    error: {
      main: '#EF4444',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained',
        sx: {
          borderRadius: '.5rem',
          fontSize: '.85rem',
          padding: '.5rem 1.25rem',
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
    MuiCard: {
      defaultProps: {
        sx: {
          borderRadius: '1rem',
          border: '0.5px solid rgba(162, 161, 168, 0.20)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        },
      },
    },
    MuiIconButton: {
      defaultProps: {
        sx: {
          border: '.5px solid',
          borderRadius: '.5rem',
        },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
    },
    MuiStack: {
      defaultProps: { direction: 'row' },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', fullWidth: true },
    },
    MuiTypography: {
      defaultProps: { color: 'text.primary' },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(15px)',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: '1.5rem' },
      },
    },
    MuiChip: {
      defaultProps: {
        sx: { borderRadius: '.5rem', fontWeight: 500 },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { backgroundColor: '#F1F5F9' },
      },
    },
  },
  typography: {
    fontFamily: ['Lexend', 'sans-serif'].join(','),
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
});

export default theme;
