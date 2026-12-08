/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        ivory: '#E8E7E2',
        forest: '#264233',
        charcoalgreen: '#2B362E',
        slategreen: '#2F3C35',
        softgold: '#B5A486',
        sagecream: '#BCC2A8',
        mutedsage: '#989F8F',
        nearblack: '#1A1C17',
      },
    },
  },
  plugins: [],
};
