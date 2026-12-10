/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: { 50: '#fbf8f4', 100: '#f4ede5', 200: '#e9dacb', 300: '#d7bda5', 400: '#bc987a', 500: '#a47759', 600: '#895d45', 700: '#6e4838', 800: '#5d3d32', 900: '#4f352d', 950: '#2d1b14' },
        cream: '#fffaf2',
        moss: '#536449',
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Fraunces', 'serif'] },
      boxShadow: { soft: '0 18px 60px -24px rgba(79, 53, 45, 0.3)' },
    },
  },
  plugins: [],
}
