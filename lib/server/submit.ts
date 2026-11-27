import { NextResponse } from "next/server";
import type { z } from "zod";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { PRIVACY_POLICY_VERSION } from "@/lib/forms/schemas";
import { hashId } from "./crypto";
import { storeRecord, type StoredRef } from "./store";
import { autoReply, notificationEmail, sendMail } from "./mailer";
import { sendToCrm, verifyTurnstile } from "./integrations";

type Options<T> = {
  kind: "contact" | "quote" | "careers" | "newsletter" | "data-request";
  schema: z.ZodType<T>;
  /** label used in notification subject / auto-reply ("enquiry", "quote request"…) */
  label: string;
  limit?: number;
  /** extra side effects after storing (e.g. saving a file) */
  after?: (
    data: T,
    ref: StoredRef,
  ) => Promise<{ attachments?: { filename: string; content: string }[] } | void>;
};

/**
 * Shared pipeline for every form:
 *   rate-limit → honeypot → schema validation → Turnstile → encrypted store (+ consent proof)
 *   → internal email → CRM webhook → auto-reply.
 * Logs contain no personal data (hashed ids only).
 */
export async function handleSubmission<T extends Record<string, unknown>>(
  req: Request,
  raw: unknown,
  opts: Options<T>,
) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`${opts.kind}:${ip}`, opts.limit ?? 5, 10 * 60_000).ok) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  // Honeypot filled → pretend success, store nothing.
  if (raw && typeof raw === "object" && "website" in raw && (raw as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = opts.schema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }
  const data = parsed.data;

  if (!(await verifyTurnstile(data.turnstileToken as string | undefined, ip))) {
    return NextResponse.json(
      { ok: false, error: "Spam check failed. Please refresh and try again." },
      { status: 400 },
    );
  }

  // Strip transport-only fields before persisting
  const { turnstileToken: _t, website: _w, ...clean } = data as Record<string, unknown>;
  void _t;
  void _w;

  const consentProof = {
    purpose: opts.kind,
    policyVersion: PRIVACY_POLICY_VERSION,
    consentedAt: new Date().toISOString(),
    marketingOptIn: !!clean.marketingOptIn,
    ageConfirmed: clean.ageConfirmed === true,
  };

  const ref = await storeRecord(opts.kind, { ...clean, consentProof });
  const extra = (await opts.after?.(data, ref)) || undefined;

  const isRightsRequest = opts.kind === "data-request";
  // Rights requests go to the Grievance Officer, never to sales tooling / CRM.
  const notify = isRightsRequest
    ? (process.env.DATA_REQUESTS_EMAIL ?? process.env.LEADS_NOTIFY_EMAIL)
    : process.env.LEADS_NOTIFY_EMAIL;
  const email = String(clean.email ?? "");
  const name = String(clean.name ?? "");
  if (notify) {
    const n = notificationEmail(`New ${opts.label}`, { ...clean, ref: ref.id });
    await sendMail({
      to: notify,
      subject: `New ${opts.label}: ${name} [${ref.id.slice(0, 8)}]`,
      html: n.html,
      text: n.text,
      replyTo: email,
      attachments: extra?.attachments,
    });
  }
  if (!isRightsRequest)
    await sendToCrm(`${opts.kind}.created`, { ...clean, ref: ref.id, consentProof });
  if (email && opts.kind !== "newsletter") {
    const r = autoReply(
      name,
      isRightsRequest
        ? `${opts.label} (reference ${ref.id.slice(0, 8).toUpperCase()})`
        : opts.label,
    );
    await sendMail({ to: email, subject: r.subject, html: r.html, text: r.text });
  }

  console.info(
    `[${opts.kind}] accepted ref=${ref.id} who=${email ? hashId(email) : "-"} stored=${ref.stored}`,
  );
  return NextResponse.json({ ok: true, ref: ref.id });
}
