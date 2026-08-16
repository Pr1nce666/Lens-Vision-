/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand navy — accent blue uses Tailwind's default `blue` scale,
        // whose blue-500 (#3B82F6) already matches the brand accent.
        navy: {
          DEFAULT: '#0A1F44',
          50: '#EEF2FA',
          100: '#D9E2F2',
          200: '#B3C5E6',
          300: '#8DA8D9',
          400: '#6089C7',
          500: '#3D65A8',
          600: '#2A4A80',
          700: '#1B3563',
          800: '#142A4F',
          900: '#0A1F44',
          950: '#05122A',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(10, 31, 68, 0.25)',
        glow: '0 0 60px -10px rgba(59, 130, 246, 0.45)',
        card: '0 4px 24px -4px rgba(10, 31, 68, 0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at top, #1B3563 0%, #0A1F44 55%, #05122A 100%)',
        'blue-gradient': 'linear-gradient(135deg, #3B82F6 0%, #0A1F44 100%)',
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
