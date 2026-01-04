/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b132b',
        surf: '#0f766e',
        ember: '#ff6b35',
        foam: '#e2f3f0',
        cloud: '#c7d2fe',
        slate: '#111827',
        smoke: '#1f2937'
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Segoe UI Variable"', '"Segoe UI"', 'sans-serif'],
        body: ['"Inter Tight"', '"Inter"', '"Segoe UI"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 20px 120px rgba(15, 118, 110, 0.35)'
      }
    }
  },
  plugins: [],
};

