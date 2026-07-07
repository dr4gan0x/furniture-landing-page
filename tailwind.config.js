/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        primary: '#054C73',
        'text-dark': '#333333',
        'text-gray': '#666666',
        'bg-page': '#FCFCFC',
        'bg-light': '#F2F5FF',
        'hero-card': '#DFE9F4',
        navy: '#011C42',
        'footer-bg': '#03344F',
        'circle-green': '#09513B',
        divider: '#D7D6D6',
      },
    },
  },
  plugins: [],
}
