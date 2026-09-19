import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FCFDF9",
          100: "#F6F8F0",
          200: "#EEF2E6",
          300: "#E2E8D7",
        },
        sage: {
          50: "#F4F6F0",
          100: "#E9EDE2",
          200: "#DCE3D1",
        },
        purple: {
          accent: "#7C3AED",
          hover: "#6D28D9",
          glow: "rgba(124, 58, 237, 0.25)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
