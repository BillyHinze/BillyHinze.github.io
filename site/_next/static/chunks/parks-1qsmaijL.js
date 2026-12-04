import "./live-protocol-j28FoPiw.js?release=c447658da815";
import { a as PARK_SEASON, s as PARK_SEASON_ENDS, t as BEST_KEY } from "./season-BrQumfIM.js?release=c447658da815";
var CAMERA_RIG_LIMITS = {
    height: {
      min: 0.8,
      max: 3.2,
      step: 0.1,
    },
    angle: {
      min: -10,
      max: 50,
      step: 1,
    },
    distance: {
      min: 1.5,
      max: 8,
      step: 0.1,
    },
    fov: {
      min: 50,
      max: 100,
      step: 1,
    },
    stiffness: {
      min: 0,
      max: 100,
      step: 5,
    },
    slopeTilt: {
      min: 0,
      max: 100,
      step: 5,
    },
  },
  DEFAULT_CAMERA_RIG = {
    height: 1.3,
    angle: 0,
    distance: 4.3,
    firstPerson: !1,
    fov: 58,
    speedFov: !0,
    stiffness: 50,
    slopeTilt: 100,
    trickCam: !0,
  },
  CAMERA_RIG_KEY = `cork7-camera-rig`,
  stepValue = (e, { min, max, step }, i) =>
    Math.round(Math.min(max, Math.max(min, typeof e == `number` && Number.isFinite(e) ? e : i)) / step) * step;
function cleanCameraRig(e) {
  let t = e && typeof e == `object` ? e : {};
  return {
    height: +stepValue(t.height, CAMERA_RIG_LIMITS.height, DEFAULT_CAMERA_RIG.height).toFixed(1),
    angle: +stepValue(t.angle, CAMERA_RIG_LIMITS.angle, DEFAULT_CAMERA_RIG.angle).toFixed(0),
    distance: +stepValue(t.distance, CAMERA_RIG_LIMITS.distance, DEFAULT_CAMERA_RIG.distance).toFixed(1),
    firstPerson: t.firstPerson === !0,
    fov: +stepValue(t.fov, CAMERA_RIG_LIMITS.fov, DEFAULT_CAMERA_RIG.fov).toFixed(0),
    speedFov: typeof t.speedFov == `boolean` ? t.speedFov : DEFAULT_CAMERA_RIG.speedFov,
    stiffness: +stepValue(t.stiffness, CAMERA_RIG_LIMITS.stiffness, DEFAULT_CAMERA_RIG.stiffness).toFixed(0),
    slopeTilt: +stepValue(t.slopeTilt, CAMERA_RIG_LIMITS.slopeTilt, DEFAULT_CAMERA_RIG.slopeTilt).toFixed(0),
    trickCam: typeof t.trickCam == `boolean` ? t.trickCam : DEFAULT_CAMERA_RIG.trickCam,
  };
}
function loadCameraRig() {
  try {
    return cleanCameraRig(JSON.parse(localStorage.getItem(CAMERA_RIG_KEY) ?? `null`));
  } catch {
    return {
      ...DEFAULT_CAMERA_RIG,
    };
  }
}
function saveCameraRig(e) {
  let cameraRig = cleanCameraRig(e);
  try {
    localStorage.setItem(CAMERA_RIG_KEY, JSON.stringify(cameraRig));
  } catch {}
  return cameraRig;
}
var otherSide = (first) => (first === `host` ? `guest` : `host`),
  DUEL_TIMES = {
    intro: 7e3,
    present: 4500,
    count: 3e3,
    posted: 4500,
    winner: 7e3,
    startLimit: 15e3,
    runClock: 180,
    runLimit: 21e4,
    leaveGrace: 1e4,
    decideAfter: 12e3,
    silentShow: 3e3,
    stillLimit: 3e4,
    silentLimit: 45e3,
    waitLimit: 9e4,
  },
  QUIT_REASONS = [`left`, `gone`, `silent`, `stalled`],
  PARK_RUN_CLOCKS = {
    forestline: 240,
  };
function duelTimes(e = `apex`) {
  let runClock = PARK_RUN_CLOCKS[e] ?? DUEL_TIMES.runClock;
  return {
    runClock: runClock,
    runLimit: DUEL_TIMES.runLimit + (runClock - DUEL_TIMES.runClock) * 1e3,
  };
}
var dropsPerSide = (e, t) => (t && e === `forestline` ? 1 : 2),
  DUEL_PHASE_TIMES = {
    intro: DUEL_TIMES.intro,
    present: DUEL_TIMES.present,
    count: DUEL_TIMES.count,
    posted: DUEL_TIMES.posted,
    winner: DUEL_TIMES.winner,
  },
  duelPhaseActive = (e, t) => (e === `count` || (e === `present` && t <= DUEL_TIMES.count / 1e3) ? Math.max(1, Math.ceil(t)) : null);
function newDuelState(first = `host`, seq = 0) {
  return {
    seq: seq,
    phase: `waiting`,
    drop: 0,
    first: first,
    runs: {
      host: [, ,].fill(null),
      guest: [, ,].fill(null),
    },
    winner: null,
    walkover: !1,
  };
}
var dropNumber = (e) => Math.floor(e / 2) + 1,
  riderForDrop = (e, t) => (t % 2 == 0 ? e.first : otherSide(e.first)),
  runScoreValue = (e) => (typeof e == `number` ? e : 0),
  bestScore = (host) => Math.max(0, ...host.map(runScoreValue)),
  postedCount = (e) => e.filter((item) => item !== null).length;
function duelWinner(runs) {
  let t = (host) => host.map(runScoreValue).sort((a, b) => b - a),
    list = t(runs.host),
    r = t(runs.guest);
  for (let j = 0; j < Math.max(list.length, r.length); j++) {
    if ((list[j] ?? 0) > (r[j] ?? 0)) return `host`;
    if ((r[j] ?? 0) > (list[j] ?? 0)) return `guest`;
  }
  return `draw`;
}
function bestRunWinner(e) {
  let t = bestScore(e.host),
    n = bestScore(e.guest);
  return t === n
    ? null
    : t > n
      ? {
          role: `host`,
          by: t - n,
        }
      : {
          role: `guest`,
          by: n - t,
        };
}
var nextSeq = (e, t) => ({
  ...e,
  ...t,
  seq: e.seq + 1,
});
function startIntro(e) {
  return e.phase === `waiting`
    ? nextSeq(e, {
        phase: `intro`,
      })
    : e;
}
function advanceDuel(e, t = 4) {
  switch (e.phase) {
    case `intro`:
      return nextSeq(e, {
        phase: `present`,
        drop: 0,
      });
    case `present`:
    case `count`:
      return nextSeq(e, {
        phase: `run`,
      });
    case `posted`:
      return e.drop + 1 < t
        ? nextSeq(e, {
            phase: `present`,
            drop: e.drop + 1,
          })
        : nextSeq(e, {
            phase: `winner`,
            winner: duelWinner(e.runs),
          });
    case `winner`:
      return nextSeq(e, {
        phase: `over`,
      });
    default:
      return e;
  }
}
function isStaleDrop(e, t, n, r) {
  return n !== e.drop || riderForDrop(e, n) !== t || (e.phase !== `run` && e.phase !== `count` && e.phase !== `present`)
    ? e
    : nextSeq(e, {
        phase: `posted`,
        runs: {
          ...e.runs,
          [t]: e.runs[t].map((item, index) => (index === dropNumber(n) - 1 ? r : item)),
        },
      });
}
function declareWinner(e, first) {
  return e.phase === `winner` || e.phase === `over`
    ? e
    : nextSeq(e, {
        phase: `winner`,
        winner: otherSide(first),
        walkover: !0,
      });
}
function rematchState(e) {
  return {
    ...newDuelState(otherSide(e.first), e.seq + 1),
    phase: `intro`,
  };
}
var cleanScore = (e) => (typeof e == `number` ? Math.max(0, Math.round(e)) : e === `dns` ? -2 : e === `dnf` ? -3 : -1),
  scoreLabel = (e) => (e >= 0 ? e : e === -2 ? `dns` : e === -3 ? `dnf` : null),
  INVITE_OPS = [
    `invite`,
    `accept`,
    `decline`,
    `cancel`,
    `start`,
    `hello`,
    `state`,
    `result`,
    `rematch`,
    `bye`,
    `camera`,
    `move`,
  ],
  DUEL_PARKS = [`apex`, `bigair`, `forestline`, `halfpipe`],
  INVITE_PARKS = [`apex`, `bigair`],
  INVITE_TIMEOUT_MS = 6e4,
  isDuelPark = (park) => DUEL_PARKS.includes(park),
  duelParkOr = (park) => (isDuelPark(park) ? park : `apex`),
  DUEL_PHASES = [`waiting`, `intro`, `present`, `count`, `run`, `posted`, `winner`, `over`],
  CODE_PATTERN = /^[a-z0-9]{8}$/,
  duelRoom = (e, t = `apex`) => (t === `apex` ? `duel-${e}` : `duel-${t}-${e}`);
function parseDuelRoom(e) {
  let t = /^duel-(?:(bigair|forestline|halfpipe)-)?([a-z0-9]{8})$/.exec(e);
  return t
    ? {
        code: t[2],
        park: t[1] ?? `apex`,
      }
    : null;
}
var isDuelRoom = (e) => parseDuelRoom(e) !== null,
  teamRoom = (e, t = `apex`) => (t === `apex` ? `team-${e}` : `team-${t}-${e}`);
function newCode(e = Math.random) {
  let t = ``;
  for (let j = 0; j < 8; j++) t += `0123456789abcdefghijklmnopqrstuvwxyz`[Math.floor(e() * 36)];
  return t;
}
var MAX_PHASE_MS = 36e5,
  phaseKey = (e) =>
    [e.code, e.quiet, e.up, e.off, e.tries, +!!e.hidden, e.froze]
      .map((item) => Math.max(0, Math.min(MAX_PHASE_MS, Math.round(item))))
      .join(`.`),
  isIntInRange = (e, t, n) => typeof e == `number` && Number.isInteger(e) && e >= t && e <= n,
  MAX_RUN_SCORE = 2e6;
function parseDuelMessage(e) {
  if (!e || typeof e != `object` || Array.isArray(e)) return null;
  let t = e,
    n = t.op;
  if (typeof n != `string` || !INVITE_OPS.includes(n)) return null;
  let r = {
    op: n,
  };
  if (t.to !== void 0) {
    if (!isIntInRange(t.to, 1, 255)) return null;
    r.to = t.to;
  }
  if (n === `invite` || n === `accept` || n === `decline` || n === `cancel` || n === `start`) {
    if (typeof t.code != `string` || !CODE_PATTERN.test(t.code)) return null;
    if (((r.code = t.code), n === `invite`)) {
      if (!INVITE_PARKS.includes(t.park)) return null;
      r.park = t.park;
    }
    if ((n === `accept` || n === `decline` || n === `start`) && r.to === void 0) return null;
  }
  if ((n === `hello` && (r.host = t.host === !0), n === `rematch` && t.park !== void 0)) {
    if (!isDuelPark(t.park)) return null;
    r.park = t.park;
  }
  if (n === `move`) {
    if (typeof t.code != `string` || !CODE_PATTERN.test(t.code) || !isDuelPark(t.park)) return null;
    ((r.code = t.code), (r.park = t.park));
  }
  if (t.v !== void 0) {
    if (!isIntInRange(t.v, 1, 99)) return null;
    r.v = t.v;
  }
  if (n === `state`) {
    if (
      !isIntInRange(t.seq, 0, 1e6) ||
      !DUEL_PHASES.includes(t.phase) ||
      !isIntInRange(t.drop, 0, 3) ||
      (t.first !== `h` && t.first !== `g`) ||
      !Array.isArray(t.runs) ||
      (t.runs.length !== 4 && t.runs.length !== 8) ||
      !t.runs.every((run) => isIntInRange(run, -3, MAX_RUN_SCORE)) ||
      (t.win !== `` && t.win !== `h` && t.win !== `g` && t.win !== `d`) ||
      !isIntInRange(t.left, -1, 6e5)
    )
      return null;
    Object.assign(r, {
      seq: t.seq,
      phase: t.phase,
      drop: t.drop,
      first: t.first,
      runs: [...t.runs],
      pending: Array.isArray(t.pending) ? t.pending.filter((item) => isIntInRange(item, 0, 3)) : [],
      win: t.win,
      wo: t.wo === !0,
      left: t.left,
    });
  }
  if (n === `result`) {
    if (!isIntInRange(t.drop, 0, 3) || !isIntInRange(t.score, -3, MAX_RUN_SCORE) || t.score === -1) return null;
    ((r.drop = t.drop), (r.score = t.score));
  }
  if (n === `camera`) {
    if (!t.camera || typeof t.camera != `object` || Array.isArray(t.camera)) return null;
    r.camera = cleanCameraRig(t.camera);
  }
  return r;
}
function parseDuelSnapshot(e) {
  let duelMessage = parseDuelMessage(e),
    n = e;
  return !duelMessage || !n || !isIntInRange(n.id, 1, 255) || typeof n.name != `string`
    ? null
    : {
        ...duelMessage,
        id: n.id,
        name: n.name.slice(0, 40),
      };
}
var APEX_SEASON = `apex-2026-10-18`,
  APEX_SEASON_ENDS = PARK_SEASON_ENDS,
  APEX_LAST_SEASON = `apex-2026-10`,
  APEX_BETA_SEASON = `apex-2026-09`,
  APEX_BETA_LABEL = `APEX BETA`,
  BIG_AIR_SEASON = `bigair-2026-10-18`,
  BIG_AIR_SEASON_ENDS = PARK_SEASON_ENDS,
  BIG_AIR_LAST_SEASON = `bigair-2026-10`,
  FOREST_LINE_SEASON = `forestline-2026-10-18`,
  FOREST_LINE_SEASON_ENDS = PARK_SEASON_ENDS,
  HALFPIPE_SEASON = `halfpipe-2026-10-18`,
  HALFPIPE_SEASON_ENDS = PARK_SEASON_ENDS,
  PARKS = {
    nordryggen: {
      id: `nordryggen`,
      name: `THE YARD`,
      subtitle: `Nordryggen · Open Session`,
      course: `nordryggen-v1`,
      length: `3.96 KM`,
      features: `15 JUMPS · 5 RAIL ZONES`,
      description: `Find your line. Make it your own.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `nordryggen`,
      season: PARK_SEASON,
      shortestRunMs: 6e4,
      topSpeedKmh: 160,
      start: 0,
    },
    apex: {
      id: `apex`,
      name: `APEX`,
      subtitle: `Pro Grounds`,
      course: `apex-v1`,
      length: `1.6 KM`,
      features: `4 KICKERS · 2 RAIL ZONES`,
      description: `Big lines. Precision landings.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `apex`,
      season: APEX_SEASON,
      shortestRunMs: 3e4,
      topSpeedKmh: 160,
      start: 35,
    },
    shirakumo: {
      id: `shirakumo`,
      name: `SHIRAKUMO`,
      subtitle: `Powder Basin`,
      course: `shirakumo-v8`,
      length: `3.2 KM`,
      features: `DEEP POWDER · NATURAL DROPS`,
      description: `From the white room to the snow ghosts.`,
      multiplayer: !0,
      leaderboard: !1,
      room: `shirakumo`,
      season: `shirakumo-local`,
      shortestRunMs: 9e4,
      topSpeedKmh: 160,
      start: -10,
    },
    bigair: {
      id: `bigair`,
      name: `BIG AIR`,
      subtitle: `Extreme Grounds`,
      course: `bigair-v7`,
      length: `0.73 KM`,
      features: `1 MEGA KICKER · FOREST DROP`,
      description: `Drop fast. Go big. Ride it out.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `bigair`,
      season: BIG_AIR_SEASON,
      shortestRunMs: 15e3,
      topSpeedKmh: 190,
      start: 27,
    },
    forestline: {
      id: `forestline`,
      name: `FOREST LINE`,
      subtitle: `Woodland Rail Park`,
      course: `forestline-v2`,
      length: `3.84 KM`,
      features: `15 JUMPS · 8 RAIL ZONES`,
      description: `Natural shelves. Long steel. Find your flow.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `forestline`,
      season: FOREST_LINE_SEASON,
      shortestRunMs: 9e4,
      topSpeedKmh: 160,
      start: 20,
    },
    ridgeline: {
      id: `ridgeline`,
      name: `RIDGELINE`,
      subtitle: `Steez Town · New layout`,
      course: `ridgeline-v1`,
      length: `1.6 KM`,
      features: `4 KICKERS · 2 STEP-UPS · HIP · 10 RAIL LINES`,
      description: `Rails on every block. Pick your line through town. Send the big one.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `ridgeline`,
      season: `ridgeline-2026-11-v2`,
      shortestRunMs: 3e4,
      topSpeedKmh: 160,
      start: 35,
    },
    halfpipe: {
      id: `halfpipe`,
      name: `ASPEN PIPE`,
      subtitle: `Forest Superpipe`,
      course: `halfpipe-v9`,
      length: `0.8 KM`,
      features: `600 M SUPERPIPE · T-BAR`,
      description: `Find the rhythm. Rise above the trees.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `halfpipe`,
      season: HALFPIPE_SEASON,
      shortestRunMs: 15e3,
      topSpeedKmh: 160,
      start: 14,
    },
    northpole: {
      id: `northpole`,
      name: `NORTH POLE`,
      subtitle: `Christmas Mega Line`,
      course: `northpole-v1`,
      length: `2.7 KM`,
      features: `5 MEGA KICKERS · STEP-UP · HIP`,
      description: `Full speed. Huge sends. Lights all the way down.`,
      multiplayer: !0,
      leaderboard: !0,
      room: `northpole`,
      season: `northpole-2026-12`,
      shortestRunMs: 45e3,
      topSpeedKmh: 190,
      start: 35,
    },
  },
  parkId = (e) =>
    e === `northpole`
      ? `northpole`
      : e === `ridgeline`
      ? `ridgeline`
      : e === `halfpipe`
        ? `halfpipe`
        : e === `forestline`
          ? `forestline`
          : e === `bigair`
            ? `bigair`
            : e === `shirakumo`
              ? `shirakumo`
              : e === `apex`
                ? `apex`
                : `nordryggen`,
  parkForCourse = (e) =>
    e === `northpole-v1`
      ? `northpole`
      : e === `ridgeline-v1`
      ? `ridgeline`
      : e === `halfpipe-v9`
        ? `halfpipe`
        : e === `forestline-v2` || e === `forestline-v1`
          ? `forestline`
          : e === `bigair-v7`
            ? `bigair`
            : e === `shirakumo-v8`
              ? `shirakumo`
              : e === `nordryggen-v1`
                ? `nordryggen`
                : e === `apex-v1` || e === `flowline-v12`
                  ? `apex`
                  : null,
  parkLabel = (e) => {
    let t = parkForCourse(e);
    return t ? PARKS[t].name : `UNKNOWN PARK`;
  },
  recordKey = (e) =>
    e === `nordryggen`
      ? BEST_KEY
      : e === `apex`
        ? `${PARKS.apex.course}:whiteout-best:${APEX_SEASON}`
        : e === `bigair` || e === `forestline` || e === `halfpipe`
          ? `${PARKS[e].course}:whiteout-best:${PARKS[e].season}`
          : `${PARKS[e].course}:${BEST_KEY}`;
function parkUrl(park, t = `solo`, n, r, i = !1) {
  let a = new URLSearchParams({
    park: park,
    mode: PARKS[park].multiplayer ? t : `solo`,
  });
  return (
    n && a.set(`replay`, n),
    t === `live` && PARKS[park].multiplayer && i
      ? a.set(`party`, `1`)
      : r && r > 1 && t === `live` && PARKS[park].multiplayer && a.set(`room`, String(r)),
    `/?${a}`
  );
}
function spentRoute(e) {
  let urlSearchParams = new URLSearchParams(e);
  for (let item of [
    `park`,
    `mode`,
    `replay`,
    `choose`,
    `duel`,
    `vs`,
    `host`,
    `test`,
    `bot`,
    `botride`,
    `size`,
    `watch`,
    `room`,
    `party`,
    `ranked`,
    `search`,
    ...TEAM_PARAMS,
  ])
    urlSearchParams.delete(item);
  let n = urlSearchParams.toString();
  return n ? `?${n}` : ``;
}
function readParkRoute(e) {
  let urlSearchParams = new URLSearchParams(e);
  urlSearchParams.get(`cup`) === `test` && !urlSearchParams.has(`park`) && (urlSearchParams.set(`park`, `apex`), urlSearchParams.set(`mode`, `live`), urlSearchParams.set(`test`, `cup`));
  let id = parkId(urlSearchParams.get(`park`));
  return {
    id: id,
    mode: urlSearchParams.get(`mode`) === `live` && PARKS[id].multiplayer ? `live` : `solo`,
    start: urlSearchParams.has(`park`),
    replay: urlSearchParams.get(`replay`),
    choose: urlSearchParams.get(`choose`) === `live` ? `live` : urlSearchParams.has(`choose`) ? `solo` : null,
    duel: duelLink(urlSearchParams, id),
    team: teamLink(urlSearchParams, id),
    watch: watchLink(urlSearchParams, id),
    cup: cupLink(urlSearchParams, id),
    test: urlSearchParams.get(`test`) === `room` ? `room` : urlSearchParams.get(`test`) === `cup` && TRAIN_PARKS.includes(id) ? `train` : null,
    bot: urlSearchParams.get(`bot`) === `pro` || urlSearchParams.get(`bot`) === `easy` ? urlSearchParams.get(`bot`) : null,
    botBoard: urlSearchParams.get(`botride`) === `board`,
    queue: !urlSearchParams.has(`park`) && (urlSearchParams.get(`ranked`) === `1` || (urlSearchParams.get(`ranked`) === `test` && urlSearchParams.get(`search`) === `1`)),
    rankedTest: (!urlSearchParams.has(`park`) || urlSearchParams.get(`team`) === `test`) && urlSearchParams.get(`ranked`) === `test`,
    queueSize: [`2v2`, `3v3`, `4v4`].includes(urlSearchParams.get(`size`)) ? urlSearchParams.get(`size`) : `1v1`,
    room: roomNumber(urlSearchParams, id),
    party: partyLink(urlSearchParams, id),
  };
}
function partyLink(urlSearchParams, id) {
  return (
    urlSearchParams.get(`party`) === `1` &&
    urlSearchParams.get(`mode`) === `live` &&
    PARKS[id].multiplayer &&
    !urlSearchParams.has(`duel`) &&
    !urlSearchParams.has(`watch`) &&
    !urlSearchParams.has(`cup`)
  );
}
function roomNumber(urlSearchParams, id) {
  let number = Number(urlSearchParams.get(`room`));
  return urlSearchParams.get(`mode`) === `live` && PARKS[id].multiplayer && Number.isInteger(number) && number >= 2 && number <= 30 ? number : null;
}
function duelLink(urlSearchParams, id) {
  let code = urlSearchParams.get(`duel`);
  if (!DUEL_PARKS.includes(id) || urlSearchParams.get(`mode`) !== `live` || !code || !(code === `test` || /^[a-z0-9]{8}$/.test(code))) return null;
  let ranked = urlSearchParams.get(`ranked`) === `1`;
  return {
    code: code,
    vs: (urlSearchParams.get(`vs`) ?? ``).slice(0, 40) || (code === `test` ? `SNOWBOT` : ranked ? `` : `RIDER`),
    host: urlSearchParams.get(`host`) !== `0`,
    ranked: ranked,
  };
}
function cupLink(urlSearchParams, id) {
  let code = urlSearchParams.get(`cup`);
  return code && /^[a-z0-9]{8}$/.test(code) && urlSearchParams.get(`mode`) === `live` && !urlSearchParams.has(`duel`) && TRAIN_PARKS.includes(id)
    ? {
        code: code,
        watch: urlSearchParams.get(`cupwatch`) === `1`,
      }
    : null;
}
function watchLink(urlSearchParams, id) {
  let get = urlSearchParams.get(`watch`);
  return DUEL_PARKS.includes(id) && urlSearchParams.get(`mode`) === `live` && !urlSearchParams.has(`duel`) && !urlSearchParams.has(`team`) && get && /^[a-z0-9]{8}$/.test(get)
    ? get
    : null;
}
// Team links carry one name per slot: l1..l4 / r1..r4 (2v2 uses l1,l2,r1,r2).
var TEAM_PARAMS = [`team`, `slot`, `l1`, `l2`, `r1`, `r2`, `l3`, `r3`, `l4`, `r4`],
  TEAM_SLOTS = [`L1`, `L2`, `R1`, `R2`, `L3`, `R3`, `L4`, `R4`],
  teamLinkSize = (urlSearchParams) => (urlSearchParams.has(`l4`) || urlSearchParams.has(`r4`) ? 4 : urlSearchParams.has(`l3`) || urlSearchParams.has(`r3`) ? 3 : 2);
function teamLink(urlSearchParams, id) {
  let code = urlSearchParams.get(`team`);
  if (
    !DUEL_PARKS.includes(id) ||
    (urlSearchParams.get(`ranked`) === `1` && id !== `apex`) ||
    urlSearchParams.get(`mode`) !== `live` ||
    urlSearchParams.has(`duel`) ||
    !code ||
    !(code === `test` || /^[a-z0-9]{8}$/.test(code))
  )
    return null;
  let size = teamLinkSize(urlSearchParams),
    slots = TEAM_SLOTS.filter((teamSlot) => Number(teamSlot.slice(1)) <= size),
    slot = slots.find((slot) => slot === urlSearchParams.get(`slot`)) ?? `L1`,
    i = (slot) => (urlSearchParams.get(slot.toLowerCase()) ?? ``).slice(0, 40) || `RIDER`,
    all = urlSearchParams.get(`t`) === `3`,
    a = !all && size === 2 && (urlSearchParams.get(`t`) === `2` || (code === `test` && urlSearchParams.get(`t`) !== `1`));
  return {
    code: code,
    slot: slot,
    names: Object.fromEntries(slots.map((slot) => [slot, i(slot)])),
    ranked: urlSearchParams.get(`ranked`) === `1`,
    together: a,
    all,
  };
}
function teamUrl(team, slot, n, r = !1, i = `apex`, a = !1, all = !1) {
  return `/?${new URLSearchParams({
    park: i,
    mode: `live`,
    team: team,
    slot: slot,
    l1: n.L1,
    l2: n.L2,
    r1: n.R1,
    r2: n.R2,
    ...(typeof n.L3 == `string` ? { l3: n.L3, r3: n.R3 } : {}),
    ...(typeof n.L4 == `string` ? { l4: n.L4, r4: n.R4 } : {}),
    ...(r
      ? {
          ranked: `1`,
        }
      : {}),
    ...(all
      ? {
          t: `3`,
        }
      : a
        ? {
            t: `2`,
          }
        : {}),
  })}`;
}
var TRAIN_PARKS = [`apex`, `forestline`, `halfpipe`, `bigair`],
  trainUrl = (park) =>
    `/?${new URLSearchParams({
      park: park,
      mode: `live`,
      test: `cup`,
    })}`,
  watchUrl = (watch, park = `apex`) =>
    `/?${new URLSearchParams({
      park: park,
      mode: `live`,
      watch: watch,
    })}`;
function duelUrl(duel, t, n, r, i = `apex`, a = !1) {
  let urlSearchParams = new URLSearchParams({
    park: i,
    mode: `live`,
    duel: duel,
    vs: t,
    host: n ? `1` : `0`,
  });
  return (r && urlSearchParams.set(`bot`, r), a && urlSearchParams.set(`ranked`, `1`), `/?${urlSearchParams}`);
}
export {
  isStaleDrop as A,
  APEX_BETA_LABEL as APEX_BETA_LABEL,
  APEX_BETA_SEASON as APEX_BETA_SEASON,
  APEX_LAST_SEASON as APEX_LAST_SEASON,
  APEX_SEASON as APEX_SEASON,
  APEX_SEASON_ENDS as APEX_SEASON_ENDS,
  BIG_AIR_LAST_SEASON as BIG_AIR_LAST_SEASON,
  BIG_AIR_SEASON as BIG_AIR_SEASON,
  BIG_AIR_SEASON_ENDS as BIG_AIR_SEASON_ENDS,
  dropNumber as C,
  cleanScore as D,
  bestRunWinner as E,
  CAMERA_RIG_LIMITS as F,
  FOREST_LINE_SEASON as FOREST_LINE_SEASON,
  FOREST_LINE_SEASON_ENDS as FOREST_LINE_SEASON_ENDS,
  HALFPIPE_SEASON as HALFPIPE_SEASON,
  HALFPIPE_SEASON_ENDS as HALFPIPE_SEASON_ENDS,
  DEFAULT_CAMERA_RIG as I,
  cleanCameraRig as L,
  postedCount as M,
  runScoreValue as N,
  newDuelState as O,
  declareWinner as P,
  PARKS as PARKS,
  loadCameraRig as R,
  riderForDrop as S,
  dropsPerSide as T,
  startIntro as _,
  duelParkOr as a,
  duelPhaseActive as b,
  isDuelPark as c,
  parseDuelSnapshot as d,
  duelUrl as duelUrl,
  teamRoom as f,
  advanceDuel as g,
  DUEL_PHASE_TIMES as h,
  parseDuelMessage as i,
  rematchState as j,
  otherSide as k,
  isDuelRoom as l,
  DUEL_TIMES as m,
  INVITE_TIMEOUT_MS as n,
  duelRoom as o,
  QUIT_REASONS as p,
  parkForCourse as parkForCourse,
  parkId as parkId,
  parkLabel as parkLabel,
  parkUrl as parkUrl,
  INVITE_PARKS as r,
  readParkRoute as readParkRoute,
  recordKey as recordKey,
  phaseKey as s,
  spentRoute as spentRoute,
  DUEL_PARKS as t,
  teamUrl as teamUrl,
  trainUrl as trainUrl,
  newCode as u,
  bestScore as v,
  duelTimes as w,
  watchUrl as watchUrl,
  duelWinner as x,
  scoreLabel as y,
  saveCameraRig as z,
};
