/**
 * الشريعي design tokens -> Tailwind.
 * Every value points at src/design/tokens.css; nothing here hardcodes a colour.
 *
 * The second half of the colour map is a compatibility layer: a handful of
 * utility screens (admin, courier, tracking) still use the v1 names, and those
 * names now resolve to the same red/yellow system so no page can fall back to
 * a black or a cream surface.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
    },
    extend: {
      colors: {
        canvas: {
          DEFAULT: 'rgb(var(--sh-canvas-rgb) / <alpha-value>)',
          deep: 'rgb(var(--sh-canvas-deep-rgb) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--sh-surface-rgb) / <alpha-value>)',
          soft: 'rgb(var(--sh-surface-soft-rgb) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--sh-ink-rgb) / <alpha-value>)',
          dim: 'var(--sh-ink-dim)',
          mute: 'var(--sh-ink-mute)',
          faint: 'var(--sh-ink-faint)',
        },
        accent: {
          DEFAULT: 'rgb(var(--sh-accent-rgb) / <alpha-value>)',
          hot: 'rgb(var(--sh-accent-hot-rgb) / <alpha-value>)',
        },
        'on-accent': 'rgb(var(--sh-on-accent-rgb) / <alpha-value>)',
        brand: 'rgb(var(--sh-brand-rgb) / <alpha-value>)',
        line: 'var(--sh-line)',
        'line-soft': 'var(--sh-line-soft)',
        scrim: 'var(--sh-scrim)',
        inset: 'var(--sh-inset)',
        photo: 'var(--sh-surface-soft)',

        /* --- v1 names, resolved into the new system ---------------- */
        cream: 'rgb(var(--sh-canvas-rgb) / <alpha-value>)',
        paper: 'rgb(var(--sh-surface-rgb) / <alpha-value>)',
        red: {
          900: 'rgb(var(--sh-brand-rgb) / <alpha-value>)',
          700: 'rgb(var(--sh-brand-rgb) / <alpha-value>)',
          600: 'rgb(var(--sh-accent-rgb) / <alpha-value>)',
          500: 'rgb(var(--sh-accent-hot-rgb) / <alpha-value>)',
        },
        yellow: {
          500: 'rgb(var(--sh-accent-rgb) / <alpha-value>)',
          400: 'rgb(var(--sh-accent-rgb) / <alpha-value>)',
          200: 'rgb(var(--sh-accent-hot-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--sh-font-display)'],
        body: ['var(--sh-font-body)'],
      },
      fontSize: {
        d1: ['var(--sh-text-d1)', { lineHeight: 'var(--sh-leading-tight)', letterSpacing: '-0.01em' }],
        d2: ['var(--sh-text-d2)', { lineHeight: 'var(--sh-leading-tight)', letterSpacing: '-0.01em' }],
        h1: ['var(--sh-text-h1)', { lineHeight: 'var(--sh-leading-snug)' }],
        h2: ['var(--sh-text-h2)', { lineHeight: 'var(--sh-leading-snug)' }],
        h3: ['var(--sh-text-h3)', { lineHeight: 'var(--sh-leading-snug)' }],
        b1: ['var(--sh-text-b1)', { lineHeight: 'var(--sh-leading-body)' }],
        b2: ['var(--sh-text-b2)', { lineHeight: 'var(--sh-leading-snug)' }],
        cap: ['var(--sh-text-cap)', { lineHeight: '1.3' }],
      },
      borderRadius: {
        sm: 'var(--sh-radius-sm)',
        md: 'var(--sh-radius-md)',
        lg: 'var(--sh-radius-lg)',
        xl: 'var(--sh-radius-xl)',
        pill: 'var(--sh-radius-pill)',
      },
      spacing: {
        section: 'var(--sh-space-section)',
        header: 'var(--sh-header-h)',
      },
      maxWidth: {
        shell: 'var(--sh-shell)',
      },
      boxShadow: {
        1: 'var(--sh-shadow-1)',
        2: 'var(--sh-shadow-2)',
        3: 'var(--sh-shadow-3)',
        glow: 'var(--sh-shadow-glow)',
        'accent-glow': 'var(--sh-shadow-accent)',
      },
      transitionDuration: {
        1: 'var(--sh-dur-1)',
        2: 'var(--sh-dur-2)',
        3: 'var(--sh-dur-3)',
      },
      transitionTimingFunction: {
        std: 'var(--sh-ease-std)',
        out: 'var(--sh-ease-out)',
      },
      keyframes: {
        rise: {
          from: { opacity: 0, transform: 'translateY(18px)' },
          to: { opacity: 1, transform: 'none' },
        },
        fade: { from: { opacity: 0 }, to: { opacity: 1 } },
        pop: {
          from: { opacity: 0, transform: 'scale(.96) translateY(8px)' },
          to: { opacity: 1, transform: 'none' },
        },
        pulseAccent: {
          '0%,100%': { boxShadow: '0 0 20px rgba(255,212,0,.22)' },
          '50%': { boxShadow: '0 0 42px rgba(255,212,0,.55)' },
        },
      },
      animation: {
        rise: 'rise .6s cubic-bezier(.2,.7,.2,1) both',
        fade: 'fade .4s ease both',
        pop: 'pop .22s ease-out both',
        'pulse-accent': 'pulseAccent 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
