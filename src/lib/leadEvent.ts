// Set by public/zenon-consent.js: false only while analytics consent is granted.
const CONSENT_FLAG = "ga-disable-G-9HH03YE7B1";

/** Call once per enquiry that WordPress confirmed as saved. Carries no form data. */
export function trackLeadSuccess() {
  const w = window as unknown as { dataLayer?: object[] } & Record<string, unknown>;
  if (w[CONSENT_FLAG] !== false) return;
  try {
    w.dataLayer?.push({ event: "zenon_lead_success" });
  } catch {
    // A tracking failure must not make a saved enquiry look failed.
  }
}
