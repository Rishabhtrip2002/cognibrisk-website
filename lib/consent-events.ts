/** Window event used by any "Cookie Settings" trigger to reopen the consent preferences panel. */
export const OPEN_CONSENT_EVENT = "cognibrisk:open-consent";

export function openConsentSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}
