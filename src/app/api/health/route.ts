import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "actt-wec-prestige-awards-26",
    phase: "1 — foundation",
    timestamp: new Date().toISOString(),
  });
}
