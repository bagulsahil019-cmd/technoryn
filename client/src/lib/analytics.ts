type EventParamValue = string | number | boolean | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isAnalyticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  if (host !== "localhost" && host !== "127.0.0.1") return true;
  if (window.location.search.includes("ga_test=1")) return true;
  try {
    return window.sessionStorage.getItem("technoryn-ga-test") === "1";
  } catch {
    return false;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, EventParamValue> = {}
): void {
  if (!isAnalyticsEnabled()) return;
  if (typeof window.gtag !== "function") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }

  window.gtag("event", eventName, cleanParams);
}
