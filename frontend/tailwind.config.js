/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nav: '#142c30',
        teal: {
          DEFAULT: '#087e78',
          dark: '#06635e',
          light: '#e5f4f1',
        },
        ink: '#202d3c',
        muted: '#657487',
        line: '#e2e8ee',
        bg: '#f4f6f9',
        amber: {
          DEFAULT: '#9e6312',
          bg: '#fff1d9',
        },
        danger: {
          DEFAULT: '#b54848',
          bg: '#fce8e8',
        },
        purple: {
          DEFAULT: '#69549a',
          bg: '#eeeafa',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
