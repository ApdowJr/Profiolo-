/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9F7F2',
        paper: '#FFFFFF',
        ink: {
          DEFAULT: '#121212',
          soft: '#3B3733',
          muted: '#5C5650',
        },
        brand: {
          50: '#F6F2FF',
          100: '#EDE6FF',
          200: '#DCCCFF',
          300: '#C4B0FF',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#6D28D9',
          700: '#5B21B6',
          900: '#2E1065',
        },
        amber: {
          DEFAULT: '#F59E0B',
          deep: '#B45309',
          soft: '#FEF3C7',
        },
        night: {
          DEFAULT: '#0C0C0E',
          soft: '#17171A',
          line: '#2B2B31',
        },
      },
      fontFamily: {
        display: ['Syne', 'Plus Jakarta Sans', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        signature: ['Caveat', 'cursive'],
      },
      maxWidth: {
        shell: '72rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 18, 18, 0.04), 0 18px 40px -28px rgba(18, 18, 18, 0.35)',
        lift: '0 2px 4px rgba(18, 18, 18, 0.04), 0 32px 70px -36px rgba(18, 18, 18, 0.45)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
