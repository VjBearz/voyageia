/** @type {import('tailwindcss').Config} */
// Configuration Tailwind — définit nos couleurs personnalisées inspirées d'Opodo
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Bleu nuit Opodo
        'opodo-blue': '#003580',
        'opodo-dark': '#002244',
        // Orange bouton
        'opodo-orange': '#FF6600',
        // Bleu clair pour encadrés
        'opodo-light': '#EBF3FF',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
