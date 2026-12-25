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
        ivory: "#FAF8F4",
        parchment: "#F3EEE6",
        sand: "#E7DFD2",
        stone: {
          150: "#EFEBE4",
          250: "#DDD4C6",
        },
        charcoal: {
          DEFAULT: "#1E1D1B",
          soft: "#2D2B27",
          muted: "#58534B",
        },
        wood: {
          DEFAULT: "#7A5033",
          dark: "#5C3A23",
          light: "#A47855",
        },
        gold: {
          DEFAULT: "#B38E4F",
          light: "#CBA96D",
          dark: "#8D6D35",
        },
        brand: {
          navy: "#16246A",
          crimson: "#A12A20",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(30, 29, 27, 0.08)",
        card: "0 4px 20px -6px rgba(30, 29, 27, 0.07)",
        elevated: "0 20px 48px -18px rgba(30, 29, 27, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
