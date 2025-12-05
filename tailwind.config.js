/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#0a0a0a',
        'primary-light': '#f8f9fa',
        'accent-gold': '#d4af37',
        'accent-silver': '#c0c0c0',
        'mystical-purple': '#6a4c93',
        'weather-blue': '#4a90e2',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'oracle': ['Crimson Text', 'serif'],
        'card': ['Cinzel', 'serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(74, 144, 226, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(74, 144, 226, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}