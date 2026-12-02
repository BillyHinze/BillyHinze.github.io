(() => {
  // Start waking Render while the browser downloads the game UI and 3D assets.
  // One bounded request per page load: no artificial keep-alive traffic or costs.
  const origin = window.CORK7_SERVICES?.apiOrigin || window.CORK7_CONFIG?.apiOrigin || location.origin;
  if (!origin || typeof fetch !== "function") return;
  let sent = false, retried = false;
  function wake() {
    if (sent) return;
    sent = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    fetch(new URL("/api/health", origin).href, {
      method: "GET",
      cache: "no-store",
      credentials: "omit",
      mode: "cors",
      signal: controller.signal,
    }).then((r) => r.json()).then((health) => {
      // The POW packs only show when the server has card checkout switched on
      // (PAYMENT_MODE=stripe with a Stripe key). Anything else hides them.
      if (typeof health?.payments === "string") window.STEEZ8_PAYMENTS = health.payments;
      else if (!retried) { retried = true; sent = false; setTimeout(wake, 20000); }
    }).catch(() => {
      // The connection banner provides actionable status once the UI loads.
      if (!retried) { retried = true; sent = false; setTimeout(wake, 20000); }
    }).finally(() => clearTimeout(timer));
  }
  if (document.visibilityState === "hidden") {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) wake();
    }, { once: true });
  } else {
    wake();
  }
})();
