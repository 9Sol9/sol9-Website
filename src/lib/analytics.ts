// Fires the unified GA4 booking event using the existing gtag.js snippet in index.html.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackReservationStart() {
  if (typeof window !== "undefined" && window.location.origin === "https://solgroup.co.th" && typeof window.gtag === "function") {
    window.gtag("event", "reservation_start", { page_path: window.location.pathname });
  }
}
