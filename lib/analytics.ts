export type EventMap = Record<string, Record<string, unknown>>;

/**
 * Sends analytics events to Google Analytics 4 (gtag) when configured.
 * Gracefully no-ops in non-browser environments or when GA4 is disabled.
 */
export function trackEvent<K extends keyof EventMap>(
  eventName: K,
  properties: EventMap[K],
): void {
  if (typeof window === "undefined") return;
  const gtag = (
    window as unknown as {
      gtag?: (
        command: string,
        event: string,
        params: Record<string, unknown>,
      ) => void;
    }
  ).gtag;
  if (typeof gtag === "function") {
    gtag("event", String(eventName), properties);
  }
}
