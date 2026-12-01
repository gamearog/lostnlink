import { NextResponse } from "next/server";
import { computeAllMatches } from "@/lib/matching";
import type { ItemReport } from "@/lib/types";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "LostLink AI Matching Engine",
    engine: "hybrid-visual-semantic-spatiotemporal-v1",
    supabaseConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      reports?: ItemReport[];
      threshold?: number;
    };

    if (!Array.isArray(body.reports)) {
      return NextResponse.json(
        { error: "Expected an array of item reports." },
        { status: 400 }
      );
    }

    const threshold =
      typeof body.threshold === "number"
        ? Math.max(20, Math.min(95, body.threshold))
        : 50;

    const matches = computeAllMatches(body.reports, threshold);

    return NextResponse.json({
      matches,
      computedAt: new Date().toISOString(),
      count: matches.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process matching request." },
      { status: 400 }
    );
  }
}
