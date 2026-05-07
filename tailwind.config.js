/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF7F2',
          50: '#FCFAF6',
          100: '#F5F1E8',
          200: '#E8E2D3',
        },
        ink: {
          DEFAULT: '#0E0E0C',
          900: '#161614',
          800: '#1F1E1B',
          700: '#2A2925',
          500: '#5C5A52',
          400: '#7E7B71',
          300: '#A29F94',
          200: '#C9C5B8',
        },
        lime: {
          DEFAULT: '#CCFF33',
          400: '#D9FF5C',
          600: '#A5D62A',
        },
        coral: {
          DEFAULT: '#FF5E3A',
          400: '#FF876B',
          600: '#E04A26',
        },
        sky: {
          DEFAULT: '#7AC4FF',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        brut: '4px 4px 0 0 #0E0E0C',
        'brut-sm': '2px 2px 0 0 #0E0E0C',
        'brut-lg': '6px 6px 0 0 #0E0E0C',
        'brut-lime': '4px 4px 0 0 #CCFF33',
        'brut-coral': '4px 4px 0 0 #FF5E3A',
        'brut-paper': '4px 4px 0 0 #FAF7F2',
      },
      animation: {
        'marquee': 'marquee 32s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
        'tape': 'tape 1.6s ease-in-out infinite',
        'wiggle': 'wiggle 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        tape: {
          '0%,100%': { transform: 'scaleX(1)' },
          '50%': { transform: 'scaleX(0.6)' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
    },
  },
  plugins: [],
};
