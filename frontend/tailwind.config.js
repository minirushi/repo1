/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#0f172a',
        'brand-secondary': '#1e293b',
        'brand-accent': '#3b82f6',
        'severity-critical': '#ef4444',
        'severity-high': '#f97316',
        'severity-medium': '#eab308',
        'severity-low': '#84cc16',
      },
    },
  },
  plugins: [],
}
