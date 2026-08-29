import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0A1930",
          900: "#0F2545",
          800: "#173568",
        },
        blue: {
          600: "#1657FF",
          500: "#3D74FF",
          100: "#E7EEFF",
        },
        gray: {
          50: "#F6F8FB",
          100: "#EEF1F6",
          300: "#D7DCE5",
          600: "#5B6472",
          900: "#131A24",
        },
        positive: {
          600: "#12805C",
          100: "#E4F5EE",
        },
        negative: {
          600: "#C4372B",
          100: "#FBE9E7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        lg: "12px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10, 25, 48, 0.05)",
        pop: "0 8px 24px rgba(10, 25, 48, 0.12)",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        ticker: "ticker 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
