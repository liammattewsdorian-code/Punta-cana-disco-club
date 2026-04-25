/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#eab308',
          500: '#d4af37',
          600: '#b8860b',
        }
      }
    },
  },
  plugins: [],
}