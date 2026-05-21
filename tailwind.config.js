/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tiq-blue': '#185FA5',
        'tiq-green': '#1D9E75',
        'tiq-amber': '#BA7517',
        'tiq-red': '#E24B4A',
        'tiq-purple': '#534AB7',
        'tiq-border': '#E2E8F0', /* subtle gray */
      },
      borderRadius: {
        'card': '8px',
        'shell': '12px',
      },
      fontSize: {
        'stat': '22px',
        'body': '13px',
        'label': '11px',
      },
      borderWidth: {
        '0.5': '0.5px',
      }
    },
  },
  plugins: [],
}
