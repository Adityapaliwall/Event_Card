export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: { DEFAULT: '#faf1e6', light: '#fff7f0', deep: '#fce9e0' },
        rose: { DEFAULT: '#b76e79', dark: '#8b4a54' },
        burgundy: '#6e2c38',
        gold: { DEFAULT: '#c5a028', light: '#e6c45e', pale: '#f0e0a8' },
        ink: { DEFAULT: '#3e2c1b', mid: '#5f4a36', soft: '#7a5f4b' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Jost', 'sans-serif'],
      },
      keyframes: {
        barBounce: {
          '0%, 100%': { height: '4px' },
          '50%': { height: '14px' },
        },
        slowSpin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        barBounce: 'barBounce 0.7s infinite ease-in-out',
        slowSpin: 'slowSpin 8s linear infinite',
      },
    },
  },
  plugins: [],
}