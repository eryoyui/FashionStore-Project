/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B2A41',
          gray: '#2E2E2E',
          offwhite: '#F8F8F8',
          leather: '#B68D40',
          gold: '#D4AF37'
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
