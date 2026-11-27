import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0D0F14',
          'elev-1': '#12151C',
          'elev-2': '#1A1E27',
          'elev-3': '#232835',
          inset: '#0A0C10',
        },
        text: {
          primary: '#F2F4F8',
          secondary: '#A8B0BF',
          muted: '#6B7280',
          inverse: '#0D0F14',
        },
        accent: {
          DEFAULT: '#E5342B',
          hover: '#FF463C',
          active: '#C2241C',
          soft: 'rgba(229, 52, 43, 0.12)',
        },
        status: {
          success: '#35D07F',
          warning: '#F5B93E',
          danger: '#E5342B',
          info: '#4DA3FF',
        },
        line: {
          subtle: 'rgba(255, 255, 255, 0.06)',
          DEFAULT: 'rgba(255, 255, 255, 0.10)',
          strong: 'rgba(255, 255, 255, 0.16)',
          accent: 'rgba(229, 52, 43, 0.50)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-lg': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['1.5rem', { lineHeight: '1.25' }],
        'display-sm': ['1.125rem', { lineHeight: '1.4' }],
        'body-lg': ['1.0625rem', { lineHeight: '1.6' }],
        body: ['0.9375rem', { lineHeight: '1.6' }],
        caption: ['0.8125rem', { lineHeight: '1.5' }],
        micro: ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      boxShadow: {
        panel: '0 8px 32px rgba(0, 0, 0, 0.45)',
        float: '0 12px 48px rgba(0, 0, 0, 0.6)',
        accent: '0 4px 24px rgba(229, 52, 43, 0.35)',
      },
      spacing: {
        sidebar: '260px',
        header: '64px',
      },
      backdropBlur: {
        glass: '16px',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(229, 52, 43, 0.35)' },
          '50%': { boxShadow: '0 0 20px rgba(229, 52, 43, 0.55)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
