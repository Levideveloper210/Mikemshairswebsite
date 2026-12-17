/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EE',
        charcoal: '#22262D',
        slateShop: '#2E333B',
        gold: '#C6A15B',
        goldLight: '#E3C98F',
        burgundy: '#5C1A24',
        chocolate: '#3B241A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        soft: '0 24px 60px rgba(34, 38, 45, 0.14)',
        card: '0 16px 40px rgba(34, 38, 45, 0.10)',
      },
    },
  },
  plugins: [],
};
