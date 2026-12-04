/**
 * JS mirror of src/design/tokens.css.
 * Use this only where a value must exist in JavaScript (charts, canvas,
 * framer-motion variants). Everything visual should use the CSS tokens.
 */
export const color = {
  red: { 900: '#6E0509', 700: '#8A0B0F', 600: '#B61115', 500: '#D8161F' },
  yellow: { 500: '#EFD100', 400: '#FFF123', 200: '#FFF7B8' },
  cream: '#FFF7EE',
  paper: '#FFFFFF',
  ink: '#14100E',
  inkSoft: '#4A3F39',
  inkMute: '#8A7A70',
  line: '#E9DDD2',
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
