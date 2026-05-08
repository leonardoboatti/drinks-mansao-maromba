/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight-plum': '#1A0B2E',
        'electric-magenta': '#FF00FF',
        'circuit-green': '#00FF41',
        'dark': '#000000',
        'gray-900': '#111111',
        'gray-800': '#222222',
        'gray-700': '#333333',
        'gray-400': '#999999',
      },
      fontFamily: {
        'sans': ['"Hanken Grotesk"', 'sans-serif'],
        'display': ['Anton', 'sans-serif'],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      borderRadius: {
        'none': '0',
        'sm': '0',
        DEFAULT: '0',
        'md': '0',
        'lg': '0',
        'xl': '0',
        '2xl': '0',
        '3xl': '0',
        'full': '0',
      },
      boxShadow: {
        'neon-magenta': '0 0 10px #FF00FF',
        'neon-green': '0 0 10px #00FF41',
      }
    },
  },
  plugins: [],
}
