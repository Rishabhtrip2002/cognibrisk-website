import { readdir, readFile, rename, rm, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { decrypt } from "./crypto";

/**
 * Data-retention cleanup. Deletes records older than their retention period.
 * Periods (months) are configurable via env; defaults mirror the Privacy Policy.
 */
const DIR = process.env.DATA_DIR ?? join(/*turbopackIgnore: true*/ process.cwd(), ".data");
const months = (env: string | undefined, def: number) => {
  const n = Number(env);
  return Number.isFinite(n) && env !== undefined && env !== "" ? n : def;
};

export const retentionMonths: Record<string, number> = {
  contact: months(process.env.LEAD_RETENTION_MONTHS, 24),
  quote: months(process.env.LEAD_RETENTION_MONTHS, 24),
  careers: months(process.env.APPLICATION_RETENTION_MONTHS, 12),
  "consent-log": months(process.env.CONSENT_LOG_RETENTION_MONTHS, 36),
  "data-request": months(process.env.DATA_REQUEST_RETENTION_MONTHS, 36),
  // newsletter: kept until unsubscribe (handled by the email provider)
};

const cutoff = (m: number) => Date.now() - m * 30.44 * 864e5;

export type RetentionReport = Record<string, { kept: number; deleted: number; unreadable: number }>;

export async function runRetention(): Promise<RetentionReport> {
  const report: RetentionReport = {};
  let files: string[] = [];
  try {
    files = (await readdir(/*turbopackIgnore: true*/ DIR)).filter((f) => f.endsWith(".jsonl"));
  } catch {
    return report; // nothing stored yet
  }

  for (const file of files) {
    const kind = file.replace(/\.jsonl$/, "");
    const limit = retentionMonths[kind];
    if (limit === undefined) continue;
    const path = join(/*turbopackIgnore: true*/ DIR, file);
    const lines = (await readFile(/*turbopackIgnore: true*/ path, "utf8"))
      .split("\n")
      .filter(Boolean);
    const keep: string[] = [];
    const r = { kept: 0, deleted: 0, unreadable: 0 };

    for (const line of lines) {
      try {
        const rec = JSON.parse(decrypt(Buffer.from(line, "base64")).toString("utf8")) as {
          id: string;
          createdAt: string;
        };
        if (new Date(rec.createdAt).getTime() < cutoff(limit)) {
          r.deleted++;
          await deleteUploads(rec.id); // only this record's own resume file(s)
        } else {
          keep.push(line);
          r.kept++;
        }
      } catch {
        // Can't decrypt (e.g. rotated key): keep it and report, never silently drop.
        keep.push(line);
        r.unreadable++;
      }
    }

    // atomic rewrite
    const tmp = `${path}.tmp`;
    await writeFile(tmp, keep.length ? keep.join("\n") + "\n" : "", { mode: 0o600 });
    await rename(tmp, path);
    report[kind] = r;
  }
  return report;
}

async function deleteUploads(id: string) {
  const dir = join(/*turbopackIgnore: true*/ DIR, "uploads", "resumes");
  try {
    for (const f of await readdir(dir)) {
      if (f.startsWith(`${id}.`)) await rm(join(dir, f), { force: true });
    }
  } catch {
    /* no uploads dir */
  }
}

/** Orphaned upload files older than the applications retention window are removed too. */
export async function sweepOrphanUploads() {
  const dir = join(/*turbopackIgnore: true*/ DIR, "uploads", "resumes");
  let removed = 0;
  try {
    for (const f of await readdir(dir)) {
      const s = await stat(join(dir, f));
      if (s.mtimeMs < cutoff(retentionMonths.careers!)) {
        await rm(join(dir, f), { force: true });
        removed++;
      }
    }
  } catch {
    /* none */
  }
  return removed;
}
