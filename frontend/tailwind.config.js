/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf9',
          100: '#ccfbf1',
          500: '#0d9488',
          600: '#0f766e',
          700: '#115e59',
          900: '#134e4a',
        },
        tangram: {
          blue: '#1976d2',
          navy: '#0f172a',
          purple: '#7c3aed',
          teal: '#0284c7',
        }
      }
    },
  },
  plugins: [],
}
