/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#FCFBF7', // warm white
          alt: '#F4F1EA',
        },
        text: {
          DEFAULT: '#191919', // charcoal
          muted: '#555555',
        },
        butter: '#F4D96B',
        olive: '#A8B878',
        skyBlue: '#A9D8E8',
        dustyPink: '#E8B7C4',
        accent: '#D94A4A', // restrained coral/red
        border: {
          DEFAULT: '#E5E1D8',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        hand: ['"Caveat"', 'cursive'], // Optional for handwritten notes if needed, or just use sans
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'sticker': '0 2px 10px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
        'paper': '0 4px 15px rgba(0,0,0,0.03), 0 1px 3px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        'card': '12px',
      }
    },
  },
  plugins: [],
}
