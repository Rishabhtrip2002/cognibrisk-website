import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { runRetention, sweepOrphanUploads } from "@/lib/server/retention";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorised(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false; // fail closed
  const got = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

/**
 * Data-retention cleanup. Vercel Cron calls this daily (see vercel.json) with
 * `Authorization: Bearer $CRON_SECRET`. Returns counts only, never record contents.
 */
export async function GET(req: Request) {
  if (!authorised(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const report = await runRetention();
  const orphans = await sweepOrphanUploads();
  console.info("[retention]", JSON.stringify({ report, orphans }));
  return NextResponse.json({
    ok: true,
    ranAt: new Date().toISOString(),
    report,
    orphanUploadsRemoved: orphans,
  });
}
