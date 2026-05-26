/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Dark theme palette
        bg: {
          primary: "#0A0A0F",
          secondary: "#12121A",
          tertiary: "#1A1A26",
          card: "#16161F",
          glass: "rgba(255,255,255,0.04)",
        },
        accent: {
          primary: "#7C6AF7",
          secondary: "#5B4FE8",
          glow: "rgba(124,106,247,0.3)",
        },
        text: {
          primary: "#F0EFF8",
          secondary: "#9B99B5",
          muted: "#4A4860",
        },
        note: {
          purple: "#2D1F5C",
          blue: "#1A2A4A",
          green: "#1A3329",
          amber: "#3D2A10",
          rose: "#3D1520",
          slate: "#1E1E2A",
        },
        border: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        sans: ["System"],
      },
      borderRadius: {
        "2xl": "20px",
        "3xl": "24px",
        "4xl": "32px",
      },
    },
  },
  plugins: [],
};
