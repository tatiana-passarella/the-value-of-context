/**
 * Non-invasive telemetry helper.
 * Pushes structured events to window.dataLayer when GTM is available,
 * and safely no-ops otherwise.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (window.dataLayer && typeof window.dataLayer.push === 'function') {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
  } catch {
    // Telemetry must never interrupt UI interactions.
  }
}
