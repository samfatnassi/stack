/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#080e2a",
        "navy-mid": "#0d1540",
        "navy-light": "#1a2560",
        blue: "#1e3a8a",
        "blue-mid": "#2563eb",
        cyan: "#00d4ff",
        purple: "#6366f1",
        "purple-deep": "#3730a3",
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
