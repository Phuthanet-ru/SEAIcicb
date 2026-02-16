/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kku-gold': '#b8ffec',      // สีทอง มข.
        'kku-maroon': '#2e0404',    // สีแดงเลือดหมู มข.
      },
    },
  },
  plugins: [],
}