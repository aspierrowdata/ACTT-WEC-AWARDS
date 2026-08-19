import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        deepEmerald: "#063B27",
        primaryGreen: "#0B5D3B",
        emerald: "#087A4B",
        luxuryGold: "#D4AF37",
        brightGold: "#F0C75E",
        ivory: "#FCFBF7",
        charcoal: "#17201C",
        muted: "#66736C",
        border: "#E4E9E5",
        // semantic aliases
        background: "#FCFBF7",
        foreground: "#17201C",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "system-ui", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "20px",
        "card-sm": "16px",
        pill: "999px",
      },
      boxShadow: {
        card: "0 8px 32px rgba(6,59,39,0.08), 0 1.5px 6px rgba(6,59,39,0.06)",
        "card-hover": "0 16px 48px rgba(6,59,39,0.12), 0 4px 16px rgba(6,59,39,0.08)",
        soft: "0 2px 12px rgba(6,59,39,0.06)",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        fadeIn: "fadeIn 0.5s ease-out",
        slideUp: "slideUp 0.5s ease-out",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
