import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0a192f",
          800: "#112240",
          700: "#1d3557",
        },
        tech: {
          600: "#0284c7",
          500: "#0ea5e9",
          400: "#38bdf8",
        },
      },
    },
  },
  plugins: [],
};

export default config;
