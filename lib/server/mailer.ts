/**
 * Transactional email via the Resend REST API (no SDK needed).
 * When RESEND_API_KEY is absent (local dev), emails are skipped and only a PII-free note is logged.
 */
type Attachment = { filename: string; content: string /* base64 */ };
type Mail = {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: Attachment[];
};

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function sendMail(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[mail] skipped (no RESEND_API_KEY): "${mail.subject}"`);
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM ?? "Cognibrisk Technologies <no-reply@cognibrisk.com>",
      to: mail.to,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      reply_to: mail.replyTo,
      attachments: mail.attachments,
    }),
  });
  if (!res.ok) console.error(`[mail] Resend error ${res.status}`);
  return res.ok;
}

/** Internal notification: a simple key/value table of the (already validated) submission. */
export function notificationEmail(title: string, fields: Record<string, unknown>) {
  const rows = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== "" && v !== null)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#6B6570">${esc(k)}</td><td style="padding:6px 12px">${esc(Array.isArray(v) ? v.join(", ") : v)}</td></tr>`,
    )
    .join("");
  const text = Object.entries(fields)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : (v ?? "")}`)
    .join("\n");
  return {
    html: `<h2 style="font-family:sans-serif;color:#7A1F3D">${esc(title)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
    text: `${title}\n\n${text}`,
  };
}

/** Auto-reply to the person who submitted a form. */
export function autoReply(name: string, what: string) {
  const first = esc(name.split(" ")[0]);
  return {
    subject: `We've received your ${what}, Cognibrisk Technologies`,
    html: `<div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#1C1A1F">
<p>Hi ${first},</p>
<p>Thanks for reaching out. We've received your ${esc(what)} and a member of our team will reply within 24 hours (Mon–Sat).</p>
<p>If you'd like to talk sooner, you can book a free 30-minute call any time on our website.</p>
<p style="color:#6B6570;font-size:13px">You're receiving this one-off email because you submitted a form on cognibrisk.com. We use your details only to respond to this request. To access, correct or delete your data, or withdraw consent, reply to this email or write to grievance@cognibrisk.com.</p>
<p>The Cognibrisk team</p></div>`,
    text: `Hi ${name.split(" ")[0]},\n\nThanks for reaching out. We've received your ${what} and will reply within 24 hours (Mon–Sat).\n\nWe use your details only to respond to this request. To access, correct or delete your data, or withdraw consent, write to grievance@cognibrisk.com.\n\nThe Cognibrisk team`,
  };
}
