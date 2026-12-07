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
        obsidian: '#121212',
        forest: '#062419',
        sagegreen: '#173A2A',
        metallic: '#CFA75C',
        champagne: '#E8D09B',
      },
    },
  },
  plugins: [],
};
