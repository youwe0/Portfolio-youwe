import type { Config } from "tailwindcss";

// Same warm palette as sand3d/palette.py and src/lib/palette.ts
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f1e3cc",
        paper: "#f7f0e2",
        wood: "#b07a4a",
        walnut: "#6b4429",
        terra: "#c8613f",
        mustard: "#e2a43a",
        sage: "#85a07c",
        teal: { DEFAULT: "#2f5d62", deep: "#1f3f43" },
        charcoal: "#2a2522",
        brass: "#c9a15a",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
      animation: { fadeUp: "fadeUp .35s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
