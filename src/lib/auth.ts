/**
 * Auth architecture — Phase 1 foundation only.
 * No real implementation yet. Defines types, guards and placeholders
 * for secure session handling (to be wired in Phase 2+).
 */
import type { Role, User } from "@/types";

export interface Session {
  user: User;
  expires: string;
}

// Placeholder — will be replaced with real session verification (e.g. Auth.js / JWT)
export async function getSession(): Promise<Session | null> {
  return null;
}

export async function requireAdmin(): Promise<Session> {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    throw new Error("Unauthorized — admin access required");
  }
  return session;
}

export function hasRole(user: User | null, role: Role): boolean {
  return user?.role === role;
}
