import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#7036ff",
        ink: "#080707",
        cream: "#faf8f5",
        olive: { DEFAULT: "#6d7242", mid: "#c5cc7f", soft: "#e9ebd6" },
        navy: "#0b1250",
        orange: "#fd742f",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SF Mono", "monospace"],
      },
      borderRadius: { main: "0.375rem" },
      maxWidth: { site: "90rem" },
    },
  },
  plugins: [],
};
export default config;
