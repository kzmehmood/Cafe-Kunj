/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#07140e',
          900: '#0b1f15',
          800: '#10291c',
          700: '#163825',
          600: '#1e4a31',
          500: '#2a5f40',
          400: '#4a7d5e',
          300: '#7fa68c',
          200: '#b3cbbd',
          100: '#dce8e0',
        },
        cream: {
          50: '#fdfbf5',
          100: '#faf5ea',
          200: '#f3ead6',
          300: '#e9dcc0',
          400: '#dcc9a0',
        },
        gold: {
          600: '#9a7b2d',
          500: '#b8933a',
          400: '#cfa94e',
          300: '#e0c47c',
          200: '#eeddb1',
        },
        charcoal: '#121210',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.2s ease both',
      },
    },
  },
  plugins: [],
};
