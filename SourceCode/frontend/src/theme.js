import { createTheme } from '@mui/material/styles';

// Material UI bileşenlerinin Lunarcana renkleriyle görünmesi için ortak tema
const lunarTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#e2b857', contrastText: '#190d2e' },
    secondary: { main: '#b79cff' },
    background: { paper: '#1d0f36', default: '#10091b' },
    text: { primary: '#fff6df', secondary: '#dfd2f5' }
  },
  typography: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 15,
    button: { fontFamily: "'Cinzel', serif", letterSpacing: '0.06em' }
  },
  shape: { borderRadius: 12 }
});

export default lunarTheme;
