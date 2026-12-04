/**
 * Tailwind reads every value from the design tokens in src/design/tokens.css.
 * Change a token there and the whole site follows; nothing here hardcodes a colour.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '380px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        red: { 900: 'var(--ci-red-900)', 700: 'var(--ci-red-700)', 600: 'var(--ci-red-600)', 500: 'var(--ci-red-500)' },
        yellow: { 500: 'var(--ci-yellow-500)', 400: 'var(--ci-yellow-400)', 200: 'var(--ci-yellow-200)' },
        cream: 'var(--ci-cream)',
        paper: 'var(--ci-paper)',
        ink: { DEFAULT: 'var(--ci-ink)', soft: 'var(--ci-ink-soft)', mute: 'var(--ci-ink-mute)' },
        line: 'var(--ci-line)',
      },
      fontFamily: {
        display: ['"Baloo Bhaijaan 2"', 'Tajawal', 'system-ui', 'sans-serif'],
        body: ['Rubik', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'd-1': ['var(--ci-text-d1)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'd-2': ['var(--ci-text-d2)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'd-3': ['var(--ci-text-d3)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'h-1': ['var(--ci-text-h1)', { lineHeight: '1.15' }],
        'h-2': ['var(--ci-text-h2)', { lineHeight: '1.2' }],
        'h-3': ['var(--ci-text-h3)', { lineHeight: '1.3' }],
        'b-1': ['var(--ci-text-b1)', { lineHeight: '1.7' }],
        'b-2': ['var(--ci-text-b2)', { lineHeight: '1.65' }],
        'cap': ['var(--ci-text-cap)', { lineHeight: '1.4', letterSpacing: '0.06em' }],
      },
      spacing: {
        section: 'var(--ci-space-section)',
        band: 'var(--ci-space-band)',
      },
      borderRadius: {
        xs: 'var(--ci-radius-xs)', sm: 'var(--ci-radius-sm)', md: 'var(--ci-radius-md)',
        lg: 'var(--ci-radius-lg)', xl: 'var(--ci-radius-xl)', pill: 'var(--ci-radius-pill)',
      },
      boxShadow: {
        sm: 'var(--ci-shadow-sm)', md: 'var(--ci-shadow-md)', lg: 'var(--ci-shadow-lg)',
        sticker: 'var(--ci-shadow-sticker)', inset: 'var(--ci-shadow-inset)',
      },
      transitionTimingFunction: { std: 'var(--ci-ease-std)', out: 'var(--ci-ease-out)' },
      transitionDuration: { 1: 'var(--ci-dur-1)', 2: 'var(--ci-dur-2)', 3: 'var(--ci-dur-3)' },
      maxWidth: { shell: 'var(--ci-shell)' },
    },
  },
  plugins: [],
}
