import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0B132B",
          light: "#1C2541",
          dark: "#060A16",
        },
        cream: {
          DEFAULT: "#F5F0E8",
          muted: "#C9C4BC",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C547",
          dark: "#B8962E",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      transitionProperty: {
        luxury: "all",
      },
    },
  },
  plugins: [],
};

export default config;
