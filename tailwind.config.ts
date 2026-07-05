import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        bg: {
          base: 'var(--bg-base)',
          surface: 'var(--bg-surface)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
        },
        border: {
          subtle: 'var(--border-subtle)',
        },
        action: {
          'primary-bg': 'var(--action-primary-bg)',
          'primary-text': 'var(--action-primary-text)',
        },
        danger: 'var(--danger)',
        'danger-bg': 'var(--danger-bg)',
        amber: 'var(--warning-amber)',
        footer: 'var(--footer-bg)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      fontSize: {
        'display-hero': ['clamp(2.5rem, 8vw, 6rem)', { lineHeight: '1', fontWeight: '800' }],
        'display-h2': ['clamp(1.75rem, 4vw, 2.5rem)', { lineHeight: '1.1', fontWeight: '700' }],
        'heading-lg': ['1.75rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-md': ['1.25rem', { lineHeight: '1.3', fontWeight: '600' }],
        'body-md': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        'label-sm': ['0.75rem', { lineHeight: '1.4', fontWeight: '500' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        pill: 'var(--radius-pill)',
      },
      spacing: {
        1.5: 'var(--space-1)',
        2.5: 'var(--space-2)',
        3.5: 'var(--space-3)',
      },
      boxShadow: {
        hover: 'var(--shadow-hover)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
        'bounce-chevron': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(6px)' } },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        shimmer: 'shimmer 2s infinite linear',
        'bounce-chevron': 'bounce-chevron 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
