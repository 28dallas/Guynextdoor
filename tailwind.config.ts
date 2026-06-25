import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#071426",
        ink: "#0b1020",
        champagne: "#d8b86a",
        crimson: "#7f1d2d",
        pearl: "#f7f0e3",
        smoke: "#a8b0bd"
      },
      boxShadow: {
        luxe: "0 24px 80px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
