"use client";

import Link from "next/link";
import { useId, type ComponentProps } from "react";
import { ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Check = ComponentProps<"input">;

type Props = {
  /** Itemised list of what this specific form collects */
  dataItems: string[];
  /** The specific purpose, in plain language */
  purpose: string;
  /** Retention statement for this purpose */
  retention: string;
  consentProps: Check;
  ageProps: Check;
  marketingProps?: Check;
  errors?: { consent?: string; ageConfirmed?: string };
  tone?: "light" | "dark";
};

function Box({
  id,
  children,
  error,
  ...props
}: Check & { id: string; children: React.ReactNode; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          id={id}
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-burgundy"
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          {...props}
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 ml-8 text-xs font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Standalone, plain-language consent notice (DPDP Act 2023 s.5 / DPDP Rules 2025) + checkboxes:
 * required processing consent, required 18+ declaration, optional marketing opt-in.
 * All boxes are unticked by default.
 */
export function ConsentFields({
  dataItems,
  purpose,
  retention,
  consentProps,
  ageProps,
  marketingProps,
  errors,
  tone = "light",
}: Props) {
  const id = useId();
  return (
    <fieldset className="grid gap-4">
      <legend className="sr-only">Privacy notice and consent</legend>
      <div
        id={`${id}-notice`}
        className={cn(
          "rounded-2xl border p-4 text-[0.8rem] leading-relaxed",
          tone === "light"
            ? "border-line bg-milk text-slate"
            : "border-white/15 bg-white/5 text-mauve",
        )}
      >
        <p
          className={cn(
            "mb-2 flex items-center gap-2 font-semibold",
            tone === "light" ? "text-ink" : "text-white",
          )}
        >
          <ShieldCheck className="size-4 text-burgundy" aria-hidden="true" /> Privacy notice
        </p>
        <ul className="grid gap-1">
          <li>
            <strong>What we collect:</strong> {dataItems.join(", ")}.
          </li>
          <li>
            <strong>Why:</strong> {purpose} We never sell your data.
          </li>
          <li>
            <strong>How long:</strong> {retention}
          </li>
          <li>
            <strong>Your rights:</strong> access, correct or erase your data, withdraw consent at
            any time (as easily as you gave it), or nominate someone. Use our{" "}
            <Link href="/legal/grievance-redressal" className="underline underline-offset-2">
              Data Rights Request form
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${site.legal.grievanceOfficer.email}`}
              className="underline underline-offset-2"
            >
              {site.legal.grievanceOfficer.email}
            </a>
            . If unresolved, you may complain to the Data Protection Board of India.
          </li>
        </ul>
        <p className="mt-2">
          Full details:{" "}
          <Link href="/legal/privacy-policy" className="underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <Box id={`${id}-consent`} error={errors?.consent} aria-required="true" {...consentProps}>
        I consent to {site.shortName} processing the details above for the purpose described.{" "}
        <span className="text-[#B42318]" aria-hidden="true">
          *
        </span>
      </Box>
      <Box id={`${id}-age`} error={errors?.ageConfirmed} aria-required="true" {...ageProps}>
        I confirm I am 18 years or older.{" "}
        <span className="text-[#B42318]" aria-hidden="true">
          *
        </span>
      </Box>
      {marketingProps && (
        <Box id={`${id}-mkt`} {...marketingProps}>
          Optional: send me occasional insights and offers by email. Unsubscribe anytime.
        </Box>
      )}
    </fieldset>
  );
}
