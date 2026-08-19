export const siteConfig = {
  name: "ACTT-WEC Prestige Awards ’26",
  shortName: "ACTT-WEC Awards",
  description:
    "The ACTT-WEC Prestige Awards ’26 honour outstanding achievement, leadership and impact across the community. Nominations and approved nominees managed with trust and elegance.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og-image.png",
  links: {
    nominate: "/nominate",
    nominees: "/nominees",
    admin: "/admin",
  },
  externalVotingNote: "Voting is conducted on the external CastVote platform.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Categories", href: "/categories" },
  { label: "Nominees", href: "/nominees" },
  { label: "Nominate", href: "/nominate" },
] as const;
