/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html}'
  ],
  theme: {
    extend: {
      colors: {
        'pink-purple-from': '#ff6ec7',
        'pink-purple-to': '#7c3aed'
      }
    }
  },
  plugins: []
}
