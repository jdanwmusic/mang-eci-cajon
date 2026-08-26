/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8ef',
          100: '#f9ead2',
          200: '#f0d0a0',
          300: '#e6b072',
          400: '#d98f43',
          500: '#c96f1b', // warm wood/amber
          600: '#b05a14',
          700: '#8e4511',
          800: '#6b3410',
          900: '#4a240d',
        },
        wood: {
          100: '#f3e9dd',
          200: '#e0cbb2',
          300: '#c9a67f',
          400: '#a97c50',
          500: '#8a5d3b',
          600: '#6f482c',
          700: '#573622',
          800: '#3f2618',
          900: '#2a170f',
        },
      },
      fontFamily: {
        heading: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};