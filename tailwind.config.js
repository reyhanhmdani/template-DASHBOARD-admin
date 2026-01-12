/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.{html,js}",
    "!./node_modules/**/*"
  ],
  theme: {
        extend: {
            colors: {
                primary: "#242124",
                secondary: "#daaf65",
                hijau: "#16a34a",
                goldLight: "#F7EF8A", 
                goldDark: "#B8860B",
                grayLight: "#F5F5F5",
                grayDark: "#333333",
            },
            fontFamily: {
                poppins: ["Poppins", "sans-serif"],
            },
        },
    },
    plugins: [require("@tailwindcss/typography")],
}