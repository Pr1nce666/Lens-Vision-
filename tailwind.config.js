/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          50: '#EAF0F8',
          100: '#CBDBEE',
          200: '#9DBBDE',
          300: '#6E9BCD',
          400: '#457EBE',
          500: '#1D6FB8',
          600: '#155A94',
          700: '#123B66',
          800: '#0E2E51',
          900: '#0B2545',
          950: '#071A32',
        },
        blue: {
          DEFAULT: '#1D6FB8',
          50: '#EBF4FC',
          100: '#D2E7F8',
          200: '#A5CFF1',
          300: '#78B7EA',
          400: '#4B9FE3',
          500: '#1D6FB8',
          600: '#175A94',
          700: '#124570',
          800: '#0C304C',
          900: '#061A28',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(11, 37, 69, 0.25)',
        glow: '0 0 60px -10px rgba(29, 111, 184, 0.45)',
        card: '0 4px 24px -4px rgba(11, 37, 69, 0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at top, #123B66 0%, #0B2545 55%, #071A32 100%)',
        'blue-gradient': 'linear-gradient(135deg, #1D6FB8 0%, #0B2545 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
