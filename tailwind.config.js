/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'happy-blue': '#4F46E5',
        'happy-purple': '#A855F7',
        'happy-pink': '#EC4899',
        'happy-yellow': '#FBBF24',
        'happy-green': '#10B981',
      },
      fontFamily: {
        fredoka: ['Fredoka', 'system-ui', 'sans-serif'],
        comic: ['Comic Neue', 'cursive'],
      },
    },
  },
  plugins: [],
}