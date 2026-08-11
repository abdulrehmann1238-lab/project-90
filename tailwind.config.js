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
          bg: '#F7F7F3',
          'bg-alt': '#FAFAF7',
          card: '#FFFFFF',
          navy: '#102A43',
          'navy-dark': '#0B192C',
          'navy-light': '#1D3B5A',
          slate: '#526777',
          'slate-muted': '#667887',
          blue: '#2764C8',
          'blue-bright': '#2F6FED',
          'blue-light': '#EBF2FF',
          sage: '#DCEFE8',
          'sage-light': '#F0F7F4',
          border: '#E2E6E4',
          'border-dark': '#C9D1CD'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.035em',
        tighter: '-0.025em',
        tight: '-0.015em',
        widest: '0.15em',
        mega: '0.2em'
      },
      boxShadow: {
        'subtle': '0 2px 8px -2px rgba(16, 42, 67, 0.04), 0 1px 4px -1px rgba(16, 42, 67, 0.02)',
        'card': '0 4px 20px -4px rgba(16, 42, 67, 0.05), 0 2px 6px -2px rgba(16, 42, 67, 0.02)',
        'elevated': '0 12px 32px -8px rgba(16, 42, 67, 0.08), 0 4px 12px -2px rgba(16, 42, 67, 0.03)',
      },
      borderRadius: {
        'precise': '6px',
        'card': '12px',
      }
    },
  },
  plugins: [],
}
