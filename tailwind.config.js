/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        asili: {
          dark: '#10251F',
          green: '#1D5946',
          light: '#3B8066',
          gold: '#D6A84F',
          cream: '#F5F1E7',
        },
      },
      boxShadow: {
        soft: '0 12px 36px rgba(16, 37, 31, 0.07)',
      },
    },
  },
  plugins: [],
}
