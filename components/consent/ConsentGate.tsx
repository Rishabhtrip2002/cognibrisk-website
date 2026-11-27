"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  grantCategory,
  openConsentPreferences,
  useConsent,
  type OptionalCategory,
} from "@/lib/consent";
import { cn } from "@/lib/utils";

type Props = {
  category: OptionalCategory;
  /** Who sets cookies, e.g. "Google Maps" */
  provider: string;
  children: ReactNode;
  className?: string;
  /** Plain-language reason shown on the placeholder */
  purpose: string;
};

/**
 * Renders third-party embeds ONLY after consent for `category`. Until then, shows an accessible
 * placeholder explaining what will load and letting the visitor opt in for this category.
 */
export function ConsentGate({ category, provider, children, className, purpose }: Props) {
  const allowed = useConsent(category);
  if (allowed) return <>{children}</>;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line bg-sand/60 p-8 text-center",
        className,
      )}
    >
      <span
        className="grid size-12 place-items-center rounded-full bg-ivory text-burgundy"
        aria-hidden="true"
      >
        <Cookie className="size-5" />
      </span>
      <div className="max-w-sm">
        <p className="font-display font-semibold">{provider} is blocked until you allow it</p>
        <p className="mt-1.5 text-sm text-slate">
          {purpose} Loading it lets {provider} set cookies ({category} category).{" "}
          <Link href="/legal/cookie-policy" className="text-sky-ink underline underline-offset-2">
            Cookie Policy
          </Link>
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="dark" onClick={() => grantCategory(category)}>
          Allow {category} cookies &amp; load
        </Button>
        <Button size="sm" variant="ghost" onClick={openConsentPreferences}>
          Cookie settings
        </Button>
      </div>
    </div>
  );
}
