/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8b5cf6", // violet-500
        secondary: "#ec4899", // pink-500
        accent: "#f97316", // orange-500
      }
    },
  },
  plugins: [],
}
