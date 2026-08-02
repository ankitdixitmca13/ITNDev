/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '475px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        navy: {
          950: 'var(--navy-950)',
          900: 'var(--navy-900)',
          800: 'var(--navy-800)',
          700: 'var(--navy-700)',
        },
        brand: {
          50: 'var(--blue-50)',
          100: 'var(--blue-100)',
          200: 'var(--blue-200)',
          500: 'var(--blue-500)',
          600: 'var(--blue-600)',
          700: 'var(--blue-700)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          muted: 'var(--surface-muted)',
          elevated: 'var(--surface-elevated)',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          muted: 'var(--ink-muted)',
          subtle: 'var(--ink-subtle)',
          inverse: 'var(--ink-inverse)',
        },
        accent: {
          teal: 'var(--accent-teal)',
          amber: 'var(--accent-amber)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        /* Hero H1 — scales via .text-display in CSS */
        display: [
          '2rem',
          { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' },
        ],
        'heading-1': [
          '2rem',
          { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' },
        ],
        /* Section title — 34–38px */
        'heading-2': [
          '2.125rem',
          { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '600' },
        ],
        /* Card title — 20–22px */
        'heading-3': [
          '1.25rem',
          { lineHeight: '1.3', letterSpacing: '-0.015em', fontWeight: '600' },
        ],
        /* Hero / section subtitle — 18px */
        lead: ['1.125rem', { lineHeight: '1.55', fontWeight: '400' }],
        /* Body — 16px */
        body: ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        /* Nav — 15px */
        caption: ['0.9375rem', { lineHeight: '1.5', fontWeight: '500' }],
        /* Buttons — 15px */
        button: ['0.9375rem', { lineHeight: '1.25', fontWeight: '600' }],
        /* Footer — 14px */
        footer: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        overline: [
          '0.6875rem',
          { lineHeight: '1.4', letterSpacing: '0.1em', fontWeight: '600' },
        ],
      },
      spacing: {
        /* 8px system: section = 80px */
        section: '5rem',
        gutter: 'clamp(1rem, 4vw, 2rem)',
      },
      maxWidth: {
        /* Standard content width — 1280px */
        content: '80rem',
        narrow: '40rem',
        prose: '40rem',
      },
      borderRadius: {
        sm: '0.375rem',
        DEFAULT: '0.5rem',
        md: '0.625rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10, 22, 40, 0.04), 0 8px 24px rgba(10, 22, 40, 0.06)',
        elevated:
          '0 2px 4px rgba(10, 22, 40, 0.04), 0 16px 40px rgba(10, 22, 40, 0.1)',
        focus: '0 0 0 3px rgba(30, 122, 229, 0.35)',
        cta: '0 6px 18px rgba(21, 101, 192, 0.22)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.5s ease both',
        marquee: 'marquee 40s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
