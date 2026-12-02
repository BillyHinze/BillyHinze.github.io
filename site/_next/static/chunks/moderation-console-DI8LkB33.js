import { r as __toESM } from "./rolldown-runtime-C60lm6uB.js?release=c4631eab9d6d";
import { i as requireReact, r as requireJsxRuntime } from "./framework-D_rUT4EX.js?release=c4631eab9d6d";
import { c as nameIssue, r as checkMessage } from "./chat-DlnF30mF.js?release=c4631eab9d6d";
import { t as getSupabase } from "./supabase-BEhtaJUq.js?release=c4631eab9d6d";
var React = __toESM(requireReact(), 1),
  CATEGORIES = [
    `grooming`,
    `threat`,
    `hate`,
    `sexual`,
    `bullying`,
    `contact`,
    `name`,
    `spam`,
    `swearing`,
    `cheating-claim`,
    `nothing`,
  ],
  ACTIONS = [`dismiss`, `ban-24h`, `ban-7d`, `ban-permanent`],
  _moderationConsoleData = { "ban-24h": 24, "ban-7d": 168, "ban-permanent": null },
  _moderationConsoleDataB = { dismiss: `Dismiss`, "ban-24h": `Ban 24 h`, "ban-7d": `Ban 7 days`, "ban-permanent": `Ban permanently` },
  _moderationConsoleDataC = {
    grooming: {
      label: `Grooming`,
      usually: `ban-permanent`,
      why: `contact`,
      covers: `Sexual or personal talk aimed at a rider: asking their age, where they live, their school or for pictures, wanting to meet, or taking a young rider somewhere private.`,
    },
    threat: {
      label: `Threat`,
      usually: `ban-7d`,
      why: `bullying`,
      covers: `Threats of harm, telling someone to kill themselves, or posting someone's real details. Permanent for real-world threats or details.`,
    },
    hate: {
      label: `Hate`,
      usually: `ban-7d`,
      why: `language`,
      covers: `Slurs and hate about race, religion, sexuality, gender, disability or where someone is from, "gay" as an insult included. Permanent for the N-word aimed at someone.`,
    },
    sexual: {
      label: `Sexual`,
      usually: `ban-7d`,
      why: `other`,
      covers: `Sexual words, jokes or requests. Permanent when aimed at a rider.`,
    },
    bullying: {
      label: `Bullying`,
      usually: `ban-24h`,
      why: `bullying`,
      covers: `Insults aimed to hurt a rider, ganging up, or going after one rider again and again. Seven days when it goes on or several riders reported it.`,
    },
    contact: {
      label: `Contact`,
      usually: `ban-24h`,
      why: `contact`,
      covers: `Moving riders off the game: Snapchat, Instagram, Discord, TikTok, phone numbers, "add me", own handles.`,
    },
    name: {
      label: `Bad name`,
      usually: `ban-24h`,
      why: `name`,
      covers: `The rider's name breaks the rules (hate, sexual, swearing, pretending to be staff).`,
    },
    spam: {
      label: `Spam`,
      usually: `ban-24h`,
      why: `other`,
      covers: `Flooding the chat, adverts, begging for items or POW.`,
    },
    swearing: {
      label: `Swearing`,
      usually: `dismiss`,
      why: `language`,
      covers: `Swearing not aimed at anyone. The filter's job; a ban only for a rider who floods with it.`,
    },
    "cheating-claim": {
      label: `Cheating claim`,
      usually: `dismiss`,
      why: `cheating`,
      covers: `The report is about cheating, not chat. The boards' own checks look at runs.`,
    },
    nothing: {
      label: `Nothing wrong`,
      usually: `dismiss`,
      why: null,
      covers: `Nothing against the rules in what the rider wrote.`,
    },
  },
  _moderationConsoleList = [`Said nothing`, `Talk`, `Swearing or personal`, `Hate, sexual or threats`],
  TEXT_CHECKS = new Map(),
  NAME_CHECKS = new Map();
function textSeverity(text) {
  let get = TEXT_CHECKS.get(text);
  if (get === void 0) {
    let n = checkMessage(text);
    ((get = n.ok ? (n.slur ? 3 : n.text !== text || /#{2,}/.test(text) ? 2 : 1) : n.reason === `contact` ? 2 : 1), TEXT_CHECKS.set(text, get));
  }
  return get;
}
var nameSeverity = (e) => {
    let get = NAME_CHECKS.get(e);
    if (get === void 0) {
      let n = nameIssue(e);
      ((get = n === `blocked` || n === `reserved`), NAME_CHECKS.set(e, get));
    }
    return get;
  },
  isAboutReported = (item, line) => (item.reported.account ? line.account === item.reported.account : !line.account && line.name === item.reported.name),
  lineKey = (line) => `${line.at}|${line.text}`,
  actionRank = (action) => ACTIONS.indexOf(action),
  categoryRank = (category) => CATEGORIES.length - CATEGORIES.indexOf(category);
function strongestAdvice(reports) {
  let t = null,
    reviewed = 0;
  for (let { advice } of reports)
    advice &&
      (reviewed++,
      (t ? actionRank(advice.action) - actionRank(t.action) || categoryRank(advice.category) - categoryRank(t.category) || advice.lines.length - t.lines.length : 1) > 0 &&
        (t = advice));
  return t && { category: t.category, action: t.action, why: t.why, reviewed: reviewed };
}
function flaggedLines(e) {
  let map = new Map(),
    set = new Set();
  for (let item of e) for (let e of item.advice?.lines ?? []) item.lines[e] && set.add(lineKey(item.lines[e]));
  for (let item of e) {
    let key = item.reported.account || `name:${item.reported.name}`,
      i = map.get(key) ?? {
        key: key,
        account: item.reported.account,
        name: item.reported.name,
        reports: [],
        lines: [],
        weight: 0,
        badName: !1,
        latest: 0,
        advice: null,
        open: 0,
        reporters: 0,
      };
    (i.reports.push(item),
      item.status === `open` && i.open++,
      item.at > i.latest && ((i.latest = item.at), (i.name = item.reported.name)));
    for (let line of item.lines)
      isAboutReported(item, line) &&
        !i.lines.some((t) => t.at === line.at && t.text === line.text) &&
        i.lines.push({ ...line, weight: textSeverity(line.text), evidence: set.has(lineKey(line)) });
    map.set(key, i);
  }
  for (let item of map.values())
    (item.lines.sort((a, b) => a.at - b.at),
      (item.badName = nameSeverity(item.name)),
      (item.weight = item.badName ? 3 : item.lines.reduce((total, line) => (line.weight > total ? line.weight : total), 0)),
      (item.advice = strongestAdvice(item.reports)),
      (item.reporters = new Set(item.reports.map((report) => report.reporter.account || report.reporter.name)).size));
  return [...map.values()].sort(reportOrder);
}
function reportOrder(e, t) {
  let n = (e) => (e.advice ? (e.advice.action === `dismiss` ? 0 : 2) : 1);
  return (
    n(t) - n(e) ||
    (e.advice && t.advice
      ? actionRank(t.advice.action) - actionRank(e.advice.action) || categoryRank(t.advice.category) - categoryRank(e.advice.category)
      : t.weight - e.weight) ||
    t.reporters - e.reporters ||
    t.reports.length - e.reports.length ||
    t.latest - e.latest
  );
}
function groupReports(e, t = 3) {
  let map = new Map();
  for (let item of e) {
    let e = item.reporter.account || `name:${item.reporter.name}`,
      r = map.get(e) ?? { name: item.reporter.name, filed: 0, empty: 0, dismissed: 0 };
    (r.filed++,
      (item.advice?.category === `nothing` || item.advice?.category === `cheating-claim`) && r.empty++,
      item.status === `dismissed` && r.dismissed++,
      map.set(e, r));
  }
  return [...map.values()].filter((item) => item.filed >= t).sort((a, b) => b.filed - a.filed || b.empty - a.empty);
}
var jsxRuntime = requireJsxRuntime(),
  CLAUDE = `claude`,
  _moderationConsoleDataD = { open: `Open`, done: `Done`, all: `All` },
  REASON_LABELS = {
    language: `Bad language`,
    bullying: `Bullying`,
    contact: `Asking for contact info`,
    cheating: `Cheating`,
    name: `Offensive name`,
    other: `Something else`,
  },
  _moderationConsoleListB = [`name`, `language`, `bullying`, `cheating`, `other`],
  apiOrigin = () => (window.CORK7_SERVICES?.apiOrigin || location.origin).replace(/\/+$/, ``),
  dateTimeText = (e) =>
    new Date(e).toLocaleString(`en-GB`, { day: `numeric`, month: `short`, hour: `2-digit`, minute: `2-digit` }),
  banText = (item) => (item.until === null ? `Permanent` : `Until ${dateTimeText(item.until)}`),
  reasonText = (reason) => {
    let t = reason.replace(/^(Report|Moderator): /, ``);
    return REASON_LABELS[t] ?? t;
  },
  severityClass = (category) => (CATEGORIES.indexOf(category) < 4 ? `is-severe` : CATEGORIES.indexOf(category) < 8 ? `is-firm` : `is-mild`),
  openReports = (item) => item.reports.filter((report) => report.status === `open`);
function reasonCounts(reports) {
  let map = new Map();
  for (let item of reports) map.set(item.reason, (map.get(item.reason) ?? 0) + 1);
  return [...map]
    .sort((a, b) => b[1] - a[1])
    .map(([e, t]) => `${REASON_LABELS[e] ?? e}${t > 1 ? ` ${t}` : ``}`)
    .join(` · `);
}
function reporterNames(reports) {
  let t = [...new Set(reports.map((item) => item.reporter.name))];
  return t.length > 3 ? `${t.slice(0, 3).join(`, `)} and ${t.length - 3} more` : t.join(`, `);
}
function decisionSummary(item) {
  let t = item.reports.filter((report) => report.status !== `open`),
    n = t.reduce((total, item) => ((item.decidedAt ?? item.at) > (total.decidedAt ?? total.at) ? item : total));
  return `${t.some((item) => item.status === `banned`) ? `Banned` : `Dismissed`} ${dateTimeText(n.decidedAt ?? n.at)}${n.decidedBy === CLAUDE ? ` by Claude` : ``}`;
}
function ModerationConsole() {
  let [e, t] = (0, React.useState)(`loading`),
    [n, r] = (0, React.useState)([]),
    [i, setI] = (0, React.useState)([]),
    [f, p] = (0, React.useState)(``),
    [children, setChildren] = (0, React.useState)(``),
    [_, set_] = (0, React.useState)(null),
    [y, b] = (0, React.useState)(`open`),
    [S, M] = (0, React.useState)(`all`),
    [N, se] = (0, React.useState)(null),
    [ce, P] = (0, React.useState)(``),
    [le, F] = (0, React.useState)(new Set()),
    I = (0, React.useCallback)(async (e, t) => {
      let n = (await getSupabase()?.auth.getSession())?.data.session;
      if (!n) throw Object.assign(Error(`Signed out`), { status: 401 });
      let headers = { authorization: `Bearer ${n.access_token}` },
        i =
          t === void 0
            ? { headers: headers }
            : { method: `POST`, headers: { ...headers, "content-type": `application/json` }, body: JSON.stringify(t) },
        response = await fetch(`${apiOrigin()}${e}`, i);
      if (!response.ok) throw Object.assign(Error(`HTTP ${response.status}`), { status: response.status });
      return response.json();
    }, []),
    L = (0, React.useCallback)(
      async (e = !1) => {
        try {
          let [n, i, a] = await Promise.all([
            I(`/moderation/reports`),
            I(`/moderation/bans`),
            e ? I(`/moderation/reports?status=all`) : null,
          ]);
          (r(n.reports ?? []),
            setI(i.bans ?? []),
            a && set_(a.reports ?? []),
            t(`ready`),
            se(
              await I(`/moderation/agent`).then(
                (result) => result,
                () => null,
              ),
            ));
        } catch (error) {
          let status = error.status;
          t(status === 401 ? `signed-out` : status === 403 ? `forbidden` : `error`);
        }
      },
      [I],
    );
  (0, React.useEffect)(() => {
    queueMicrotask(() => void L());
  }, [L]);
  let R = async (key, t, n) => {
      (p(key), setChildren(``));
      try {
        return (await I(t, n), await L(_ !== null), !0);
      } catch {
        return (setChildren(`That did not go through. Try again.`), !1);
      } finally {
        p(``);
      }
    },
    [z, setZ] = (0, React.useState)(``),
    [why, setWhy] = (0, React.useState)(`name`),
    [H, U] = (0, React.useState)(``),
    W = async (hours) => {
      let t = [
        ...new Set(
          z
            .split(/[\n,]+/)
            .map((item) => item.trim())
            .filter(Boolean),
        ),
      ];
      if (
        t.length &&
        !(hours === null && !window.confirm(`Ban ${t.length} rider${t.length === 1 ? `` : `s`} permanently?`))
      ) {
        (p(`names`), setChildren(``), U(``));
        try {
          let n = [];
          for (let j = 0; j < t.length; j += 100)
            n.push(
              ...((await I(`/moderation/ban-names`, { names: t.slice(j, j + 100), hours: hours, why: why })).results ?? []),
            );
          let r = n.filter((item) => item.banned),
            i = n.filter((item) => !item.banned);
          (F((e) => {
            let set = new Set(e);
            for (let item of r) item.account && set.add(item.account);
            return set;
          }),
            U(`Banned ${r.length}.${i.length ? ` Not found: ${i.map((item) => item.name).join(`, `)}.` : ``}`),
            setZ(
              i.map((item) => item.name).join(`
`),
            ),
            await L(_ !== null));
        } catch {
          setChildren(`That did not go through. Try again.`);
        } finally {
          p(``);
        }
      }
    },
    G = (0, React.useMemo)(() => flaggedLines(n).length, [n]),
    K = (0, React.useMemo)(
      () => flaggedLines(y === `open` ? n : (_ ?? []).filter((item) => y === `all` || item.status !== `open`)),
      [y, n, _],
    ),
    q = (0, React.useMemo)(
      () => K.filter((item) => S === `all` || (S === `unread` ? !item.advice : item.advice?.category === S)),
      [K, S],
    ),
    de = n.filter((item) => item.advice).length,
    J = q.find((item) => item.key === ce) ?? q[0],
    Y = (item) => q[q.indexOf(item) + 1]?.key ?? ``,
    X = async (item) => {
      let t = Y(item);
      (await R(item.key, `/moderation/dismiss`, { ids: openReports(item).map((item) => item.id) })) && P(t);
    },
    Z = async (item, hours) => {
      if (hours === null && !window.confirm(`Ban ${item.name} permanently?`)) return;
      let n = openReports(item).reduce((total, item) => (item.at > total.at ? item : total)),
        why = item.advice ? (_moderationConsoleDataC[item.advice.category].why ?? void 0) : void 0,
        i = Y(item);
      (await R(item.key, `/moderation/decide`, { id: n.id, action: `ban`, hours: hours, why: why })) &&
        (F((t) => new Set(t).add(item.account)), P(i));
    },
    fe = (item, action) => (action === `dismiss` ? X(item) : Z(item, _moderationConsoleData[action]));
  if (
    ((0, React.useEffect)(() => {
      let e = (e) => {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          e.target?.closest?.(`input, textarea, select, [contenteditable="true"]`)
        )
          return;
        let t = e.key.toLowerCase(),
          n = J ? q.indexOf(J) : -1;
        if (t === `j` || t === `k`) {
          let r = q[Math.max(0, Math.min(q.length - 1, n + (t === `j` ? 1 : -1)))];
          (r && P(r.key), e.preventDefault());
          return;
        }
        if (!J || f || !openReports(J).length) return;
        let r = !J.account;
        if (t === `a` && J.advice && !(r && J.advice.action !== `dismiss`)) fe(J, J.advice.action);
        else if (t === `d`) X(J);
        else if (!r && (t === `1` || t === `2` || t === `3`))
          Z(J, _moderationConsoleData[[`ban-24h`, `ban-7d`, `ban-permanent`][Number(t) - 1]]);
        else return;
        e.preventDefault();
      };
      return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
    }),
    (0, React.useEffect)(() => {
      J && document.querySelector(`[data-rider="${CSS.escape(J.key)}"]`)?.scrollIntoView({ block: `nearest` });
    }, [J]),
    e === `loading`)
  )
    return (0, jsxRuntime.jsx)(`p`, { className: `mod-state`, children: `Loading reports…` });
  if (e === `signed-out`)
    return (0, jsxRuntime.jsxs)(`p`, {
      className: `mod-state`,
      children: [
        `Sign in on `,
        (0, jsxRuntime.jsx)(`a`, { href: `/`, children: `steez8.me` }),
        ` (Account → Sign in) with a moderator account, then reload this page.`,
      ],
    });
  if (e === `forbidden`)
    return (0, jsxRuntime.jsx)(`p`, { className: `mod-state`, children: `This account is not a moderator.` });
  if (e === `error`)
    return (0, jsxRuntime.jsxs)(`p`, {
      className: `mod-state`,
      children: [
        `The relay could not be reached. `,
        (0, jsxRuntime.jsx)(`button`, { type: `button`, onClick: () => void L(_ !== null), children: `Try again` }),
      ],
    });
  let map = new Map(i.map((item) => [item.account, item])),
    mapValue = new Map([[`unread`, K.filter((item) => !item.advice).length]]);
  for (let item of K) item.advice && mapValue.set(item.advice.category, (mapValue.get(item.advice.category) ?? 0) + 1);
  let me = groupReports(_ ?? n).slice(0, 8),
    $ = i.filter((item) => item.ask === `permanent` && item.until !== null),
    he = (item) => {
      (b(item), M(`all`), P(``), item !== `open` && _ === null && L(!0));
    };
  return (0, jsxRuntime.jsxs)(`div`, {
    className: `mod-console`,
    children: [
      (0, jsxRuntime.jsxs)(`section`, {
        className: `mod-reports`,
        children: [
          (0, jsxRuntime.jsxs)(`div`, {
            className: `mod-head`,
            children: [
              (0, jsxRuntime.jsx)(`h2`, {
                children: n.length
                  ? `${n.length} open report${n.length === 1 ? `` : `s`} on ${G} rider${G === 1 ? `` : `s`}`
                  : `No open reports`,
              }),
              (0, jsxRuntime.jsxs)(`a`, { className: `mod-jump`, href: `#mod-bans`, children: [i.length, ` banned`] }),
              (0, jsxRuntime.jsx)(`button`, { type: `button`, onClick: () => void L(_ !== null), children: `Refresh` }),
            ],
          }),
          (0, jsxRuntime.jsx)(`p`, {
            className: `mod-meta`,
            children: n.length
              ? `${de} of ${n.length} read by Claude against the written rules. Claude bans for up to seven days and dismisses on its own; permanent bans are yours.`
              : `Nothing waiting.`,
          }),
          N &&
            (0, jsxRuntime.jsxs)(`p`, {
              className: `mod-agent${N.paused ? ` is-paused` : ``}`,
              children: [
                N.paused
                  ? `Claude is paused: it decides nothing until you let it act.`
                  : `Claude is acting: ${N.bansToday} of ${N.bansPerDay} bans today.`,
                (0, jsxRuntime.jsx)(`button`, {
                  type: `button`,
                  className: N.paused ? void 0 : `is-danger`,
                  disabled: f === `agent`,
                  onClick: () => void R(`agent`, `/moderation/agent`, { paused: !N.paused }),
                  children: N.paused ? `Let Claude act` : `Pause Claude`,
                }),
              ],
            }),
          (0, jsxRuntime.jsx)(`nav`, {
            className: `mod-tabs`,
            "aria-label": `Reports`,
            children: Object.keys(_moderationConsoleDataD).map((item) =>
              (0, jsxRuntime.jsx)(
                `button`,
                { type: `button`, "aria-pressed": y === item, onClick: () => he(item), children: _moderationConsoleDataD[item] },
                item,
              ),
            ),
          }),
          K.length > 0 &&
            (0, jsxRuntime.jsxs)(`fieldset`, {
              className: `mod-filters`,
              "aria-label": `Claude's reading`,
              children: [
                (0, jsxRuntime.jsxs)(`button`, {
                  type: `button`,
                  "aria-pressed": S === `all`,
                  onClick: () => M(`all`),
                  children: [`All `, K.length],
                }),
                CATEGORIES
                  .filter((categorie) => mapValue.get(categorie))
                  .map((item) =>
                    (0, jsxRuntime.jsxs)(
                      `button`,
                      {
                        type: `button`,
                        className: severityClass(item),
                        "aria-pressed": S === item,
                        onClick: () => M(item),
                        children: [_moderationConsoleDataC[item].label, ` `, mapValue.get(item)],
                      },
                      item,
                    ),
                  ),
                (mapValue.get(`unread`) ?? 0) > 0 &&
                  (0, jsxRuntime.jsxs)(`button`, {
                    type: `button`,
                    "aria-pressed": S === `unread`,
                    onClick: () => M(`unread`),
                    children: [`Not read yet `, mapValue.get(`unread`)],
                  }),
              ],
            }),
          y === `open` &&
            q.length > 0 &&
            (0, jsxRuntime.jsxs)(`p`, {
              className: `mod-keys`,
              children: [
                `Keys: `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `J` }),
                ` `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `K` }),
                ` move · `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `A` }),
                ` Claude's suggestion · `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `D` }),
                ` dismiss · `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `1` }),
                ` `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `2` }),
                ` `,
                (0, jsxRuntime.jsx)(`kbd`, { children: `3` }),
                ` ban 24 h, 7 days, permanently`,
              ],
            }),
          children && (0, jsxRuntime.jsx)(`p`, { className: `mod-error`, role: `alert`, children: children }),
          y !== `open` &&
            _ === null &&
            (0, jsxRuntime.jsx)(`p`, { className: `mod-state`, children: `Loading the decided reports…` }),
          q.map((item) => {
            let get = map.get(item.account),
              n = item.reports.length,
              r = !item.account,
              i = openReports(item).length > 0,
              advice = item.advice;
            return (0, jsxRuntime.jsxs)(
              `article`,
              {
                className: `mod-report${(advice ? advice.action === `dismiss` : item.weight === 0) ? ` is-quiet` : ``}${item === J ? ` is-current` : ``}`,
                "data-rider": item.key,
                children: [
                  (0, jsxRuntime.jsxs)(`p`, {
                    className: `mod-meta`,
                    children: [
                      dateTimeText(item.latest),
                      ` · `,
                      (0, jsxRuntime.jsx)(`b`, { children: reasonCounts(item.reports) }),
                      ` `,
                      (0, jsxRuntime.jsx)(`span`, {
                        className: `mod-weight is-w${item.weight}`,
                        children: item.badName ? `Name breaks the rules` : _moderationConsoleList[item.weight],
                      }),
                      !i && (0, jsxRuntime.jsx)(`span`, { className: `mod-tag is-done`, children: decisionSummary(item) }),
                    ],
                  }),
                  (0, jsxRuntime.jsxs)(`p`, {
                    children: [
                      (0, jsxRuntime.jsx)(`button`, {
                        type: `button`,
                        className: `mod-accused`,
                        title: `The keys act on this rider`,
                        onClick: () => P(item.key),
                        children: item.name,
                      }),
                      ` · `,
                      n,
                      ` report`,
                      n === 1 ? `` : `s`,
                      ` from `,
                      reporterNames(item.reports),
                      get && (0, jsxRuntime.jsxs)(`span`, { className: `mod-tag`, children: [`Banned · `, banText(get)] }),
                    ],
                  }),
                  advice
                    ? (0, jsxRuntime.jsxs)(`p`, {
                        className: `mod-advice ${severityClass(advice.category)}`,
                        children: [
                          (0, jsxRuntime.jsx)(`b`, { children: _moderationConsoleDataC[advice.category].label }),
                          ` Claude suggests: `,
                          _moderationConsoleDataB[advice.action].toLowerCase(),
                          advice.reviewed < n ? ` (read ${advice.reviewed} of ${n} reports)` : ``,
                          (0, jsxRuntime.jsx)(`span`, { children: advice.why }),
                        ],
                      })
                    : (0, jsxRuntime.jsx)(`p`, { className: `mod-advice is-unread`, children: `Not read by Claude yet` }),
                  (0, jsxRuntime.jsx)(`ol`, {
                    className: `mod-lines`,
                    children: item.lines.length
                      ? item.lines.map((line, index) =>
                          (0, jsxRuntime.jsxs)(
                            `li`,
                            {
                              className: `is-reported${line.weight === 3 ? ` is-severe` : ``}${line.evidence ? ` is-evidence` : ``}`,
                              children: [
                                (0, jsxRuntime.jsx)(`time`, { children: dateTimeText(line.at) }),
                                (0, jsxRuntime.jsx)(`b`, { children: line.name }),
                                (0, jsxRuntime.jsx)(`span`, { children: line.text }),
                              ],
                            },
                            index,
                          ),
                        )
                      : (0, jsxRuntime.jsxs)(`li`, {
                          children: [`Said nothing in the chat that came with the report`, n === 1 ? `` : `s`, `.`],
                        }),
                  }),
                  (0, jsxRuntime.jsxs)(`details`, {
                    className: `mod-context`,
                    children: [
                      (0, jsxRuntime.jsxs)(`summary`, { children: [`The room's chat`, n > 1 ? `, all ${n} reports` : ``] }),
                      item.reports.map((report) =>
                        (0, jsxRuntime.jsxs)(
                          `section`,
                          {
                            children: [
                              (0, jsxRuntime.jsxs)(`p`, {
                                className: `mod-meta`,
                                children: [
                                  dateTimeText(report.at),
                                  ` · `,
                                  report.room,
                                  ` · `,
                                  REASON_LABELS[report.reason] ?? report.reason,
                                  ` · from `,
                                  report.reporter.name,
                                  report.advice
                                    ? ` · Claude: ${_moderationConsoleDataC[report.advice.category].label}, ${_moderationConsoleDataB[report.advice.action].toLowerCase()}`
                                    : ``,
                                ],
                              }),
                              (0, jsxRuntime.jsx)(`ol`, {
                                className: `mod-lines`,
                                children: report.lines.length
                                  ? report.lines.map((line, index) =>
                                      (0, jsxRuntime.jsxs)(
                                        `li`,
                                        {
                                          className: `${isAboutReported(report, line) ? `is-reported` : ``}${report.advice?.lines.includes(index) ? ` is-evidence` : ``}`,
                                          children: [
                                            (0, jsxRuntime.jsx)(`time`, { children: dateTimeText(line.at) }),
                                            (0, jsxRuntime.jsx)(`b`, { children: line.name }),
                                            (0, jsxRuntime.jsx)(`span`, { children: line.text }),
                                          ],
                                        },
                                        index,
                                      ),
                                    )
                                  : (0, jsxRuntime.jsx)(`li`, { children: `No chat in the last ten minutes.` }),
                              }),
                            ],
                          },
                          report.id,
                        ),
                      ),
                    ],
                  }),
                  i &&
                    (0, jsxRuntime.jsxs)(`div`, {
                      className: `mod-actions`,
                      children: [
                        (0, jsxRuntime.jsx)(`button`, {
                          type: `button`,
                          className: advice?.action === `dismiss` ? `is-suggested` : void 0,
                          disabled: f === item.key,
                          onClick: () => void X(item),
                          children: openReports(item).length > 1 ? `Dismiss all (${openReports(item).length})` : `Dismiss`,
                        }),
                        [`ban-24h`, `ban-7d`, `ban-permanent`].map((t) =>
                          (0, jsxRuntime.jsx)(
                            `button`,
                            {
                              type: `button`,
                              className:
                                [t === `ban-permanent` ? `is-danger` : ``, advice?.action === t ? `is-suggested` : ``]
                                  .filter(Boolean)
                                  .join(` `) || void 0,
                              disabled: f === item.key || r,
                              title: r ? `A guest has no account to ban` : void 0,
                              onClick: () => void Z(item, _moderationConsoleData[t]),
                              children: _moderationConsoleDataB[t],
                            },
                            t,
                          ),
                        ),
                      ],
                    }),
                ],
              },
              item.key,
            );
          }),
          K.length > 0 &&
            !q.length &&
            (0, jsxRuntime.jsx)(`p`, { className: `mod-state`, children: `No riders under this reading.` }),
        ],
      }),
      (0, jsxRuntime.jsxs)(`aside`, {
        id: `mod-bans`,
        className: `mod-side`,
        "aria-label": `Banned riders`,
        children: [
          (0, jsxRuntime.jsxs)(`form`, {
            className: `mod-ban-names`,
            onSubmit: (e) => e.preventDefault(),
            children: [
              (0, jsxRuntime.jsx)(`h2`, { children: `Ban by name` }),
              (0, jsxRuntime.jsx)(`textarea`, {
                "aria-label": `Rider names or account ids, one per line`,
                placeholder: `Rider names or account ids,
one per line`,
                rows: 4,
                value: z,
                onChange: (e) => setZ(e.target.value),
              }),
              (0, jsxRuntime.jsx)(`fieldset`, {
                className: `mod-reasons`,
                "aria-label": `Reason`,
                children: _moderationConsoleListB.map((item) =>
                  (0, jsxRuntime.jsxs)(
                    `label`,
                    {
                      className: why === item ? `is-on` : void 0,
                      children: [
                        (0, jsxRuntime.jsx)(`input`, {
                          type: `radio`,
                          name: `name-why`,
                          checked: why === item,
                          onChange: () => setWhy(item),
                        }),
                        (0, jsxRuntime.jsx)(`span`, { children: REASON_LABELS[item] }),
                      ],
                    },
                    item,
                  ),
                ),
              }),
              (0, jsxRuntime.jsxs)(`div`, {
                className: `mod-actions`,
                children: [
                  (0, jsxRuntime.jsx)(`button`, {
                    type: `button`,
                    disabled: f === `names` || !z.trim(),
                    onClick: () => void W(24),
                    children: `Ban 24 h`,
                  }),
                  (0, jsxRuntime.jsx)(`button`, {
                    type: `button`,
                    disabled: f === `names` || !z.trim(),
                    onClick: () => void W(168),
                    children: `Ban 7 days`,
                  }),
                  (0, jsxRuntime.jsx)(`button`, {
                    type: `button`,
                    className: `is-danger`,
                    disabled: f === `names` || !z.trim(),
                    onClick: () => void W(null),
                    children: `Ban permanently`,
                  }),
                ],
              }),
              H && (0, jsxRuntime.jsx)(`output`, { className: `mod-ban-result`, children: H }),
            ],
          }),
          me.length > 0 &&
            (0, jsxRuntime.jsxs)(`section`, {
              className: `mod-reporters`,
              "aria-label": `Riders who report a lot`,
              children: [
                (0, jsxRuntime.jsx)(`h2`, { children: `Reporting a lot` }),
                (0, jsxRuntime.jsx)(`ul`, {
                  children: me.map((item) =>
                    (0, jsxRuntime.jsxs)(
                      `li`,
                      {
                        children: [
                          (0, jsxRuntime.jsx)(`b`, { children: item.name }),
                          (0, jsxRuntime.jsxs)(`span`, {
                            children: [
                              item.filed,
                              ` reports`,
                              item.empty ? ` · Claude found nothing in ${item.empty}` : ``,
                              item.dismissed ? ` · ${item.dismissed} dismissed` : ``,
                            ],
                          }),
                        ],
                      },
                      item.name,
                    ),
                  ),
                }),
              ],
            }),
          $.length > 0 &&
            (0, jsxRuntime.jsxs)(`section`, {
              className: `mod-asked`,
              "aria-label": `Bans Claude asks you to make permanent`,
              children: [
                (0, jsxRuntime.jsxs)(`h2`, { children: [$.length, ` for you to make permanent`] }),
                (0, jsxRuntime.jsx)(`ul`, {
                  className: `mod-bans`,
                  children: $.map((item) =>
                    (0, jsxRuntime.jsxs)(
                      `li`,
                      {
                        className: `is-asked`,
                        children: [
                          (0, jsxRuntime.jsx)(`b`, { children: item.name || item.account }),
                          (0, jsxRuntime.jsxs)(`span`, { children: [`Claude: 7 days, asks for permanent · `, reasonText(item.reason)] }),
                          (0, jsxRuntime.jsx)(`span`, { children: banText(item) }),
                          (0, jsxRuntime.jsx)(`button`, {
                            type: `button`,
                            className: `is-danger`,
                            disabled: f === item.account,
                            onClick: () => void R(item.account, `/moderation/permanent`, { account: item.account }),
                            children: `Make permanent`,
                          }),
                        ],
                      },
                      item.account,
                    ),
                  ),
                }),
              ],
            }),
          (0, jsxRuntime.jsx)(`h2`, { children: i.length ? `${i.length} banned` : `Nobody banned` }),
          i.length > 0 &&
            (0, jsxRuntime.jsx)(`ul`, {
              className: `mod-bans`,
              children: i.map((item) =>
                (0, jsxRuntime.jsxs)(
                  `li`,
                  {
                    className: le.has(item.account) ? `is-new` : void 0,
                    children: [
                      (0, jsxRuntime.jsx)(`b`, { children: item.name || item.account }),
                      (0, jsxRuntime.jsxs)(`span`, { children: [banText(item), ` · `, reasonText(item.reason)] }),
                      (0, jsxRuntime.jsxs)(`span`, { children: [`Banned `, dateTimeText(item.at), item.by === CLAUDE ? ` by Claude` : ``] }),
                      (0, jsxRuntime.jsx)(`button`, {
                        type: `button`,
                        disabled: f === item.account,
                        onClick: () => void R(item.account, `/moderation/unban`, { account: item.account }),
                        children: `Unban`,
                      }),
                    ],
                  },
                  item.account,
                ),
              ),
            }),
        ],
      }),
    ],
  });
}
export { ModerationConsole as ModerationConsole };
