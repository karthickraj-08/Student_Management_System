/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        terra: { DEFAULT: '#c75c2e', light: '#dc7a4f', dark: '#a24823', pale: '#f5ddd0' },
        olive: { DEFAULT: '#4a5e3a', light: '#6b8455', dark: '#354529', pale: '#dce6d4' },
        sand: { DEFAULT: '#d4a574', light: '#e2be95', dark: '#b8864e', pale: '#f0e3d3' },
        clay: { DEFAULT: '#8b6e5a', light: '#a68d7c', dark: '#6d5443' },
        danger: { DEFAULT: '#b04040', light: '#c95a5a' },
        linen: {
          DEFAULT: '#faf5ef',
          warm: '#f4ece1',
          card: '#ffffff',
          hover: '#f9f3ea',
          border: '#e8ddd0',
          dark: '#ded3c3',
        },
        ink: { DEFAULT: '#2c2416', soft: '#5c5144', muted: '#8f8477', faint: '#b5ac9f' },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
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
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(30px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out forwards',
        'fade-in': 'fade-in 0.3s ease-out forwards',
        'slide-up': 'slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'spin-slow': 'spin-slow 1.2s linear infinite',
      },
    },
  },
  plugins: [],
};
