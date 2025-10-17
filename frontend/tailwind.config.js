/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#8B5CF6',
        success: '#10B981',
        error: '#EF4444',
        background: '#F9FAFB',
        'deep-blue': '#0F2137',
        'charcoal': '#121212',
        'silver': '#C0C0C0',
        'cyan-glow': '#00F0FF',
        'electric-blue': '#1E90FF'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 240, 255, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}