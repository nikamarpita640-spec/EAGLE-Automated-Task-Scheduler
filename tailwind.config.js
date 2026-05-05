/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'fade-in':  'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'fly':      'fly 2.2s ease-in-out forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fly: {
          '0%':   { transform: 'translateX(-150px)', opacity: '0' },
          '10%':  { opacity: '1' },
          '100%': { transform: 'translateX(110vw)',  opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
