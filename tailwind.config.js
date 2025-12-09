/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'bar-grow': 'growUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        growUp: {
          'from': { height: '0%', opacity: '0' },
          'to': { opacity: '1' }
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}