import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        linen: "#EFEBE2",
        cream: "#F8F5EF",
        ink: "#20302C",
        teal: {
          DEFAULT: "#1F3D3A",
          light: "#2C5049",
        },
        sage: {
          DEFAULT: "#7C9186",
          light: "#A9B8A6",
          dark: "#5A6E61",
        },
        gold: {
          DEFAULT: "#B08D57",
          light: "#C9AC7C",
          dark: "#8F6F41",
        },
        stone: {
          DEFAULT: "#DCD5C7",
          dark: "#C7BEAC",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1240px",
      },
      boxShadow: {
        soft: "0 20px 60px -30px rgba(32, 48, 44, 0.35)",
        card: "0 12px 30px -18px rgba(32, 48, 44, 0.25)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        drift: "drift 7s ease-in-out infinite",
        fadeUp: "fadeUp 0.8s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
