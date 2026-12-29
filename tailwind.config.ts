import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060E1B',
          900: '#0B192C',
          800: '#132744',
          700: '#1D3961',
        },
        gold: {
          300: '#F5E09B',
          400: '#E5C158',
          500: '#D4AF37',
          600: '#B58D22',
          700: '#8E6D18',
        },
        ivory: {
          50: '#FCFBF8',
          100: '#F7F4ED',
          200: '#ECE6D8',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
