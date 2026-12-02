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
      main: '#F45B69',
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained',
        sx: {
          borderRadius: '.5rem',
          fontSize: '.8rem',
          padding: '.5rem 1rem',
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
      defaultProps: {
        maxWidth: 'lg',
      },
    },
    MuiStack: {
      defaultProps: {
        direction: 'row',
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        fullWidth: true,
      },
    },
    MuiTypography: {
      defaultProps: {
        color: 'text.primary',
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(15px)',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        root: {
          borderRadius: '1.5rem',
        },
      },
    },
  },
  typography: {
    fontFamily: ['Lexend', 'sans-serif'].join(','),
  },
});

export default theme;
