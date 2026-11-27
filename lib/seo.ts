import type { Metadata } from "next";

/**
 * Canonical + hreflang for a path. Next.js replaces (doesn't merge) `alternates` per page, so every
 * page must set languages itself. Add "en-US"/"en-GB" here when localised routes exist.
 */
export function alt(path: string): Metadata["alternates"] {
  return { canonical: path, languages: { "en-IN": path, "x-default": path } };
}
