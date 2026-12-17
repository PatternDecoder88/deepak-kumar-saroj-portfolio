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
        obsidian: "#080809",
        panel: "#101013",
        "panel-elevated": "#16161A",
        vermilion: {
          DEFAULT: "#FF4D29",
          hover: "#E63E1C",
          soft: "rgba(255, 77, 41, 0.14)",
        },
        // Keep semantic aliases so existing components (AiLab, Ecosystem, Modal) stay 100% compatible
        canvas: "#080809",
        pearl: "#101013",
        surface: "#121216",
        "surface-muted": "#18181D",
        ink: {
          DEFAULT: "#F8FAFC",
          secondary: "#CBD5E1",
          muted: "#94A3B8",
        },
        teal: {
          accent: "#FF4D29",
          hover: "#E63E1C",
          soft: "rgba(255, 77, 41, 0.14)",
        },
        electric: {
          accent: "#38BDF8",
          soft: "rgba(56, 189, 248, 0.14)",
        },
        steel: {
          accent: "#94A3B8",
          soft: "rgba(148, 163, 184, 0.14)",
        },
        border: {
          DEFAULT: "#222228",
          strong: "#32323B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        condensed: ["var(--font-anton)", "Impact", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(0, 0, 0, 0.45)",
        card: "0 12px 32px -8px rgba(0, 0, 0, 0.65)",
        glass: "0 14px 40px -10px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        elevated: "0 24px 60px -12px rgba(0, 0, 0, 0.85)",
      },
    },
  },
  plugins: [],
};

export default config;
