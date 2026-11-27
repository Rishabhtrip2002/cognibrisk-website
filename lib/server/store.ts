import { mkdir, appendFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { encrypt } from "./crypto";

/**
 * Private, encrypted record store.
 *
 * Default driver writes encrypted JSON-lines under DATA_DIR (default ./.data, git-ignored, never
 * served publicly). On serverless hosts (Vercel) the filesystem is ephemeral, so set
 * STORAGE_DRIVER=none and rely on the CRM webhook + email, or replace these two functions with your
 * database / private bucket (e.g. Postgres + Cloudflare R2 with a private ACL).
 *
 * Every record carries `createdAt` so the retention job (Stage 5) can purge it after
 * LEAD_RETENTION_MONTHS.
 */
const DIR = process.env.DATA_DIR ?? join(/*turbopackIgnore: true*/ process.cwd(), ".data");
const enabled = () => process.env.STORAGE_DRIVER !== "none";

export type StoredRef = { id: string; stored: boolean };

export async function storeRecord(kind: string, data: Record<string, unknown>): Promise<StoredRef> {
  const id = randomUUID();
  if (!enabled()) return { id, stored: false };
  const blob = encrypt(JSON.stringify({ id, kind, createdAt: new Date().toISOString(), data }));
  if (!blob) {
    console.warn(
      `[store] DATA_ENCRYPTION_KEY missing: ${kind} record not persisted (refusing plaintext).`,
    );
    return { id, stored: false };
  }
  await mkdir(DIR, { recursive: true });
  await appendFile(
    join(/*turbopackIgnore: true*/ DIR, `${kind}.jsonl`),
    blob.toString("base64") + "\n",
    { mode: 0o600 },
  );
  return { id, stored: true };
}

export async function storeFile(
  kind: string,
  id: string,
  file: Buffer,
  ext: string,
): Promise<boolean> {
  if (!enabled()) return false;
  const blob = encrypt(file);
  if (!blob) return false;
  const dir = join(/*turbopackIgnore: true*/ DIR, "uploads", kind);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, `${id}.${ext}.enc`), blob, { mode: 0o600 });
  return true;
}
