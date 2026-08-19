/**
 * Database client placeholder — Phase 1.
 * Will be wired to Prisma/Drizzle in Phase 2. For now exports a
 * typed placeholder so imports do not break and env is validated lazily.
 */

import { serverEnv } from "@/config/env";

export function getDatabaseUrl(): string | undefined {
  return serverEnv.DATABASE_URL ?? process.env.DATABASE_URL;
}

// Placeholder type — replace with PrismaClient / Drizzle instance later
export type DbClient = unknown;

let cached: DbClient | null = null;

export function getDb(): DbClient {
  if (cached) return cached;
  // In Phase 1 we deliberately do not connect. Return null-safe stub.
  cached = null;
  return cached as DbClient;
}
