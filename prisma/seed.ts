import { PrismaClient } from "@prisma/client";
import { demoCategories } from "./seed/demo-categories";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding demo categories...");
  for (const c of demoCategories) {
    await prisma.awardCategory.upsert({
      where: { slug: c.slug },
      update: { ...c },
      create: { ...c },
    });
  }
  console.log(`Upserted ${demoCategories.length} demo categories`);

  // Seed default important dates (illustrative)
  const dates = [
    { label: "Nominations Open", slug: "nominations-open", kind: "NOMINATIONS_OPEN" as const, date: new Date("2026-01-15T00:00:00Z"), displayOrder: 10 },
    { label: "Nominations Close", slug: "nominations-close", kind: "NOMINATIONS_CLOSE" as const, date: new Date("2026-03-15T00:00:00Z"), displayOrder: 20 },
    { label: "Verification", slug: "verification", kind: "VERIFICATION" as const, date: new Date("2026-03-20T00:00:00Z"), displayOrder: 30 },
    { label: "Nominees Announced", slug: "nominees-announced", kind: "NOMINEES_ANNOUNCED" as const, date: new Date("2026-04-01T00:00:00Z"), displayOrder: 40 },
    { label: "Voting Opens", slug: "voting-opens", kind: "VOTING_OPENS" as const, date: new Date("2026-04-10T00:00:00Z"), displayOrder: 50 },
    { label: "Voting Closes", slug: "voting-closes", kind: "VOTING_CLOSES" as const, date: new Date("2026-04-30T00:00:00Z"), displayOrder: 60 },
    { label: "Awards Ceremony", slug: "awards-ceremony", kind: "AWARDS_CEREMONY" as const, date: new Date("2026-05-15T00:00:00Z"), displayOrder: 70 },
  ];
  for (const d of dates) {
    await prisma.importantDate.upsert({
      where: { slug: d.slug },
      update: { ...d },
      create: { label: d.label, slug: d.slug, kind: d.kind, date: d.date, displayOrder: d.displayOrder },
    });
  }
  console.log("Upserted important dates");

  // Seed default site settings if none
  const existing = await prisma.siteSettings.findFirst();
  if (!existing) {
    await prisma.siteSettings.create({
      data: {
        awardsName: "ACTT-WEC Prestige Awards",
        awardsYear: "2026",
        heroTitle: "Celebrating Excellence. Honouring Impact.",
        heroSubtitle: "ACTT-WEC Prestige Awards ’26",
        externalVotingUrl: "https://castvote.example.com",
        votingStatus: "NOT_STARTED",
      },
    });
    console.log("Created default site settings");
  }

  // Seed FAQs
  const faqs = [
    { question: "Who can be nominated?", answer: "Any eligible student, educator or initiative meeting the category criteria. See each category for eligibility.", category: "General", displayOrder: 10 },
    { question: "How are nominees approved?", answer: "All nominations are reviewed by the ACTT-WEC committee. Only approved nominations become published nominees.", category: "Process", displayOrder: 20 },
    { question: "Where does voting happen?", answer: "Voting is conducted exclusively on the external CastVote platform. This application never stores votes.", category: "Voting", displayOrder: 30 },
  ];
  for (const f of faqs) {
    await prisma.faq.create({ data: f });
  }
  console.log("Seeded FAQs");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
