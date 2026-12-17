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
        canvas: "#FAF9F6",
        surface: "#FFFFFF",
        "surface-muted": "#F3F1EB",
        ink: {
          DEFAULT: "#0F1B2D",
          secondary: "#334155",
          muted: "#64748B",
        },
        teal: {
          accent: "#0D7377",
          hover: "#095B5E",
          soft: "#E6F4F4",
        },
        steel: {
          accent: "#2B5B84",
          soft: "#EBF2F7",
        },
        border: {
          DEFAULT: "#E5E2DA",
          strong: "#D4CFC4",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(15, 27, 45, 0.04)",
        card: "0 4px 20px -4px rgba(15, 27, 45, 0.06), 0 1px 3px rgba(15, 27, 45, 0.04)",
        elevated: "0 12px 32px -8px rgba(15, 27, 45, 0.10), 0 2px 6px rgba(15, 27, 45, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
