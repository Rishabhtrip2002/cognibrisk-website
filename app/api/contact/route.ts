import { contactSchema } from "@/lib/forms/schemas";
import { handleSubmission } from "@/lib/server/submit";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  return handleSubmission(req, body, { kind: "contact", schema: contactSchema, label: "enquiry" });
}
