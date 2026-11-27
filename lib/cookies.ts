/**
 * Cookie & storage registry. Single source of truth for the consent preferences panel and the
 * Cookie Policy table. Add every new cookie/script here BEFORE shipping it.
 */
export type CookieCategory = "necessary" | "functional" | "analytics" | "marketing";

export type CookieEntry = {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  type: "Cookie" | "Session storage" | "Third-party cookie" | "No cookies";
};

export const categories: {
  id: CookieCategory;
  title: string;
  description: string;
  locked?: boolean;
}[] = [
  {
    id: "necessary",
    title: "Strictly necessary",
    description:
      "Required for the site to work and stay secure: remembering your cookie choices and protecting forms from spam. These can't be switched off.",
    locked: true,
  },
  {
    id: "functional",
    title: "Functional",
    description:
      "Loads third-party features you ask for, such as the office map and the meeting-booking calendar. Those providers may set their own cookies.",
  },
  {
    id: "analytics",
    title: "Analytics",
    description:
      "Helps us understand which pages are useful so we can improve them: anonymous visit statistics (Google Analytics 4) and heatmaps (Microsoft Clarity).",
  },
  {
    id: "marketing",
    title: "Marketing",
    description:
      "Measures the effectiveness of our ads. We don't use any marketing cookies today; if we ever do, they stay off unless you switch this on.",
  },
];

export const cookieRegistry: Record<CookieCategory, CookieEntry[]> = {
  necessary: [
    {
      name: "cb_consent",
      provider: "Cognibrisk (first party)",
      purpose:
        "Stores your cookie choices, the policy version and the date you chose, so we don't ask again.",
      duration: "12 months",
      type: "Cookie",
    },
    {
      name: "cb-pl",
      provider: "Cognibrisk (first party)",
      purpose:
        "Remembers that the intro animation has played this session. Contains no identifier and never leaves your browser.",
      duration: "Session",
      type: "Session storage",
    },
    {
      name: "Cloudflare Turnstile",
      provider: "Cloudflare, Inc.",
      purpose: "Spam and bot protection on our forms. Runs only on pages with a form.",
      duration: "-",
      type: "No cookies",
    },
  ],
  functional: [
    {
      name: "NID, AEC, SOCS",
      provider: "Google (google.com)",
      purpose:
        "Set by the embedded Google Map on the Contact page to remember preferences and prevent abuse.",
      duration: "Up to 13 months",
      type: "Third-party cookie",
    },
    {
      name: "Cal.com session cookies",
      provider: "Cal.com, Inc.",
      purpose: "Operate the meeting-booking calendar on the Contact page.",
      duration: "Session to 1 year",
      type: "Third-party cookie",
    },
  ],
  analytics: [
    {
      name: "_ga",
      provider: "Google Analytics 4",
      purpose: "Distinguishes visitors to produce anonymous usage statistics.",
      duration: "13 months",
      type: "Cookie",
    },
    {
      name: "_ga_<ID>",
      provider: "Google Analytics 4",
      purpose: "Maintains session state for usage statistics.",
      duration: "13 months",
      type: "Cookie",
    },
    {
      name: "_clck",
      provider: "Microsoft Clarity",
      purpose: "Persists the Clarity user ID and preferences for heatmaps.",
      duration: "1 year",
      type: "Cookie",
    },
    {
      name: "_clsk",
      provider: "Microsoft Clarity",
      purpose: "Connects page views into a single session recording.",
      duration: "1 day",
      type: "Cookie",
    },
    {
      name: "CLID, MUID",
      provider: "Microsoft (clarity.ms)",
      purpose: "Identifies the first time Clarity saw this browser.",
      duration: "1 year",
      type: "Third-party cookie",
    },
  ],
  marketing: [],
};

/** Cookie names (prefix match) to delete from our domain when a category is withdrawn. */
export const firstPartyCookiesToClear: Partial<Record<CookieCategory, string[]>> = {
  analytics: ["_ga", "_clck", "_clsk", "_gid"],
};
