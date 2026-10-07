import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0C0B0A',
        surface: {
          DEFAULT: '#141311',
          raised: '#1C1B18',
          hover: '#242320',
          subtle: '#11100E',
        },
        paper: {
          DEFAULT: '#F6F3EC',
          muted: '#C4C0B5',
          dim: '#9E9B91',
          dark: '#141311',
        },
        accent: {
          DEFAULT: '#E05A38',
          hover: '#F06846',
          muted: '#8C3720',
          glow: 'rgba(224, 90, 56, 0.15)',
        },
        ochre: {
          DEFAULT: '#E59838',
          subtle: '#38260F',
        },
        border: {
          hairline: 'rgba(246, 243, 236, 0.08)',
          strong: 'rgba(246, 243, 236, 0.16)',
          accent: 'rgba(224, 90, 56, 0.3)',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter-tight)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'cinematic': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
