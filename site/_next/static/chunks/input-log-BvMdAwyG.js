import { a as parseRoom, n as overflowCapacity, t as ROOM_CAPACITY } from "./live-protocol-j28FoPiw.js?release=40921c0adcb1";
import {
  A as isStaleDrop,
  C as dropNumber,
  D as cleanScore,
  E as bestRunWinner,
  M as postedCount,
  N as runScoreValue,
  O as newDuelState,
  P as declareWinner,
  S as riderForDrop,
  _ as startIntro,
  b as duelPhaseActive,
  g as advanceDuel,
  h as DUEL_PHASE_TIMES,
  j as rematchState,
  k as otherSide,
  m as DUEL_TIMES,
  u as newCode,
  v as bestScore,
  w as duelTimes,
  x as duelWinner,
  y as scoreLabel,
} from "./parks-1qsmaijL.js?release=40921c0adcb1";
import { t as QUICK_CHATS } from "./chat-DlnF30mF.js?release=40921c0adcb1";
import { Rn as PARK, d as LIFT_DURATION } from "./active-course-BUb4R-L7.js?release=40921c0adcb1";
import { d as BASE_COLORS, i as DEFAULT_OUTFIT } from "./rider-appearance-Cs5aq3V7.js?release=40921c0adcb1";
import { Ft as DeterministicMath } from "./rider-outfit-BI9AmbRj.js?release=40921c0adcb1";
import { m as encodeLivePose } from "./replay-Bo7bmJ9f.js?release=40921c0adcb1";
var LIVE_PARKS = [`nordryggen`, `apex`, `shirakumo`, `bigair`, `forestline`, `halfpipe`],
  HUB_RETRY_MS = 3e4,
  HUB_PING_MS = 3e4,
  FRIENDS_HUB_PATH = `/parties/friends/hub`,
  PING_MESSAGE = `{"t":"ping"}`,
  HUB_CLOSE_CODES = {
    slow: 4014,
    idle: 4002,
    refused: 4004,
    lapsed: 4015,
    tabs: 4006,
  },
  PRESENCE_STALE_MS = 3e4,
  PRESENCE_AWAY_MS = 6e4,
  PRESENCE_GONE_MS = 5 * 6e4,
  UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
  isUuid = (account) => typeof account == `string` && UUID.test(account);
function tokenClaims(e) {
  try {
    let t = e.split(`.`)[1];
    if (!t) return null;
    let data = JSON.parse(
      atob(
        t
          .replace(/-/g, `+`)
          .replace(/_/g, `/`)
          .padEnd(Math.ceil(t.length / 4) * 4, `=`),
      ),
    );
    return typeof data.sub == `string` && typeof data.exp == `number` && Number.isFinite(data.exp)
      ? {
          sub: data.sub,
          exp: data.exp * 1e3,
        }
      : null;
  } catch {
    return null;
  }
}
function parseFriends(e) {
  if (!Array.isArray(e)) return null;
  let t = [];
  for (let item of e)
    !item ||
      !isUuid(item.account) ||
      typeof item.handle != `string` ||
      (item.state !== `friends` && item.state !== `you-asked` && item.state !== `asked-you`) ||
      t.push({
        account: item.account,
        handle: item.handle,
        state: item.state,
      });
  return t;
}
var INVITE_SHOW_MS = 1e4,
  INVITE_EXPIRE_MS = 6e4;
function parseInvite(e) {
  if (!e || typeof e != `object`) return null;
  let t = e;
  if (typeof t.from?.id != `string` || typeof t.from.name != `string`) return null;
  let from = {
      id: t.from.id.slice(0, 36),
      name: t.from.name.slice(0, 40),
    },
    age = typeof t.age == `number` && t.age >= 0 ? t.age : 0;
  return typeof t.text == `string`
    ? {
        from: from,
        text: t.text.slice(0, 240),
        age: age,
      }
    : typeof t.quick == `number` && Number.isInteger(t.quick) && t.quick >= 0 && t.quick < QUICK_CHATS.length
      ? {
          from: from,
          quick: t.quick,
          age: age,
        }
      : null;
}
var partyRoomKey = (e, t) => `party-${e}-${t}`,
  isPartyRoomId = (e) => typeof e == `string` && /^[a-z0-9]{16}$/.test(e),
  PARTY_ROOM_KEY = `cork7-party-room`;
function savePartyRoom(e, t) {
  try {
    sessionStorage.setItem(PARTY_ROOM_KEY, `${t}:${e}`);
  } catch {}
}
function savedPartyRoom(e) {
  try {
    let [t, n] = (sessionStorage.getItem(PARTY_ROOM_KEY) ?? ``).split(`:`);
    return t === e && isPartyRoomId(n) ? n : null;
  } catch {
    return null;
  }
}
function partyDestination(e) {
  return e?.at === `live`
    ? e.party
      ? {
          park: e.park,
          privacy: `private`,
        }
      : {
          park: e.park,
          privacy: `public`,
          ...(e.room
            ? {
                room: e.room,
              }
            : {}),
        }
    : {
        park: null,
        privacy: `private`,
      };
}
var sameDestination = (e, t) =>
  e.park === t.park && (e.park === null || (e.privacy === t.privacy && (e.room ?? 1) === (t.room ?? 1)));
function partyFollow(dest, key, where, roomKey) {
  return dest.park === null
    ? !0
    : where?.at !== `live` || where.park !== dest.park
      ? !1
      : dest.privacy === `private`
        ? where.party === !0 && roomKey === key
        : !where.party && (where.room ?? 1) === (dest.room ?? 1);
}
function canInviteHere(e, t, n) {
  return e?.at !== `live` ||
    e.party ||
    t?.at === `duel` ||
    (n && n.park !== null && sameDestination(partyDestination(e), n)) ||
    (t?.at === `live` && !t.party && t.park === e.park && (t.room ?? 1) === (e.room ?? 1))
    ? null
    : {
        park: e.park,
        ...(e.room
          ? {
              room: e.room,
            }
          : {}),
      };
}
function partyAction(e) {
  if (!e.settled)
    return {
      kind: `wait`,
    };
  if (!e.party)
    return {
      kind: e.known && e.roomKey ? `leave` : `none`,
    };
  if (e.roomKey && e.roomKey !== e.party.key && e.where?.at === `live`)
    return {
      kind: `rekey`,
      park: e.where.park,
    };
  if (e.busy)
    return {
      kind: `wait`,
    };
  let tag = `${e.party.id}:${e.party.dest.n}`;
  return e.done === tag
    ? {
        kind: `none`,
      }
    : partyFollow(e.party.dest, e.party.key, e.where, e.roomKey)
      ? {
          kind: `done`,
          tag: tag,
        }
      : {
          kind: e.told === tag || e.where?.at === `lobby` ? `go` : `warn`,
          tag: tag,
        };
}
function parseDuelList(duels) {
  return Array.isArray(duels)
    ? duels
        .filter((item) => typeof item?.code == `string` && /^[a-z0-9]{8}$/.test(item.code))
        .slice(0, 12)
        .map((item) => ({
          code: item.code,
          host: String(item.host ?? ``).slice(0, 40),
          guest: String(item.guest ?? ``).slice(0, 40),
          watching: Math.max(0, Math.min(1e3, Math.round(Number(item.watching) || 0))),
          live: item.live !== !1,
        }))
    : [];
}
function parseRoomDuels(e) {
  let t = e;
  return !t ||
    (t.park !== `apex` && t.park !== `bigair`) ||
    !Number.isSafeInteger(t.revision) ||
    t.revision < 0 ||
    !Array.isArray(t.duels)
    ? null
    : {
        park: t.park,
        revision: t.revision,
        duels: parseDuelList(t.duels),
      };
}
var LatestByKey = class {
    constructor() {
      this.latest = new Map();
    }
    receive(e) {
      return e.revision <= (this.latest.get(e.park)?.revision ?? -1) ? !1 : (this.latest.set(e.park, e), !0);
    }
    merge(park, t) {
      if (!t || (park !== `apex` && park !== `bigair`)) return t;
      t.duelsRevision !== void 0 &&
        this.receive({
          park: park,
          revision: t.duelsRevision,
          duels: t.duels ?? [],
        });
      let get = this.latest.get(park);
      return get
        ? {
            ...t,
            duels: get.duels,
            duelsRevision: get.revision,
          }
        : t;
    }
  },
  CUP_NAME = `STEEZ8 CUP`,
  CUP_MAPS = [`apex`, `forestline`, `halfpipe`, `bigair`];
function cupRuns(cUP_MAPS, t = 30) {
  let n = Math.max(1, cUP_MAPS.length),
    r = Math.max(1, Math.min(30, Math.round(t))),
    i = Math.min(5, r);
  return cUP_MAPS.flatMap((item, index) => {
    if (index < n - 1)
      return [
        {
          map: item,
          riders: Math.round(r - (index * (r - i)) / (n - 1)),
          leg: index,
        },
      ];
    let a = n === 1 ? r : i;
    return item === `bigair`
      ? [1, 2].map((jump) => ({
          map: item,
          riders: a,
          leg: index,
          final: !0,
          jump: jump,
        }))
      : [
          {
            map: item,
            riders: a,
            leg: index,
            final: !0,
          },
        ];
  });
}
var DEFAULT_CUP_RUNS = cupRuns(CUP_MAPS, 20);
CUP_MAPS.length + 1;
var CUP_TIMES = {
    intro: 25e3,
    onLine: 5e3,
    lineup: 25e3,
    count: 3e3,
    results: 8e3,
    podium: 12e4,
    run: {
      apex: 15e4,
      forestline: 15e4,
      halfpipe: 12e4,
      bigair: 6e4,
    },
  },
  CUP_RESULTS_MS = 19e3,
  cupRunList = (e) => (e.runs?.length ? e.runs : DEFAULT_CUP_RUNS),
  currentCupRun = (e) => {
    let list = cupRunList(e);
    return list[Math.min(e.run, list.length - 1)];
  },
  currentCupMap = (e) => currentCupRun(e).map,
  lastCupMap = (e) => {
    let list = cupRunList(e);
    return list[list.length - 1].leg + 1;
  },
  setCupPhase = (e, phase, ends, r) => {
    ((e.phase = phase), (e.at = ends), (e.ends = ends + r));
  };
function newCupEvent(e, created, finalRule = `zero`, r = DEFAULT_CUP_RUNS) {
  let i = (r.length ? r : DEFAULT_CUP_RUNS).map((item) => ({
    ...item,
  }));
  return {
    run: 0,
    runs: i,
    phase: `lineup`,
    at: created,
    ends: created + CUP_TIMES.intro + CUP_TIMES.onLine,
    here: [],
    finalRule: finalRule,
    riders: e.slice(0, i[0].riders).map((item, index) => ({
      id: item.id,
      name: item.name,
      slot: index,
      marks: i.map(() => null),
      gone: !1,
      cutAt: null,
    })),
  };
}
var inCupRun = (i, run) => !i.gone && (i.cutAt === null || run < i.cutAt),
  activeCupRiders = (e, run = e.run) => e.riders.filter((rider) => inCupRun(rider, run)),
  cupRider = (e, id) => e.riders.find((rider) => rider.id === id) ?? null,
  allMarked = (e) => activeCupRiders(e).every((item) => item.marks[e.run] !== null),
  markValue = (e) => (typeof e == `number` ? e : 0),
  cupTotal = (b, t = DEFAULT_CUP_RUNS) => t.reduce((total, item, index) => (item.final ? total : total + markValue(b.marks[index])), 0),
  cupBest = (b, t = DEFAULT_CUP_RUNS) => Math.max(0, ...t.map((item, index) => (item.final ? markValue(b.marks[index]) : 0))),
  cupBestOther = (b, t) => Math.max(0, ...t.map((item, index) => (item.final ? 0 : markValue(b.marks[index])))),
  cupScore = (b, t, n = DEFAULT_CUP_RUNS) => cupBest(b, n) + (t === `total` ? cupTotal(b, n) : 0),
  isFinalRun = (e) => {
    let t = cupRunList(e);
    return !!t[e.run]?.final && !t[e.run - 1]?.final;
  },
  canCheckIn = (e) => e.run === 0 || isFinalRun(e),
  lineupDue = (e, t) => (e.run === 0 && e.phase === `lineup` && t - e.at < CUP_TIMES.intro ? Math.max(0, t - e.at) : null);
function cupCheckIn(e, id, now) {
  let i = cupRider(e, id);
  return e.phase !== `lineup` || !i || !inCupRun(i, e.run) || e.here.includes(id)
    ? !1
    : (e.here.push(id), !canCheckIn(e) && activeCupRiders(e).every((item) => e.here.includes(item.id)) && setCupPhase(e, `count`, now, CUP_TIMES.count), !0);
}
function cupMark(e, id, mark, now) {
  let i = cupRider(e, id);
  return e.phase !== `run` || !i || !inCupRun(i, e.run) || i.marks[e.run] !== null
    ? !1
    : ((i.marks[e.run] = typeof mark == `number` ? Math.max(0, Math.round(mark)) : mark),
      allMarked(e) && setCupPhase(e, `results`, now, CUP_TIMES.results),
      !0);
}
function cupLeave(e, you, now) {
  let r = cupRider(e, you);
  if (!r || r.gone || e.phase === `over` || (r.cutAt !== null && r.cutAt <= e.run)) return !1;
  let i = inCupRun(r, e.run);
  r.gone = !0;
  for (let run = e.run; run < r.marks.length; run++) (r.cutAt === null || run < r.cutAt) && (r.marks[run] ??= `dnf`);
  return activeCupRiders(e).length
    ? (i &&
        (e.phase === `lineup` && !canCheckIn(e) && activeCupRiders(e).every((item) => e.here.includes(item.id))
          ? setCupPhase(e, `count`, now, CUP_TIMES.count)
          : e.phase === `run` && allMarked(e) && setCupPhase(e, `results`, now, CUP_TIMES.results)),
      !0)
    : (setCupPhase(e, `over`, now, 0), !0);
}
function cupAdvancers(e, run = e.run) {
  let n = cupRunList(e),
    r = n[run + 1],
    i = activeCupRiders(e, run).sort((a, b) => cupTotal(b, n) - cupTotal(a, n) || cupBestOther(b, n) - cupBestOther(a, n) || a.slot - b.slot);
  return r ? i.slice(0, r.riders) : [];
}
function advanceCup(e, ends) {
  if (e.phase === `over` || ends < e.ends) return !1;
  if (e.phase === `lineup`) setCupPhase(e, `count`, ends, CUP_TIMES.count);
  else if (e.phase === `count`) setCupPhase(e, `run`, ends, CUP_TIMES.run[currentCupMap(e)]);
  else if (e.phase === `run`) {
    for (let item of activeCupRiders(e)) item.marks[e.run] ??= `dnf`;
    setCupPhase(e, `results`, ends, CUP_TIMES.results);
  } else if (e.phase === `results`) {
    if (e.run + 1 >= cupRunList(e).length) return (setCupPhase(e, `over`, ends, 0), !0);
    let set = new Set(cupAdvancers(e).map((item) => item.id));
    for (let item of activeCupRiders(e)) set.has(item.id) || (item.cutAt = e.run + 1);
    (e.run++, (e.here = []), setCupPhase(e, `lineup`, ends, CUP_TIMES.lineup));
  }
  return !0;
}
function cupStandings(e, t = e.finalRule) {
  let n = cupRunList(e),
    run = n.findIndex((item) => item.final),
    i = (item) => inCupRun(item, run) && e.run >= run,
    a = (b) => (b.gone ? -1 : b.cutAt === null ? n.length : b.cutAt),
    o = (b) => (i(b) ? cupScore(b, t, n) : cupTotal(b, n)),
    s = [...e.riders].sort((e, b) => a(b) - a(e) || o(b) - o(e) || cupBestOther(b, n) - cupBestOther(e, n) || e.slot - b.slot),
    c = 0;
  return s.map((item) => ({
    id: item.id,
    name: item.name,
    place: item.gone ? null : ++c,
    score: o(item),
    total: cupTotal(item, n),
    marks: [...item.marks],
    gone: item.gone,
    cutAt: item.cutAt,
    finalist: i(item),
  }));
}
function runStandings(e, t = e.run) {
  return e.riders
    .filter((rider) => typeof rider.marks[t] == `number`)
    .sort((a, b) => markValue(b.marks[t]) - markValue(a.marks[t]) || a.slot - b.slot)
    .map((item, index) => ({
      id: item.id,
      name: item.name,
      place: index + 1,
      score: markValue(item.marks[t]),
    }));
}
function cupLane(e, t) {
  let n = Math.max(1, Math.min(t, 30)),
    r = Math.max(0, Math.min(e, n - 1)),
    i = Math.ceil(r / 2) * (r % 2 ? 1 : -1) || 0;
  return n % 2 ? i : i - 0.5;
}
function cupPosition(e, t) {
  let n = e.run === 0 ? activeCupRiders(e).sort((a, b) => a.slot - b.slot) : cupRanking(e);
  return Math.max(
    0,
    n.findIndex((item) => item.id === t),
  );
}
function cupRanking(e) {
  let t = cupRunList(e);
  return activeCupRiders(e).sort((a, b) => cupTotal(b, t) - cupTotal(a, t) || cupBestOther(b, t) - cupBestOther(a, t) || a.slot - b.slot);
}
var CUP_SIZES = [20, 40, 60, 80, 100, 200, 400],
  DEFAULT_CUP_PARK = `apex`,
  HEAT_SETTINGS = {
    room: 20,
    advance: 4,
  };
function heatSizes(final, room = 20) {
  let n = Math.max(1, Math.ceil(final / Math.max(1, room))),
    r = Math.floor(final / n),
    i = final % n;
  return Array.from(
    {
      length: n,
    },
    (e, t) => r + +(t < i),
  );
}
function heatAdvance(e, t = HEAT_SETTINGS) {
  return e * t.advance <= t.room ? Math.max(t.advance, Math.floor(t.room / e)) : t.advance;
}
function cupHeats(e, t = HEAT_SETTINGS) {
  let rounds = [],
    final = e;
  for (let j = 0; final > t.room && j < 8; j++) {
    let heats = heatSizes(final, t.room),
      i = (a) => heats.reduce((total, item) => total + Math.min(item, a), 0),
      a = heatAdvance(heats.length, t);
    (i(a) >= final && (a = Math.max(1, Math.floor(t.room / heats.length))),
      rounds.push({
        heats: heats,
        advance: a,
      }),
      (final = i(a)));
  }
  return {
    rounds: rounds,
    final: final,
  };
}
var CUP_CODE = /^[a-z0-9]{8}$/,
  cupRoom = (e) => `cup-${e}`,
  cupUrl = (park, cup, n = !1) =>
    `/?${new URLSearchParams({
      park: park,
      mode: `live`,
      cup: cup,
      ...(n
        ? {
            cupwatch: `1`,
          }
        : {}),
    })}`;
function roomUrl(t) {
  let room = parseRoom(t);
  return room
    ? `/?${new URLSearchParams({
        park: room.base,
        mode: `live`,
        ...(room.n > 1
          ? {
              room: String(room.n),
            }
          : {}),
      })}`
    : `/`;
}
DEFAULT_CUP_RUNS[0].map;
var CUP_SCORE_CAP = 1e7,
  CUP_START_OPTIONS = [2, 5, 10, 15, 30],
  DEFAULT_CUP = {
    maps: [...CUP_MAPS],
    seats: 30,
    min: null,
    max: null,
    final: `zero`,
  };
function parseCupConfig(e) {
  if (!e || typeof e != `object`) return null;
  let t = e;
  if (!Array.isArray(t.maps) || !t.maps.length || t.maps.length > CUP_MAPS.length) return null;
  let maps = t.maps.filter((map, index, n) => CUP_MAPS.includes(map) && n.indexOf(map) === index);
  if (maps.length !== t.maps.length || !Number.isInteger(t.seats) || t.seats < 2 || t.seats > 400) return null;
  let r = (min) => (min == null ? null : Number.isInteger(min) && min >= 0 && min <= 1e7 ? min : void 0),
    i = r(t.min),
    a = r(t.max);
  if (
    i === void 0 ||
    a === void 0 ||
    (i !== null && a !== null && i > a) ||
    (t.final !== `zero` && t.final !== `total`)
  )
    return null;
  let startIn = t.startIn;
  return startIn != null && !CUP_START_OPTIONS.includes(startIn)
    ? null
    : {
        maps: maps,
        seats: t.seats,
        min: i,
        max: a,
        final: t.final,
        ...(typeof startIn == `number`
          ? {
              startIn,
            }
          : {}),
        ...(t.checked === !0
          ? {
              checked: !0,
            }
          : {}),
      };
}
function parseCupTop(e) {
  if (!Array.isArray(e)) return;
  let t = e
    .slice(0, 12)
    .map((item) => item)
    .filter(
      (item) => !!item && typeof item.name == `string` && typeof item.score == `number` && Number.isFinite(item.score) && item.score >= 0,
    )
    .slice(0, 3)
    .map((item) => ({
      name: item.name.slice(0, 40),
      score: Math.round(item.score),
    }));
  return t.length ? t : void 0;
}
var CUP_LIVE_MS = 5 * 6e4;
function parseCupState(cup) {
  if (!cup || typeof cup != `object`) return null;
  let n = cup,
    r = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
  if (
    typeof n.code != `string` ||
    !CUP_CODE.test(n.code) ||
    typeof n.live != `boolean` ||
    !CUP_MAPS.includes(n.map) ||
    !r(n.leg, 1, CUP_MAPS.length) ||
    !r(n.legs, 1, CUP_MAPS.length) ||
    !r(n.riders, 0, 400) ||
    typeof n.at != `number` ||
    !Number.isFinite(n.at)
  )
    return null;
  let open = n.open;
  if (
    open !== void 0 &&
    (!open ||
      typeof open != `object` ||
      typeof open.room != `string` ||
      !parseRoom(open.room) ||
      !r(open.seats, 1, 400) ||
      n.live ||
      n.winner !== void 0)
  )
    return null;
  let a =
      typeof open?.startAt == `number` && Number.isFinite(open.startAt)
        ? {
            startAt: open.startAt,
          }
        : {},
    o =
      n.live && r(n.heats, 2, 20) && typeof n.watch == `string` && CUP_CODE.test(n.watch)
        ? {
            heats: n.heats,
            watch: n.watch,
            ...(r(n.done, 0, n.heats)
              ? {
                  done: n.done,
                }
              : {}),
          }
        : {},
    s =
      n.live && !(`heats` in o) && n.final === !0
        ? {
            final: !0,
          }
        : {},
    c = (admin) => (typeof admin == `string` ? admin.slice(0, 40) : ``),
    l = !n.live && n.winner !== void 0 ? parseCupTop(n.top) : void 0;
  return {
    code: n.code,
    live: n.live,
    map: n.map,
    leg: n.leg,
    legs: n.legs,
    riders: n.riders,
    admin: c(n.admin),
    at: n.at,
    ...(n.winner === void 0
      ? {}
      : {
          winner: c(n.winner),
        }),
    ...(l
      ? {
          top: l,
        }
      : {}),
    ...(open
      ? {
          open: {
            room: open.room,
            seats: open.seats,
            ...a,
          },
        }
      : {}),
    ...o,
    ...s,
  };
}
var cupCurrent = (e, t) => !!e && t - e.at < (e.open ? 36e5 : e.live ? 54e5 : 3e5),
  httpOrigin = (e) => e.replace(/^ws/, `http`).replace(/\/+$/, ``);
async function fetchMountain(e, item) {
  let abortController = new AbortController(),
    timer = setTimeout(() => abortController.abort(), 4e3);
  try {
    let response = await fetch(`${httpOrigin(e)}/parties/mountain/${encodeURIComponent(item)}`, {
      signal: abortController.signal,
    });
    return response.ok ? parseMountain(await response.json(), item) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
function parseRoomDuelCounts(duels) {
  let t = duels,
    n = (e) => typeof e == `number` && Number.isInteger(e) && e >= 0 && e <= 1e6;
  if (!t || typeof t != `object` || !n(t.ranked) || !n(t.friendly) || !n(t.searching)) return null;
  let r =
    n(t.teams) && n(t.teamSearching)
      ? {
          teams: t.teams,
          teamSearching: t.teamSearching,
        }
      : {};
  return {
    ranked: t.ranked,
    friendly: t.friendly,
    searching: t.searching,
    ...r,
  };
}
async function fetchMountains(e, t) {
  let n = () => ({
      rooms: Object.fromEntries(t.map((item) => [item, null])),
      duels: null,
      cup: null,
    }),
    abortController = new AbortController(),
    i = setTimeout(() => abortController.abort(), 4e3),
    a;
  try {
    a = await fetch(`${httpOrigin(e)}/populations`, {
      signal: abortController.signal,
    });
  } catch {
    return (clearTimeout(i), n());
  }
  try {
    if (a.status === 404)
      return (
        clearTimeout(i),
        {
          rooms: Object.fromEntries(await Promise.all(t.map(async (item) => [item, await fetchMountain(e, item)]))),
          duels: null,
          cup: null,
        }
      );
    if (!a.ok) return n();
    let data = await a.json(),
      o = data && typeof data.rooms == `object` && data.rooms !== null ? data.rooms : null;
    return o
      ? {
          rooms: Object.fromEntries(
            await Promise.all(
              t.map(async (item) => {
                if (!Object.prototype.hasOwnProperty.call(o, item)) return [item, await fetchMountain(e, item)];
                let n = o[item];
                return [item, n && typeof n == `object` ? parseMountain(n, item) : null];
              }),
            ),
          ),
          duels: parseRoomDuelCounts(data.duels),
          cup: ((e) => (cupCurrent(e, Date.now()) ? e : null))(parseCupState(data.cup)),
        }
      : n();
  } catch {
    return n();
  } finally {
    clearTimeout(i);
  }
}
function parseMountain(e, item) {
  let r = e,
    i = parseDuelList(r.duels),
    a =
      Number.isSafeInteger(r.duelsRevision) && r.duelsRevision >= 0
        ? {
            duelsRevision: r.duelsRevision,
          }
        : {},
    cap = Number(r.cap) || ROOM_CAPACITY[item] || 30,
    s = Number(r.count) || 0,
    rooms = parseRooms(r.rooms, item, cap),
    count = rooms ? rooms.reduce((total, item) => total + item.count, 0) : s,
    full = rooms ? rooms.length >= 30 && rooms.every((item) => item.count >= cap) : s >= cap;
  return {
    count: count,
    cap: cap,
    riders: Array.isArray(r.riders)
      ? r.riders
          .filter((rider) => typeof rider?.id == `number`)
          .map((item) => ({
            id: item.id,
            name: String(item.name ?? ``),
          }))
      : [],
    solo: Number(r.solo) || 0,
    ...(i.length
      ? {
          duels: i,
        }
      : {}),
    ...a,
    ...(rooms
      ? {
          rooms: rooms,
        }
      : {}),
    full: full,
  };
}
function parseRooms(rooms, item, cap) {
  if (!Array.isArray(rooms)) return null;
  let i = new Map();
  for (let a of rooms) {
    let t = typeof a?.room == `string` ? parseRoom(a.room) : null,
      number = Number(a?.count);
    t?.base === item && Number.isFinite(number) && number >= 0 && i.set(t.n, Math.min(cap, Math.round(number)));
  }
  return [...i]
    .sort(([b], [t]) => b - t)
    .map(([e, count]) => ({
      n: e,
      count: count,
    }));
}
function freeRoom(e) {
  if (!e?.rooms) return 1;
  let map = new Map(e.rooms.map((room) => [room.n, room.count])),
    r = overflowCapacity(e.cap);
  for (let j = 1; j <= 30; j++) if ((map.get(j) ?? 0) < r) return j;
  return 1;
}
function mergeMountains(e) {
  let t = e.filter((item) => item !== null);
  return t.length
    ? {
        ...t.reduce(
          (total, item) => ({
            count: total.count + item.count,
            cap: total.cap + item.cap,
            riders: [...total.riders, ...item.riders],
            solo: total.solo + item.solo,
          }),
          {
            count: 0,
            cap: 0,
            riders: [],
            solo: 0,
          },
        ),
        full: t.every((item) => item.full ?? item.count >= item.cap),
      }
    : null;
}
var isTrustedEvent = (e) => e?.isTrusted === !0,
  isGamepad = (e) => typeof Gamepad < `u` && e instanceof Gamepad,
  CONTROLS = [
    {
      id: `steerLeft`,
      label: `Carve / spin left`,
      short: `Carve left`,
      hint: `Turns on the snow, spins in the air.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyA`],
      buttons: [],
      stick: `left`,
    },
    {
      id: `steerRight`,
      label: `Carve / spin right`,
      short: `Carve right`,
      hint: `Turns on the snow, spins in the air.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyD`],
      buttons: [],
      stick: `left`,
    },
    {
      id: `rollLeft`,
      label: `Air roll left`,
      short: `Roll left`,
      hint: `Rolls around the skis in the air.`,
      group: `ride`,
      listens: `ride`,
      keys: [`ArrowLeft`],
      buttons: [],
      stick: `right`,
    },
    {
      id: `rollRight`,
      label: `Air roll right`,
      short: `Roll right`,
      hint: `Rolls around the skis in the air.`,
      group: `ride`,
      listens: `ride`,
      keys: [`ArrowRight`],
      buttons: [],
      stick: `right`,
    },
    {
      id: `tuck`,
      label: `Pole · tuck · front flip`,
      short: `Tuck · front flip`,
      hint: `Hold for speed. Starts a front flip as you leave the lip.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyW`],
      buttons: [7, 5],
    },
    {
      id: `brake`,
      label: `Brake · back flip`,
      short: `Brake · back flip`,
      hint: `Slows you on the snow. Starts a back flip off the lip.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyS`],
      buttons: [6],
    },
    {
      id: `butter`,
      label: `Butter / press`,
      short: `Butter`,
      hint: `Hold on the snow to press the nose; with brake, the tails. Or press it in the air and hold it onto the snow: off a bump or a small hop you land straight into a press that carries your spin on, but on a big jump you faceplant. Tip back with brake in the air, or forward for the tips, and the press holds the angle you land at. Steer to turn the press: it eases off near 180°, and from 60 km/h it turns faster and can go all the way round. Let go to ride out of it, or pop to jump out. Not on rails or boxes. Presses slow you and last up to 2.5 seconds; wait 1 second before pressing again. A press scores 150 points, a butter 180 300 and a butter 360 600; repeats pay less, and only your first 4 butters in a run score.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyB`],
      buttons: [10],
    },
    {
      id: `pop`,
      label: `Load / pop`,
      short: `Pop`,
      hint: `Hold to load, release to jump. Pops off a rail.`,
      group: `ride`,
      listens: `ride`,
      keys: [`Space`],
      buttons: [0],
    },
    {
      id: `mute`,
      label: `Grab slot 1`,
      short: `Grab slot 1`,
      hint: `Hold in the air. Choose the style in Locker → Custom Grabs. Let go before landing.`,
      group: `ride`,
      listens: `ride`,
      keys: [`ShiftLeft`, `ShiftRight`],
      buttons: [4],
    },
    {
      id: `tail`,
      label: `Grab slot 2`,
      short: `Grab slot 2`,
      hint: `Hold in the air. Choose the style in Locker → Custom Grabs.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyQ`],
      buttons: [2],
    },
    {
      id: `japan`,
      label: `Grab slot 3`,
      short: `Grab slot 3`,
      hint: `Hold in the air. Choose the style in Locker → Custom Grabs.`,
      group: `ride`,
      listens: `ride`,
      keys: [`KeyE`],
      buttons: [3],
    },
    {
      id: `cork`,
      label: `Rodeo / misty`,
      short: `Rodeo / misty`,
      hint: `Hold with a spin and a flip: the feet go over the head, a rodeo back or a misty forward.`,
      group: `ride`,
      listens: `ride`,
      keys: [`ArrowUp`],
      buttons: [1],
    },
    {
      id: `pause`,
      label: `Pause`,
      short: `Pause`,
      hint: `Esc always pauses too.`,
      group: `game`,
      listens: `always`,
      keys: [`KeyP`],
      buttons: [9],
    },
    {
      id: `restart`,
      label: `Restart run`,
      short: `Restart (hold)`,
      hint: `Hold to start the run again from the top.`,
      group: `game`,
      listens: `ride`,
      keys: [`KeyR`],
      buttons: [8],
    },
    {
      id: `skip`,
      label: `Skip gondola ride`,
      short: `Skip ride`,
      hint: `Straight to the summit.`,
      group: `game`,
      listens: `lift`,
      keys: [`KeyF`],
      buttons: [3],
    },
    {
      id: `chat`,
      label: `Chat`,
      short: `Chat`,
      hint: `Multiplayer. Skips the gondola ride in solo.`,
      group: `game`,
      listens: `always`,
      keys: [`KeyT`],
      buttons: [],
      keyboardOnly: !0,
    },
    {
      id: `duel`,
      label: `1v1`,
      short: `1v1`,
      hint: `Multiplayer on APEX and BIG AIR: accepts the 1v1 asking you, or the top open one; with none, challenges the room (once a minute).`,
      group: `game`,
      listens: `always`,
      keys: [`KeyV`],
      buttons: [],
      keyboardOnly: !0,
    },
  ],
  CONTROL_BY_ID = new Map(CONTROLS.map((control) => [control.id, control])),
  controlById = (e) => CONTROL_BY_ID.get(e),
  RESERVED_KEYS =
    /^(Escape|Enter|NumpadEnter|Tab|Backspace|Delete|Control(Left|Right)|Alt(Left|Right)|Meta(Left|Right)|OS(Left|Right)|ContextMenu|Fn|FnLock|F\d{1,2})$/,
  isBindableKey = (e) => /^[A-Za-z][A-Za-z0-9]{1,23}$/.test(e) && !RESERVED_KEYS.test(e),
  DEFAULT_BINDS = Object.freeze({
    keys: Object.fromEntries(CONTROLS.map((control) => [control.id, [...control.keys]])),
    buttons: Object.fromEntries(CONTROLS.map((control) => [control.id, [...control.buttons]])),
    style: `auto`,
  });
function cleanBinds(e) {
  let t = e && typeof e == `object` ? e : {},
    n = t.keys && typeof t.keys == `object` ? t.keys : {},
    r = t.buttons && typeof t.buttons == `object` ? t.buttons : {},
    i = (e, t, a) => (Array.isArray(e) ? [...new Set(e.filter(a))].slice(0, 2) : [...t]),
    a = (e) => typeof e == `string` && isBindableKey(e),
    o = (e) => Number.isInteger(e) && e >= 0 && e < 16,
    s = (e, t, keys) =>
      keys.filter(
        (item) =>
          !CONTROLS.some((control) => control.id !== e.id && listensOverlap(e.listens, control.listens) && Array.isArray(t[control.id]) && t[control.id].includes(item)),
      );
  return {
    keys: Object.fromEntries(CONTROLS.map((control) => [control.id, i(n[control.id], s(control, n, control.keys), a)])),
    buttons: Object.fromEntries(CONTROLS.map((control) => [control.id, control.keyboardOnly ? [] : i(r[control.id], s(control, r, control.buttons), o)])),
    style: t.style === `xbox` || t.style === `playstation` ? t.style : `auto`,
  };
}
var listensOverlap = (listens, t) => listens === `always` || t === `always` || listens === t;
function listensNow(e, t) {
  let listens = controlById(e).listens;
  return listens === `always` || (listens === `lift` ? t === `gondola` : t === `skiing`);
}
function moveBinding(keys, t, n, r) {
  let i = Object.fromEntries(Object.entries(keys).map(([e, t]) => [e, [...t]])),
    a = i[t],
    o = a.indexOf(r),
    moved = [];
  if (o === n)
    return {
      table: keys,
      moved: moved,
    };
  if (o >= 0)
    return (
      n < a.length && ([a[o], a[n]] = [a[n], a[o]]),
      {
        table: i,
        moved: moved,
      }
    );
  let c = a[n] ?? null;
  for (let control of CONTROLS) {
    if (control.id === t || !listensOverlap(control.listens, controlById(t).listens)) continue;
    let n = i[control.id],
      a = n.indexOf(r);
    if (a < 0) continue;
    let o = c !== null && !n.includes(c) ? c : null;
    (o === null ? n.splice(a, 1) : (n[a] = o),
      moved.push({
        action: control.id,
        to: o,
      }));
  }
  return (
    n < a.length ? (a[n] = r) : a.push(r),
    {
      table: i,
      moved: moved,
    }
  );
}
function bindKey(binds, t, n, r) {
  if (!isBindableKey(r))
    return {
      binds: binds,
      moved: [],
    };
  let { table, moved } = moveBinding(binds.keys, t, n, r);
  return {
    binds: {
      ...binds,
      keys: table,
    },
    moved,
  };
}
function bindButton(binds, t, n, r) {
  if (controlById(t).keyboardOnly || !Number.isInteger(r) || r < 0 || r >= 16)
    return {
      binds: binds,
      moved: [],
    };
  let { table, moved } = moveBinding(binds.buttons, t, n, r);
  return {
    binds: {
      ...binds,
      buttons: table,
    },
    moved,
  };
}
function unbindKey(e, t, n) {
  return {
    ...e,
    keys: {
      ...e.keys,
      [t]: e.keys[t].filter((item, index) => index !== n),
    },
  };
}
function unbindButton(e, t, n) {
  return {
    ...e,
    buttons: {
      ...e.buttons,
      [t]: e.buttons[t].filter((item, index) => index !== n),
    },
  };
}
var sameList = (e, keys) => e.length === keys.length && e.every((item, index) => item === keys[index]),
  defaultKeys = (e) => CONTROLS.every((control) => sameList(e.keys[control.id], control.keys)),
  defaultButtons = (e) => CONTROLS.every((control) => sameList(e.buttons[control.id], control.keyboardOnly ? [] : control.buttons)),
  isDefaultBinds = (e) => defaultKeys(e) && defaultButtons(e) && e.style === `auto`,
  resetKeys = (e) => ({
    ...e,
    keys: cleanBinds(null).keys,
  }),
  resetButtons = (e) => ({
    ...e,
    buttons: cleanBinds(null).buttons,
  });
function pressedBy(e, t, n, r) {
  return (i) =>
    e.keys[i].some((item) => t.has(item)) || n.has(i) || (!!r && e.buttons[i].some((item) => !!r.buttons[item]?.pressed));
}
var rideKeyHeld = (e, t) => CONTROLS.some((control) => control.group === `ride` && e.keys[control.id].includes(t)),
  plainKey = (e, t) => t.includes(e.code) && !e.ctrlKey && !e.metaKey && !e.altKey;
function padStyle(e) {
  return /054c|playstation|dualsense|dualshock|^wireless controller/i.test(e)
    ? `playstation`
    : /045e|xbox|xinput/i.test(e)
      ? `xbox`
      : null;
}
var padStyleFor = (e, t) => (e.style === `auto` ? (padStyle(t ?? ``) ?? `xbox`) : e.style),
  XBOX_BUTTONS = [
    `A`,
    `B`,
    `X`,
    `Y`,
    `LB`,
    `RB`,
    `LT`,
    `RT`,
    `VIEW`,
    `MENU`,
    `LS`,
    `RS`,
    `D-PAD ↑`,
    `D-PAD ↓`,
    `D-PAD ←`,
    `D-PAD →`,
  ],
  PLAYSTATION_BUTTONS = [
    `✕`,
    `○`,
    `□`,
    `△`,
    `L1`,
    `R1`,
    `L2`,
    `R2`,
    `CREATE`,
    `OPTIONS`,
    `L3`,
    `R3`,
    `D-PAD ↑`,
    `D-PAD ↓`,
    `D-PAD ←`,
    `D-PAD →`,
  ],
  PLAYSTATION_FACE_NAMES = [`Cross`, `Circle`, `Square`, `Triangle`],
  XBOX_BUTTON_NAMES = [
    `A`,
    `B`,
    `X`,
    `Y`,
    `left bumper`,
    `right bumper`,
    `left trigger`,
    `right trigger`,
    `View`,
    `Menu`,
    `left stick press`,
    `right stick press`,
    `d-pad up`,
    `d-pad down`,
    `d-pad left`,
    `d-pad right`,
  ],
  buttonLabel = (i, t) => (t === `playstation` ? PLAYSTATION_BUTTONS : XBOX_BUTTONS)[i] ?? `#${i}`,
  buttonName = (i, t) => (t === `playstation` ? (PLAYSTATION_FACE_NAMES[i] ?? buttonLabel(i, t)) : (XBOX_BUTTON_NAMES[i] ?? `button ${i}`));
function controlLabel(e, t, n, r) {
  let i = e.buttons[t][0],
    a = e.keys[t][0];
  return n && i !== void 0 ? buttonLabel(i, e.style === `auto` ? n : e.style) : a ? keyLabel(a, r) : `—`;
}
var KEY_LABELS = {
  Space: `SPACE`,
  ShiftLeft: `SHIFT`,
  ShiftRight: `R SHIFT`,
  ArrowLeft: `←`,
  ArrowRight: `→`,
  ArrowUp: `↑`,
  ArrowDown: `↓`,
  Backspace: `BACKSPACE`,
  Delete: `DEL`,
  Insert: `INS`,
  Home: `HOME`,
  End: `END`,
  PageUp: `PG UP`,
  PageDown: `PG DN`,
  CapsLock: `CAPS`,
  Backquote: "`",
  Minus: `-`,
  Equal: `=`,
  BracketLeft: `[`,
  BracketRight: `]`,
  Backslash: `\\`,
  Semicolon: `;`,
  Quote: `'`,
  Comma: `,`,
  Period: `.`,
  Slash: `/`,
  IntlBackslash: `<`,
  NumpadAdd: `NUM +`,
  NumpadSubtract: `NUM −`,
  NumpadMultiply: `NUM ×`,
  NumpadDivide: `NUM ÷`,
  NumpadDecimal: `NUM .`,
};
function keyLabel(a, t) {
  let n = t?.get(a);
  return n && n.trim().length === 1
    ? n.toUpperCase()
    : KEY_LABELS[a]
      ? KEY_LABELS[a]
      : /^Key[A-Z]$/.test(a)
        ? a.slice(3)
        : /^Digit\d$/.test(a)
          ? a.slice(5)
          : /^Numpad\d$/.test(a)
            ? `NUM ${a.slice(6)}`
            : a.replace(/(Left|Right)$/, ``).toUpperCase();
}
var CONTROLS_KEY = `cork7-controls-v1`;
function loadControls() {
  try {
    let data = JSON.parse(localStorage.getItem(CONTROLS_KEY) ?? `null`);
    return {
      binds: cleanBinds(data),
      at: Number(data?.at) || 0,
      owner: typeof data?.owner == `string` ? data.owner : null,
    };
  } catch {
    return {
      binds: cleanBinds(null),
      at: 0,
      owner: null,
    };
  }
}
function saveControls(e, t = Date.now(), owner = null) {
  let binds = cleanBinds(e);
  try {
    localStorage.setItem(
      CONTROLS_KEY,
      JSON.stringify({
        ...binds,
        at: t,
        owner: owner,
      }),
    );
  } catch {}
  return binds;
}
var QUEUE_PARKS = [`apex`],
  randomQueuePark = (e = Math.random) => QUEUE_PARKS[Math.min(QUEUE_PARKS.length - 1, Math.floor(e() * QUEUE_PARKS.length))],
  RANKED_SIZES = [`1v1`, `2v2`, `3v3`, `4v4`],
  QUEUE_ACCEPT_MS = 45e3,
  LEAVE_PENALTIES = [6e4, 5 * 6e4, 15 * 6e4];
function leaveStrike(e, t) {
  let strikes = e && t - e.at < 72e5 ? e.strikes + 1 : 1;
  return {
    strikes: strikes,
    at: t,
    until: t + LEAVE_PENALTIES[Math.min(strikes, LEAVE_PENALTIES.length) - 1],
  };
}
var TEAM_LEAVE_PENALTIES = [5 * 6e4, 15 * 6e4, 30 * 6e4],
  secondsText = (e) => {
    let t = Math.max(0, Math.ceil(e / 1e3));
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
  },
  leftMatchText = (e) => `YOU LEFT A MATCH · RANKED IN ${secondsText(e)}`,
  RANKS = [
    {
      name: `CONTENDER`,
      emblem: `contender`,
      from: -1 / 0,
      steps: [850, 900],
    },
    {
      name: `CHALLENGER`,
      emblem: `challenger`,
      from: 950,
      steps: [1e3, 1050],
    },
    {
      name: `PRO`,
      emblem: `pro`,
      from: 1100,
      steps: [1150, 1200],
    },
    {
      name: `ELITE`,
      emblem: `elite`,
      from: 1250,
      steps: [1300, 1350],
    },
    {
      name: `MASTER`,
      emblem: `master`,
      from: 1400,
      steps: [1500, 1600],
    },
    {
      name: `CHAMPION`,
      emblem: `champion`,
      from: 1700,
      steps: [],
    },
    {
      name: `LEGEND`,
      emblem: `legend`,
      from: 2e3,
      steps: [],
    },
  ],
  rankFor = (e) => [...RANKS].reverse().find((item) => e >= item.from),
  RANK_STEPS = [`I`, `II`, `III`],
  RANK_LADDER = RANKS.flatMap((rank) =>
    [rank.from, ...rank.steps].map((item, index) => ({
      rank: rank.name,
      step: rank.steps.length ? RANK_STEPS[index] : ``,
      from: item,
    })),
  ),
  ladderIndex = (e) => {
    let t = 0;
    for (; t + 1 < RANK_LADDER.length && e >= RANK_LADDER[t + 1].from; ) t++;
    return t;
  },
  rankStep = (e) => RANK_STEPS.indexOf(RANK_LADDER[ladderIndex(e)].step) + 1,
  rankName = (rating) => {
    let t = RANK_LADDER[ladderIndex(rating)];
    return t.step ? `${t.rank} ${t.step}` : t.rank;
  },
  sameRank = (e, t) => ladderIndex(e) === ladderIndex(t);
function nextRank(e) {
  let t = RANK_LADDER[ladderIndex(e) + 1];
  return t
    ? {
        title: t.step ? `${t.rank} ${t.step}` : t.rank,
        points: Math.ceil(t.from - e),
      }
    : null;
}
var isPlaced = (e) => e.games >= 5,
  ratingText = (rating) => Math.round(rating).toLocaleString(`en-US`),
  rankedLabel = (e) => (isPlaced(e) ? `${rankName(e.rating)} ${ratingText(e.rating)}` : e.games > 0 ? `PLACEMENT ${e.games}/5` : `UNRANKED`),
  deltaText = (e) => (e > 0 ? `+${e}` : e < 0 ? `−${-e}` : `±0`);
function ratingChange(e, t, n) {
  let r = e;
  if (!r || r.ranked !== !0 || r.rated !== !0) return null;
  let i = r[t];
  return !i ||
    typeof i.delta != `number` ||
    !Number.isInteger(i.delta) ||
    typeof i.rating != `number` ||
    !Number.isInteger(i.rating)
    ? null
    : {
        before: i.rating,
        after: i.rating + i.delta,
        delta: i.delta,
        games: n + 1,
      };
}
var isUnranked = (e) => !!e && e.ranked === !1;
function parseRating(e, t = !1) {
  let n = e;
  if (
    !n ||
    typeof n.rating != `number` ||
    !Number.isInteger(n.rating) ||
    n.rating < 0 ||
    n.rating > 1e5 ||
    typeof n.games != `number` ||
    !Number.isInteger(n.games) ||
    n.games < 0 ||
    n.games > 1e6
  )
    return null;
  let place = typeof n.place == `number` && Number.isInteger(n.place) && n.place >= 1 && n.place <= 1e7 ? n.place : null,
    i = (e) => typeof e == `number` && Number.isInteger(e) && e >= 0 && e <= n.games,
    a =
      t && i(n.w) && i(n.l) && i(n.d) && n.w + n.l + n.d <= n.games
        ? {
            w: n.w,
            l: n.l,
            d: n.d,
          }
        : {};
  return {
    rating: n.rating,
    games: n.games,
    ...(place
      ? {
          place: place,
        }
      : {}),
    ...a,
  };
}
var duelRunMarks = (state) => [...state.runs.host, ...state.runs.guest].map(cleanScore);
function duelRider(state, t, host, you, i = 2) {
  let a = state.runs[t].slice(0, i);
  return {
    name: host,
    you: you,
    runs: a,
    best: bestScore(a),
    ridden: postedCount(a),
  };
}
function parseDuelRecord(e) {
  let t = (e.runs ?? []).map(scoreLabel),
    first = e.first === `g` ? `guest` : `host`,
    r = t.length > 4 ? t.length / 2 : 2;
  return {
    seq: e.seq,
    phase: e.phase,
    drop: e.drop,
    first: first,
    pending: e.pending ?? [],
    runs: {
      host: t.slice(0, r),
      guest: t.slice(r),
    },
    winner: e.win === `h` ? `host` : e.win === `g` ? `guest` : e.win === `d` ? `draw` : null,
    walkover: !!e.wo,
  };
}
var WINNER_CODES = {
    host: `h`,
    guest: `g`,
    draw: `d`,
  },
  DUEL_RESEND_MS = 4e3,
  DUEL_HELLO_MS = 2500,
  DUEL_BACK_MS = 2e3,
  DUEL_BACK_GRACE_MS = DUEL_BACK_MS + 1e3,
  DUEL_REPORT_MS = 3e3,
  DUEL_AFK_MS = 2e4,
  DuelReferee = class {
    constructor(e, t, host, link, i, a = duelTimes(), runs = 2, park = `apex`) {
      ((this.endsAt = -1),
        (this.phaseAt = 0),
        (this.heard = !1),
        (this.helloAt = -1 / 0),
        (this.sentAt = -1 / 0),
        (this.goneSince = null),
        (this.gateDrop = -1),
        (this.releasedDrop = -1),
        (this.releasedAt = 0),
        (this.reported = new Map()),
        (this.onRun = !1),
        (this.stillFor = 0),
        (this.stillSince = null),
        (this.stillStep = -1),
        (this.wants = {
          me: !1,
          them: !1,
        }),
        (this.wantPark = {
          me: null,
          them: null,
        }),
        (this.alone = !1),
        (this.decided = !1),
        (this.refereed = !1),
        (this.offlineSince = null),
        (this.backAt = -1 / 0),
        (this.announced = !0),
        (this.endWhy = null),
        (this.queued = !1),
        (this.park = park),
        (this.host = host),
        (this.link = link),
        (this.me = e),
        (this.names = {
          ...t,
        }),
        (this.state = newDuelState(`host`)),
        (this.createdAt = i),
        (this.phaseAt = i),
        (this.clock = a),
        (this.runs = runs),
        this.host.toGate(),
        (this.gateDrop = 0),
        e === `guest` && this.hello(i));
    }
    get drops() {
      return this.runs * 2;
    }
    useRuns(runs) {
      let state = this.state,
        n = state.drop <= 1 && state.phase !== `winner` && state.phase !== `over`;
      return (runs !== 1 && runs !== 2) || runs === this.runs || !n ? !1 : ((this.runs = runs), !0);
    }
    get role() {
      return this.me;
    }
    get atStake() {
      let phase = this.state.phase;
      return phase === `intro` || phase === `present` || phase === `count` || phase === `run` || phase === `posted`;
    }
    opponentJoined(e, helloAt) {
      ((this.names[otherSide(this.me)] = e), this.me === `guest` ? this.hello(helloAt) : this.send(helloAt));
    }
    receive(e, phaseAt) {
      let n = otherSide(this.me);
      if ((e.name && !(this.refereed && e.op === `state`) && (this.names[n] = e.name), e.op === `bye`)) {
        this.over(declareWinner(this.state, n), phaseAt);
        return;
      }
      if (e.op === `rematch`) {
        ((this.wants.them = !0), (this.wantPark.them = e.park ?? this.park), this.me === `host` && this.tryRematch(phaseAt));
        return;
      }
      if (e.op === `move`) {
        this.me === `guest` &&
          e.code &&
          e.park &&
          (this.state.phase === `over` || this.state.phase === `winner`) &&
          this.host.moveTo?.(e.code, e.park);
        return;
      }
      if (this.me === `host` && !this.refereed) {
        if (e.op === `hello`) {
          ((this.heard = !0), this.send(phaseAt));
          return;
        }
        if (e.op === `result` && e.drop !== void 0 && e.score !== void 0) {
          let n = scoreLabel(e.score);
          n === null ? this.send(phaseAt) : this.set(isStaleDrop(this.state, `guest`, e.drop, n), phaseAt);
        }
        return;
      }
      if (
        e.op !== `state` ||
        e.seq === void 0 ||
        (!this.refereed && e.seq <= this.state.seq && this.heard) ||
        (this.decided && e.phase !== `intro`)
      )
        return;
      ((this.heard = !0),
        e.phase === `intro` &&
          (this.state.phase === `over` || this.state.phase === `winner`) &&
          ((this.wants = {
            me: !1,
            them: !1,
          }),
          (this.wantPark = {
            me: null,
            them: null,
          }),
          (this.gateDrop = -1),
          (this.releasedDrop = -1),
          this.reported.clear(),
          (this.alone = !1),
          (this.decided = !1),
          (this.refereed = !1),
          (this.endWhy = null)));
      let i = e.phase !== this.state.phase || e.drop !== this.state.drop;
      ((this.state = parseDuelRecord(e)),
        this.scoreVerificationNotice(),
        i && (this.phaseAt = phaseAt),
        (this.endsAt = e.left !== void 0 && e.left >= 0 ? phaseAt + e.left : -1));
      for (let item of this.reported.keys()) this.postedAlready(item) && this.reported.delete(item);
    }
    scoreVerificationNotice() {
      if (!this.refereed || typeof document === `undefined` || !document.body) return;
      let id = `steez8-score-pending`,
        element = document.getElementById(id),
        n = this.state.pending?.length ?? 0;
      if (!n) {
        element?.remove();
        return;
      }
      (element ||
        ((element = document.createElement(`div`)),
        (element.id = id),
        (element.className = `steez8-score-pending`),
        element.setAttribute(`role`, `status`),
        document.body.appendChild(element)),
        (element.textContent = n === 1 ? `ESTIMATED SCORE · VERIFYING` : `ESTIMATED SCORES · VERIFYING`));
    }
    verdict(e, phaseAt, n) {
      let winner = otherSide(e);
      if (((this.decided = !0), (this.endWhy = n ?? null), !(this.state.winner === winner && this.state.walkover))) {
        if (this.state.phase !== `winner` && this.state.phase !== `over`) {
          this.over(declareWinner(this.state, e), phaseAt);
          return;
        }
        ((this.state = {
          ...this.state,
          winner: winner,
          walkover: !0,
          seq: this.state.seq + 1,
        }),
          this.me === `host` && this.send(phaseAt));
      }
    }
    ended(e, phaseAt) {
      let n = e.map(scoreLabel),
        runs = {
          host: n.slice(0, 2),
          guest: n.slice(2),
        };
      ((this.decided = !0), (this.endWhy = null), this.reported.clear());
      let i = this.state.phase === `winner` || this.state.phase === `over`,
        a = {
          ...this.state,
          runs: runs,
          winner: duelWinner(runs),
          walkover: !1,
          seq: this.state.seq + 1,
          ...(i
            ? {}
            : {
                phase: `winner`,
              }),
        };
      if (!i) {
        this.over(a, phaseAt);
        return;
      }
      ((this.state = a), this.me === `host` && this.send(phaseAt));
    }
    refereeing() {
      this.refereed = !0;
    }
    askRematch(phaseAt, park = this.park) {
      (this.state.phase !== `over` && this.state.phase !== `winner`) ||
        (this.wants.me && this.wantPark.me === park) ||
        ((this.wants.me = !0),
        (this.wantPark.me = park),
        this.link.send({
          op: `rematch`,
          ...(park === this.park
            ? {}
            : {
                park: park,
              }),
        }),
        this.me === `host` && this.tryRematch(phaseAt));
    }
    leave() {
      this.link.send({
        op: `bye`,
      });
    }
    update(backAt) {
      let state = this.state,
        n = this.host.connected?.() ?? !0;
      if (
        (n && this.offlineSince !== null && (this.backAt = backAt),
        this.refereed
          ? (this.offlineSince = n ? null : (this.offlineSince ?? backAt))
          : (this.watchOpponent(backAt), this.watchHost(backAt)),
        this.state !== state)
      ) {
        this.ride(backAt);
        return;
      }
      (this.me === `host` && !this.refereed
        ? (!this.announced && n && this.send(backAt),
          state.phase === `waiting`
            ? this.heard && this.host.opponentHere()
              ? this.set(startIntro(state), backAt)
              : backAt - this.createdAt > (this.queued ? 45e3 : DUEL_TIMES.waitLimit) && this.over(declareWinner(state, `guest`), backAt)
            : this.endsAt >= 0 && backAt >= this.endsAt && this.announced
              ? this.set(advanceDuel(state, this.drops), backAt)
              : state.phase === `run` &&
                this.announced &&
                n &&
                backAt - this.backAt > DUEL_BACK_GRACE_MS &&
                backAt - this.phaseAt > this.clock.runLimit &&
                this.set(isStaleDrop(state, riderForDrop(state, state.drop), state.drop, `dnf`), backAt),
          backAt - this.sentAt > DUEL_RESEND_MS && state.phase !== `waiting` && this.send(backAt))
        : this.me === `host` && this.refereed
          ? this.ride(backAt)
          : this.alone
            ? this.endsAt >= 0 &&
              backAt >= this.endsAt &&
              ((this.state = advanceDuel(state, this.drops)), (this.phaseAt = backAt), (this.endsAt = -1))
            : this.queued && !this.heard && backAt - this.createdAt > 45e3
              ? this.over(declareWinner(state, `host`), backAt)
              : (!this.heard || state.phase === `waiting`) && backAt - this.helloAt > DUEL_HELLO_MS && this.hello(backAt),
        this.ride(backAt));
    }
    fromQueue() {
      this.queued = !0;
    }
    walkedAway(phaseAt) {
      return this.state.phase !== `waiting` || (this.me === `guest` && this.heard)
        ? !1
        : (this.over(declareWinner(this.state, otherSide(this.me)), phaseAt), !0);
    }
    ride(releasedAt) {
      let state = this.state,
        n = (drop) => drop < this.drops && riderForDrop(state, drop) === this.me,
        gateDrop =
          state.phase === `posted`
            ? state.drop + 1
            : state.phase === `intro` || state.phase === `waiting` || state.phase === `present` || state.phase === `count`
              ? state.drop
              : -1;
      if (
        (gateDrop >= 0 &&
          n(gateDrop) &&
          this.gateDrop !== gateDrop &&
          this.releasedDrop !== gateDrop &&
          (this.host.toGate(), (this.gateDrop = gateDrop), (this.onRun = !1)),
        state.phase === `run` &&
          n(state.drop) &&
          this.announced &&
          this.releasedDrop !== state.drop &&
          !this.reported.has(state.drop) &&
          !this.postedAlready(state.drop) &&
          (this.gateDrop !== state.drop && (this.host.toGate(), (this.gateDrop = state.drop)),
          this.host.release(),
          (this.releasedDrop = state.drop),
          (this.releasedAt = releasedAt),
          (this.onRun = !0),
          (this.stillFor = 0),
          (this.stillSince = null),
          (this.stillStep = -1)),
        this.onRun &&
          this.releasedDrop !== state.drop &&
          this.postedAlready(this.releasedDrop) &&
          ((this.onRun = !1), this.host.stopRun()),
        this.releasedDrop === state.drop &&
          n(state.drop) &&
          (state.phase === `run` || state.phase === `count`) &&
          !this.reported.has(state.drop))
      ) {
        let myRun = this.host.myRun();
        (myRun.moved &&
          (myRun.still && this.stillStep >= 0 && (this.stillFor += releasedAt - this.stillStep),
          (this.stillSince = myRun.still ? (this.stillSince ?? releasedAt) : null),
          (this.stillStep = releasedAt)),
          myRun.phase === `finished`
            ? this.report(state.drop, Math.round(myRun.score), releasedAt)
            : !myRun.moved && releasedAt - this.releasedAt > DUEL_TIMES.startLimit
              ? (this.host.stopRun(), this.report(state.drop, `dns`, releasedAt))
              : (releasedAt - this.releasedAt > this.clock.runClock * 1e3 || this.stillFor >= DUEL_TIMES.stillLimit) &&
                (this.report(state.drop, Math.round(myRun.score), releasedAt, !0), this.host.stopRun()));
      }
      if (this.me === `guest` || this.refereed)
        for (let [drop, item] of this.reported)
          releasedAt - item.at > DUEL_BACK_MS &&
            ((item.at = releasedAt),
            this.link.send({
              op: `result`,
              drop: drop,
              score: cleanScore(item.mark),
            }));
    }
    report(drop, mark, releasedAt, i = !1) {
      if (((this.onRun = !1), typeof mark == `number` && this.host.ran?.(drop, i), this.me === `host` && !this.refereed)) {
        (this.reported.set(drop, {
          mark: mark,
          at: releasedAt,
        }),
          this.set(isStaleDrop(this.state, `host`, drop, mark), releasedAt));
        return;
      }
      (this.reported.set(drop, {
        mark: mark,
        at: releasedAt,
      }),
        this.link.send({
          op: `result`,
          drop: drop,
          score: cleanScore(mark),
        }));
    }
    postedAlready(drop) {
      let state = this.state;
      return (
        state.drop > drop ||
        (state.drop === drop && (state.phase === `posted` || state.phase === `winner` || state.phase === `over`)) ||
        state.runs[riderForDrop(state, drop)][dropNumber(drop) - 1] !== null
      );
    }
    watchOpponent(backAt) {
      let state = this.state,
        n = state.phase !== `waiting` && state.phase !== `winner` && state.phase !== `over`,
        r = this.host.connected?.() ?? !0;
      if (((this.offlineSince = n && !r ? (this.offlineSince ?? backAt) : null), !n || !r || this.host.opponentHere())) {
        this.goneSince = null;
        return;
      }
      ((this.goneSince ??= backAt),
        backAt - this.goneSince > DUEL_TIMES.decideAfter + (this.refereed ? 2e4 : 0) && this.over(declareWinner(state, otherSide(this.me)), backAt));
    }
    hostDue() {
      let state = this.state;
      return this.refereed ||
        this.me !== `guest` ||
        this.alone ||
        this.decided ||
        !this.heard ||
        state.phase === `waiting` ||
        state.phase === `winner` ||
        state.phase === `over`
        ? null
        : this.endsAt >= 0
          ? this.endsAt
          : state.phase === `run`
            ? riderForDrop(state, state.drop) === `host`
              ? this.phaseAt + this.clock.runClock * 1e3
              : (this.reported.get(state.drop)?.at ?? this.phaseAt + this.clock.runLimit)
            : null;
    }
    watchHost(backAt) {
      let hostDue = this.hostDue();
      hostDue === null ||
        this.goneSince !== null ||
        this.offlineSince !== null ||
        (backAt - hostDue > 25e3 + (this.refereed ? 2e4 : 0) && this.over(declareWinner(this.state, `host`), backAt));
    }
    quietFor(e) {
      let state = this.state;
      if (
        state.phase !== `run` ||
        this.decided ||
        this.goneSince !== null ||
        this.offlineSince !== null ||
        riderForDrop(state, state.drop) === this.me
      )
        return null;
      let n = this.host.opponentQuiet?.();
      return n == null ? null : Math.min(n, e - this.phaseAt);
    }
    stillBudget(e) {
      let state = this.state;
      return state.phase !== `run` ||
        this.releasedDrop !== state.drop ||
        riderForDrop(state, state.drop) !== this.me ||
        this.reported.has(state.drop) ||
        this.stillStep < 0
        ? null
        : Math.max(0, (DUEL_TIMES.stillLimit - this.stillFor - (this.stillSince === null ? 0 : e - this.stillStep)) / 1e3);
    }
    silentLeft(e) {
      let quiet = this.quietFor(e);
      return quiet === null || quiet < DUEL_TIMES.silentShow
        ? null
        : Math.max(0, Math.min(this.clock.runClock - (e - this.phaseAt) / 1e3, (DUEL_TIMES.silentLimit - quiet) / 1e3));
    }
    afk(drop, phaseAt) {
      let state = this.state;
      if (state.phase !== `run` || state.drop !== drop || this.decided || this.reported.has(drop)) return !1;
      let i = riderForDrop(state, drop);
      return i === this.me
        ? (this.onRun && this.host.stopRun(), this.report(drop, `dnf`, phaseAt), !0)
        : this.me === `host`
          ? (this.set(isStaleDrop(state, i, drop, `dnf`), phaseAt), !0)
          : !1;
    }
    tryRematch(phaseAt) {
      if (
        !this.wants.me ||
        !this.wants.them ||
        (this.state.phase !== `over` && this.state.phase !== `winner`) ||
        !this.host.opponentHere()
      )
        return;
      let park = this.wantPark.me ?? this.park;
      if ((this.wantPark.them ?? this.park) === park) {
        if (park !== this.park) {
          if (!this.host.moveTo) return;
          let code = newCode();
          ((this.wants = {
            me: !1,
            them: !1,
          }),
            (this.wantPark = {
              me: null,
              them: null,
            }),
            this.link.send({
              op: `move`,
              code: code,
              park: park,
            }),
            this.host.moveTo(code, park));
          return;
        }
        ((this.wants = {
          me: !1,
          them: !1,
        }),
          (this.wantPark = {
            me: null,
            them: null,
          }),
          (this.gateDrop = -1),
          (this.releasedDrop = -1),
          this.reported.clear(),
          this.set(rematchState(this.state), phaseAt));
      }
    }
    over(state, phaseAt) {
      if (state !== this.state) {
        if (this.me === `host`) {
          this.set(state, phaseAt);
          return;
        }
        ((this.state = state), (this.phaseAt = phaseAt), (this.endsAt = phaseAt + DUEL_TIMES.winner), (this.alone = !0));
      }
    }
    set(state, phaseAt) {
      if (state === this.state) return;
      (state.phase === `intro` &&
        this.state.phase !== `waiting` &&
        ((this.gateDrop = -1),
        (this.releasedDrop = -1),
        this.reported.clear(),
        (this.decided = !1),
        (this.refereed = !1),
        (this.endWhy = null)),
        (this.state = state),
        (this.phaseAt = phaseAt));
      let n = DUEL_PHASE_TIMES[state.phase];
      ((this.endsAt = n === void 0 ? -1 : phaseAt + n), (this.announced = !1), this.send(phaseAt));
    }
    send(sentAt) {
      let state = this.state;
      if (((this.sentAt = sentAt), !this.announced && (this.host.connected?.() ?? !0))) {
        ((this.announced = !0), (this.phaseAt = sentAt));
        let n = DUEL_PHASE_TIMES[state.phase];
        n !== void 0 && (this.endsAt = sentAt + n);
      }
      this.link.send({
        op: `state`,
        seq: state.seq,
        phase: state.phase,
        drop: state.drop,
        first: state.first === `host` ? `h` : `g`,
        runs: duelRunMarks(state),
        win: state.winner ? WINNER_CODES[state.winner] : ``,
        wo: state.walkover,
        left: this.endsAt >= 0 ? Math.max(0, Math.round(this.endsAt - sentAt)) : -1,
      });
    }
    hello(helloAt) {
      ((this.helloAt = helloAt),
        this.link.send({
          op: `hello`,
          host: !1,
        }));
    }
    shot() {
      let state = this.state,
        t = riderForDrop(state, state.drop) === this.me;
      switch (state.phase) {
        case `waiting`:
          return `wait`;
        case `intro`:
          return `intro`;
        case `present`:
        case `count`:
          return t ? `gate-me` : `gate-them`;
        case `run`:
          return t ? `ride-me` : `ride-them`;
        case `posted`:
          return t ? `finish-me` : `finish-them`;
        default:
          return `end`;
      }
    }
    stallLeft(e) {
      let hostDue = this.hostDue();
      return hostDue === null || this.goneSince !== null || this.offlineSince !== null || e - hostDue < 3e3
        ? null
        : Math.max(0, (hostDue + DUEL_AFK_MS - e) / 1e3);
    }
    hud(e) {
      let state = this.state,
        role = riderForDrop(state, state.drop),
        r = DUEL_PHASE_TIMES[state.phase],
        a = !this.announced,
        left = a && r !== void 0 ? r / 1e3 : this.endsAt >= 0 ? Math.max(0, (this.endsAt - e) / 1e3) : 0,
        l = state.phase === `present` || state.phase === `count` || state.phase === `run` || state.phase === `posted`;
      return {
        phase: state.phase,
        me: this.me,
        shot: this.shot(),
        pending: state.pending ?? [],
        riders: {
          host: duelRider(state, `host`, this.names.host, this.me === `host`, this.runs),
          guest: duelRider(state, `guest`, this.names.guest, this.me === `guest`, this.runs),
        },
        drop: state.drop,
        round: dropNumber(state.drop),
        runsEach: this.runs,
        runner: l ? role : null,
        left: left,
        count: duelPhaseActive(state.phase, left),
        runLeft:
          state.phase === `run`
            ? Math.max(
                0,
                this.clock.runClock -
                  (a ? 0 : e - (role === this.me && this.releasedDrop === state.drop ? this.releasedAt : this.phaseAt)) / 1e3,
              )
            : null,
        runClock: this.clock.runClock,
        goneLeft: this.goneSince === null ? null : Math.max(0, (DUEL_TIMES.decideAfter - (e - this.goneSince)) / 1e3),
        atStake: this.atStake,
        reconnecting: this.offlineSince === null ? null : Math.max(0, (DUEL_TIMES.decideAfter - (e - this.offlineSince)) / 1e3),
        stalled: this.stallLeft(e),
        silent: this.silentLeft(e),
        endWhy: this.endWhy,
        stillLeft: this.stillSince !== null && e - this.stillSince >= DUEL_TIMES.silentShow ? this.stillBudget(e) : null,
        toBeat: bestScore(state.runs[otherSide(role)]),
        posted:
          state.phase === `posted`
            ? {
                role: role,
                mark: state.runs[role][dropNumber(state.drop) - 1],
                round: dropNumber(state.drop),
              }
            : null,
        lead: bestRunWinner(state.runs),
        winner: state.winner,
        walkover: state.walkover,
        noShow: state.walkover && !this.decided && postedCount(state.runs.host) + postedCount(state.runs.guest) === 0,
        rematch: {
          ...this.wants,
        },
        rematchPark: {
          ...this.wantPark,
        },
        park: this.park,
        opponentHere: this.host.opponentHere(),
        connected: this.host.connected?.() ?? !0,
      };
    }
  },
  clipText = (e, t) => (e.length <= t ? e : `${e.slice(0, t - 1).trimEnd()}…`),
  COUNT_WORDS = [``, ``, `DOUBLE`, `TRIPLE`, `QUAD`],
  multiplierOf = (item) =>
    Number(item.match(/×(\d+)/)?.[1] ?? Math.max(1, COUNT_WORDS.indexOf(item.match(/(?:^|\s)(DOUBLE|TRIPLE|QUAD) /)?.[1] ?? ``))),
  degreesOf = (item) => Number(item.match(/(?:^|\s)(\d+)(?: ON| OFF)?$/)?.[1] ?? 0),
  compactCombos = (e) =>
    e.replace(/(MIXED ROTATION|[A-Z-]+) ×(\d+)/g, (e, t, n) =>
      COUNT_WORDS[Number(n)] ? `${COUNT_WORDS[Number(n)]} ${t}` : `${t} ×${n}`,
    );
function splitNotice(full) {
  let t = full.match(/^(STOMPED|SAVED IT|CLEAN LANDING)\.\s*/),
    n = t?.[1] ?? ``,
    r = full
      .slice(t?.[0].length ?? 0)
      .split(/\s*→\s*/)
      .filter(Boolean),
    i = r.at(-1) ?? ``,
    a = i.split(/\s+\+\s+/).filter(Boolean),
    o = a.filter((item) => /GRAB/.test(item)),
    s = a.filter((item) => !/GRAB/.test(item)),
    c = compactCombos(s.join(` + `) || o.shift() || i),
    l = o.map((item) => item.replace(` GRAB`, ``)).join(` · `);
  if (c.length > 34) {
    let e = s.filter((item) => /FLIP|FLATSPIN|MISTY|CORK|BIO|RODEO|OFF-AXIS|MIXED ROTATION/.test(item)),
      t = e.reduce((total, item) => total + multiplierOf(item), 0),
      n = s.filter((item) => degreesOf(item) > 0),
      r = n.reduce((total, item) => total + degreesOf(item), 0);
    c = t
      ? `${t} ${e.some((item) => item.includes(`MIXED ROTATION`)) ? `ROTATION` : `FLIP`} COMBO${r ? ` · ${r}°${n.length > 1 ? ` TOTAL` : ``}` : ``}`
      : r
        ? `${r}° SPIN COMBO`
        : clipText(c, 34);
    let i = [
      ...e.map(compactCombos),
      ...(n.length > 1 ? n.filter((item) => !e.includes(item)) : []),
      ...o.map((item) => item.replace(` GRAB`, ``)),
    ];
    ((l = i.slice(-2).join(` · `)), i.length > 2 && (l += ` · +${i.length - 2}`));
  }
  let trail =
      r.length > 1
        ? `${r.length > 3 ? `… → ` : ``}${r
            .slice(-3, -1)
            .map((item) => clipText(compactCombos(item), 19))
            .join(` → `)} →`
        : ``,
    d = o.map((item) => item.replace(` GRAB`, ``)),
    f = s.length ? [compactCombos(s.join(` + `)), ...d].join(` `) : [c, ...d].join(` + `);
  return {
    headline: clipText(c, 34),
    name: f.length <= 34 ? f : clipText(c, 34),
    detail: clipText(l, 44),
    trail: trail,
    status: n,
    combo: r.length > 1 ? `${r.length} TRICK COMBO` : ``,
    history: r,
    full: full,
  };
}
// Team drops (2v2, 3v3, 4v4). Slots are L1..LN (host side) and R1..RN (guest
// side).
//  - All at once (`all: true`, every new team match): two rounds; in each
//    round every rider of both teams drops at the same time. Each side keeps
//    2N marks (round 0 then round 1). Highest team total wins.
//  - Older formats, kept so matches from older clients still work: one rider
//    at a time with sides alternating (2N drops), and "together" 2v2 where
//    both teammates of one side drop at once.
// A state without a size is a 2v2 state.
var TEAM_SIZES = [2, 3, 4],
  TEAM_SLOT_ORDER = [`L1`, `R1`, `L2`, `R2`, `L3`, `R3`, `L4`, `R4`],
  isTeamSlot = (e) => TEAM_SLOT_ORDER.includes(e),
  slotName = (e) => `${e.side === `host` ? `L` : `R`}${e.n}`,
  parseSlot = (e) => ({
    side: e[0] === `L` ? `host` : `guest`,
    n: Number(e.slice(1)) || 1,
  }),
  PRIVATE_2V2_DROPS = 4,
  teamSize = (e) => (TEAM_SIZES.includes(e?.size) ? e.size : 2),
  TEAM_ROUNDS = 2,
  allAtOnce = (e) => e?.all === !0,
  teamDrops = (e) => (allAtOnce(e) ? TEAM_ROUNDS : teamSize(e) * 2),
  teamSlots = (n) => TEAM_SLOT_ORDER.filter((item) => Number(item.slice(1)) <= n),
  isOverflowRun = (e) => !allAtOnce(e) && e.runs.host.length > teamSize(e);
function newTeamState(e, n = 2, all = !1) {
  let duelState = newDuelState(`host`),
    size = TEAM_SIZES.includes(n) ? n : 2,
    marks = all ? size * TEAM_ROUNDS : e && size === 2 ? PRIVATE_2V2_DROPS : size;
  return {
    ...duelState,
    ...(size === 2 ? {} : { size }),
    ...(all ? { all: !0 } : {}),
    runs: {
      host: Array(marks).fill(null),
      guest: Array(marks).fill(null),
    },
  };
}
function teamDropRiders(e, t) {
  if (allAtOnce(e))
    return [`host`, `guest`].flatMap((item) =>
      Array.from({ length: teamSize(e) }, (e, t) => ({
        side: item,
        n: t + 1,
      })),
    );
  let side = riderForDrop(e, t);
  return isOverflowRun(e)
    ? Array.from({ length: teamSize(e) }, (e, t) => ({
        side: side,
        n: t + 1,
      }))
    : [
        {
          side: side,
          n: dropNumber(t),
        },
      ];
}
var firstTeamDropRider = (e, t) => teamDropRiders(e, t)[0];
function teamRunIndex(e, t, n) {
  if (allAtOnce(e)) return t >= 0 && t < TEAM_ROUNDS && n.n >= 1 && n.n <= teamSize(e) ? t * teamSize(e) + n.n - 1 : -1;
  return teamDropRiders(e, t).some((item) => item.side === n.side && item.n === n.n)
    ? isOverflowRun(e)
      ? (dropNumber(t) - 1) * teamSize(e) + n.n - 1
      : n.n - 1
    : -1;
}
var teamDropSlots = (e, t) =>
    Array.from(
      {
        length: teamDrops(e),
      },
      (n, r) => teamRunIndex(e, r, t),
    )
      .filter((item) => item >= 0)
      .map((item) => e.runs[t.side][item]),
  sumRuns = (host) => host.reduce((total, item) => total + runScoreValue(item), 0),
  teamTotals = (runs) => ({
    host: sumRuns(runs.host),
    guest: sumRuns(runs.guest),
  });
function teamWinner(runs) {
  let t = teamTotals(runs);
  if (t.host !== t.guest) return t.host > t.guest ? `host` : `guest`;
  let n = bestScore(runs.host),
    r = bestScore(runs.guest);
  return n === r ? `draw` : n > r ? `host` : `guest`;
}
function teamLead(runs) {
  let t = teamTotals(runs);
  return t.host === t.guest
    ? null
    : t.host > t.guest
      ? {
          role: `host`,
          by: t.host - t.guest,
        }
      : {
          role: `guest`,
          by: t.guest - t.host,
        };
}
function teamCannotCatch(e, t) {
  let n = riderForDrop(e, t),
    r = teamTotals(e.runs),
    i = r[otherSide(n)] - r[n];
  return i >= 0 && r[otherSide(n)] > 0 ? i + 1 : 0;
}
var nextTeamSeq = (e, t) => ({
  ...e,
  ...t,
  seq: e.seq + 1,
});
function advanceTeam(e) {
  switch (e.phase) {
    case `intro`:
      return nextTeamSeq(e, {
        phase: `present`,
        drop: 0,
      });
    case `present`:
    case `count`:
      return nextTeamSeq(e, {
        phase: `run`,
      });
    case `posted`:
      return e.drop + 1 < teamDrops(e)
        ? nextTeamSeq(e, {
            phase: `present`,
            drop: e.drop + 1,
          })
        : nextTeamSeq(e, {
            phase: `winner`,
            winner: teamWinner(e.runs),
          });
    case `winner`:
      return nextTeamSeq(e, {
        phase: `over`,
      });
    default:
      return e;
  }
}
var isTeamRider = (e, t, n) => teamRunIndex(e, t, n) >= 0;
function teamRunAccepted(e, t, n, r) {
  let i = teamRunIndex(e, n, t);
  if (
    n !== e.drop ||
    i < 0 ||
    (e.phase !== `run` && e.phase !== `count` && e.phase !== `present`) ||
    e.runs[t.side][i] !== null
  )
    return e;
  let a = {
    ...e.runs,
    [t.side]: e.runs[t.side].map((item, index) => (index === i ? r : item)),
  };
  return nextTeamSeq(
    e,
    teamDropRiders(e, n).every((item) => a[item.side][teamRunIndex(e, n, item)] !== null)
      ? {
          phase: `posted`,
          runs: a,
        }
      : {
          runs: a,
        },
  );
}
function liveSocketOrigin() {
  return window.CORK7_SERVICES?.wsOrigin || window.location.origin.replace(/^http/, `ws`);
}
var TRAIN_OPEN_MS = 36e5,
  TRAIN_ENTRY = {
    park: `apex`,
    score: 25e4,
  },
  qualifiesForTrain = (e) => e !== null && e >= TRAIN_ENTRY.score;
function trainRoster(signups) {
  let t = [...signups].sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
  return {
    riders: t.slice(0, 20),
    waitlist: t.slice(20),
  };
}
function trainCard(schedule, t, n, opens, i = TRAIN_OPEN_MS) {
  if (!schedule)
    return {
      state: `soon`,
    };
  if (opens < schedule.opens)
    return {
      state: `coming`,
      opens: schedule.opens,
      starts: schedule.starts,
    };
  let { riders, waitlist } = trainRoster(schedule.signups);
  if (opens < schedule.starts) {
    let t = riders.findIndex((rider) => rider.id === n),
      r = waitlist.findIndex((item) => item.id === n);
    return {
      state: `open`,
      starts: schedule.starts,
      taken: riders.length,
      seats: 20,
      full: riders.length >= 20,
      you: t >= 0 ? `in` : r >= 0 ? `waiting` : null,
      waiting: r >= 0 ? r + 1 : null,
    };
  }
  if (!t)
    return {
      state: `live`,
      you: riders.some((rider) => rider.id === n),
      left: riders.length,
      of: riders.length,
      map: `apex`,
      leg: 1,
      final: !1,
    };
  if (t.phase !== `over`) {
    let e = t.riders.find((rider) => rider.id === n),
      r = activeCupRiders(t),
      i = currentCupRun(t);
    return {
      state: `live`,
      you: !!e && r.includes(e),
      left: r.length,
      of: t.riders.length,
      map: i.map,
      leg: i.leg + 1,
      final: !!i.final,
    };
  }
  let until = t.at + i;
  if (opens >= until)
    return {
      state: `soon`,
    };
  let c = cupStandings(t),
    l = c.find((item) => item.place === 1) ?? null,
    u = c.find((item) => item.id === n) ?? null;
  return {
    state: `finished`,
    winner: l && {
      id: l.id,
      name: l.name,
    },
    place: u?.place ?? null,
    of: c.filter((item) => item.place !== null).length,
    until: until,
  };
}
function countdownText(e) {
  let t = Math.max(0, Math.ceil(e / 1e3)),
    n = Math.floor(t / 86400),
    r = Math.floor(t / 3600) % 24,
    i = Math.floor(t / 60) % 60,
    a = t % 60;
  return n > 0
    ? `${n}D ${r}H`
    : r > 0
      ? `${r}:${String(i).padStart(2, `0`)}:${String(a).padStart(2, `0`)}`
      : `${i}:${String(a).padStart(2, `0`)}`;
}
function eventDateText(e) {
  let date = new Date(e);
  return `${date
    .toLocaleDateString(`en-US`, {
      weekday: `short`,
    })
    .toUpperCase()} ${String(date.getHours()).padStart(2, `0`)}:${String(date.getMinutes()).padStart(2, `0`)}`;
}
var FRAME_INTERVAL_MIN_MS = 1e3,
  FRAME_WINDOW_MS = 1e4,
  FRAME_SAMPLES = 4096,
  FrameClock = class {
    constructor() {
      ((this.stamps = new Float64Array(FRAME_SAMPLES)),
        (this.intervals = new Float32Array(FRAME_SAMPLES)),
        (this.work = new Float32Array(FRAME_SAMPLES)),
        (this.next = 0),
        (this.filled = 0));
    }
    add(e, t, n) {
      t > 0 &&
        ((this.stamps[this.next] = e),
        (this.intervals[this.next] = t),
        (this.work[this.next] = n),
        (this.next = (this.next + 1) % FRAME_SAMPLES),
        (this.filled = Math.min(FRAME_SAMPLES, this.filled + 1)));
    }
    reset() {
      ((this.next = 0), (this.filled = 0));
    }
    snapshot(e) {
      let t = 0,
        n = 0,
        worstMs = 0,
        i = 0,
        a = [];
      for (let j = 1; j <= this.filled; j++) {
        let s = (this.next - j + FRAME_SAMPLES) % FRAME_SAMPLES,
          c = e - this.stamps[s];
        if (c > FRAME_WINDOW_MS) break;
        (a.push(this.intervals[s]),
          (c <= Math.max(FRAME_INTERVAL_MIN_MS, this.intervals[s]) || j === 1) &&
            (t++, (n += this.intervals[s]), (worstMs = Math.max(worstMs, this.intervals[s])), (i += this.work[s])));
      }
      a.sort((a, b) => b - a);
      let o = a[Math.floor(a.length / 100)] ?? 0;
      return {
        fps: n > 0 ? (t * 1e3) / n : 0,
        frameMs: t ? n / t : 0,
        worstMs: worstMs,
        low1: o > 0 ? 1e3 / o : 0,
        cpuMs: t ? i / t : 0,
      };
    }
  },
  ANSWERED_LIMIT = 20,
  BotNet = class {
    constructor() {
      ((this.waiting = []),
        (this.trips = []),
        (this.answered = []),
        (this.next = 1),
        (this.bytesIn = 0),
        (this.bytesOut = 0),
        (this.poses = 0),
        (this.mark = null),
        (this.rates = {
          down: 0,
          up: 0,
          poses: 0,
        }));
    }
    ping(e) {
      (this.expire(e), this.waiting.length >= 50 && (this.waiting.shift(), this.counted(!1)));
      let t = this.next++;
      return (
        this.waiting.push({
          n: t,
          at: e,
        }),
        t
      );
    }
    pong(e, t) {
      this.expire(e);
      let n = t === void 0 ? 0 : this.waiting.findIndex((item) => item.n === t);
      if (n < 0 || n >= this.waiting.length) return;
      let r = this.waiting[n].at;
      for (let j = 0; j < n; j++) this.counted(!1);
      (this.waiting.splice(0, n + 1),
        this.counted(!0),
        this.trips.push(e - r),
        this.trips.length > 10 && this.trips.shift());
    }
    expire(e) {
      for (; this.waiting.length && e - this.waiting[0].at > 1e4; ) (this.waiting.shift(), this.counted(!1));
    }
    counted(e) {
      (this.answered.push(e), this.answered.length > ANSWERED_LIMIT && this.answered.shift());
    }
    received(e, t = 0) {
      ((this.bytesIn += e), (this.poses += t));
    }
    sent(e) {
      this.bytesOut += e;
    }
    reset() {
      ((this.waiting.length = 0), (this.trips.length = 0), (this.answered.length = 0));
    }
    snapshot(e, t) {
      (this.expire(e),
        (this.mark ||= {
          at: e,
          bytesIn: this.bytesIn,
          bytesOut: this.bytesOut,
          poses: this.poses,
        }));
      let n = (e - this.mark.at) / 1e3;
      n >= 1 &&
        ((this.rates = {
          down: (this.bytesIn - this.mark.bytesIn) / n / 1024,
          up: (this.bytesOut - this.mark.bytesOut) / n / 1024,
          poses: (this.poses - this.mark.poses) / n,
        }),
        (this.mark = {
          at: e,
          bytesIn: this.bytesIn,
          bytesOut: this.bytesOut,
          poses: this.poses,
        }));
      let list = this.trips.slice(-5).sort((a, b) => a - b),
        i = null;
      if (this.trips.length >= 2) {
        let e = 0;
        for (let j = 1; j < this.trips.length; j++) e += Math.abs(this.trips[j] - this.trips[j - 1]);
        i = e / (this.trips.length - 1);
      }
      let a = this.answered.filter((item) => !item).length;
      return {
        pingMs: list.length ? list[Math.floor(list.length / 2)] : null,
        jitterMs: i,
        lossPct: this.answered.length ? (100 * a) / this.answered.length : null,
        downKBs: this.rates.down,
        upKBs: this.rates.up,
        updatesHz: t ? this.rates.poses / t : 0,
      };
    }
  };
function rendererName(e) {
  let t = e.match(/^ANGLE \((.*)\)$/)?.[1] ?? e;
  return (t.match(/Renderer: ([^,]+)/)?.[1] ?? (t === e ? e : (t.split(`,`)[1] ?? t)))
    .replace(/\s+(Direct3D|OpenGL|vs_|ps_|\(0x).*$/, ``)
    .trim()
    .slice(0, 40);
}
var BOT_GATES = {
    apex: {
      z: -8,
      spacing: 1.6,
    },
    forestline: {
      z: -6,
      spacing: 1.5,
    },
    halfpipe: {
      z: -18,
      spacing: 1.6,
      x: -6.5,
      half: 20.5,
    },
    bigair: {
      z: -6,
      spacing: 1.5,
      half: 20,
    },
  },
  IDLE_INPUT = {
    steer: 0,
    forward: !1,
    brake: !1,
    jump: !1,
    grab: !1,
  };
function botGatePose(course, t, n, r) {
  let i = BOT_GATES[t] ?? BOT_GATES.apex,
    a = course.PARK_ENTRY_Z + i.z,
    heading = DeterministicMath.atan(course.courseTangent(a)),
    s = Math.max(0.5, (Math.min(r, 30) - 1) / 2),
    c = i.half === void 0 ? i.spacing : Math.min(i.spacing, i.half / s),
    l = (i.x ?? 0) + cupLane(n, r) * c,
    u = course.center(a) + l * DeterministicMath.cos(heading),
    d = a - l * DeterministicMath.sin(heading);
  return {
    x: u,
    y: course.terrainHeight(u, d),
    z: d,
    heading: heading,
  };
}
var TrainBot = class {
    constructor(course, collisions, lane, r) {
      ((this.riding = !1),
        (this.input = IDLE_INPUT),
        (this.air = 0),
        (this.wasAir = !1),
        (this.spin = 1),
        (this.spinFor = 1.2),
        (this.grabStyle = 1),
        (this.still = 0),
        (this.course = course),
        (this.lane = lane),
        (this.seed = r >>> 0 || 1),
        (this.s = new course.SkiSimulation()),
        (this.s.collisions = collisions),
        (this.lips = [
          ...course.JUMPS.map((jump) => ({
            z: jump.z,
            x: jump.offset,
          })),
          ...course.RAILS.filter((rail) => rail.entry === `pop` && Math.abs(rail.offset) < 1).map((item) => ({
            z: item.z - 4,
            x: item.offset,
          })),
        ].sort((a, b) => a.z - b.z)));
    }
    random() {
      return (this.seed = (this.seed * 16807) % 2147483647) / 2147483647;
    }
    toLine(e) {
      let t = this.s;
      (t.phase === `skiing` && (t.phase = `finished`),
        (t.paused = !1),
        t.boardLift(),
        t.fastTravel(),
        Object.assign(t, e, {
          travelHeading: e.heading,
        }),
        (this.riding = !1),
        (this.air = 0),
        (this.wasAir = !1),
        (this.still = 0));
    }
    step() {
      let e = this.s,
        course = this.course;
      if (
        (e.airborne &&
          !this.wasAir &&
          ((this.spin = this.random() < 0.5 ? -1 : 1),
          (this.spinFor = 0.9 + this.random() * 1.1),
          (this.grabStyle = Math.floor(this.random() * 3)),
          (this.air = 0)),
        (this.wasAir = e.airborne),
        e.airborne)
      )
        ((this.air += 1 / 60),
          (this.input = {
            ...IDLE_INPUT,
            steer: this.air < this.spinFor ? this.spin : 0,
            grab: !0,
            grabStyle: this.grabStyle,
          }));
      else {
        let n = 28 + e.speed * 0.35,
          r = this.lips.find((lip) => lip.z > e.z),
          i = r === void 0 ? 1 / 0 : r.z - e.z,
          a = i < 45 ? 1 - Math.max(0, (i - 20) / 25) : 0,
          o = this.lane * (1 - a) + (r ? r.x : 0) * a + 2 * Math.sin((this.seed % 97) + e.z / 90) * (1 - a),
          s = Math.atan2(course.center(e.z + n) + o - e.x, n),
          c = Math.atan2(Math.sin(s - e.travelHeading), Math.cos(s - e.travelHeading));
        this.input = {
          ...IDLE_INPUT,
          steer: e.grind ? 0 : Math.max(-1, Math.min(1, (c * 2.7) / (0.72 + Math.min(0.42, e.speed / 85)))),
          forward: e.speed < 11,
          jump: i < 15 && i > 3,
        };
      }
      ((this.still = e.speed < 0.5 && !e.airborne && e.crashTime <= 0 ? this.still + 1 : 0),
        this.still > 120 && (e.recover(), (this.still = 0)),
        e.update(1 / 60, this.input));
    }
  },
  TRAIN_TEST_KEY = `cork7-train-test-v2`,
  TRAIN_REPLY_MS = 60,
  TRAIN_ME = 1,
  BOT_NAMES =
    `NORDLYS.FJELLREV.SKAVL.POLARIS.RYPE.LAVINE.TINDE.ISBRE.FOKK.HAGL.VARDE.GRANA.STORM.BRATT.KORK.PUDDER.SPRUT.KAMMEN.BREEN.FONNA.JUVET.SKARE.TOPP.LIA.ELVA.NUTEN.KULDE.DALEN.MAANE`.split(
      `.`,
    ),
  BOT_SCORE_SCALE = {
    apex: 5.5,
    forestline: 7,
    halfpipe: 10,
    bigair: 22,
  };
function hashName(e) {
  let t = 2166136261;
  for (let j = 0; j < e.length; j++) t = Math.imul(t ^ e.charCodeAt(j), 16777619) >>> 0;
  return t;
}
function botOutfitFor(e) {
  let t = hashName(e),
    n = (e) => BASE_COLORS[(t >>> e) % BASE_COLORS.length].color;
  return {
    ...DEFAULT_OUTFIT,
    jacket: n(0),
    pants: n(7),
    helmet: n(14),
  };
}
function loadTrainTest(e = localStorage) {
  try {
    let data = JSON.parse(e.getItem(TRAIN_TEST_KEY) ?? `null`);
    return data?.v === 2 ? data : null;
  } catch {
    return null;
  }
}
function saveTrainTest(train, t = localStorage) {
  try {
    train ? t.setItem(TRAIN_TEST_KEY, JSON.stringify(train)) : t.removeItem(TRAIN_TEST_KEY);
  } catch {}
}
function botSkillFor(e) {
  let t = 1;
  try {
    localStorage.getItem(`cork7-train-test-weak`) === `1` && (t = 0.01);
  } catch {}
  let n = BOT_NAMES[e];
  return {
    id: `bot-${e}`,
    name: n,
    level: (0.55 + (((hashName(n) >>> 3) % 1e3) / 1e3) * 0.9) * t,
    seed: 1e3 + (hashName(n) % 1e5),
  };
}
var riderName = (e) => (e || `RIDER`).toUpperCase().slice(0, 20);
function newTrainTest(e, bots, created, finalRule = `zero`) {
  let i = Array.from(
      {
        length: Math.max(0, Math.min(29, bots)),
      },
      (e, t) => botSkillFor(t),
    ),
    a = {
      id: `you`,
      name: riderName(e),
    };
  return {
    v: 2,
    created: created,
    you: a.id,
    bots: i,
    event: newCupEvent([a, ...i], created, finalRule),
  };
}
var TRAIN_SCHEDULE_TIMES = {
    opens: 6e4,
    open: 12e4,
    winner: 12e4,
    bots: 21,
  },
  TRAIN_SCHEDULE_KEY = `cork7-train-schedule-test-v1`,
  TRAIN_BEAT_KEY = `cork7-train-test-beat`;
function loadTrainSchedule() {
  try {
    let data = JSON.parse(localStorage.getItem(TRAIN_SCHEDULE_KEY) ?? `null`);
    return data?.v === 1 ? data : null;
  } catch {
    return null;
  }
}
function saveTrainSchedule(trainSchedule) {
  try {
    trainSchedule ? localStorage.setItem(TRAIN_SCHEDULE_KEY, JSON.stringify(trainSchedule)) : localStorage.removeItem(TRAIN_SCHEDULE_KEY);
  } catch {}
}
var newTrainSchedule = (opens) => ({
    v: 1,
    opens: opens + TRAIN_SCHEDULE_TIMES.opens,
    starts: opens + TRAIN_SCHEDULE_TIMES.opens + TRAIN_SCHEDULE_TIMES.open,
    signups: [],
    next: null,
    train: null,
  }),
  botSignupAt = (schedule, j) => schedule.opens + ((j + 1) / (TRAIN_SCHEDULE_TIMES.bots + 1)) * (schedule.starts - schedule.opens) * 0.9;
function startTrain(schedule, starts) {
  let riders = trainRoster(schedule.signups).riders;
  return {
    v: 2,
    created: starts,
    you: `you`,
    bots: riders.filter((rider) => rider.id !== `you`).map((item) => botSkillFor(Number(item.id.split(`-`)[1]))),
    event: newCupEvent(
      riders.map((rider) => ({
        id: rider.id,
        name: rider.name,
      })),
      starts,
      loadTrainTest()?.event.finalRule,
    ),
  };
}
function trainTabAlive(opens) {
  try {
    return opens - Number(localStorage.getItem(TRAIN_BEAT_KEY) ?? 0) < 3e3;
  } catch {
    return !1;
  }
}
var BOT_RUNS = {
  apex: {
    seconds: 55,
    score: 14e4,
  },
  forestline: {
    seconds: 140,
    score: 125e3,
  },
  halfpipe: {
    seconds: 45,
    score: 11e4,
  },
  bigair: {
    seconds: 20,
    score: 1e5,
  },
};
function advanceTrain(train, opens) {
  let event = train.event;
  for (let j = 0; event.phase !== `over` && j < 200; j++) {
    if (event.phase === `lineup`) for (let bot of train.bots) cupCheckIn(event, bot.id, event.at);
    if (event.phase === `run`) {
      let r = BOT_RUNS[currentCupMap(event)],
        i = train.bots
          .map((bot) => {
            let t = hashName(`${bot.seed}:${event.run}`) / 4294967296;
            return {
              bot: bot,
              at: event.at + r.seconds * 1e3 * (0.85 + 0.4 * t),
              mark: Math.round(r.score * bot.level * (0.75 + 0.5 * t)),
            };
          })
          .sort((a, b) => a.at - b.at);
      for (let item of i) item.at <= Math.min(opens, event.ends) && cupMark(event, item.bot.id, item.mark, item.at);
      if (event.phase !== `run`) continue;
    }
    if (event.ends > opens) return;
    advanceCup(event, event.ends);
  }
}
function tickTrainSchedule(opens) {
  let schedule = loadTrainSchedule();
  schedule || ((schedule = newTrainSchedule(opens)), saveTrainSchedule(schedule));
  let n = !1;
  for (let j = 0; j < TRAIN_SCHEDULE_TIMES.bots; j++) {
    let i = botSignupAt(schedule, j),
      a = `bot-${j}`;
    i <= opens &&
      i < schedule.starts &&
      !schedule.signups.some((signup) => signup.id === a) &&
      (schedule.signups.push({
        id: a,
        name: BOT_NAMES[j],
        at: i,
      }),
      (n = !0));
  }
  let r = trainRoster(schedule.signups).riders.some((rider) => rider.id === `you`);
  if (
    (opens >= schedule.starts && !schedule.train && !r && ((schedule.train = startTrain(schedule, schedule.starts)), (n = !0)),
    schedule.train && schedule.train.event.phase !== `over` && !trainTabAlive(opens))
  ) {
    let stringify = JSON.stringify(schedule.train.event);
    (advanceTrain(schedule.train, opens), (n ||= JSON.stringify(schedule.train.event) !== stringify));
  }
  return (
    n && saveTrainSchedule(schedule),
    {
      schedule: schedule,
      card: trainCard(schedule, schedule.train?.event ?? null, `you`, opens, TRAIN_SCHEDULE_TIMES.winner),
    }
  );
}
var trainTest = {
    signUp(e, t, n) {
      let trainSchedule = loadTrainSchedule();
      !trainSchedule ||
        !qualifiesForTrain(n) ||
        t < trainSchedule.opens ||
        t >= trainSchedule.starts ||
        trainSchedule.signups.some((signup) => signup.id === `you`) ||
        (trainSchedule.signups.push({
          id: `you`,
          name: riderName(e),
          at: t,
        }),
        saveTrainSchedule(trainSchedule));
    },
    withdraw() {
      let trainSchedule = loadTrainSchedule();
      trainSchedule && ((trainSchedule.signups = trainSchedule.signups.filter((signup) => signup.id !== `you`)), saveTrainSchedule(trainSchedule));
    },
    skip(opens) {
      let trainSchedule = loadTrainSchedule();
      if (trainSchedule) {
        if (opens < trainSchedule.opens) ((trainSchedule.opens = opens), (trainSchedule.starts = opens + TRAIN_SCHEDULE_TIMES.open));
        else if (opens < trainSchedule.starts) {
          for (let j = 0; j < TRAIN_SCHEDULE_TIMES.bots; j++)
            trainSchedule.signups.some((signup) => signup.id === `bot-${j}`) ||
              trainSchedule.signups.push({
                id: `bot-${j}`,
                name: BOT_NAMES[j],
                at: opens + j,
              });
          trainSchedule.starts = opens;
        } else
          trainSchedule.train && trainSchedule.train.event.phase !== `over` && !trainTabAlive(opens)
            ? advanceTrain(trainSchedule.train, 2 ** 53 - 1)
            : trainSchedule.train?.event.phase === `over` && (trainSchedule.train.event.at = opens - TRAIN_SCHEDULE_TIMES.winner);
        saveTrainSchedule(trainSchedule);
      }
    },
    restart(opens) {
      saveTrainSchedule(newTrainSchedule(opens));
    },
  },
  CUP_TEST_BEST_KEY = `cork7-cup-test-best`,
  CUP_TEST_BEST_OPTIONS = [`real`, `200000`, `300000`];
function cupTestBest() {
  try {
    let item = localStorage.getItem(CUP_TEST_BEST_KEY);
    return CUP_TEST_BEST_OPTIONS.includes(item ?? ``) ? item : `real`;
  } catch {
    return `real`;
  }
}
function setCupTestBest(e) {
  try {
    e === `real` ? localStorage.removeItem(CUP_TEST_BEST_KEY) : localStorage.setItem(CUP_TEST_BEST_KEY, e);
  } catch {}
}
var CupSession = class {
    constructor(e, hooks, course, collisions, i = 29) {
      ((this.status = `off`),
        (this.me = 0),
        (this.cap = 30),
        (this.roomNumber = 1),
        (this.riders = new Map()),
        (this.net = new BotNet()),
        (this.train = null),
        (this.riding = new Map()),
        (this.scheduled = !1),
        (this.beatAt = 0),
        (this.timers = new Set()),
        (this.accumulator = 0),
        (this.sentAt = 0),
        (this.seen = ``),
        (this.name = e),
        (this.hooks = hooks),
        (this.course = course),
        (this.collisions = collisions),
        (this.bots = i));
    }
    get online() {
      return this.status === `online`;
    }
    get onThisMap() {
      return !!this.train && currentCupMap(this.train.event) === PARK.id;
    }
    later(tRAIN_REPLY_MS, t) {
      let timer = setTimeout(() => {
        (this.timers.delete(timer), t());
      }, tRAIN_REPLY_MS);
      this.timers.add(timer);
    }
    connect() {
      this.status === `off` &&
        ((this.status = `connecting`),
        this.hooks.change(),
        this.later(300, () => {
          let now = Date.now(),
            trainSchedule = loadTrainSchedule(),
            train;
          if (
            (trainSchedule && now >= trainSchedule.starts && !(trainSchedule.train?.event.phase === `over` && now - trainSchedule.train.event.at > 6e4)
              ? ((train = trainSchedule.train ??= startTrain(trainSchedule, now)), (this.scheduled = !0), saveTrainSchedule(trainSchedule))
              : ((train = loadTrainTest()),
                (!train || now - train.created > 36e5 || (train.event.phase === `over` && now - train.event.at > 6e4)) &&
                  (train = newTrainTest(this.name, this.bots, now, train?.event.finalRule))),
            (this.train = train),
            this.save(),
            (this.status = `online`),
            (this.me = TRAIN_ME),
            this.onThisMap)
          ) {
            let collisions = this.collisions(),
              run = train.event.run;
            train.bots.forEach((bot, i) => {
              let a = train.event.riders.find((rider) => rider.id === bot.id);
              if (!a || !inCupRun(a, run)) return;
              let o = Math.max(-6, Math.min(6, (a.slot % 2 ? 1 : -1) * Math.ceil(a.slot / 2) * 0.55)),
                s = {
                  bot: bot,
                  rider: new TrainBot(this.course, collisions, o, bot.seed),
                  room: 2 + i,
                  poseAt: 0,
                  scoreAt: 0,
                  lastScore: -1,
                };
              this.riding.set(bot.id, s);
              let c = {
                id: s.room,
                name: bot.name,
                outfit: botOutfitFor(bot.name),
              };
              (this.riders.set(s.room, c), this.hooks.join(c));
            });
          }
          (this.hooks.change(), this.send(now));
        }));
    }
    disconnect() {
      for (let timer of this.timers) clearTimeout(timer);
      this.timers.clear();
      for (let item of this.riders.keys()) this.hooks.leave(item);
      (this.riders.clear(), this.riding.clear(), (this.status = `off`), (this.me = 0), this.hooks.change());
    }
    sendTrain(e) {
      this.later(TRAIN_REPLY_MS, () => {
        let train = this.train,
          now = Date.now();
        if (!train) return;
        let event = train.event;
        (e.op === `here`
          ? cupCheckIn(event, train.you, now)
          : e.op === `run` && e.run === event.run
            ? cupMark(event, train.you, e.mark, now)
            : e.op === `leave` && cupLeave(event, train.you, now),
          this.save(),
          this.send(now));
      });
    }
    save() {
      let train = this.train;
      if (!train) return;
      if (!this.scheduled) {
        saveTrainTest(train);
        return;
      }
      let trainSchedule = loadTrainSchedule();
      (trainSchedule && trainSchedule.train?.created === train.created && ((trainSchedule.train = train), saveTrainSchedule(trainSchedule)), this.beat(Date.now()));
    }
    beat(beatAt) {
      this.beatAt = beatAt;
      try {
        localStorage.setItem(TRAIN_BEAT_KEY, String(beatAt));
      } catch {}
    }
    reset() {
      (this.train &&
        !this.scheduled &&
        saveTrainTest({
          ...this.train,
          created: 0,
        }),
        (this.train = null));
    }
    setFinalRule(finalRule) {
      if (this.train) {
        if (((this.train.event.finalRule = finalRule), this.save(), this.scheduled)) {
          let trainTest = loadTrainTest();
          trainTest && ((trainTest.event.finalRule = finalRule), saveTrainTest(trainTest));
        }
        this.send(Date.now());
      }
    }
    update(e) {
      let train = this.train;
      if (!this.online || !train) return;
      let now = Date.now(),
        event = train.event,
        i = `${event.run}:${event.phase}`;
      if (event.phase === `lineup` && this.onThisMap) for (let item of this.riding.keys()) cupCheckIn(event, item, now);
      advanceCup(event, now);
      let a = `${event.run}:${event.phase}`;
      (a !== this.seen && ((this.seen = a), this.started(event)),
        this.onThisMap && this.ride(e, now, event),
        a === i ? this.scheduled && now - this.beatAt > 1e3 && this.beat(now) : this.save(),
        (a !== i || now - this.sentAt > 1e3) && this.send(now));
    }
    started(e) {
      if (!this.onThisMap) return;
      let t = activeCupRiders(e).length;
      for (let [item, r] of this.riding) {
        let i = e.riders.find((rider) => rider.id === item);
        if (!i || !inCupRun(i, e.run)) {
          r.rider.riding = !1;
          continue;
        }
        let a = () => botGatePose(this.course, currentCupMap(e), cupPosition(e, item), t);
        ((e.phase === `lineup` || e.phase === `count`) && (r.rider.riding || r.rider.toLine(a())),
          e.phase === `run` &&
            i.marks[e.run] === null &&
            (r.rider.s.phase !== `skiing` && r.rider.toLine(a()), (r.rider.riding = !0)),
          (e.phase === `results` || e.phase === `over`) && (r.rider.riding = !1));
      }
    }
    scaled(item, cupMap) {
      return Math.round(item.rider.s.score * (BOT_SCORE_SCALE[cupMap] ?? BOT_SCORE_SCALE.apex) * item.bot.level);
    }
    ride(e, now, n) {
      let cupMap = currentCupMap(n),
        i = [...this.riding.values()].filter((item) => item.rider.riding);
      for (this.accumulator = Math.min(this.accumulator + e, 0.1); this.accumulator >= 1 / 60; ) {
        this.accumulator -= 1 / 60;
        for (let item of i) {
          let rider = item.rider;
          if (!rider.riding || rider.s.phase !== `skiing`) continue;
          rider.step();
          let trickEvent = rider.s.trickEvent;
          (trickEvent &&
            this.hooks.event({
              id: item.room,
              kind: trickEvent.kind,
              text: trickEvent.text,
              score: Math.round(trickEvent.score * (BOT_SCORE_SCALE[cupMap] ?? 1) * item.bot.level),
              impact: trickEvent.impact,
            }),
            rider.s.phase !== `skiing` &&
              ((rider.riding = !1),
              cupMark(n, item.bot.id, this.scaled(item, cupMap), now),
              rider.s.phase === `finished` &&
                this.hooks.pose(item.room, encodeLivePose(item.room, performance.now() / 1e3 - this.accumulator, rider.s, rider.input))));
        }
      }
      let a = performance.now(),
        o = n.phase === `lineup` || n.phase === `count` || n.phase === `run`;
      for (let [item, t] of this.riding) {
        let rider = t.rider,
          i = n.riders.find((rider) => rider.id === item);
        rider.s.phase === `skiing` &&
          o &&
          i &&
          inCupRun(i, n.run) &&
          a - t.poseAt > 95 &&
          ((t.poseAt = a),
          this.hooks.pose(
            t.room,
            encodeLivePose(t.room, a / 1e3 - this.accumulator, rider.s, rider.input, rider.s.crashTime > 0 ? rider.s.ragdoll : void 0),
          ));
        let lastScore = n.phase === `run` || n.phase === `results` ? this.scaled(t, cupMap) : 0;
        if (lastScore !== t.lastScore && a - t.scoreAt > 500) {
          ((t.lastScore = lastScore), (t.scoreAt = a));
          let get = this.riders.get(t.room);
          (get &&
            this.riders.set(t.room, {
              ...get,
              score: lastScore,
            }),
            this.hooks.score?.(t.room, lastScore),
            this.hooks.change());
        }
      }
    }
    send(sentAt) {
      let train = this.train;
      if (!train) return;
      this.sentAt = sentAt;
      let ids = {
          [train.you]: TRAIN_ME,
        },
        event = train.event;
      for (let [item, t] of this.riding) ids[item] = t.room;
      let i = !event.riders.some((rider) => rider.id === train.you && !rider.gone),
        a = event.riders.filter((rider) => !rider.gone && rider.cutAt !== null && rider.cutAt <= event.run).length + +!!i;
      this.hooks.train?.(
        structuredClone({
          now: sentAt,
          event,
          you: train.you,
          ids: ids,
          watchers: a,
          scheduled: this.scheduled,
        }),
      );
    }
    setActivity() {}
    setProbe() {}
    setAccessToken() {}
    setOutfit() {}
    rename(e) {
      this.name = e;
    }
    sendPose() {}
    stopPose() {}
    sendEvent() {}
    sendScore() {}
    sendChat(text) {
      this.online &&
        this.later(TRAIN_REPLY_MS, () =>
          this.hooks.chat?.({
            id: this.me,
            name: this.name,
            text: text,
          }),
        );
    }
    sendQuick(quick) {
      this.online &&
        this.later(TRAIN_REPLY_MS, () =>
          this.hooks.chat?.({
            id: this.me,
            name: this.name,
            quick: quick,
          }),
        );
    }
    sendDuel() {}
    report() {
      this.hooks.notice?.(`Reported. Thanks.`);
    }
  },
  CAMERA_MODES = [`follow`, `drone`, `tv`, `cinematic`, `gopro`, `pov`, `orbit`, `free`],
  CAMERA_MODE_NAMES = {
    follow: `Follow`,
    drone: `Drone`,
    tv: `TV`,
    cinematic: `Cinematic`,
    gopro: `GoPro follow`,
    pov: `POV`,
    orbit: `Orbit`,
    free: `Free cam`,
  },
  FREE_CAMERA_MODES = [`cinematic`, `gopro`, `pov`, `free`],
  REPORT_REASONS = {
    language: `Bad language in chat`,
    bullying: `Bullying`,
    contact: `Asking for contact info`,
    cheating: `Cheating`,
    name: `An offensive rider name`,
    other: `Breaking the chat rules`,
  };
function reasonLabel(why) {
  let t = why.replace(/^(Report|Moderator): /, ``);
  return t === `language` || t === `bullying` || t === `contact` || t === `cheating` || t === `name` ? t : `other`;
}
function parseMute(e) {
  let t = e;
  return !t || typeof t != `object` || (t.until !== null && !(typeof t.until == `number` && Number.isFinite(t.until)))
    ? null
    : {
        until: t.until,
        why: typeof t.why == `string` ? reasonLabel(t.why) : `other`,
      };
}
function muteTimeLeft(e, t) {
  let n = Math.max(1, Math.ceil((e - t) / 6e4)),
    r = Math.floor(n / 1440),
    i = Math.floor((n % 1440) / 60),
    a = n % 60;
  return r ? `${r} D${i ? ` ${i} H` : ``}` : i ? `${i} H${a ? ` ${a} MIN` : ``}` : `${n} MIN`;
}
var QUALITY_KEY = `cork7-graphics-quality`,
  QUALITY_AUTO_KEY = `cork7-graphics-auto`,
  FRAME_CAP_KEY = `cork7-frame-cap`,
  DEFAULT_QUALITY = {
    quality: `high`,
    source: `default`,
    reason: null,
  };
function cleanQuality(e) {
  return e === `performance` || e === `ultra` ? e : `high`;
}
function isHighQuality(e) {
  return e === `high` || e === `ultra`;
}
var autoReasonQuality = (e) => (e === `software` || e === `device` || e === `slow` ? e : null);
function readQuality(quality, t) {
  if (quality === `ultra` || quality === `high` || quality === `performance`)
    return {
      quality: quality,
      source: `player`,
      reason: null,
    };
  let reason = autoReasonQuality(t);
  return reason
    ? {
        quality: `performance`,
        source: `auto`,
        reason: reason,
      }
    : DEFAULT_QUALITY;
}
function isMobileDevice(userAgent, maxTouchPoints = 0) {
  return /iPhone|iPad|iPod|Android|Cork7iOS\//i.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
}
function mobileQuality(e, t) {
  return t && e.source === `default`
    ? {
        quality: `performance`,
        source: `auto`,
        reason: `device`,
      }
    : e;
}
function loadQuality() {
  let e = DEFAULT_QUALITY;
  try {
    e = readQuality(localStorage.getItem(QUALITY_KEY), localStorage.getItem(QUALITY_AUTO_KEY));
  } catch {}
  return mobileQuality(e, typeof navigator < `u` && isMobileDevice(navigator.userAgent, navigator.maxTouchPoints));
}
function saveQuality(e) {
  try {
    (localStorage.setItem(QUALITY_KEY, e), localStorage.removeItem(QUALITY_AUTO_KEY));
  } catch {}
}
function saveAutoQuality(e) {
  try {
    localStorage.setItem(QUALITY_AUTO_KEY, e);
  } catch {}
}
function isSoftwareRenderer(e) {
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(e);
}
function deviceClass(e, t, n) {
  return isSoftwareRenderer(e)
    ? `software`
    : (typeof t == `number` && t > 0 && t <= 4) || (typeof n == `number` && n > 0 && n <= 2)
      ? `device`
      : null;
}
var FrameStats = class {
  constructor() {
    ((this.frames = []), (this.limit = 45), (this.span = 4e3));
  }
  reset() {
    this.frames = [];
  }
  add(interval, t) {
    if (!(interval > 0) || interval > 2e3) return ((this.frames = []), !1);
    for (
      this.frames.push({
        at: t,
        interval: interval,
      });
      this.frames.length && this.frames[0].at < t - this.span;
    )
      this.frames.shift();
    if (this.frames.length < 6 || t - this.frames[0].at < this.span * 0.75) return !1;
    let list = this.frames.map((frame) => frame.interval).sort((a, b) => a - b);
    return list[Math.floor(list.length / 2)] > this.limit;
  }
};
function loadFrameCap() {
  try {
    return localStorage.getItem(FRAME_CAP_KEY) === `30`;
  } catch {
    return !1;
  }
}
function saveFrameCap(e) {
  try {
    e ? localStorage.setItem(FRAME_CAP_KEY, `30`) : localStorage.removeItem(FRAME_CAP_KEY);
  } catch {}
}
var CONTROL_HELP = [
  {
    keys: `{steerLeft} / {steerRight}`,
    action: `Carve / spin`,
    extra: `Spin with {brake} for a cork, with {tuck} for a bio, with {rollLeft} or {rollRight} for a flatspin, set together at the lip: a spin added later only tilts the flip.`,
  },
  {
    keys: `{rollLeft} / {rollRight}`,
    action: `Air roll`,
    extra: `Roll around the skis’ forward axis: alone a sideflip, with a spin a flatspin that lies flat.`,
  },
  {
    keys: `{tuck}`,
    action: `Pole / tuck · frontflip in the air`,
    extra: `Hold for speed. In the air, starts toward the rider’s front, also switch or after a 180.`,
  },
  {
    keys: `{brake}`,
    action: `Brake · backflip in the air`,
    extra: `In the air, starts toward the rider’s back, also switch or after a 180. Reversing first slows the existing flip.`,
  },
  {
    keys: `{cork} + spin + flip`,
    action: `Rodeo / misty`,
    extra: `The feet go over the head: a rodeo with {brake}, a misty with {tuck}. Tricks are judged from completed movement, not the key you held.`,
  },
  {
    keys: `{butter}`,
    action: `Arm nose / tail butter`,
    extra: `Hold {butter} to keep your own air angle and prepare a contact: nose by default; press it together with {brake} to select tail. A ski-end hit on snow loads the flex; {steerLeft}/{steerRight} drives one half turn, with a little extra drift from your incoming spin. A press slows you and lasts up to 1.5 seconds; release earlier to rebound. Wait 1 second after it ends, then press {butter} again. Too little impact gives no press; too much releases the press. Normal steering and air tricks remain available. Butter does not activate on rails or boxes. A loaded press held for at least 0.25 seconds while moving earns 150 points after landing, or 300 total for a butter 180. Repeats pay less.`,
  },
  {
    keys: `{pop}`,
    action: `Load / pop`,
    extra: `Hold to load, release to jump. Kickers also launch you automatically.`,
  },
  {
    keys: `{mute}`,
    action: `Mute grab in the air`,
    extra: `Hold while airborne. Release to open up for landing.`,
  },
  {
    keys: `{tail} / {japan}`,
    action: `Tail / Japan grab`,
    extra: `Hold a grab 0.25s to count it. Held 1s it adds 25% rotation points, each other grab 5%. Release to open up.`,
  },
  {
    keys: `ON A RAIL`,
    action: `{steerLeft}/{steerRight} slides · {pop} pops off`,
    extra: `Rails carry you forward. Rotation continues off the end.`,
  },
  {
    keys: `{skip}`,
    action: `Skip gondola ride`,
    extra: `Arrive at the summit, ready to ski.`,
  },
  {
    keys: `{chat}`,
    action: `Chat (multiplayer)`,
    extra: `Enter sends, Esc closes. Hold Tab to see everyone on the mountain.`,
  },
  {
    keys: `{restart}`,
    action: `Restart run`,
    extra: `Hold {restart} for 2 s to start the run again from the top.`,
  },
  {
    keys: `ESC / {pause}`,
    action: `Menu / pause`,
    extra: `Settings, controls and friends. Esc goes back one menu level.`,
  },
  {
    keys: `CONTROLLER`,
    action: `Left stick: turn · right stick: air roll`,
    extra: `{pad}`,
  },
  {
    keys: `REPLAY`,
    action: `SPACE plays · arrows seek · C camera`,
    extra: `Save a run from the results screen. Open it to export a video clip.`,
  },
];
function padHint(e, t) {
  let n = {
    butter: `butter`,
    pop: `pop`,
    cork: `rodeo/misty`,
    tuck: `tuck/front`,
    brake: `brake/back`,
    mute: `mute`,
    tail: `tail`,
    japan: `Japan`,
    restart: `hold to restart`,
    pause: `pause`,
  };
  return `${CONTROLS
    .filter((control) => n[control.id] && e.buttons[control.id].length)
    .map((item) => `${e.buttons[item.id].map((item) => buttonLabel(item, t)).join(`/`)}: ${n[item.id]}`)
    .join(` · `)}. ${t === `playstation` ? `PlayStation` : `Xbox`} buttons; change them in Settings → Controls.`;
}
function fillHelp(e, t, n, r = `xbox`) {
  return e.replace(/\{(\w+)\}/g, (e, i) => (i === `pad` ? padHint(t, r) : t.keys[i]?.[0] ? keyLabel(t.keys[i][0], n) : `—`));
}
function controlHelp(e, t, n = `xbox`) {
  let r = (r) => fillHelp(r, e, t, n);
  return CONTROL_HELP.map((item) => ({
    keys: r(item.keys),
    action: r(item.action),
    extra: r(item.extra),
  }));
}
var DEFAULT_VOLUMES = {
    music: 0.5,
    wind: 0.5,
    effects: 0.5,
  },
  SOUND_KEY = `cork7-sound`,
  MUSIC_KEY = `whiteout-music`,
  OLD_MUSIC_DEFAULT = 0.42,
  windGain = (e) => (e / DEFAULT_VOLUMES.wind) ** 2,
  squareGain = (e) => e * e,
  cleanVolume = (e, t) => Math.round(Math.min(1, Math.max(0, typeof e == `number` && Number.isFinite(e) ? e : t)) * 100) / 100;
function cleanVolumes(e) {
  let t = e && typeof e == `object` ? e : {};
  return {
    music: cleanVolume(t.music, DEFAULT_VOLUMES.music),
    wind: cleanVolume(t.wind, DEFAULT_VOLUMES.wind),
    effects: cleanVolume(t.effects, DEFAULT_VOLUMES.effects),
  };
}
function loadVolumes() {
  try {
    let item = localStorage.getItem(SOUND_KEY);
    if (item !== null) return cleanVolumes(JSON.parse(item));
    let data = JSON.parse(localStorage.getItem(MUSIC_KEY) ?? `null`),
      n = data && typeof data.volume == `number` && Number.isFinite(data.volume) ? Math.min(1, Math.max(0, data.volume)) : null;
    return cleanVolumes({
      ...DEFAULT_VOLUMES,
      music: n === null || Math.abs(n - OLD_MUSIC_DEFAULT) < 1e-6 ? DEFAULT_VOLUMES.music : Math.sqrt(n),
    });
  } catch {
    return {
      ...DEFAULT_VOLUMES,
    };
  }
}
function saveVolumes(e) {
  let volumes = cleanVolumes(e);
  try {
    localStorage.setItem(SOUND_KEY, JSON.stringify(volumes));
  } catch {}
  return volumes;
}
var ACTIVITY_TEXT = {
    lift: `ON THE GONDOLA`,
    replay: `WATCHING A REPLAY`,
    results: `BETWEEN RUNS`,
    pause: `PAUSED`,
    away: `AWAY`,
  },
  firstPart = (e) => e.split(` / `)[0];
function activityText(e, t, n, r) {
  return e === `pause` || e === `away`
    ? n
      ? `${firstPart(n)} (${ACTIVITY_TEXT[e]})`
      : ACTIVITY_TEXT[e]
    : e && e !== `ride`
      ? ACTIVITY_TEXT[e]
      : (t ?? (r > LIFT_DURATION ? `IDLE` : `AT THE LIFT`));
}
function comboRuns(list) {
  let t = 0,
    n = 0,
    r = [];
  for (let i = list.length - 1; i >= 0; i--) {
    let a = list[i];
    (a.event ? n++ < 12 : t++ < 60) && r.push(a);
  }
  return r.reverse();
}
function freshNotices(e, t, n = Date.now()) {
  let set = new Set();
  return t.filter((item) => {
    let i = n - (item.age ?? 0),
      a = null;
    for (let n of e)
      n.event ||
        set.has(n.key) ||
        n.name !== item.name ||
        n.text !== item.text ||
        n.quick !== item.quick ||
        Math.abs(n.at - i) > 2e4 ||
        ((!a || Math.abs(n.at - i) < Math.abs(a.at - i)) && (a = n));
    return (a && set.add(a.key), !a);
  });
}
var LIGHT_LOOK_KEY = `cork7-light-look`;
function cleanLightLook(e) {
  return e === `golden` ? `golden` : `crisp`;
}
function loadLightLook() {
  try {
    return cleanLightLook(localStorage.getItem(LIGHT_LOOK_KEY));
  } catch {
    return `crisp`;
  }
}
function saveLightLook(e) {
  try {
    e === `crisp` ? localStorage.removeItem(LIGHT_LOOK_KEY) : localStorage.setItem(LIGHT_LOOK_KEY, e);
  } catch {}
}
var LIGHT_LOOKS = {
    crisp: {
      sun: [-0.85, 0.32, 0.3],
      color: `#fff4e6`,
      intensity: 3.6,
      sky: {
        day: 1,
        twilight: 0,
      },
      glowTowardSun: !0,
      skyLight: `#7ea6dc`,
      bounce: `#dfe8f2`,
      ambient: 0.55,
      environment: 0.3,
      fog: `#c4d4e4`,
      matte: 0,
      clouds: 0.5,
    },
    golden: {
      sun: [0.25, 0.14, 0.96],
      color: `#ffbd7a`,
      intensity: 3,
      sky: {
        day: 0.8,
        twilight: 0.5,
      },
      glowTowardSun: !0,
      skyLight: `#7f9fcf`,
      bounce: `#efe2d2`,
      ambient: 0.45,
      environment: 0.25,
      fog: `#e6d6cc`,
      matte: 0.7,
      clouds: 0.9,
    },
  },
  STEP_BYTES = 6,
  HEADER_BYTES = 9,
  FLAG_FORWARD = 1,
  FLAG_BRAKE = 2,
  FLAG_JUMP = 4,
  FLAG_GRAB = 8,
  FLAG_CORK = 16,
  FLAG_RECOVERED = 32,
  FLAG_OVER = 64,
  FLAG_BUTTER = 128,
  EQUIPMENT_BOARD = 128,
  quantizeAxis = (steer) => Math.max(-1e3, Math.min(1e3, Math.round((Number.isFinite(steer) ? steer : 0) * 1e3)));
function decodeStep(e) {
  return {
    steer: quantizeAxis(e.steer) / 1e3,
    airRoll: quantizeAxis(e.airRoll ?? 0) / 1e3,
    forward: !!e.forward,
    brake: !!e.brake,
    jump: !!e.jump,
    grab: !!e.grab,
    cork: !!e.cork,
    over: !!e.over,
    butter: !!e.butter,
    grabStyle: e.grabStyle ?? 0,
    board: !!e.board,
  };
}
var InputLog = class {
  constructor() {
    ((this.data = new Uint8Array(HEADER_BYTES + 4096 * STEP_BYTES)), (this.steps = 0));
  }
  push(e, t = !1) {
    if (HEADER_BYTES + (this.steps + 1) * STEP_BYTES > this.data.length) {
      let data = new Uint8Array(this.data.length * 2);
      (data.set(this.data), (this.data = data));
    }
    let dataView = new DataView(this.data.buffer),
      r = HEADER_BYTES + this.steps * STEP_BYTES;
    (dataView.setInt16(r, quantizeAxis(e.steer), !0),
      dataView.setInt16(r + 2, quantizeAxis(e.airRoll ?? 0), !0),
      (this.data[r + 4] =
        (e.forward ? FLAG_FORWARD : 0) |
        (e.brake ? FLAG_BRAKE : 0) |
        (e.jump ? FLAG_JUMP : 0) |
        (e.grab ? FLAG_GRAB : 0) |
        (e.cork ? FLAG_CORK : 0) |
        (t ? FLAG_RECOVERED : 0) |
        (e.over ? FLAG_OVER : 0) |
        (e.butter ? FLAG_BUTTER : 0)),
      (this.data[r + 5] = (e.grabStyle ?? 0) | (e.board ? EQUIPMENT_BOARD : 0)),
      this.steps++);
  }
  encode(e = 39) {
    let t = this.data.slice(0, HEADER_BYTES + this.steps * STEP_BYTES),
      dataView = new DataView(t.buffer);
    return ((t[0] = 1), dataView.setUint32(1, e, !0), dataView.setUint32(5, this.steps, !0), t);
  }
};
async function gzipBase64(e) {
  let uint8Array = new Uint8Array(
      await new Response(
        new Blob([new Uint8Array(e.encode())]).stream().pipeThrough(new CompressionStream(`gzip`)),
      ).arrayBuffer(),
    ),
    n = ``;
  for (let j = 0; j < uint8Array.length; j += 32768) n += String.fromCharCode(...uint8Array.subarray(j, j + 32768));
  return btoa(n);
}
export {
  teamWinner as $,
  canInviteHere as $n,
  isDefaultBinds as $t,
  muteTimeLeft as A,
  CUP_NAME as An,
  nextRank as At,
  tickTrainSchedule as B,
  currentCupMap as Bn,
  CONTROLS as Bt,
  loadQuality as C,
  parseCupTop as Cn,
  QUEUE_ACCEPT_MS as Ct,
  isSoftwareRenderer as D,
  CUP_SIZES as Dn,
  deltaText as Dt,
  saveQuality as E,
  roomUrl as En,
  leftMatchText as Et,
  CUP_TEST_BEST_OPTIONS as F,
  isFinalRun as Fn,
  randomQueuePark as Ft,
  rendererName as G,
  cupRunList as Gn,
  buttonLabel as Gt,
  botGatePose as H,
  inCupRun as Hn,
  bindButton as Ht,
  CupSession as I,
  cupAdvancers as In,
  ratingChange as It,
  qualifiesForTrain as J,
  LatestByKey as Jn,
  plainKey as Jt,
  TRAIN_ENTRY as K,
  cupStandings as Kn,
  buttonName as Kt,
  cupTestBest as L,
  lineupDue as Ln,
  parseRating as Lt,
  FREE_CAMERA_MODES as M,
  CUP_MAPS as Mn,
  rankFor as Mt,
  CAMERA_MODES as N,
  DEFAULT_CUP_RUNS as Nn,
  rankedLabel as Nt,
  deviceClass as O,
  DEFAULT_CUP_PARK as On,
  isUnranked as Ot,
  CAMERA_MODE_NAMES as P,
  CUP_TIMES as Pn,
  rankName as Pt,
  advanceTeam as Q,
  savePartyRoom as Qn,
  controlLabel as Qt,
  setCupTestBest as R,
  lastCupMap as Rn,
  sameRank as Rt,
  loadFrameCap as S,
  parseCupConfig as Sn,
  RANKED_SIZES as St,
  saveFrameCap as T,
  cupUrl as Tn,
  TEAM_LEAVE_PENALTIES as Tt,
  FrameClock as U,
  currentCupRun as Un,
  bindKey as Ut,
  botOutfitFor as V,
  activeCupRiders as Vn,
  DEFAULT_BINDS as Vt,
  BotNet as W,
  runStandings as Wn,
  isBindableKey as Wt,
  liveSocketOrigin as X,
  INVITE_EXPIRE_MS as Xn,
  unbindKey as Xt,
  eventDateText as Y,
  parseRoomDuels as Yn,
  unbindButton as Yt,
  TEAM_SLOT_ORDER as Z,
  partyFollow as Zn,
  pressedBy as Zt,
  controlHelp as _,
  CUP_CODE as _n,
  DUEL_REPORT_MS as _t,
  loadLightLook as a,
  loadControls as an,
  PRESENCE_GONE_MS as ar,
  teamRunIndex as at,
  isHighQuality as b,
  DEFAULT_CUP as bn,
  LEAVE_PENALTIES as bt,
  freshNotices as c,
  rideKeyHeld as cn,
  LIVE_PARKS as cr,
  teamRunAccepted as ct,
  DEFAULT_VOLUMES as d,
  isGamepad as dn,
  HUB_PING_MS as dr,
  teamLead as dt,
  keyLabel as en,
  partyRoomKey as er,
  firstTeamDropRider as et,
  windGain as f,
  isTrustedEvent as fn,
  PING_MESSAGE as fr,
  teamCannotCatch as ft,
  cleanVolumes as g,
  mergeMountains as gn,
  tokenClaims as gr,
  DUEL_AFK_MS as gt,
  saveVolumes as h,
  freeRoom as hn,
  parseFriends as hr,
  DuelReferee as ht,
  LIGHT_LOOKS as i,
  cleanBinds as in,
  PRESENCE_AWAY_MS as ir,
  isOverflowRun as it,
  parseMute as j,
  CUP_RESULTS_MS as jn,
  isPlaced as jt,
  REPORT_REASONS as k,
  cupHeats as kn,
  leaveStrike as kt,
  firstPart as l,
  saveControls as ln,
  PRESENCE_STALE_MS as lr,
  slotName as lt,
  loadVolumes as m,
  fetchMountain as mn,
  isUuid as mr,
  splitNotice as mt,
  decodeStep as n,
  listensNow as nn,
  parseInvite as nr,
  isTeamRider as nt,
  saveLightLook as o,
  resetButtons as on,
  HUB_RETRY_MS as or,
  teamDropSlots as ot,
  squareGain as p,
  fetchMountains as pn,
  INVITE_SHOW_MS as pr,
  teamTotals as pt,
  countdownText as q,
  cupRuns as qn,
  defaultButtons as qt,
  gzipBase64 as r,
  padStyle as rn,
  savedPartyRoom as rr,
  isTeamSlot as rt,
  comboRuns as s,
  resetKeys as sn,
  FRIENDS_HUB_PATH as sr,
  newTeamState as st,
  teamSize as teamSize,
  teamDrops as teamDrops,
  allAtOnce as teamAllAtOnce,
  teamSlots as teamSlots,
  InputLog as t,
  defaultKeys as tn,
  partyAction as tr,
  teamDropRiders as tt,
  activityText as u,
  padStyleFor as un,
  HUB_CLOSE_CODES as ur,
  parseSlot as ut,
  fillHelp as v,
  CUP_SCORE_CAP as vn,
  duelRider as vt,
  saveAutoQuality as w,
  cupRoom as wn,
  RANKS as wt,
  cleanQuality as x,
  CUP_START_OPTIONS as xn,
  QUEUE_PARKS as xt,
  FrameStats as y,
  CUP_LIVE_MS as yn,
  parseDuelRecord as yt,
  trainTest as z,
  cupPosition as zn,
  rankStep as zt,
};
