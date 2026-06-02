/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0d0f14',
        surface: '#13161e',
        border: '#1e2330',
        accent: '#4f7cff',
        accent2: '#7c4fff',
      },
    },
  },
  plugins: [],
}

