/**
 * JS mirror of src/design/tokens.css.
 * Use this only where a value must exist in JavaScript (charts, canvas,
 * framer-motion variants). Everything visual should use the CSS tokens.
 */
export const color = {
  red: { 900: '#5A030B', 700: '#8C0A18', 600: '#C8102E', 500: '#D9121F' },
  yellow: { 500: '#F0B429', 400: '#FFC72C', 200: '#FFE9AE' },
  cream: '#FFF8DE',
  paper: '#FFFDF2',
  ink: '#1A1206',
  inkSoft: '#4B3D22',
  inkMute: '#6B5A38',
  line: '#F0DFB0',
}

export const font = {
  display: '"Baloo Bhaijaan 2", Tajawal, system-ui, sans-serif',
  body: 'Rubik, "IBM Plex Sans Arabic", system-ui, sans-serif',
}

export const radius = { xs: 6, sm: 10, md: 16, lg: 24, xl: 36, pill: 999 }

export const duration = { fast: 0.12, base: 0.22, slow: 0.42 }

export const ease = {
  std: [0.2, 0.7, 0.2, 1],
  out: [0.16, 1, 0.3, 1],
}

export const shadow = {
  sm: '0 1px 2px rgba(20,16,14,.06)',
  md: '0 10px 28px -14px rgba(20,16,14,.28)',
  lg: '0 32px 70px -30px rgba(20,16,14,.38)',
}

export const layout = { shell: '76rem' }
