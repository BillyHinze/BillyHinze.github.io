// Owner-only dashboard: live player counts, accounts, visits, runs and server
// health. Opened from the owner bar or the admin panel; the data comes from
// /api/owner/stats, which the server only answers for the owner account.
const PARKS = { nordryggen: "The Yard", park: "The Yard", apex: "Apex", shirakumo: "Shirakumo", bigair: "Big Air", forestline: "Forest Line", ridgeline: "Ridgeline", northpole: "North Pole", halfpipe: "Aspen Pipe" };
const parkName = (k) => PARKS[k] || PARKS[String(k).split("-")[0]] || String(k).replace(/-/g, " ");
const fmt = (n) => Number(n || 0).toLocaleString("en-US");
const CSS = `
.odb{position:fixed;inset:0;z-index:2147482400;overflow:auto;background:radial-gradient(1200px 600px at 10% -10%,#1d4a52 0%,transparent 60%),linear-gradient(#11161b,#0b0e11);color:#fff;font-family:var(--body,"DM Sans",Arial,sans-serif);animation:odb-in .15s ease-out}
@keyframes odb-in{from{opacity:0}}
.odb[hidden]{display:none}
.odb-wrap{max-width:1280px;margin:0 auto;padding:28px 32px 48px}
.odb-head{display:flex;align-items:flex-end;gap:18px;margin-bottom:22px}
.odb-d{font-family:var(--display,"Knewave",Impact,sans-serif);font-style:italic;font-weight:400;text-transform:uppercase;line-height:.92}
.odb-head h1{margin:0!important;font-size:64px}
.odb-head .odb-sub{flex:1;padding-bottom:8px;font:700 11px var(--body,sans-serif);letter-spacing:.16em;color:#9fb3bf}
.odb-head .odb-sub i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#6be38f;margin-right:7px;box-shadow:0 0 0 3px #6be38f33;animation:odb-p 1.6s infinite}
@keyframes odb-p{50%{opacity:.35}}
.odb-x{width:44px;height:44px;border-radius:6px;border:0;background:#0f1215;color:#fff;font-size:22px;cursor:pointer;box-shadow:inset 0 0 0 1px #ffffff2e}
.odb-x:hover{box-shadow:inset 0 0 0 1.5px #fff}
.odb-kpis{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-bottom:14px}
.odb-kpi{position:relative;overflow:hidden;border-radius:6px;padding:14px 16px 16px;background:#182128;box-shadow:inset 0 0 0 1px #ffffff14}
.odb-kpi.hot{background:linear-gradient(135deg,#1f7a52,#14513a)}
.odb-kpi.blue{background:linear-gradient(135deg,#2c56c9,#1d3a8c)}
.odb-kpi.purple{background:linear-gradient(135deg,#7a3fd6,#4f2496)}
.odb-kpi.red{background:linear-gradient(135deg,#c32334,#86131f)}
.odb-kpi small{display:block;font:700 10px var(--body,sans-serif);letter-spacing:.14em;color:#ffffffc4}
.odb-kpi b{display:block;margin-top:6px;font-size:44px}
.odb-kpi span{display:block;margin-top:4px;font-size:12px;color:#ffffffb8}
.odb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.odb-card{border-radius:6px;background:#151b20;box-shadow:inset 0 0 0 1px #ffffff14;padding:18px 18px 16px;min-width:0}
.odb-card.wide{grid-column:span 2}
.odb-card h2{margin:0 0 12px!important;font-size:28px}
.odb-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px}
.odb-stat{padding:9px 10px;border-radius:4px;background:#0000003b}
.odb-stat small{display:block;font:700 9px var(--body,sans-serif);letter-spacing:.12em;color:#9fb3bf}
.odb-stat b{display:block;font-size:24px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.odb-stat b.sm{font-size:17px;padding-top:5px}
.odb-label{font:700 10px var(--body,sans-serif);letter-spacing:.14em;color:#9fb3bf;margin:12px 0 6px}
.odb-bars{display:flex;align-items:flex-end;gap:3px;height:96px;padding-top:4px}
.odb-bars div{flex:1;min-width:2px;border-radius:2px 2px 0 0;background:#d8f35a;position:relative;min-height:2px}
.odb-bars div.zero{background:#ffffff1f}
.odb-bars div:hover::after{content:attr(data-t);position:absolute;bottom:100%;left:50%;transform:translate(-50%,-4px);white-space:nowrap;background:#000;color:#fff;font:700 11px var(--body,sans-serif);padding:4px 7px;border-radius:4px;z-index:2;pointer-events:none}
.odb-bars.blue div:not(.zero){background:#6aa8ff}.odb-bars.green div:not(.zero){background:#6be38f}.odb-bars.orange div:not(.zero){background:#ffa94d}
.odb-axis{display:flex;justify-content:space-between;font:600 10px var(--body,sans-serif);color:#7f939e;margin-top:5px}
.odb-rows{display:flex;flex-direction:column;gap:7px}
.odb-row{display:grid;grid-template-columns:110px 1fr 54px;align-items:center;gap:10px;font-size:13px}
.odb-row .odb-track{height:10px;border-radius:5px;background:#ffffff14;overflow:hidden}
.odb-row .odb-track i{display:block;height:100%;background:#6be38f;border-radius:5px}
.odb-row em{font-style:normal;text-align:right;font-weight:700}
.odb-table{width:100%;border-collapse:collapse;font-size:13px}
.odb-table th{text-align:left;font:700 10px var(--body,sans-serif);letter-spacing:.12em;color:#9fb3bf;padding:0 0 6px}
.odb-table td{padding:7px 0;border-top:1px solid #ffffff12}
.odb-table td:not(:first-child),.odb-table th:not(:first-child){text-align:right}
.odb-list{list-style:none;margin:0;padding:0;font-size:13px}
.odb-list li{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid #ffffff12}
.odb-list li span{color:#9fb3bf;white-space:nowrap}
.odb-meter{height:10px;border-radius:5px;background:#ffffff14;overflow:hidden;margin:6px 0 4px}
.odb-meter i{display:block;height:100%;background:#6be38f}
.odb-meter.warn i{background:#ffa94d}.odb-meter.bad i{background:#ff5d6c}
.odb-note{font-size:12px;color:#9fb3bf;line-height:1.45}
.odb-err{margin:0 0 14px;padding:10px 14px;border-radius:4px;background:#86131f;font-weight:700}
@media(max-width:1000px){.odb-kpis{grid-template-columns:repeat(3,1fr)}.odb-grid{grid-template-columns:1fr}.odb-card.wide{grid-column:auto}}`;

let root = null;
export function openOwnerDashboard(getToken) {
  if (root) { root.hidden = false; root.load(); return; }
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(style);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  root = el("div", "odb");
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", "Owner dashboard");
  for (const type of ["keydown", "keyup", "keypress"])
    root.addEventListener(type, (e) => { if (type === "keydown" && e.key === "Escape") root.hidden = true; e.stopPropagation(); });
  const wrap = el("div", "odb-wrap");
  const head = el("div", "odb-head");
  const sub = el("div", "odb-sub");
  const close = el("button", "odb-x", "×"); close.type = "button"; close.setAttribute("aria-label", "Close dashboard");
  close.onclick = () => { root.hidden = true; };
  head.append(el("h1", "odb-d", "Dashboard"), sub, close);
  const err = el("div", "odb-err"); err.hidden = true;
  const content = el("div");
  wrap.append(head, err, content);
  root.append(wrap);
  document.body.append(root);

  const kpi = (label, value, note, cls = "") => { const k = el("div", "odb-kpi " + cls); k.append(el("small", "", label), el("b", "odb-d", value), el("span", "", note)); return k; };
  const stat = (label, value) => { const s = el("div", "odb-stat"); s.append(el("small", "", label), el("b", "odb-d", value)); return s; };
  const bars = (list, cls, unit, labelOf) => {
    const max = Math.max(1, ...list.map((d) => d.count));
    const box = el("div", "odb-bars " + (cls || ""));
    for (const d of list) {
      const b = el("div", d.count ? "" : "zero");
      b.style.height = Math.max(2, (d.count / max) * 100) + "%";
      b.dataset.t = labelOf(d) + " · " + fmt(d.count) + " " + unit;
      box.append(b);
    }
    return box;
  };
  const axis = (left, right) => { const a = el("div", "odb-axis"); a.append(el("span", "", left), el("span", "", right)); return a; };
  const short = (day) => new Date(day + "T00:00:00").toLocaleDateString("en-AU", { day: "numeric", month: "short" });
  const card = (title, wide) => { const c = el("section", "odb-card" + (wide ? " wide" : "")); c.append(el("h2", "odb-d", title)); return c; };
  const ago = (s) => s < 3600 ? Math.round(s / 60) + " min" : s < 86400 ? (s / 3600).toFixed(1) + " h" : (s / 86400).toFixed(1) + " days";

  let last = 0, busy = false;
  root.load = async () => {
    if (busy) return;
    busy = true;
    try {
      const token = getToken();
      if (!token) throw Error("Sign in with the owner account first.");
      const r = await fetch("/api/owner/stats?t=" + Date.now(), { headers: { authorization: "Bearer " + token }, cache: "no-store" });
      const s = await r.json().catch(() => ({}));
      if (r.status === 404) throw Error("The game server is still on an older version. In Render, open steez8-api and choose Manual Deploy → Deploy latest commit, then reopen the dashboard.");
      if (!r.ok) throw Error(s.error || "The dashboard could not load (" + r.status + ").");
      err.hidden = true;
      last = Date.now();
      paint(s);
    } catch (e) { err.hidden = false; err.textContent = e.message; }
    finally { busy = false; }
  };

  function paint(s) {
    const L = s.live, A = s.accounts, R = s.runs, T = s.traffic, S = s.server, today = T.days.at(-1) || {};
    const d = L.duels || {};
    const kpis = el("div", "odb-kpis");
    kpis.append(
      kpi("On the site now", fmt(L.on_site), "Open tabs, last 2 min", "hot"),
      kpi("Riders online", fmt(L.riders_online), "Connected to the game"),
      kpi("Playing solo", fmt(L.solo), "Across all parks", "blue"),
      kpi("Multiplayer", fmt(L.multiplayer), "In public rooms", "purple"),
      kpi("Ranked", fmt((d.ranked || 0) * 2 + (d.teams || 0) * 4), fmt((d.searching || 0) + (d.teamSearching || 0)) + " searching", "red"),
      kpi("Squads queue", fmt(L.squads?.searching), "3v3 + 4v4 searching"),
    );

    const acc = card("Accounts");
    const as = el("div", "odb-stats"); as.append(stat("Total", fmt(A.total)), stat("Today", fmt(A.today)), stat("7 days", fmt(A.week)), stat("30 days", fmt(A.month)));
    acc.append(as, el("div", "odb-label", "NEW ACCOUNTS PER DAY"), bars(A.daily, "", "sign-ups", (x) => short(x.day)), axis(short(A.daily[0].day), "Today"));
    acc.append(el("div", "odb-label", "NEWEST RIDERS"));
    const newest = el("ul", "odb-list");
    for (const u of A.newest || []) { const li = el("li"); li.append(el("b", "", u.handle), el("span", "", new Date(u.created_at).toLocaleString("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }))); newest.append(li); }
    acc.append(newest);

    const vis = card("Visits");
    const vs = el("div", "odb-stats"); vs.append(stat("Today", fmt(today.visits)), stat("Visitors", fmt(today.uniques)), stat("New", fmt(today.first_visits)), stat("Peak on", fmt(today.peak_site)));
    const vdays = T.days.map((x) => ({ day: x.day, count: x.visits }));
    vis.append(vs, el("div", "odb-label", "PAGE LOADS PER DAY"), bars(vdays, "blue", "visits", (x) => short(x.day)), axis(short(vdays[0].day), "Today"));
    const hours = T.hours_today.map((count, h) => ({ h, count }));
    vis.append(el("div", "odb-label", "TODAY BY HOUR (BRISBANE)"), bars(hours, "blue", "visits", (x) => x.h + ":00"), axis("12am", "11pm"));
    vis.append(el("p", "odb-note", "Visits counting started with this update, so earlier days show 0. Signed-in visits today: " + fmt(today.signed_in_visits) + ". Peak riders online today: " + fmt(today.peak_riders) + "."));

    const runs = card("Runs");
    const rs = el("div", "odb-stats"); rs.append(stat("Total", fmt(R.total)), stat("Today", fmt(R.today)), stat("7 days", fmt(R.week)), stat("Riders today", fmt(R.riders_today)));
    runs.append(rs, el("div", "odb-label", "FINISHED RUNS PER DAY"), bars(R.daily, "green", "runs", (x) => short(x.day)), axis(short(R.daily[0].day), "Today"));
    runs.append(el("div", "odb-label", "RUNS BY PARK · LAST 7 DAYS"));
    const pr = el("div", "odb-rows"), entries = Object.entries(R.parks_week || {}).sort((a, b) => b[1] - a[1]), pmax = Math.max(1, ...entries.map((e) => e[1]));
    for (const [k, n] of entries) { const row = el("div", "odb-row"), track = el("div", "odb-track"), fill = el("i"); fill.style.width = (n / pmax) * 100 + "%"; track.append(fill); row.append(el("span", "", parkName(k)), track, el("em", "", fmt(n))); pr.append(row); }
    if (!entries.length) pr.append(el("p", "odb-note", "No finished runs in the last 7 days."));
    runs.append(pr);

    const parks = card("Live by park", true);
    const table = el("table", "odb-table"), thead = el("tr");
    for (const h of ["PARK", "SOLO", "MULTIPLAYER", "TOTAL"]) thead.append(el("th", "", h));
    table.append(thead);
    let ts = 0, tm = 0;
    for (const [k, v] of Object.entries(L.parks || {})) {
      const tr = el("tr"); ts += v.solo; tm += v.multiplayer;
      tr.append(el("td", "", parkName(k)), el("td", "", fmt(v.solo)), el("td", "", fmt(v.multiplayer)), el("td", "", fmt(v.solo + v.multiplayer)));
      table.append(tr);
    }
    const tot = el("tr"); tot.append(el("td", "", "All parks"), el("td", "", fmt(ts)), el("td", "", fmt(tm)), el("td", "", fmt(ts + tm))); tot.style.fontWeight = "800"; table.append(tot);
    parks.append(table);
    parks.append(el("p", "odb-note", "Ranked: " + fmt((d.ranked || 0) * 2) + " in 1v1s, " + fmt((d.teams || 0) * 4) + " in 2v2s, " + fmt(d.searching) + " searching 1v1, " + fmt(d.teamSearching) + " searching 2v2. Friendly duels: " + fmt(d.friendly) + (L.cup ? ". A cup is running." : ".")));

    const srv = card("Server");
    const egress = S.ws_out_mib, budget = 5 * 1024, share = egress / budget;
    const ss = el("div", "odb-stats"); ss.append(stat("Up for", ago(S.uptime_s)), stat("Lag p99", Math.round(S.loop_delay_ms?.p99 || 0) + "ms"), stat("Memory MB", fmt(S.memory_mib)), stat("Payments", S.payments === "disabled" ? "Off" : S.payments));
    const meter = el("div", "odb-meter" + (share > 0.8 ? " bad" : share > 0.5 ? " warn" : "")), mi = el("i"); mi.style.width = Math.min(100, share * 100) + "%"; meter.append(mi);
    srv.append(ss, el("div", "odb-label", "MULTIPLAYER DATA SENT SINCE LAST RESTART"), meter, el("p", "odb-note", fmt(egress) + " MB of Render's free 5 GB a month (multiplayer only; it resets when the server restarts)." + (S.commit ? " Server version " + S.commit + "." : "")));

    const grid = el("div", "odb-grid");
    grid.append(acc, vis, runs, parks, srv);
    content.replaceChildren(kpis, grid);
  }

  const tick = () => {
    sub.replaceChildren(el("i"), document.createTextNode(last ? "LIVE · UPDATED " + Math.round((Date.now() - last) / 1000) + "S AGO" : "LOADING…"));
  };
  setInterval(() => { tick(); if (!root.hidden && document.visibilityState === "visible" && Date.now() - last >= 10000) root.load(); }, 1000);
  tick();
  root.load();
}
