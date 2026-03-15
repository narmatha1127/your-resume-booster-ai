/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A1F44',
        secondary: '#10B981',
        accent: '#0D9488',
      },
    },
  },
  plugins: [],
}
