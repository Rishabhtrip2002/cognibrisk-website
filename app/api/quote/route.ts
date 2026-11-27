import { quoteSchema } from "@/lib/forms/schemas";
import { handleSubmission } from "@/lib/server/submit";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  return handleSubmission(req, body, {
    kind: "quote",
    schema: quoteSchema,
    label: "quote request",
  });
}
