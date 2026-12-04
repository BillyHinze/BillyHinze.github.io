// STEEZ8 desktop lobby in the original layout. React keeps rendering its own
// lobby; this module hides its left column (except the Season Pass card) and
// shows the original cards on top, driving React's real buttons, so mode
// choice, account locks, Ride and Enter all keep working exactly as before.
const ICON = {
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  trophy: '<svg class="lp-trophy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></svg>',
};
const MODES = {
  solo: { name: "Solo", art: "/lobby-cards/solo.webp", sub: "Your own session", cls: "lp-solo" },
  live: { name: "Multiplayer", art: "/lobby-cards/multiplayer.webp", sub: "Ride together on the public mountains", cls: "lp-multiplayer", wide: true },
  ranked: { name: "Ranked 1v1", art: "/lobby-cards/ranked.webp", sub: "Head to head", cls: "lp-ranked", size: "1v1" },
  ranked2: { name: "Ranked 2v2", art: "/lobby-cards/ranked.webp", sub: "You and a teammate", cls: "lp-ranked", size: "2v2" },
  squads: { name: "Ranked Squads", art: "/lobby-cards/squads.webp", sub: "3v3 + 4v4 · Crews of three or four", cls: "lp-squads", wide: true, size: "3v3" },
};
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const text = (tag, cls, value) => { const e = h(tag, cls); e.textContent = value; return e; };

function reactModes() {
  const out = {};
  for (const b of document.querySelectorAll(".bc-ride .rd-modes > button.rd-mode")) {
    const key = b.classList.contains("is-solo") ? "solo" : b.classList.contains("is-live") ? "live" : b.classList.contains("is-ranked") ? "ranked" : null;
    if (!key || b.classList.contains("is-private")) continue;
    out[key] = { button: b, selected: b.classList.contains("is-selected"), locked: b.classList.contains("is-locked") || !!b.querySelector(".rd-tag.is-locked"), detail: b.querySelector(".rd-mode-name small")?.textContent?.trim() || "" };
  }
  return out;
}
// React's ranked size buttons (1v1/2v2/3v3/4v4), its search card and notes.
function reactRanked() {
  const play = document.querySelector(".bc-ride .rd-play");
  const sizes = [...document.querySelectorAll(".bc-ride .rd-ranked-sizes .rd-ranked-size")].map((button) => ({
    button, label: (button.firstChild?.textContent || "").trim().toUpperCase(), small: button.querySelector("small")?.textContent?.trim() || "",
    on: button.classList.contains("is-on"), disabled: button.disabled, title: button.title || "",
  }));
  const queue = play?.querySelector(".rd-queue") || null;
  const note = [...(play?.querySelectorAll(".rd-queue-note, .rd-ban") || [])].map((n) => n.textContent.trim()).filter(Boolean).join(" · ");
  const start = play?.querySelector(".bc-start.rd-start") || null;
  return { sizes, queue, note, start, label: start?.querySelector("span")?.textContent?.trim() || "Ride" };
}
// Pick React's ranked mode, then the size once its size buttons render.
function chooseRanked(size) {
  reactModes().ranked?.button.click();
  let tries = 0;
  const pick = () => {
    const b = reactRanked().sizes.find((x) => x.label === size.toUpperCase());
    if (b) { if (!b.on && !b.disabled) b.button.click(); return; }
    if (++tries < 40) requestAnimationFrame(pick);
  };
  requestAnimationFrame(pick);
}
// Live player counts from the same /populations feed the park map uses.
let pop = null, popAt = 0, popBusy = false;
async function refreshPopulation(force) {
  if (popBusy || document.hidden || !document.body.classList.contains("lp-on")) return;
  if (!force && Date.now() - popAt < 9000) return;
  popBusy = true;
  try {
    // Unique URL so no browser, proxy or CDN cache can hand back old numbers.
    const r = await fetch("/populations?t=" + Date.now(), { cache: "no-store" });
    if (r.ok) { pop = await r.json(); popAt = Date.now(); }
  } catch {} finally { popBusy = false; }
}
const fmt = (n) => Number(n || 0).toLocaleString("en-US");
function countLine(key, m) {
  const rooms = pop?.rooms ? Object.values(pop.rooms) : null, duels = pop?.duels;
  if (key === "solo") return rooms ? fmt(rooms.reduce((n, r) => n + (r.solo || 0), 0)) + " playing solo" : "Free ride · any park";
  if (key === "live") return rooms ? fmt(rooms.reduce((n, r) => n + (r.count || 0), 0)) + " playing" + (duels ? " · " + fmt((duels.friendly || 0) * 2) + " in 1v1s" : "") : m?.detail || "Public mountains";
  if (key === "ranked2") return duels ? fmt((duels.teams || 0) * 4) + " playing · " + fmt(duels.teamSearching) + " searching" : "Two-player teams";
  if (key === "ranked") return duels ? fmt((duels.ranked || 0) * 2) + " playing · " + fmt(duels.searching) + " searching" : "Head to head";
  return duels ? fmt((duels.teams3 || 0) * 6 + (duels.teams4 || 0) * 8) + " playing · " + fmt((duels.teamSearching3 || 0) + (duels.teamSearching4 || 0)) + " searching" : "Crews of three or four";
}

export function startLobbyPanel() {
  if (document.querySelector(".lp-root")) return;
  const link = h("link"); link.rel = "stylesheet"; link.href = "/lobby-panel.css?release=7af6f120864e"; document.head.append(link);

  const root = h("div", "lp-root"); root.hidden = true;
  const top = h("div", "lp-top"), bottom = h("div", "lp-bottom");
  root.append(top, bottom);

  // Two tiles under the Season Pass card.
  const tiles = h("div", "lp-tiles");
  const latest = h("button", "lp-card lp-tile is-latest"); latest.type = "button";
  latest.append(Object.assign(h("img"), { src: "/updates/north-pole.webp", alt: "", draggable: false, decoding: "async" }), text("span", "lp-sticker", "New park"), text("span", "lp-title lp-display", "North Pole is open"));
  latest.onclick = () => location.assign("/?park=northpole&mode=solo");
  const event = h("button", "lp-card lp-tile is-event"); event.type = "button";
  event.append(h("span", "lp-rays"), h("span", "lp-dots"), text("small", "", "ENDS 31 DEC"), text("span", "lp-title lp-display", "Climb the Season Pass"));
  event.onclick = () => [...document.querySelectorAll(".bc-tabs button")].find((b) => b.textContent.trim().toLowerCase() === "pass")?.click();
  tiles.append(latest, event); top.append(tiles);

  // Red event banner: Ranked Squads.
  const banner = h("button", "lp-card lp-banner"); banner.type = "button";
  const copy = h("span", "lp-banner-copy"); copy.append(text("b", "lp-display", "Ranked Squads"), text("small", "", "3v3 + 4v4 · Bring the crew"));
  banner.append(h("span", "lp-rays"), h("span", "lp-dots"), h("span", "", ICON.trophy).firstChild, copy, Object.assign(h("img"), { src: "/lobby-cards/squads.webp", alt: "", draggable: false }), h("span", "lp-chev", ICON.chevron));
  banner.onclick = () => chooseRanked("3v3");

  // Game mode card with the Ride button.
  const card = h("div", "lp-card lp-mode"); card.tabIndex = 0; card.setAttribute("role", "button"); card.setAttribute("aria-haspopup", "dialog");
  const art = Object.assign(h("img", "lp-mode-art"), { alt: "", draggable: false });
  const name = h("span", "lp-mode-name lp-display"), count = h("span", "lp-mode-count");
  const ride = h("button", "lp-ride"); ride.type = "button";
  ride.append(text("span", "lp-display", "Ride"), text("kbd", "", "ENTER"), h("span", "", ICON.arrow).firstChild);
  ride.onclick = (e) => { e.stopPropagation(); const st = reactRanked().start || document.querySelector(".bc-ride .bc-start"); if (st && !st.disabled) st.click(); };
  const rideLabel = ride.querySelector(".lp-display");
  const sizesRow = h("div", "lp-sizes"), status = h("div", "lp-status");
  sizesRow.onclick = status.onclick = (e) => e.stopPropagation();
  card.append(h("span", "lp-dots"), art, text("span", "lp-mode-label", "GAME MODE"), h("span", "", ICON.chevron).firstChild, name, count, sizesRow, status, ride);
  card.onclick = openDialog; card.onkeydown = (e) => { if (e.key === " ") { e.preventDefault(); openDialog(); } };
  bottom.append(banner, card);
  document.body.append(root);

  let current = "solo", sig = "";
  function paintCard() {
    const modes = reactModes(), rk = reactRanked();
    current = Object.entries(modes).find(([, m]) => m.selected)?.[0] || "solo";
    const size = current === "ranked" ? (rk.sizes.find((x) => x.on)?.label || "1V1") : "";
    const key = size === "2V2" ? "ranked2" : current;
    const q = current === "ranked" && rk.queue ? [...rk.queue.querySelectorAll(".rd-queue-head, .rd-queue-big, .rd-queue-line, small, button")].map((n) => n.tagName + ":" + n.textContent.trim() + (n.disabled ? "!" : "")).join("|") : "";
    const next = [key, size, countLine(key, modes[current]), rk.sizes.map((x) => x.label + x.small + x.on + x.disabled).join(), q, current === "ranked" ? rk.note : "", rk.label, !!rk.start?.disabled].join("|");
    if (next === sig) return; sig = next;
    const info = MODES[key] || MODES.solo;
    art.src = info.art; card.className = "lp-card lp-mode " + info.cls;
    name.textContent = current === "ranked" ? "Ranked " + size.toLowerCase() : info.name;
    const note = current === "ranked" ? rk.note : "";
    count.textContent = note || countLine(key, modes[current]); count.classList.toggle("is-note", !!note);
    // 1v1 / 2v2 / 3v3 / 4v4 switch, mirrored from React's own buttons.
    sizesRow.replaceChildren(...(current === "ranked" ? rk.sizes : []).map((x) => {
      const b = h("button", "lp-size" + (x.on ? " is-on" : "")); b.type = "button"; b.disabled = x.disabled; if (x.title) b.title = x.title;
      b.append(text("b", "lp-display", x.label), text("small", "", x.small));
      b.onclick = (e) => { e.stopPropagation(); x.button.click(); };
      return b;
    }));
    card.classList.toggle("has-sizes", current === "ranked" && rk.sizes.length > 0);
    // Searching / match found / squad match: React's card, shown here.
    status.replaceChildren();
    if (q) {
      for (const n of rk.queue.querySelectorAll(".rd-queue-head, .rd-queue-big, .rd-queue-line, :scope > small")) status.append(text(n.tagName === "B" ? "b" : "span", n.className || "lp-status-line", n.textContent.trim()));
      const row = h("div", "lp-status-actions");
      for (const btn of rk.queue.querySelectorAll("button")) { const b = text("button", "", btn.textContent.trim()); b.type = "button"; b.disabled = btn.disabled; b.onclick = (e) => { e.stopPropagation(); btn.click(); }; row.append(b); }
      status.append(row);
    }
    card.classList.toggle("is-busy", !!q);
    rideLabel.textContent = current === "ranked" ? rk.label : "Ride";
    ride.classList.toggle("is-disabled", !!rk.start?.disabled);
  }

  function openDialog() {
    refreshPopulation(true).then(() => { for (const el of document.querySelectorAll(".lp-dialog .lp-choice")) { const k = el.dataset.key; const c = el.querySelector(".lp-count"); if (k && c) c.textContent = countLine(k, reactModes()[MODES[k].size ? "ranked" : k]); } });
    const modes = reactModes(), size = reactRanked().sizes.find((x) => x.on)?.label;
    const backdrop = h("div", "lp-backdrop"), dialog = h("div", "lp-dialog");
    dialog.setAttribute("role", "dialog"); dialog.setAttribute("aria-modal", "true"); dialog.setAttribute("aria-label", "Game mode");
    const head = h("header"); head.append(text("h2", "lp-display", "Game mode"));
    const close = h("button", "lp-close", ICON.close); close.type = "button"; close.setAttribute("aria-label", "Close"); head.append(close);
    const body = h("div", "lp-dialog-body");
    const group = (label, keys) => { const g = h("section", "lp-group"); g.append(text("h3", "", label)); const row = h("div"); for (const k of keys) row.append(choice(k)); g.append(row); return g; };
    const done = () => { backdrop.remove(); removeEventListener("keydown", onKey, true); card.focus?.(); };
    function choice(key) {
      const info = MODES[key], m = modes[info.size ? "ranked" : key];
      const b = h("button", "lp-card lp-choice " + info.cls + (info.wide ? " is-wide" : "") + (key === (current === "ranked" && size === "2V2" ? "ranked2" : current) ? " is-selected" : "")); b.type = "button"; b.dataset.key = key;
      b.append(h("span", "lp-dots"), Object.assign(h("img"), { src: info.art, alt: "", draggable: false }));
      if (b.classList.contains("is-selected")) b.append(h("span", "lp-check", ICON.check));
      if (m?.locked) b.append(text("span", "lp-lock", "FREE ACCOUNT"));
      b.append(text("b", "lp-display", info.name), text("span", "lp-count", countLine(key, m)), text("span", "lp-sub", info.sub));
      b.onclick = () => { done(); if (info.size) chooseRanked(info.size); else m?.button.click(); setTimeout(paintCard, 50); };
      return b;
    }
    body.append(group("FREE RIDE", ["solo", "live"]), group("RANKED", ["ranked", "ranked2", "squads"]));
    dialog.append(head, body); backdrop.append(dialog);
    backdrop.onpointerdown = (e) => { if (e.target === backdrop) done(); };
    close.onclick = done;
    // Keys belong to the dialog while it is open (Escape closes it).
    const onKey = (e) => { if (e.key === "Escape") { e.preventDefault(); done(); } e.stopPropagation(); };
    addEventListener("keydown", onKey, true);
    document.body.append(backdrop);
    dialog.querySelector(".lp-choice.is-selected, .lp-choice")?.focus();
  }

  // Keep the cards over React's (hidden) left column, and only on the Ride tab.
  // Only things actually showing count. A finished run can leave its canvas or a
// closed dialog in the page, and that must not bring the old lobby column back.
function onScreen(el) {
  if (!el || !el.isConnected) return false;
  if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
  const r = el.getBoundingClientRect();
  return r.width > 40 && r.height > 40 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;
}
function gameOnTop(shell, tier) {
  if (!shell || !tier) return false;
  const game = [...document.querySelectorAll("canvas[aria-label$='ski mountain']")].find((c) => !shell.contains(c) && onScreen(c));
  if (!game) return false;
  const r = tier.getBoundingClientRect(), top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return !!top && !shell.contains(top) && (top === game || game.parentElement?.contains(top));
}
function sync() {
    const shell = document.querySelector(".bc-shell.bc-tab-ride .bc-ride"), tier = shell?.querySelector(".rd-tier-tile"), play = shell?.querySelector(".rd-play");
    // Not on the park map or the mountain. Menus and dialogs are fine: the
    // panel sits below them (z-index) and gets blurred like the rest of the lobby.
    const elsewhere = onScreen(document.querySelector(".mountain-selector")) || gameOnTop(shell, tier);
    const show = !!(shell && tier && play) && innerWidth >= 761 && innerHeight >= 520 && !elsewhere;
    // Live inside the game's isolated layer (above the lobby at z 2, below its
    // pop-ups at z 10 and the Esc menu at z 14), so those cover and blur it.
    const host = shell?.closest(".game-shell") || document.body;
    if (root.parentElement !== host) host.append(root);
    document.body.classList.toggle("lp-on", show);
    root.hidden = !show;
    if (show) {
      const t = tier.getBoundingClientRect(), p = play.getBoundingClientRect();
      const bottomEdge = Math.min(innerHeight - 24, Math.max(p.bottom, t.bottom + 320));
      Object.assign(top.style, { left: t.left + "px", top: t.bottom + 12 + "px", width: t.width + "px" });
      Object.assign(bottom.style, { left: t.left + "px", bottom: innerHeight - bottomEdge + "px", width: t.width + "px" });
      const room = bottomEdge - (56 + 12 + card.offsetHeight) - (t.bottom + 12);
      tiles.style.display = room >= 97 + 12 ? "" : "none";
      paintCard();
    }
    requestAnimationFrame(sync);
  }
  requestAnimationFrame(sync);
  setInterval(() => refreshPopulation(false), 1000);
  addEventListener("visibilitychange", () => refreshPopulation(true));
}
