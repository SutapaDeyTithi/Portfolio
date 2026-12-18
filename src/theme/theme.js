import { createTheme } from '@mui/material/styles';

const font = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

// Clean theme: one font, neutral colors, one accent
const getTheme = (mode) => {
  const light = mode === 'light';
  const accent = light ? '#a8551a' : '#e67e22';
  const text = light ? '#111827' : '#f3f4f6';
  const divider = light ? '#e5e7eb' : '#2a2f3a';

  return createTheme({
    palette: {
      mode,
      primary: { main: accent },
      secondary: { main: accent },
      background: {
        default: light ? '#ffffff' : '#0f1115',
        paper: light ? '#ffffff' : '#171a21',
        alternate: light ? '#f9fafb' : '#171a21',
      },
      text: { primary: text, secondary: light ? '#4b5563' : '#a7adb8' },
      divider,
    },
    typography: {
      fontFamily: font,
      h1: { fontWeight: 700, letterSpacing: '-0.025em' },
      h4: { fontWeight: 600, letterSpacing: '-0.015em' },
      h6: { fontWeight: 600 },
      body1: { fontSize: '1.05rem', lineHeight: 1.7 },
      body2: { fontSize: '0.95rem', lineHeight: 1.6 },
      button: { textTransform: 'none', fontWeight: 500 },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: 'none',
            backgroundImage: 'none',
            border: `1px solid ${divider}`,
            transition: 'border-color 0.2s ease',
            '&:hover': { borderColor: accent },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: { boxShadow: 'none', backgroundImage: 'none', borderBottom: `1px solid ${divider}` },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            backgroundColor: light ? '#f3f4f6' : '#232833',
          },
        },
      },
    },
  });
};

export default getTheme;
