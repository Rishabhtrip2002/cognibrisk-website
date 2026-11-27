import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/**
 * AES-256-GCM encryption for data at rest (form submissions, resumes).
 * DATA_ENCRYPTION_KEY must be 32 bytes, base64-encoded (`openssl rand -base64 32`).
 * Returns null when no key is configured, and callers must then refuse to persist plaintext.
 */
function key(): Buffer | null {
  const raw = process.env.DATA_ENCRYPTION_KEY;
  if (!raw) return null;
  const buf = Buffer.from(raw, "base64");
  return buf.length === 32 ? buf : null;
}

export const encryptionReady = () => key() !== null;

export function encrypt(plain: Buffer | string): Buffer | null {
  const k = key();
  if (!k) return null;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", k, iv);
  const data = Buffer.concat([
    cipher.update(typeof plain === "string" ? Buffer.from(plain) : plain),
    cipher.final(),
  ]);
  // layout: [12 iv][16 tag][ciphertext]
  return Buffer.concat([iv, cipher.getAuthTag(), data]);
}

export function decrypt(blob: Buffer): Buffer {
  const k = key();
  if (!k) throw new Error("DATA_ENCRYPTION_KEY not configured");
  const decipher = createDecipheriv("aes-256-gcm", k, blob.subarray(0, 12));
  decipher.setAuthTag(blob.subarray(12, 28));
  return Buffer.concat([decipher.update(blob.subarray(28)), decipher.final()]);
}

/** One-way hash for identifiers in logs (never log raw emails/phones). */
export const hashId = (v: string) =>
  createHash("sha256").update(v.trim().toLowerCase()).digest("hex").slice(0, 16);
