(() => {
  "use strict";
  const config = window.CORK7_CONFIG || {};
  const checkOrigin = (value) => {
    const backend = new URL(value || location.origin);
    if (!["http:", "https:"].includes(backend.protocol) || backend.username || backend.password ||
        (location.protocol === "https:" && backend.protocol !== "https:"))
      throw Error("The game server must use HTTPS.");
    return backend.origin;
  };

  // Routes to the game server, best first: the main address, then fallbacks
  // (the server's own Render address, then an optional relay). Some school,
  // work and home networks block one of them; the game keeps using whichever
  // route answers for this browser, and quietly tries the main one again later.
  const routes = [...new Set([config.apiOrigin, ...(config.apiFallbacks || [])].filter(Boolean).map(checkOrigin))];
  if (!routes.length) routes.push(checkOrigin(location.origin));
  const ROUTE_KEY = "steez8-api-route";
  const RETRY_MAIN_MS = 10 * 60 * 1000;
  const routeState = { current: routes[0], since: Date.now(), failures: {}, switches: 0, probing: null };
  try {
    const saved = JSON.parse(localStorage.getItem(ROUTE_KEY) || "null");
    if (saved && routes.includes(saved.origin) && Date.now() - saved.at < 24 * 3600 * 1000) {
      routeState.current = saved.origin;
      routeState.since = saved.at;
    }
  } catch {}
  const remember = (origin) => {
    try { localStorage.setItem(ROUTE_KEY, JSON.stringify({ origin, at: Date.now() })); } catch {}
  };
  const originalFetch = window.fetch.bind(window);

  // Ask each route's /api/health; resolves with the first route that answers.
  async function healthy(origin, ms = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      const response = await originalFetch(origin + "/api/health", { cache: "no-store", signal: controller.signal });
      const body = await response.json().catch(() => null);
      if (!response.ok || !body?.ok) throw Error("HTTP " + response.status);
      delete routeState.failures[origin];
      return true;
    } catch (error) {
      routeState.failures[origin] = { at: Date.now(), why: error?.name === "AbortError" ? "timed out" : String(error?.message || error).slice(0, 80) };
      return false;
    } finally {
      clearTimeout(timer);
    }
  }
  function findRoute() {
    if (routes.length < 2) return Promise.resolve(false);
    routeState.probing ??= (async () => {
      const order = [routeState.current, ...routes.filter((r) => r !== routeState.current)];
      const results = await Promise.all(order.map((origin) => healthy(origin)));
      const pick = routes.find((origin) => results[order.indexOf(origin)]);
      if (pick && pick !== routeState.current) {
        routeState.current = pick;
        routeState.since = Date.now();
        routeState.switches++;
        remember(pick);
        window.dispatchEvent(new CustomEvent("steez8:route", { detail: { origin: pick } }));
      }
      return !!pick;
    })().finally(() => { routeState.probing = null; });
    return routeState.probing;
  }
  // On a fallback route, try the main address again now and then.
  if (routes.length > 1 && typeof setInterval === "function") setInterval(() => {
    if (routeState.current !== routes[0] && Date.now() - routeState.since > RETRY_MAIN_MS && !globalThis.document?.hidden)
      healthy(routes[0]).then((ok) => {
        if (!ok) return;
        routeState.current = routes[0];
        routeState.since = Date.now();
        remember(routes[0]);
      });
  }, 60 * 1000);
  const isService = (url) =>
    /^\/(api|auth\/v1|rest\/v1|functions\/v1|storage\/v1|parties|moderation)(\/|$)/.test(url.pathname) ||
    /^\/(populations|cup-results)(\/|$)/.test(url.pathname) ||
    (url.pathname === "/leaderboard" && url.searchParams.has("season"));

  // STEEZ8 is used on school Chromebooks and older phones. AbortSignal.any()
  // and AbortSignal.timeout() are not available in every browser. Compose
  // cancellation with AbortController instead of mistaking a missing browser
  // API for a blocked or offline multiplayer server.
  window.fetch = async function steez8Fetch(input, init) {
    const isRequest = typeof Request !== "undefined" && input instanceof Request;
    const url = new URL(isRequest ? input.url : input, location.href);
    const service = (url.origin === location.origin || routes.includes(url.origin)) && isService(url);
    if (!service) return originalFetch(input, init);

    const method = (init?.method || (isRequest ? input.method : "GET")).toUpperCase();
    const route = routeState.current;
    const target = route + url.pathname + url.search;
    // Keep the body readable for a retry on another route (only GET/HEAD retry).
    const canRetry = routes.length > 1 && (method === "GET" || method === "HEAD");
    const request = isRequest ? new Request(target, canRetry ? input.clone() : input) : target;
    const controller = new AbortController();
    const externalSignals = [init?.signal, ...(isRequest ? [input.signal] : [])].filter(Boolean);
    const removers = [];
    let externallyAborted = false;
    let timedOut = false;

    for (const signal of externalSignals) {
      const abort = () => {
        externallyAborted = true;
        controller.abort();
      };
      if (signal.aborted) abort();
      else {
        signal.addEventListener("abort", abort, { once: true });
        removers.push(() => signal.removeEventListener("abort", abort));
      }
    }

    // Replay verification may legitimately take longer than account/health APIs.
    // Keep the deadline slightly beyond the gateway's 130s upstream deadline.
    const timeoutMs = url.pathname === "/functions/v1/verify-run"
      ? 140000 : url.pathname === "/api/health" ? 18000 : 65000;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    try {
      const response = await originalFetch(request, { ...init, signal: controller.signal });
      if ((response.headers.get("content-type") || "").includes("text/html"))
        throw Error("The account server is not connected yet. Solo riding is still available.");
      return response;
    } catch (error) {
      if (externallyAborted) throw error;
      if (error?.message?.includes("account server")) throw error;
      // The route itself failed (blocked, DNS, timeout): look for one that
      // works. Requests that cannot change anything are retried on it once.
      routeState.failures[route] = { at: Date.now(), why: timedOut ? "timed out" : "unreachable" };
      if (routes.length > 1 && routeState.current === route) await findRoute();
      if (canRetry && !externallyAborted && routeState.current !== route) {
        clearTimeout(timer);
        return steez8Fetch(isRequest ? new Request(input.url, input) : input, init);
      }
      if (timedOut)
        throw Error("The multiplayer server took too long to respond. Try again; solo riding is still available.");
      throw Error("Cannot reach the game server. Check your connection and try again. Solo riding is still available.");
    } finally {
      clearTimeout(timer);
      for (const remove of removers) remove();
    }
  };

  // Read at use time, so new connections (including multiplayer reconnects)
  // follow a route change.
  window.CORK7_SERVICES = Object.freeze({
    get apiOrigin() { return routeState.current; },
    get wsOrigin() { return routeState.current.replace(/^http/, "ws"); },
    routes: Object.freeze([...routes]),
    route: () => ({ current: routeState.current, main: routes[0], since: routeState.since, switches: routeState.switches, failures: { ...routeState.failures } }),
    findRoute,
  });
  // Check the saved route at start-up, so a blocked address is swapped before
  // the lobby connects.
  if (routes.length > 1) healthy(routeState.current, 6000).then((ok) => { if (!ok) findRoute(); });
})();
