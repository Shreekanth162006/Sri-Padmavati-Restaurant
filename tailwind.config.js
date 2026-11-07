/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spr: {
          sand: '#F4EBDD',
          cream: '#E8E2D5',
          gold: {
            DEFAULT: '#D8C6A0',
            royal: '#C5A059',
            dark: '#8C6D3B',
            light: '#F5EED9',
          },
          green: {
            natural: '#759477',
            forest: '#405B45',
            dark: '#2A3E2E',
            light: '#EAF0E8',
          },
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        royal: ['"Playfair Display"', 'Cormorant Garamond', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'royal': '0 10px 30px -5px rgba(64, 91, 69, 0.08), 0 4px 6px -2px rgba(216, 198, 160, 0.15)',
        'royal-lg': '0 20px 40px -10px rgba(64, 91, 69, 0.12), 0 8px 12px -3px rgba(216, 198, 160, 0.2)',
        'app-card': '0 4px 20px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        'royal': '1.25rem',
      }
    },
  },
  plugins: [],
}
