import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        mist: "#E8E4DF",
        stone: "#9A9590",
        clay: "#C4B8A8",
        sage: "#8B9A87",
        bark: "#5C5348",
        warm: {
          cream: "#F5F0E8",
          sand: "#E6D4C3",
          blush: "#D4A574",
          amber: "#C4956A",
          deep: "#8B6914",
        },
      },
      animation: {
        breathe: "breathe 4s ease-in-out infinite",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
