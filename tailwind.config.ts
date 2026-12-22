import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#000000", soft: "#0A0A0A" },
        gold: { DEFAULT: "#E5E5E5", bright: "#FFFFFF", deep: "#7A7A7A", antique: "#5C5C5C" },
        bone: "#F5F5F5",
      },
      fontFamily: { display: ["var(--font-body)"], sans: ["var(--font-body)"] },
      boxShadow: { glow: "0 12px 40px rgba(255,255,255,.07)" },
    },
  },
  plugins: [],
};
export default config;
