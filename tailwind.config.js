export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#18202f',
        paper: '#f6f2ea',
        clay: '#bf6f45',
        sage: '#57715e',
        lake: '#2d6a78',
        gold: '#d7a847',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(24, 32, 47, 0.12)',
      },
    },
  },
  plugins: [],
};
