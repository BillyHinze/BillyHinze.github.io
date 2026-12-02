import { css as mountainCSS } from "./mountain-ui.js?release=40921c0adcb1";
import { startGrabStudio } from "./grab-studio.js?release=40921c0adcb1";
import { t as clientFactory } from "./_next/static/chunks/supabase-BEhtaJUq.js?release=40921c0adcb1";
async function startOwnerUI() {
  mountainCSS();
  startGrabStudio();
  import('./basecamp-status.js?release=40921c0adcb1').then(m => m.startBasecampStatus());
  import("./lobby-panel.js?release=40921c0adcb1").then((m) => m.startLobbyPanel()).catch(console.error);
  import("./sessions.js?release=40921c0adcb1").then(m => m.startSessionHUD());
  const panels = { "/sessions": ["./sessions.js?release=40921c0adcb1", "openSessions"], "/loadouts": ["./loadouts.js?release=40921c0adcb1", "openLoadouts"], "/journal": ["./journal.js?release=40921c0adcb1", "openJournal"] };
  document.addEventListener("click", event => { const link=event.target.closest?.("a[href]"); if(!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; const url=new URL(link.href);const panel=url.origin===location.origin && panels[url.pathname]; if(panel){event.preventDefault();import(panel[0]).then(m=>m[panel[1]]()).catch(()=>location.assign(link.href));} });
  const style = document.createElement("style");
  style.textContent =
    '.ind-owner-bar{position:fixed;z-index:1000;top:2px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:5px 9px;background:#17263ae8;color:#fff7d4;border:1px solid #d5b85d;border-radius:9px;font:700 9px "DM Sans",sans-serif;box-shadow:0 3px 15px #0004}.ind-owner-bar a{color:inherit;text-decoration:none}.ind-owner-tag{display:inline-block!important;padding:3px 7px!important;background:#e2c36d!important;border-radius:5px;color:#30260c!important;letter-spacing:.1em;font:800 10px "DM Sans",sans-serif!important;margin:6px!important}';
  document.head.append(style);
  let owner = null,
    frame = 0;
  function paint() {
    frame = 0;
    openRequestedPanel();
    const locker = document.querySelector(".bc-locker-controls");
    if (locker && !locker.querySelector(".mt-locker-loadouts")) { const link = document.createElement("a"); link.href = "/loadouts"; link.className = "mt-locker-loadouts"; link.textContent = "Saved looks · 3 outfit slots ↗"; locker.prepend(link); }
    const menu = document.querySelector('[aria-labelledby="game-menu-title"]');
    if (menu && !menu.querySelector(".ind-daily-goals")) {
      const link = document.createElement("a");
      link.href = "/challenges";
      link.className = "ind-daily-goals";
      link.textContent = "Daily + weekly goals · Earn POW ↗";
      link.style.cssText =
        'display:block;text-align:center;padding:13px 16px;margin-top:12px;border-radius:10px;background:#235d4d;color:white;font:700 14px "DM Sans",sans-serif;text-decoration:none';
      link.addEventListener("click", (event) => {
        event.preventDefault();
        import("/challenges.js?release=40921c0adcb1")
          .then((module) => module.openGoals())
          .catch(() => location.assign("/challenges"));
      });
      menu.append(link);
    }
    if (menu && !menu.querySelector(".mt-menu-link")) { for (const [href,label,detail] of [["/sessions","Mountain Sessions","Six solo challenges"],["/journal","Mountain journal","Passport, milestones & personal bests"]]) { const link=document.createElement("a");link.href=href;link.className="mt-menu-link"+(href==="/sessions"?" sessions":"");link.textContent=label;const small=document.createElement("small");small.textContent=detail;link.append(small);menu.append(link); } }
    let bar = document.querySelector(".ind-owner-bar");
    if (!owner) {
      bar?.remove();
      document.querySelectorAll(".ind-owner-tag").forEach((e) => e.remove());
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "ind-owner-bar";
      const badge = document.createElement("span"),
        link = document.createElement("a");
      badge.textContent = "OWNER";
      link.textContent = "Admin panel";
      link.href = "/owner";
      link.setAttribute("role", "button");
      // Opens in place so it works mid-run, in lobbies and menus.
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        import("./owner-panel.js?release=40921c0adcb1")
          .then((m) => m.openOwnerPanel(() => token))
          .catch(() => location.assign("/owner"));
      });
      const dash = document.createElement("a");
      dash.textContent = "Dashboard";
      dash.href = "/owner";
      dash.setAttribute("role", "button");
      dash.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        import("./owner-dashboard.js?release=40921c0adcb1").then((m) => m.openOwnerDashboard(() => token)).catch(() => {});
      });
      bar.append(badge, link, dash);
      document.body.append(bar);
    }
    for (const name of document.querySelectorAll(".rd-name")) {
      const label = name.querySelector("b");
      if (
        label?.textContent?.trim().toLowerCase() ===
          owner.handle.toLowerCase() &&
        !name.querySelector(".ind-owner-tag")
      ) {
        const tag = document.createElement("small");
        tag.className = "ind-owner-tag";
        tag.textContent = "OWNER";
        name.append(tag);
      }
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  let pendingOpen = new URLSearchParams(location.search).get("open");
  function openRequestedPanel() {
    if (!pendingOpen) return;
    const panel = panels["/" + pendingOpen];
    if (panel) import(panel[0]).then(m => m[panel[1]]());
    else if (["shop", "leaderboard", "locker", "replays", "pass", "updates"].includes(pendingOpen)) {
      const target = [...document.querySelectorAll("button")].find(b => b.textContent.trim().toLowerCase().replace(/\s+/g, " ").startsWith(pendingOpen));
      if (!target) return;
      target.click();
    } else return;
    pendingOpen = null;
    const url = new URL(location.href);
    url.searchParams.delete("open");
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
  }
  openRequestedPanel();
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  let token = null;
  startPresence(() => token);
  async function changed(session) {
    token = session?.access_token || null;
    if (!session) {
      owner = null;
      schedule();
      return;
    }
    try {
      const response = await fetch("/api/me", {
        headers: { authorization: "Bearer " + session.access_token },
      });
      if (!response.ok) throw Error("Session unavailable");
      const me = await response.json();
      owner = me.user?.app_metadata?.role === "owner" ? me.user : null;
    } catch {
      owner = null;
    }
    schedule();
  }
  const client = clientFactory();
  client.auth.onAuthStateChange((_event, session) => {
    queueMicrotask(() => changed(session));
  });
  changed((await client.auth.getSession()).data.session);
}
// Activity heartbeat for owner "reward active players". Sends at most one tiny
// request every 30 s, and only when this tab is visible, focused and the
// player really pressed a key, clicked, touched, scrolled, moved the mouse or
// used a gamepad in the last minute. Scripted (untrusted) events don't count.
function startPresence(getToken) {
  let lastInput = 0, pad = "";
  const mark = (event) => { if (event.isTrusted) lastInput = Date.now(); };
  for (const type of ["keydown", "pointerdown", "pointermove", "wheel", "touchstart"])
    addEventListener(type, mark, { capture: true, passive: true });
  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    try {
      const now = [...(navigator.getGamepads?.() || [])].filter(Boolean)
        .map((g) => g.buttons.map((b) => (b.pressed ? 1 : 0)).join("") + g.axes.map((a) => Math.round(a * 4)).join(","))
        .join("|");
      if (now !== pad) { if (pad) lastInput = Date.now(); pad = now; }
    } catch {}
  }, 1000);
  startVisits(getToken);
  setInterval(() => {
    const token = getToken();
    if (!token || document.visibilityState !== "visible" || !document.hasFocus() || Date.now() - lastInput > 60000) return;
    const where = document.querySelector("canvas[aria-label$='ski mountain']") ? "game" : document.querySelector('[aria-labelledby="game-menu-title"]') ? "menu" : "lobby";
    fetch("/api/presence", {
      method: "POST",
      headers: { authorization: "Bearer " + token, "content-type": "application/json" },
      body: JSON.stringify({ active: true, where }),
      keepalive: true,
    }).catch(() => {});
  }, 30000);
}
// New-release notice. Every published build stamps its JS with ?release=<id>
// and writes /release.json. When the live id differs from the one this page
// loaded with, show a small notice bottom-left. Nothing reloads by itself, so
// nobody loses a run.
function startReleaseNotice() {
  let mine = null;
  try { mine = new URL(import.meta.url).searchParams.get("release"); } catch {}
  if (!mine) return;
  let shown = false, last = 0;
  const show = () => {
    if (shown) return;
    shown = true;
    const style = document.createElement("style");
    style.textContent = '.steez8-release{position:fixed;z-index:2147482000;left:14px;bottom:14px;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 28px);padding:10px 12px 10px 14px;background:#17263af2;color:#fff7d4;border:1px solid #e2c36d;border-radius:10px;box-shadow:0 6px 24px #0006;font:800 12px "DM Sans",system-ui,sans-serif;letter-spacing:.04em;animation:steez8-release-in .35s ease-out}.steez8-release button{cursor:pointer;border:0;border-radius:7px;padding:6px 10px;font:inherit}.steez8-release .go{background:#e2c36d;color:#30260c}.steez8-release .x{background:transparent;color:#fff7d4;padding:4px 6px}@keyframes steez8-release-in{from{transform:translateY(20px);opacity:0}}';
    document.head.append(style);
    const box = document.createElement("div"), text = document.createElement("span"),
      go = document.createElement("button"), close = document.createElement("button");
    box.className = "steez8-release";
    box.setAttribute("role", "status");
    text.textContent = "A NEW VERSION OF STEEZ8 IS AVAILABLE, REFRESH FOR IT";
    go.className = "go"; go.type = "button"; go.textContent = "Refresh";
    go.onclick = () => location.reload();
    close.className = "x"; close.type = "button"; close.textContent = "✕";
    close.setAttribute("aria-label", "Hide");
    close.onclick = () => box.remove();
    box.append(text, go, close);
    document.body.append(box);
  };
  const check = async () => {
    if (shown || document.visibilityState !== "visible" || Date.now() - last < 30000) return;
    last = Date.now();
    try {
      const r = await fetch("/release.json?check=" + Date.now(), { cache: "no-store" });
      const live = r.ok ? (await r.json()).release : null;
      if (typeof live === "string" && /^[a-f0-9]{12}$/.test(live) && live !== mine) show();
    } catch {}
  };
  setInterval(check, 60000);
  document.addEventListener("visibilitychange", check);
  addEventListener("focus", check);
  setTimeout(check, 15000);
}
startReleaseNotice();
// Christmas: light snowfall over the lobby art only (never on the mountain).
// Pure CSS transforms, ~36 flakes, off for prefers-reduced-motion.
function startLobbySnow() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const style = document.createElement("style");
  style.textContent = ".steez8-snow{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}.steez8-snow i{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:.75;will-change:transform;animation:steez8-fall linear infinite}@keyframes steez8-fall{to{transform:translate3d(var(--drift),108vh,0)}}";
  document.head.append(style);
  const layer = document.createElement("div");
  layer.className = "steez8-snow";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 36; i++) {
    const flake = document.createElement("i"), size = 2 + Math.random() * 4;
    flake.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;opacity:${0.35 + Math.random() * 0.5};animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;--drift:${(Math.random() - 0.5) * 120}px`;
    layer.append(flake);
  }
  const sync = () => {
    const lobby = !!document.querySelector(".bc-art") && !document.querySelector("canvas[aria-label$='ski mountain']");
    if (lobby && !layer.isConnected) document.body.append(layer);
    else if (!lobby && layer.isConnected) layer.remove();
  };
  setInterval(sync, 1000);
  sync();
}
startLobbySnow();
import("./welcome.js?release=40921c0adcb1").then((m) => m.startWelcome()).catch(() => {});
// Whether card checkout is on (shows or hides the POW packs). backend-warmup.js
// usually sets this first; ask again here in case that request missed.
if (typeof window.STEEZ8_PAYMENTS !== "string")
  fetch("/api/health", { cache: "no-store" })
    .then((r) => r.json())
    .then((h) => { if (typeof h?.payments === "string") window.STEEZ8_PAYMENTS = h.payments; })
    .catch(() => {});
if (window.INDEPENDENT_APP_READY) startOwnerUI();
else
  window.addEventListener("independent-app-ready", startOwnerUI, {
    once: true,
  });

// Anonymous visit counter for the owner dashboard: a random id kept in this
// browser, one hit per page load and a light "still here" beat each minute
// while the tab is visible. No personal data is sent.
function startVisits(getToken) {
  let vid = null, first = false, fresh = false;
  try {
    vid = localStorage.getItem("steez8-vid");
    if (!vid) { vid = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 20); first = true; }
  } catch { vid = vid || Math.random().toString(36).slice(2, 14) + "x"; }
  const send = (extra) => {
    const token = getToken?.();
    fetch("/api/visit", {
      method: "POST",
      headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}) },
      body: JSON.stringify({ vid, ...extra }),
      keepalive: true,
    }).catch(() => {});
  };
  // Short delay so a signed-in visit is recognised; the day mark is only
  // written when the hit is actually sent.
  setTimeout(() => {
    try {
      const day = new Date(Date.now() + 36e5 * 10).toISOString().slice(0, 10);
      fresh = localStorage.getItem("steez8-visit-day") !== day;
      if (fresh) localStorage.setItem("steez8-visit-day", day);
    } catch {}
    if (first) try { localStorage.setItem("steez8-vid", vid); } catch {}
    send({ fresh, first });
  }, 1500);
  setInterval(() => { if (document.visibilityState === "visible") send({ beat: true }); }, 60000);
}
