"use client";

import { useSearchParams } from "next/navigation";
import { CareersForm } from "@/components/forms/CareersForm";
import { roles } from "@/lib/content/careers";

/** Reads ?role=<slug> so "Apply for this role" pre-selects the position. */
export function CareersApply() {
  const slug = useSearchParams().get("role");
  const role = roles.find((r) => r.slug === slug)?.title;
  // key forces a fresh form when the role changes via in-page links
  return <CareersForm key={role ?? "general"} defaultRole={role} />;
}
