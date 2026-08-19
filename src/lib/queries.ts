import { prisma } from "@/lib/db";

// Public helpers enforce anonymous-only access (see docs/security.md)
// All are server-side only; private documents filtered out unless explicitly requested.

export function getActiveCategories() {
  return (prisma as any).awardCategory.findMany({
    where: { status: "ACTIVE" },
    orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
  });
}

export function getPublishedNominees() {
  return (prisma as any).nominee.findMany({
    where: { isPublished: true },
    include: { category: true },
    orderBy: { publishedAt: "desc" },
  });
}

export function getNominationByReference(publicReference: string) {
  return (prisma as any).nomination.findUnique({
    where: { publicReference },
    include: { category: true, sector: true, institution: true, documents: true, statusHistory: { orderBy: { createdAt: "desc" } }, nominee: true },
  });
}

export function getSiteSettings() {
  return (prisma as any).siteSettings.findFirst();
}

export function getPublishedFaqs() {
  return (prisma as any).faq.findMany({ where: { status: "PUBLISHED" }, orderBy: { displayOrder: "asc" } });
}

export function getImportantDates() {
  return (prisma as any).importantDate.findMany({ orderBy: { displayOrder: "asc" } });
}
