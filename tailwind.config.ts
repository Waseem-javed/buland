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
        background: "#FFFDF5", // Cream
        foreground: "#1E293B", // Slate-800
        brand: {
          primary: "#7a6ad8",
          secondary: "#a594f9",
          soft: "#f1f0fe",
        },
        slate: {
          DEFAULT: "#475569",
          light: "#94A3B8",
          dark: "#1E293B",
        },
        cream: {
          DEFAULT: "#FFFDF5",
          dark: "#F5F5DC",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
