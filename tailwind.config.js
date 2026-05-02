/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./app/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#0b1220",
        panel: "#111926",
        accent: "#5cc7ff",
        subtle: "#7a8ca6",
      },
      boxShadow: {
        glow: "0 0 40px rgba(92, 199, 255, 0.15)",
      },
    },
  },
  plugins: [],
}
