// Owner admin panel: an overlay that works on every STEEZ8 page (mountain,
// lobby, menus) without leaving the game. Appended to document.body as an
// isolated portal so React never owns or fights these nodes (CLAUDE.md §6).
let root = null;

const CSS = `
.own-panel{position:fixed;z-index:2147483000;top:44px;right:12px;width:min(380px,calc(100vw - 24px));max-height:calc(100vh - 60px);overflow:auto;background:#101b2bf5;color:#f4f1e6;border:1px solid #d5b85d;border-radius:12px;box-shadow:0 10px 40px #0008;font:500 13px "DM Sans",system-ui,sans-serif}
.own-panel header{position:sticky;top:0;display:flex;align-items:center;gap:8px;padding:10px 12px;background:#17263a;border-bottom:1px solid #d5b85d55}
.own-panel header b{flex:1;letter-spacing:.08em;color:#e2c36d;font-weight:800}
.own-panel nav{display:flex;gap:4px;padding:8px 10px 0;flex-wrap:wrap}
.own-panel nav button{flex:1;min-width:70px}
.own-panel nav button[aria-selected=true]{background:#e2c36d;color:#30260c}
.own-panel section{padding:10px 12px 14px}
.own-panel h3{margin:10px 0 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#e2c36d}
.own-panel button{cursor:pointer;border:1px solid #d5b85d88;background:#203350;color:inherit;border-radius:7px;padding:6px 10px;font-family:inherit;font-weight:700;font-size:12px}
.own-panel button.primary{background:#e2c36d;color:#30260c;border-color:#e2c36d}
.own-panel button:disabled{opacity:.5;cursor:default}
.own-panel input,.own-panel select{box-sizing:border-box;width:100%;margin:3px 0 7px;padding:7px 8px;border-radius:7px;border:1px solid #ffffff33;background:#0b1422;color:inherit;font:inherit}
.own-panel .row{display:flex;gap:6px;align-items:center}
.own-panel .row>*{flex:1}
.own-panel ul{list-style:none;margin:6px 0;padding:0;max-height:220px;overflow:auto}
.own-panel li{display:flex;justify-content:space-between;gap:8px;padding:5px 6px;border-bottom:1px solid #ffffff14}
.own-panel li small{opacity:.7}
.own-panel .status{min-height:18px;margin-top:6px;color:#b9e7c7}
.own-panel .status.error{color:#ffb3a8}
.own-panel .big{font-size:26px;font-weight:800;color:#fff}
.own-panel a{color:#e2c36d}
`;

export function openOwnerPanel(getToken) {
  if (root) {
    root.hidden = !root.hidden;
    if (!root.hidden) root.refresh?.();
    return;
  }
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(style);

  root = document.createElement("div");
  root.className = "own-panel";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", "Owner admin panel");
  // Typing in the panel must never steer the rider or trigger game shortcuts.
  for (const type of ["keydown", "keyup", "keypress"])
    root.addEventListener(type, (e) => {
      if (e.key === "Escape" && type === "keydown") root.hidden = true;
      e.stopPropagation();
    });

  const api = async (path, body) => {
    const token = getToken();
    if (!token) throw Error("Sign in with the owner account first");
    const r = await fetch(path, {
      method: body ? "POST" : "GET",
      headers: { authorization: "Bearer " + token, "content-type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const value = await r.json().catch(() => ({}));
    if (!r.ok) throw Error(value.error || "Request failed (" + r.status + ")");
    return value;
  };
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids.filter((k) => k != null));
    return node;
  };
  const say = (node, text, error = false) => {
    node.textContent = text;
    node.classList.toggle("error", error);
  };
  const ago = (ms) => {
    const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    return s < 60 ? s + "s ago" : Math.round(s / 60) + "m ago";
  };

  const tabs = {};
  const nav = el("nav", { role: "tablist" });
  const body = el("div");
  const show = (name) => {
    for (const [key, tab] of Object.entries(tabs)) {
      tab.button.setAttribute("aria-selected", String(key === name));
      tab.section.hidden = key !== name;
    }
    tabs[name].load?.();
  };
  const addTab = (name, label, section, load) => {
    const button = el("button", { type: "button", textContent: label, role: "tab" });
    button.onclick = () => show(name);
    tabs[name] = { button, section, load };
    nav.append(button);
    body.append(section);
  };

  // ── Active players + POW for everyone genuinely playing ─────────────────
  const activeCount = el("div", { className: "big", textContent: "–" });
  const activeList = el("ul");
  const minutes = el("select");
  for (const [v, t] of [[2, "Active in the last 2 minutes"], [5, "Active in the last 5 minutes"], [15, "Active in the last 15 minutes"]])
    minutes.append(el("option", { value: v, textContent: t }));
  const allPow = el("input", { type: "number", min: 1, max: 1000000, value: 100, inputMode: "numeric" });
  const allButton = el("button", { type: "button", className: "primary", textContent: "Give POW to all active players" });
  const allStatus = el("div", { className: "status" });
  let activeNow = [];
  const loadActive = async () => {
    try {
      const r = await api("/api/owner/active?minutes=" + minutes.value);
      activeNow = r.players.filter((p) => !p.owner);
      activeCount.textContent = String(activeNow.length);
      activeList.replaceChildren(
        ...(activeNow.length
          ? activeNow.map((p) =>
              el("li", {}, el("span", { textContent: p.handle }),
                el("small", { textContent: (p.via.includes("riding") ? "riding" : p.where) + (p.room ? " · " + p.room : "") + " · " + ago(p.last) })))
          : [el("li", {}, el("small", { textContent: "Nobody active right now (open tabs that sit idle don't count)." }))]),
      );
    } catch (e) {
      say(allStatus, e.message, true);
    }
  };
  minutes.onchange = loadActive;
  allButton.onclick = async () => {
    const pow = Number(allPow.value);
    if (!Number.isSafeInteger(pow) || pow < 1) return say(allStatus, "Enter a whole number of POW", true);
    await loadActive();
    if (!activeNow.length) return say(allStatus, "Nobody is active right now.", true);
    if (!confirm(`Give ${pow.toLocaleString()} POW to each of ${activeNow.length} active player${activeNow.length === 1 ? "" : "s"}?`)) return;
    allButton.disabled = true;
    try {
      const r = await api("/api/owner/grant-active", { pow, minutes: Number(minutes.value), batch: crypto.randomUUID() });
      say(allStatus, `Gave ${r.pow.toLocaleString()} POW to ${r.count} player${r.count === 1 ? "" : "s"}.`);
    } catch (e) {
      say(allStatus, e.message, true);
    } finally {
      allButton.disabled = false;
    }
  };
  addTab("active", "Active", el("section", {},
    el("h3", { textContent: "Playing right now" }), activeCount, minutes, activeList,
    el("h3", { textContent: "Reward everyone active" }),
    el("small", { textContent: "Counts riders moving on the mountain or using the site with the tab open and in focus. Idle and background tabs are left out. You're never included." }),
    allPow, allButton, allStatus), loadActive);

  // ── One rider: POW / item, kick, ban ───────────────────────────────────
  const rider = el("select");
  const search = el("input", { type: "search", placeholder: "Search rider name" });
  const pow = el("input", { type: "number", min: 0, max: 10000000, placeholder: "POW (optional)", inputMode: "numeric" });
  const item = el("select");
  const hours = el("input", { type: "number", min: 0, max: 720, placeholder: "Ban hours (blank = permanent)" });
  const note = el("input", { type: "text", maxLength: 200, placeholder: "Reason (private note)" });
  const riderStatus = el("div", { className: "status" });
  let players = [];
  const fillRiders = () => {
    const q = search.value.trim().toLowerCase();
    rider.replaceChildren(...players
      .filter((p) => !q || p.handle.toLowerCase().includes(q))
      .slice(0, 300)
      .map((p) => el("option", { value: p.id, textContent: p.handle + (p.role === "owner" ? " · OWNER" : "") + (p.banned ? " · banned" : "") })));
  };
  search.oninput = fillRiders;
  const loadRiders = async () => {
    try {
      const [s, catalog] = await Promise.all([api("/api/owner/summary"), item.options.length ? null : api("/api/catalog")]);
      players = s.players.sort((a, b) => a.handle.localeCompare(b.handle));
      fillRiders();
      if (catalog)
        item.replaceChildren(el("option", { value: "", textContent: "No item" }),
          ...catalog.items.map((i) => el("option", { value: i.value, textContent: i.name + " · " + i.kind })));
      loadReports(s.reports);
    } catch (e) {
      say(riderStatus, e.message, true);
    }
  };
  const act = (label, fn) => {
    const b = el("button", { type: "button", textContent: label });
    b.onclick = async () => {
      if (!rider.value) return say(riderStatus, "Choose a rider", true);
      b.disabled = true;
      try { say(riderStatus, await fn(rider.value, rider.selectedOptions[0]?.textContent || "rider")); }
      catch (e) { say(riderStatus, e.message, true); }
      finally { b.disabled = false; }
    };
    return b;
  };
  const give = act("Give", async (player) => {
    const amount = Number(pow.value || 0);
    if (!amount && !item.value) throw Error("Enter POW or choose an item");
    await api("/api/owner/grant", { player, pow: amount || undefined, item: item.value || undefined });
    return "Rewards granted.";
  });
  give.className = "primary";
  addTab("rider", "Riders", el("section", {},
    el("h3", { textContent: "Choose a rider" }), search, rider,
    el("h3", { textContent: "Give" }), pow, item, give,
    el("h3", { textContent: "Moderate" }),
    el("div", { className: "row" },
      act("Kick", async (player, name) => { await api("/api/owner/kick", { player }); return name + " was disconnected from multiplayer."; }),
      act("Unban", async (player) => { await api("/api/owner/ban", { player, remove: true }); return "Ban removed."; })),
    hours, note,
    act("Ban", async (player, name) => {
      if (!confirm("Ban " + name + (hours.value ? " for " + hours.value + " hours" : " permanently") + "?")) return "Cancelled.";
      await api("/api/owner/ban", { player, hours: Number(hours.value) || undefined, note: note.value });
      return "Ban applied.";
    }),
    riderStatus), loadRiders);

  // ── Events + reports ────────────────────────────────────────────────────
  const seats = el("input", { type: "number", min: 2, max: 64, value: 16 });
  const cupStatus = el("div", { className: "status" });
  const cup = el("button", { type: "button", className: "primary", textContent: "Open a cup (starts in 2 min)" });
  cup.onclick = async () => {
    cup.disabled = true;
    try {
      const r = await api("/api/owner/cup-create", { maps: ["apex", "forestline", "halfpipe", "bigair"], seats: Number(seats.value), final: "zero", startIn: 2 });
      say(cupStatus, "Cup opened: " + r.code + ". Riders sign up from Apex.");
    } catch (e) { say(cupStatus, e.message, true); }
    finally { cup.disabled = false; }
  };
  const reports = el("ul");
  function loadReports(list = []) {
    const open = list.filter((r) => !r.resolved);
    reports.replaceChildren(...(open.length ? open.map((r) => {
      const done = el("button", { type: "button", textContent: "Resolve" });
      done.onclick = async () => { try { await api("/api/owner/report", { id: r.id }); done.closest("li").remove(); } catch (e) { say(cupStatus, e.message, true); } };
      return el("li", {}, el("span", { textContent: (r.reason || "Report") + " · " + (r.room || r.kind || "game") }), done);
    }) : [el("li", {}, el("small", { textContent: "No open reports." }))]));
  }
  addTab("events", "Events", el("section", {},
    el("h3", { textContent: "Cups" }), el("small", { textContent: "Seats" }), seats, cup, cupStatus,
    el("h3", { textContent: "Open reports" }), reports,
    el("p", {}, el("a", { href: "/moderation", target: "_blank", rel: "noopener", textContent: "Chat moderation console ↗" }), " · ",
      el("a", { href: "/owner", target: "_blank", rel: "noopener", textContent: "Full owner page ↗" }))),
    () => api("/api/owner/summary").then((s) => loadReports(s.reports)).catch((e) => say(cupStatus, e.message, true)));

  const openDash = el("button", { type: "button", textContent: "Open full dashboard" });
  openDash.onclick = () => { root.hidden = true; import("./owner-dashboard.js?release=7af6f120864e").then((m) => m.openOwnerDashboard(getToken)); };
  addTab("dashboard", "Dashboard", el("section", {},
    el("h3", { textContent: "Dashboard" }),
    el("small", { textContent: "Live player counts, accounts, visits, runs and server health." }),
    openDash));
  const close = el("button", { type: "button", textContent: "✕", ariaLabel: "Close admin panel" });
  close.onclick = () => { root.hidden = true; };
  root.append(el("header", {}, el("b", { textContent: "ADMIN PANEL" }), close), nav, body);
  document.body.append(root);

  // Keep the live player count fresh while the panel is open.
  const timer = setInterval(() => {
    if (!root.isConnected) return clearInterval(timer);
    if (!root.hidden && !tabs.active.section.hidden) loadActive();
  }, 10000);
  root.refresh = () => show("active");
  show("active");
}
