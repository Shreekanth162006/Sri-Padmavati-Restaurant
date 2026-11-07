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
          cream: '#EFE7DA',
          gold: {
            DEFAULT: '#D8C6A0',
            royal: '#C5A059',
            dark: '#8C6D3B',
            light: '#F8F3E6',
          },
          green: {
            DEFAULT: '#1E6A38',
            vibrant: '#16A34A',
            natural: '#2E7D32',
            forest: '#1B5E20',
            dark: '#133E18',
            light: '#EAF6EC',
            mint: '#DCFCE7',
          },
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        royal: ['"Playfair Display"', 'Cormorant Garamond', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'royal': '0 10px 30px -5px rgba(27, 94, 32, 0.12), 0 4px 6px -2px rgba(197, 160, 89, 0.2)',
        'royal-lg': '0 20px 40px -10px rgba(27, 94, 32, 0.18), 0 8px 16px -3px rgba(197, 160, 89, 0.25)',
        'app-card': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'veg-glow': '0 0 15px rgba(22, 163, 74, 0.35)',
      },
      borderRadius: {
        'royal': '1.25rem',
      }
    },
  },
  plugins: [],
}
