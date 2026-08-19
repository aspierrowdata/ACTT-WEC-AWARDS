/**
 * ACTT-WEC PRESTIGE AWARDS ’26 — Design Tokens
 * Single source of truth for colours, typography, radii, shadows.
 */

export const colors = {
  deepEmerald: "#063B27",
  primaryGreen: "#0B5D3B",
  emerald: "#087A4B",
  luxuryGold: "#D4AF37",
  brightGold: "#F0C75E",
  ivory: "#FCFBF7",
  white: "#FFFFFF",
  charcoal: "#17201C",
  muted: "#66736C",
  border: "#E4E9E5",
} as const;

export const radii = {
  card: "20px",
  cardSm: "16px",
  pill: "999px",
  button: "12px",
} as const;

export const shadows = {
  card: "0 8px 32px rgba(6,59,39,0.08), 0 1.5px 6px rgba(6,59,39,0.06)",
  cardHover: "0 16px 48px rgba(6,59,39,0.12), 0 4px 16px rgba(6,59,39,0.08)",
  soft: "0 2px 12px rgba(6,59,39,0.06)",
} as const;

export const typography = {
  heading: "var(--font-sora)",
  body: "var(--font-jakarta)",
  mono: "var(--font-jetbrains)",
} as const;

export const site = {
  name: "ACTT-WEC Prestige Awards ’26",
  shortName: "ACTT-WEC Awards",
  year: "2026",
  tagline: "Celebrating Excellence. Honouring Impact.",
} as const;
