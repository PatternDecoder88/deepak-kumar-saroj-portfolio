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
        pearl: "#F3F5FA",
        surface: "#FFFFFF",
        "surface-muted": "#EEF2F7",
        ink: {
          DEFAULT: "#0F172A",
          secondary: "#334155",
          muted: "#64748B",
        },
        indigo: {
          brand: "#4338CA",
          vibrant: "#6366F1",
          soft: "#EEF2FF",
        },
        teal: {
          accent: "#0D9488",
          hover: "#0F766E",
          soft: "#CCFBF1",
        },
        coral: {
          accent: "#EA580C",
          soft: "#FFEDD5",
        },
        electric: {
          accent: "#2563EB",
          soft: "#DBEAFE",
        },
        border: {
          DEFAULT: "#E2E8F0",
          strong: "#CBD5E1",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        condensed: ["var(--font-anton)", "Impact", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(15, 23, 42, 0.05)",
        card: "0 10px 30px -10px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)",
        glass:
          "0 14px 36px -10px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
        elevated:
          "0 24px 56px -14px rgba(15, 23, 42, 0.16), 0 4px 14px rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
