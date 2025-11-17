export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        darkbg: "#0b0b0d",
        surface: "#0f1113",
        accent: "#3b82f6",
        "accent-2": "#7c3aed",
      },
      fontFamily: {
        sans: [
          "Graphik",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
};
