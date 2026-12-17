/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Values live in src/index.css (:root = light, .dark = dark) so the theme toggle works.
        bg: { DEFAULT: 'rgb(var(--bg) / <alpha-value>)', card: 'rgb(var(--bg-card) / <alpha-value>)' },
        text: { DEFAULT: 'rgb(var(--text) / <alpha-value>)', muted: 'rgb(var(--text-muted) / <alpha-value>)' },
        brand: { DEFAULT: 'rgb(var(--brand) / <alpha-value>)', soft: 'rgb(var(--brand-soft) / <alpha-value>)' },
        line: 'rgb(var(--line) / <alpha-value>)'
      },
      boxShadow: { soft: '0 10px 30px rgba(0,0,0,0.25)' },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(60% 60% at 50% 40%, rgba(96,165,250,0.12) 0%, rgba(0,0,0,0) 60%)'
      }
    },
  },
  plugins: [],
}
