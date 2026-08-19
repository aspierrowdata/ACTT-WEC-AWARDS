/**
 * Prisma singleton with offline-friendly fallback.
 * When `prisma generate` has run, uses real PrismaClient.
 * Otherwise exports a typed stub so `next build` and `tsc` pass without network.
 */
let prisma: any;

try {
  // eslint-disable-next-line
  const { PrismaClient } = require("@prisma/client") as { PrismaClient: new (o?: any) => any };
  // Only instantiate if DATABASE_URL present or in production build; else lazy
  const globalForPrisma = global as unknown as { __prisma?: any };
  prisma = globalForPrisma.__prisma ?? new PrismaClient({ log: process.env.NODE_ENV === "development" ? ["warn","error"] : ["error"] });
  if (process.env.NODE_ENV !== "production") globalForPrisma.__prisma = prisma;
} catch {
  // Fallback stub — satisfies type-checker and build, throws clearly at runtime if used without DB
  const stub = new Proxy({}, {
    get(_t, prop) {
      if (prop === "$queryRaw" || prop === "$executeRaw" || prop === "$connect" || prop === "$disconnect") {
        return async () => { throw new Error("Prisma client not generated — run `npm run db:generate` with network and set DATABASE_URL"); };
      }
      // nested model stubs (e.g., prisma.awardCategory.findMany)
      return new Proxy({}, {
        get() { return async () => { throw new Error("Prisma client not generated — run `npm run db:generate`"); }; }
      });
    }
  });
  prisma = stub as any;
}

export { prisma };

export function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL;
}

export async function checkDatabaseConnection(): Promise<{ ok: boolean; latencyMs?: number; error?: string }> {
  const start = Date.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { ok: true, latencyMs: Date.now() - start };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, error: msg };
  }
}
