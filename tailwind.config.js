// tailwind.config.js
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: "#F5F5DC",
        sage: "#BCEC3C5",
        navy: "#032B44",
        turquoise: "#1ABC9C",
        coral: "#FFC67D",
        yellow: "#F7DC6F",
      },
      fontFamily: {
        sans: ["Montserrat", "Open Sans", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}; 