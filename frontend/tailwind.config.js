/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ff7f50",   // coral/orange
        secondary: "#1f2937", // dark gray
        accent: "#3b82f6",    // blue
      },
    },
  },
  plugins: [],
};
