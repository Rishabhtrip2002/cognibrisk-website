import { createHmac } from "node:crypto";

/** Forward a lead to the CRM (HubSpot / Zoho / Make / n8n) via webhook, HMAC-signed. */
export async function sendToCrm(event: string, payload: Record<string, unknown>) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return false;
  const body = JSON.stringify({ event, at: new Date().toISOString(), payload });
  const sig = process.env.CRM_WEBHOOK_SECRET
    ? createHmac("sha256", process.env.CRM_WEBHOOK_SECRET).update(body).digest("hex")
    : undefined;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(sig ? { "X-Cognibrisk-Signature": sig } : {}),
      },
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error(`[crm] webhook ${res.status}`);
    return res.ok;
  } catch {
    console.error("[crm] webhook failed");
    return false;
  }
}

/**
 * Cloudflare Turnstile verification. If TURNSTILE_SECRET_KEY is not configured the check is
 * skipped (dev); in production you should always configure it.
 */
export async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean };
    return !!data.success;
  } catch {
    return false;
  }
}

/**
 * Optional virus-scan hook for uploads. Set VIRUS_SCAN_URL to a service that accepts the raw file
 * (e.g. a ClamAV REST container) and returns JSON { clean: boolean }. Without it, uploads are
 * accepted after type/size/magic-byte checks only.
 */
export async function virusScan(file: Buffer): Promise<boolean> {
  const url = process.env.VIRUS_SCAN_URL;
  if (!url) return true;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream" },
      body: new Uint8Array(file),
      signal: AbortSignal.timeout(20000),
    });
    const data = (await res.json()) as { clean?: boolean };
    return data.clean === true;
  } catch {
    return false; // fail closed
  }
}
