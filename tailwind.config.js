/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14151A',
        paper: '#FAFAF7',
        brand: {
          50: '#EAF6F1',
          100: '#CDEBDF',
          300: '#7FCBAE',
          500: '#1E8A63',
          600: '#166B4C',
          700: '#0F4F38',
          900: '#0A2F22'
        },
        amber: {
          400: '#F4B740',
          500: '#E39A1F'
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'sans-serif']
      }
    }
  },
  plugins: []
};
