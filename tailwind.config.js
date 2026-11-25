/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff9ff',
          100: '#def1ff',
          200: '#b6e6ff',
          300: '#75d4ff',
          400: '#2cbeff',
          500: '#00a4f4',
          600: '#0084d4',
          700: '#0069ab',
          800: '#00598d',
          900: '#064a74',
          950: '#042f4d',
        },
        neutralx: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
        }
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', '"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft-card': '3px 9px 22px 0px rgba(0, 0, 0, 0.06)',
        'soft-glow': '3px 9px 36px 0px rgba(123, 212, 255, 0.25)',
        'soft-btn': '-8px 8px 14px 0px rgba(0, 0, 0, 0.06)',
        'dark-card': '0 12px 32px -8px rgba(0, 164, 244, 0.14)',
      },
    },
  },
  plugins: [],
}
