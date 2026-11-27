import { z } from "zod";
import { handleSubmission } from "@/lib/server/submit";

const schema = z.object({
  email: z.email().max(254),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
  turnstileToken: z.string().optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  // TODO: send a double opt-in confirmation link before adding to the mailing list.
  return handleSubmission(req, body, { kind: "newsletter", schema, label: "newsletter signup" });
}
