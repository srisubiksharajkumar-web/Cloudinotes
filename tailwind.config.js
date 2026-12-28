/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17201d',
        muted: '#75807a',
        sage: '#e7eee8',
        forest: '#42634f',
        canvas: '#f6f7f5',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px rgba(27, 44, 34, 0.06)',
      },
    },
  },
  plugins: [],
}
