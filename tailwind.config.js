/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F2DFC7',
        cream: '#F8F2EA',
        terracotta: '#D65A24',
        burnt: '#A83A16',
        copper: '#B76B42',
        sand: '#D8A15B',
        charcoal: '#241719',
        soft: '#FFFDFC',
        ink: '#3C2C2E',
        line: '#E6D8C6',
        ribbon: '#6B3FA0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Sans Ethiopic"', 'Georgia', 'serif'],
        sans: ['Manrope', '"Noto Sans Ethiopic"', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 40px -28px rgba(36, 23, 25, 0.55)',
      },
    },
  },
  plugins: [],
};
