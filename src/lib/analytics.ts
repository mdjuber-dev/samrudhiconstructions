declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getGaMeasurementId() {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  return /^G-[A-Z0-9]+$/i.test(measurementId ?? "") ? measurementId : null;
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export function trackPageView(path: string) {
  const measurementId = getGaMeasurementId();
  if (!measurementId) return;
  trackEvent("page_view", { page_path: path, page_location: `${window.location.origin}${path}` });
}
