/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        zen: {
          navy: '#0B1230', // hero and footer bands
          'navy-2': '#141C42', // cards on navy
          line: '#2A3368', // borders on navy
          violet: '#7B6CFF', // primary buttons on navy
          'violet-dark': '#4B3FD9', // links and labels on light
          'violet-soft': '#F1F0FF', // chips on light
          mint: '#4FD1A5', // operators accent
          ink: '#10152B', // body text
          muted: '#4A5170', // secondary text on light
          page: '#F8F9FD', // page background
          blue: '#2563EB', // gradient start
          purple: '#7C3AED', // gradient end
          border: '#E2E5F0', // card borders on light
          mist: '#C9CEE6', // secondary text on navy
          dim: '#9AA2C7', // tertiary text on navy
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Headlines use Inter in heavy weights with tight tracking (see .font-display in index.css).
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
