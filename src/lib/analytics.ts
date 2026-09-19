// Fires the unified GA4 booking event using the existing gtag.js snippet in index.html.
export function trackReservationStart() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "reservation_start", { page_path: window.location.pathname });
  }
}
