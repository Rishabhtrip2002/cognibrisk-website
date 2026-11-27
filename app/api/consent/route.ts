import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { storeRecord } from "@/lib/server/store";

/**
 * Consent log: proof of each cookie-consent decision. Anonymous by design: a random id generated in
 * the browser, the policy version, choices and method. No IP address or user agent is stored.
 */
const schema = z.object({
  id: z.uuid(),
  v: z.string().max(40),
  choices: z.object({ functional: z.boolean(), analytics: z.boolean(), marketing: z.boolean() }),
  method: z.enum(["accept_all", "reject_all", "custom", "inline"]),
});

export async function POST(req: Request) {
  if (!rateLimit(`consent:${clientIp(req.headers)}`, 30, 60_000).ok) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  await storeRecord("consent-log", parsed.data);
  return NextResponse.json({ ok: true });
}
