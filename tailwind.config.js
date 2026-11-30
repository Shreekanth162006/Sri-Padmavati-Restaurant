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
          cream: '#ffffff',
          card: '#ffffff',
          ink: '#151815',
          muted: '#686a63',
          mint: '#f7eaea',
          sand: '#ffffff',
          // Brand palette: logo maroon primary, white surfaces, gold accent.
          green: {
            DEFAULT: '#650709',
            forest: '#650709',
            dark: '#3d0406',
            deep: '#3d0406',
            vibrant: '#16a34a',
            natural: '#15803d',
            light: '#fbf3f3',
            mint: '#f7eaea',
          },
          gold: {
            DEFAULT: '#c69b52',
            royal: '#c69b52',
            dark: '#a57c38',
            light: '#f3ebd8',
          },
          // Legacy token aliases mapped to the maroon/white system so all pages harmonize.
          maroon: {
            DEFAULT: '#650709',
            light: '#7a1013',
            hover: '#3d0406',
            dark: '#3d0406',
            darker: '#2a0304',
            surface: '#ffffff',
            50: '#ffffff',
            100: '#fbf3f3',
            200: '#f7eaea',
            300: '#f0d9d9',
            400: '#b06b6d',
            500: '#8d2b2e',
            600: '#650709',
            700: '#560608',
            800: '#3d0406',
            900: '#2a0304',
          },
          beige: {
            DEFAULT: '#f7eaea',
            light: '#ffffff',
            cream: '#ffffff',
            dark: '#c69b52',
            50: '#ffffff',
            100: '#ffffff',
            200: '#fbf3f3',
            300: '#f7eaea',
            400: '#c69b52',
            500: '#a57c38',
          },
          sandal: {
            DEFAULT: '#c69b52',
            light: '#d8b473',
            hover: '#b4873e',
            dark: '#9b7130',
            darker: '#7a5620',
            50: '#fbf8f1',
            100: '#f3ebd8',
            200: '#e6d4ad',
            300: '#c69b52',
            400: '#b4873e',
            500: '#9b7130',
            600: '#7a5620',
          },
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        royal: ['"Playfair Display"', 'Georgia', 'serif'],
        optima: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'royal': '0 18px 35px rgba(101, 7, 9, 0.08)',
        'royal-lg': '0 22px 45px rgba(61, 4, 6, 0.16)',
        'maroon-glow': '0 10px 20px rgba(61, 4, 6, 0.16)',
        'sandal-glow': '0 10px 20px rgba(101, 7, 9, 0.18)',
        'app-card': '0 4px 20px rgba(101, 7, 9, 0.05)',
        'veg-glow': '0 0 15px rgba(22, 163, 74, 0.35)',
      },
      borderRadius: {
        'royal': '1.125rem',
      }
    },
  },
  plugins: [],
}
