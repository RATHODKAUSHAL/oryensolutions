type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params?: GtagParams) => void;
  }
}

/**
 * Sends a GA4 event. Safe to call anywhere on the client: it does nothing when analytics
 * is blocked or not loaded yet. Mark generate_lead as a key event in GA4 to count conversions.
 */
export function trackEvent(eventName: string, params?: GtagParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}
