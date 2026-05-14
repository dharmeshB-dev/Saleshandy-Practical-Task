/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      colors: {
        ink: "#0f1419",
        paper: "#faf8f5",
        clay: "#c45c3e",
        sage: "#3d5a4a",
        mist: "#e8e4de",
      },
    },
  },
  plugins: [],
};
