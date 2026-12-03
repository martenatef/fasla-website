/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        primaryPurple: "#6900CB",
        primaryYellow: "#FFB800",
        deepPurple: "#18052B",
        darkBackground: "#08050D",
        white: "#FFFFFF",
        softLilac: "#F5F1FA",
      },
    },
  },
}