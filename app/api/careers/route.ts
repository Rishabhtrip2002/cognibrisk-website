import { NextResponse } from "next/server";
import { careersSchema, RESUME_MAX_BYTES, RESUME_TYPES } from "@/lib/forms/schemas";
import { handleSubmission } from "@/lib/server/submit";
import { storeFile } from "@/lib/server/store";
import { virusScan } from "@/lib/server/integrations";

export const runtime = "nodejs";

/** Magic-byte check so a renamed executable can't pass as a PDF/DOC. */
function sniff(buf: Buffer): "pdf" | "doc" | "docx" | null {
  if (buf.subarray(0, 5).toString("latin1") === "%PDF-") return "pdf";
  if (buf.subarray(0, 4).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0]))) return "doc"; // OLE2
  if (buf.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]))) return "docx"; // ZIP container
  return null;
}

export async function POST(req: Request) {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > RESUME_MAX_BYTES + 200_000) {
    return NextResponse.json(
      { ok: false, error: "Resume must be 5 MB or smaller." },
      { status: 413 },
    );
  }

  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });

  const file = form.get("resume");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please attach your resume.",
        issues: [{ path: "resume", message: "Please attach your resume (PDF, DOC or DOCX)." }],
      },
      { status: 400 },
    );
  }
  if (file.size > RESUME_MAX_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: "Resume must be 5 MB or smaller.",
        issues: [{ path: "resume", message: "Max 5 MB." }],
      },
      { status: 400 },
    );
  }
  const declared = RESUME_TYPES[file.type as keyof typeof RESUME_TYPES];
  const buf = Buffer.from(await file.arrayBuffer());
  const actual = sniff(buf);
  if (
    !declared ||
    !actual ||
    (declared === "doc") !== (actual === "doc") ||
    (declared === "pdf") !== (actual === "pdf")
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Only PDF, DOC or DOCX files are accepted.",
        issues: [{ path: "resume", message: "Only PDF, DOC or DOCX." }],
      },
      { status: 400 },
    );
  }
  if (!(await virusScan(buf))) {
    return NextResponse.json(
      { ok: false, error: "We couldn't verify this file. Please try a different copy." },
      { status: 400 },
    );
  }

  const fields = Object.fromEntries(
    [...form.entries()]
      .filter(([k]) => k !== "resume")
      .map(([k, v]) => [k, typeof v === "string" ? v : ""]),
  ) as Record<string, unknown>;
  // checkboxes arrive as "true"
  for (const k of ["consent", "ageConfirmed", "marketingOptIn"]) fields[k] = fields[k] === "true";

  return handleSubmission(req, fields, {
    kind: "careers",
    schema: careersSchema,
    label: "job application",
    limit: 3,
    after: async (_data, ref) => {
      await storeFile("resumes", ref.id, buf, actual);
      // Attach to the private recruiter notification so nothing needs to be publicly hosted.
      return {
        attachments: [
          { filename: `resume-${ref.id.slice(0, 8)}.${actual}`, content: buf.toString("base64") },
        ],
      };
    },
  });
}
