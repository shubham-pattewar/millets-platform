module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f4',
          100: '#dcf2e3',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        millet: {
          gold: '#f59e0b',
          brown: '#92400e',
          green: '#065f46'
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xxl': '1.75rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}