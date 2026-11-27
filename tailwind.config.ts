import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FBF9F5",
        wispr: {
          cream: "#FFFFEB",
          sand: "#F4EFE6",
          dark: "#0F4A40",      // Deep editorial forest green
          forest: "#16594D",
          charcoal: "#1A2421",
          terracotta: "#C85A32",// Bharat heritage craft accent
          ochre: "#D97706",
          muted: "#6B726C"
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "EB Garamond", "serif"],
        sans: ["var(--font-sans)", "Figtree", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
