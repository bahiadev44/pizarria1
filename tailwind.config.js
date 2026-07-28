/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C9973A',
          50: '#FAF3E3',
          100: '#F5E7C7',
          200: '#EBCF8F',
          300: '#E2B857',
          400: '#D4A43A',
          500: '#C9973A',
          600: '#A67B2A',
          700: '#7D5C1F',
          800: '#543E15',
          900: '#2A1F0A',
        },
        dark: {
          DEFAULT: '#0A0806',
          50: '#F5F0E8',
          100: '#1C1208',
          200: '#2E1E0F',
          300: '#3E2A18',
          400: '#4A3728',
          500: '#6B4C38',
          600: '#8B6650',
        },
        beige: {
          DEFAULT: '#F0E0C0',
          50: '#FDFAF5',
          100: '#FAF5EA',
          200: '#F5EAD5',
          300: '#F0E0C0',
          400: '#E8CFA0',
          500: '#D4B880',
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,151,58,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201,151,58,0.6)' },
        },
      },
    },
  },
  plugins: [],
};
