"use client";

import { openConsentSettings } from "@/lib/consent-events";
import { cn } from "@/lib/utils";

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={cn("link-underline text-left", className)}
    >
      Cookie Settings
    </button>
  );
}
