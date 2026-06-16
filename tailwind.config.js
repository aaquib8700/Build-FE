/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        vibe: {
          950: '#000000', // Pure black
          900: '#0c0c0e', // Charcoal/dark slate grey
          800: '#121214', // Card dark grey
          700: '#1c1c1e', // Hover state dark grey
          600: '#2c2c2e', // Border dark grey
          500: '#5c5c60', // Muted text grey
          400: '#8e8e93', // Muted text secondary
          300: '#a1a1aa', // Muted text primary
          200: '#d1d1d6', // Light text
          100: '#f2f2f7', // Almost white
          50: '#ffffff', // Pure white
        },
        accent: {
          violet: '#f97316', // Orange highlight
          indigo: '#f59e0b', // Yellow highlight
          blue: '#3b82f6',
          purple: '#a855f7',
        },
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #f97316, #f59e0b)',
        'accent-gradient-hover': 'linear-gradient(135deg, #ea580c, #d97706)',
        'hero-glow': 'radial-gradient(ellipse 600px 400px at 50% 40%, rgba(255,255,255,0.01), transparent)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'gradient-shift': 'gradientShift 3s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(139, 92, 246, 0.15)',
        'glow-md': '0 0 30px rgba(139, 92, 246, 0.2)',
        'glow-lg': '0 0 60px rgba(139, 92, 246, 0.25)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
};
