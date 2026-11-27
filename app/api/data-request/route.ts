import { dataRequestSchema } from "@/lib/forms/schemas";
import { handleSubmission } from "@/lib/server/submit";

/**
 * Data Principal rights requests (DPDP Act 2023 ss.11–14 / GDPR Arts. 15–22).
 * Routed to the Grievance Officer via LEADS_NOTIFY_EMAIL / DATA_REQUESTS_EMAIL; the requester gets
 * an acknowledgement with a reference number. Identity is verified by email before fulfilment.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  return handleSubmission(req, body, {
    kind: "data-request",
    schema: dataRequestSchema,
    label: "data rights request",
    limit: 3,
  });
}
