import type { Config } from "tailwindcss";

// Swiss system: white surface, one sans family, one brand accent, hairline rules.
// The brand accent is a CSS variable (--brand) set in globals.css so it can be
// swapped to the logo colour in one place.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette taken from the Omar Sport logo
        paper: "#FFFFFF",
        mist: "#F7F7F8",
        ink: "#191919", // logo background charcoal
        muted: "#6B6B70",
        line: "#E3E3E6",
        silver: "#AEAEAE", // logo shirt silver
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)", // hanger gold — fills only
          ink: "rgb(var(--brand-ink) / <alpha-value>)", // text on gold
          text: "rgb(var(--brand-text) / <alpha-value>)", // gold readable on white
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.75rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        folio: ["clamp(3rem, 6vw, 5.5rem)", { lineHeight: "0.85", letterSpacing: "-0.04em" }],
      },
      maxWidth: { shell: "1440px" },
    },
  },
  plugins: [],
};

export default config;
