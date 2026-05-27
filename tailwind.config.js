/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#050505',
        surface: '#121212',
        surfaceHover: '#1A1A1A',
        primaryText: '#F5F5F7',
        secondaryText: '#A1A1A6',
        accentTeal: '#2DD4BF',
        accentBlue: '#60A5FA',
        riskLow: '#34D399',
        riskMedium: '#FBBF24',
        riskHigh: '#F87171',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
