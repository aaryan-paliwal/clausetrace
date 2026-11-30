/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: '#211B1A',
        roast: '#382A28',
        chestnut: '#60433D',
        copper: '#916B60',
        taupe: '#C1A094',
        parchment: '#E8D8CE',
        cream: '#F8F7F4',
        surface: '#FFFFFF',
        background: '#090d16',
        card: '#111726',
        border: '#1e293b',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 20px 40px -15px rgba(33, 27, 26, 0.07)',
        'card': '0 10px 30px -10px rgba(56, 42, 40, 0.08), 0 1px 3px rgba(0, 0, 0, 0.03)',
        'box': '0 16px 40px -12px rgba(56, 42, 40, 0.12), 0 1px 4px rgba(0, 0, 0, 0.04)',
        'glow': '0 10px 35px -5px rgba(145, 107, 96, 0.25)',
      }
    },
  },
  plugins: [],
}
