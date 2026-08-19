import { NextResponse } from "next/server";
import { checkDatabaseConnection } from "@/lib/db";

export async function GET() {
  const db = await checkDatabaseConnection();
  return NextResponse.json({
    status: "ok",
    service: "actt-wec-prestige-awards-26",
    phase: "2 — database architecture",
    database: db.ok ? { connected: true, latencyMs: db.latencyMs } : { connected: false, error: db.error?.slice(0, 200) },
    tables: [
      "users",
      "award_categories",
      "institutions",
      "sectors",
      "nominations",
      "nominees",
      "nomination_documents",
      "nomination_status_history",
      "important_dates",
      "site_settings",
      "faqs",
      "contact_messages",
      "activity_logs",
    ],
    demoCategories: 6,
    votingTables: "none — CastVote external (see site_settings.externalVotingUrl)",
    timestamp: new Date().toISOString(),
  });
}
