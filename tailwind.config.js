/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './source/assets/js/**/*.js',
    './soukalahadd-private/app/Templates/**/*.php',
    './source/pages/*.html',
  ],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        market: {
          paper: '#f7f4ed',
          ink: '#242921',
          moss: '#34483a',
          clay: '#b95b3f',
          saffron: '#f0bb66',
        },
      },
      fontFamily: {
        sans: ['DM Sans Variable', 'Noto Sans Arabic Variable', 'sans-serif'],
        display: ['Playfair Display Variable', 'Noto Sans Arabic Variable', 'serif'],
      },
    },
  },
  plugins: [],
};
