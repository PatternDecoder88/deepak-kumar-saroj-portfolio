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
        canvas: "#FBFBF8",
        pearl: "#F7F6F1",
        surface: "#FFFFFF",
        "surface-muted": "#F2F0E9",
        ink: {
          DEFAULT: "#0B1526",
          secondary: "#334155",
          muted: "#64748B",
        },
        teal: {
          accent: "#0D7377",
          hover: "#095B5E",
          soft: "#E4F3F3",
        },
        electric: {
          accent: "#1D5B9B",
          soft: "#EAF2FB",
        },
        steel: {
          accent: "#2B5B84",
          soft: "#EBF2F7",
        },
        border: {
          DEFAULT: "#E5E2D9",
          strong: "#D2CDC0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(11, 21, 38, 0.04)",
        card: "0 6px 24px -6px rgba(11, 21, 38, 0.07), 0 1px 3px rgba(11, 21, 38, 0.04)",
        glass:
          "0 12px 36px -10px rgba(11, 21, 38, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
        elevated:
          "0 20px 48px -14px rgba(11, 21, 38, 0.14), 0 4px 12px rgba(11, 21, 38, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
