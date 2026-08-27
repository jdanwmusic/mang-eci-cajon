/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      // Fonts
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      // Colors – warm earth palette (inspired by Swee Lee / Mandalika)
      colors: {
        background: '#171009',
        foreground: '#f5efe6',
        brand: {
          50: '#fff8f5',
          100: '#fff0eb',
          200: '#ffe3d9',
          300: '#ffd5c3',
          400: '#ffb68d',
          500: '#C9983C', // main amber
          600: '#a77a2e',
          700: '#805c23',
          800: '#5d4017',
          900: '#3e2a0f',
        },
        // Additional for sections
        muted: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
        },
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        pill: '9999px',
      },
    },
  },
  plugins: [],
}