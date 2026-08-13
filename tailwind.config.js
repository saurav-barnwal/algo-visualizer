/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7c3aed",
        dark: "#020617",
        card: "#111827",
      },

      boxShadow: {
        premium: "0 10px 40px rgba(124,58,237,0.35)",
      },
    },
  },
  plugins: [],
}