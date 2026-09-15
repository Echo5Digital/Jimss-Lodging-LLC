import type { Config } from "tailwindcss";

// NOTE: theme.extend.colors is overwritten per-generated-project by
// projectWriter.ts using the Design System output. This file is the
// fallback shape only.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#C9A96E",
        secondary: "#2D4A35",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
