/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF7E6',
          100: '#FFE8B8',
          200: '#FFD27A',
          300: '#FFBC4D',
          400: '#FFA624',
          500: '#E8A800',
          600: '#C48F00',
          700: '#9C7200',
          800: '#785800',
          900: '#4D3800',
        },
        gold: {
          50: '#FFF7E6',
          100: '#FFE8B8',
          200: '#FFD27A',
          300: '#FFBC4D',
          400: '#FFA624',
          500: '#E8A800',
          600: '#C48F00',
          700: '#9C7200',
          800: '#785800',
          900: '#4D3800',
        },
        ink: {
          50: '#F6F6F6',
          100: '#E8E8E8',
          200: '#D4D4D4',
          300: '#B0B0B0',
          400: '#888888',
          500: '#666666',
          600: '#444444',
          700: '#333333',
          800: '#222222',
          900: '#1E1E1E',
        },
        card: {
          50: '#2A2A2A',
          100: '#1E1E1E',
          200: '#161616',
          300: '#0F0F0F',
          400: '#0A0A0A',
          500: '#000000',
        },
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 32px -12px rgba(0, 0, 0, 0.6)',
        card: '0 6px 24px -8px rgba(0, 0, 0, 0.5)',
        lift: '0 24px 60px -20px rgba(0, 0, 0, 0.7)',
        glow: '0 0 0 1px rgba(232, 168, 0, 0.35), 0 0 32px -4px rgba(232, 168, 0, 0.45)',
        'glow-primary': '0 0 0 1px rgba(232, 168, 0, 0.3), 0 0 40px -6px rgba(232, 168, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(90.58deg, #F7AB23 0%, #F2D819 50%, #F7AB23 100%)',
        'gradient-hero': 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0) 25%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(-4deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
        'spin-slower': 'spin-slow 22s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};