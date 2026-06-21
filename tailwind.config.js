/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F3EE',
        sage: {
          50:  '#f4f7f4',
          100: '#e6ede6',
          200: '#cddccf',
          300: '#a9c4ad',
          400: '#7ea687',
          500: '#5c8963',
          600: '#476e4e',
          700: '#3a5940',
          800: '#304834',
          900: '#283b2c',
        },
        charcoal: '#1a1a2e',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(3deg)' },
          '66%': { transform: 'translateY(-10px) rotate(-2deg)' },
        }
      }
    },
  },
  plugins: [],
}
