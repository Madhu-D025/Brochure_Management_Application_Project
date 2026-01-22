/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    fontFamily: {
      'poppins': ['Poppins', 'sans-serif'],
      'satoshi': ['Satoshi', 'sans-serif'],
    },
    extend: {
      colors: {
        'deep-purple': '#26203B', // Custom deep purple
        'dark-text': '#111111',    // New color added here
      },
    },
  },
  plugins: [],
}

