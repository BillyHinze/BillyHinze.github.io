import { n as __export } from "./rolldown-runtime-C60lm6uB.js?release=955bb4277905";
import { PARKS as PARKS, readParkRoute as readParkRoute } from "./parks-1qsmaijL.js?release=955bb4277905";
import {
  Bt as quaternionSlerp,
  Et as PressBounce,
  Ft as DeterministicMath,
  It as quaternionFromAxisAngle,
  Lt as quaternionFromEuler,
  Rt as rotateTowards,
  Tt as BOUNCE_STIFFNESS,
  kt as bounceCompression,
  wt as SettleSpring,
  zt as quaternionAngle,
} from "./rider-outfit-BI9AmbRj.js?release=955bb4277905";
import { An as powderLanding, Ht as Object3D, Tn as Vector3, Xt as Quaternion, jt as Matrix4 } from "./replay-Bo7bmJ9f.js?release=955bb4277905";
const isRidgeline = new URLSearchParams(window.location?.search ?? ``).get("park") === "ridgeline";
// NORTH POLE (Christmas mega line): an Apex-family course with its own
// mountain profile, line and jumps. Existing parks are unchanged.
const isNorthPole = new URLSearchParams(window.location?.search ?? ``).get("park") === "northpole";
// [distance down the course (m), slope (drop per metre)]. The first seven
// rows (start hut, entry, anchor at 155 m) match Apex exactly.
const NORTH_POLE_GRADES = [
  [0, 0.1], [35, 0.24], [47, 0], [65, 0], [85, 0.34], [130, 0.34], [155, 0.07],
  // Candy Cane Chute: the steepest pitch on the mountain
  [185, 0.48], [330, 0.5], [370, 0.3],
  // Reindeer Run kicker (560) sits on a steady 0.3 grade
  [760, 0.3], [790, 0.5], [860, 0.5], [890, 0.3],
  // Sleigh Bells (1000) + Chimney step-up
  [1235, 0.3], [1265, 0.56], [1340, 0.56], [1352, 0.3],
  // Northern Lights (1440) + Present Drop hip
  [1680, 0.3], [1710, 0.6], [1795, 0.6], [1810, 0.3],
  // Mistletoe (1900)
  [2130, 0.3], [2160, 0.5], [2210, 0.5], [2240, 0.3],
  // Santa's Send (2330): the longest flight on the mountain, then the village
  [2540, 0.3], [2580, 0.12], [2640, 0.06], [2680, 0.035], [2700, 0.025],
];
// Wide sweeping S-turns, straight enough through every kicker approach.
const northPoleCenter = (e) => 18 * DeterministicMath.sin(e * 0.0042) + 5 * DeterministicMath.sin(e * 0.0105);
var launch = readParkRoute(window.location?.search ?? ``),
  PARK = PARKS[launch.id],
  isApexFamily = PARK.id === `apex` || isRidgeline || isNorthPole,
  isForestLine = PARK.id === `forestline`,
  isHalfpipe = PARK.id === `halfpipe`,
  hasSurfaceLift = PARK.id === `bigair` || isForestLine || isHalfpipe,
  isBigAir = PARK.id === `bigair`,
  isShirakumo = PARK.id === `shirakumo`,
  ALLOW_TEST_MATCHES = false,
  duelLink = launch.duel && (launch.duel.code !== `test` || ALLOW_TEST_MATCHES) ? launch.duel : null,
  teamLink = !duelLink && launch.team && (launch.team.code !== `test` || ALLOW_TEST_MATCHES) ? launch.team : null,
  watchLink = duelLink || teamLink ? null : launch.watch,
  isTestMatch = (duelLink?.code === `test` || teamLink?.code === `test` || (launch.test === `room` && launch.mode === `live`)) && ALLOW_TEST_MATCHES,
  isTrainLive = launch.test === `train` && launch.mode === `live` && !duelLink && ALLOW_TEST_MATCHES,
  cupLink = launch.cup && !duelLink && !watchLink && !isTrainLive ? launch.cup : null,
  countsForLeaderboard = !ALLOW_TEST_MATCHES && PARK.leaderboard && !cupLink,
  emptyRunScore = () => ({
    tricks: 0,
    grabs: 0,
    rails: 0,
    landings: 0,
  }),
  SCORE_CAP = 1e7,
  SWITCH_MULTIPLIER = 1.25,
  INVERT_BONUS = 0.15,
  STOMP_LINE_SHARE = 0.15,
  SKETCHY_PENALTY = 0.5,
  sketchyFactor = (e) => 1 - SKETCHY_PENALTY * DeterministicMath.min(1, DeterministicMath.max(0, e)),
  REPEAT_DECAY = [1, 0.75, 0.55, 0.4],
  repeatFactor = (repeat) => REPEAT_DECAY[DeterministicMath.min(repeat, REPEAT_DECAY.length - 1)],
  butterRepeatFactor = (repeat) => (repeat < 4 ? repeatFactor(repeat) : 0),
  lineMultiplier = (e) => 1 + 0.25 * DeterministicMath.max(0, e - 1),
  FLIP_POINTS = 500 * 3;
function butterEntryPoints(age, load, n, speed) {
  return age + 1e-9 < 0.25 || load <= 0.12 || speed < 3 ? 0 : n > 2 * DeterministicMath.PI - 0.12 ? 600 : n > DeterministicMath.PI - 0.12 ? 300 : 150;
}
var GRAB_HOLD_MIN = 0.25,
  GRAB_HOLD_BONUS = 0.25,
  GRAB_DISTINCT_BONUS = 0.05,
  grabMultiplier = (e, longest = 1) => {
    let n = DeterministicMath.min(3, DeterministicMath.max(0, e));
    return n ? 1 + GRAB_HOLD_BONUS * DeterministicMath.min(1, DeterministicMath.max(0, longest) / 1) + GRAB_DISTINCT_BONUS * (n - 1) : 1;
  },
  flipPoints = (turns) => DeterministicMath.round(FLIP_POINTS * DeterministicMath.pow(DeterministicMath.max(0, turns), 2));
function scoreFactors(e) {
  let t = (e) => `×${Number(e.toFixed(2))}`;
  return [
    e.turns > 0 ? `${e.turns} ${e.turns === 1 ? `TURN` : `TURNS`}` : ``,
    e.grabs
      ? `${e.grabs} ${e.grabs === 1 ? `GRAB` : `GRABS`} ${e.turns > 0 ? t(e.grabMultiplier) : `+${e.grabs * 300}`}`
      : ``,
    e.flips ? `INVERTED ${t(1 + INVERT_BONUS * e.flips)}` : ``,
    e.switchStance ? `SWITCH ${t(SWITCH_MULTIPLIER)}` : ``,
    e.lineMultiplier > 1 ? `LINE ${t(e.lineMultiplier)}` : ``,
    e.landing !== void 0 && e.landing < 1 ? `SIDEWAYS ${t(e.landing)}` : ``,
  ].filter(Boolean);
}
function rotationJudge(e) {
  let flips = e.offAxis ? DeterministicMath.min(e.inversions, DeterministicMath.max(1, DeterministicMath.floor(e.rotations / 450))) : e.inversions,
    turns = e.rotations / 360 + (e.offAxis ? 0 : e.inversions),
    rotation = DeterministicMath.round(flipPoints(turns) * (1 + INVERT_BONUS * flips) * (e.switchStance ? SWITCH_MULTIPLIER : 1)),
    i = e.airTime * 135 + e.maxAir * 36;
  return {
    turns: turns,
    flips: flips,
    rotation: rotation,
    amplitude: i,
    total: DeterministicMath.round(rotation + i),
  };
}
var grabPoints = (time, t = 0, rotation = 0, r = 1, i = 1) => {
    let o = DeterministicMath.min(3, DeterministicMath.max(0, t));
    return DeterministicMath.round(time * 840 + (o * 300 + rotation * (grabMultiplier(o, i) - 1)) * r);
  },
  railPoints = (railTime, railSwaps) => DeterministicMath.round(railTime * 750) + railSwaps * 450,
  SCORE_PARTS = [
    {
      key: `tricks`,
      label: `Tricks & airtime`,
      detail: `Rotations, switch, inverts, airtime and butters`,
    },
    {
      key: `grabs`,
      label: `Grabs & variety`,
      detail: `Hold points + different-grab bonuses`,
    },
    {
      key: `rails`,
      label: `Rails & slides`,
      detail: `Bar time, swaps and hops, banked when the line lands`,
    },
    {
      key: `landings`,
      label: `Stomped landings`,
      detail: `450 plus ${STOMP_LINE_SHARE * 100} % of the line for every stomped landing`,
    },
  ];
function scoreReveal(e, t) {
  let rows = SCORE_PARTS.map((scorePart, index) => {
    let i = DeterministicMath.max(0, DeterministicMath.min(1, (t - 0.25 - index * 0.58) / 0.52));
    return DeterministicMath.round(e[scorePart.key] * (1 - DeterministicMath.pow(1 - i, 3)));
  });
  return {
    rows: rows,
    total: rows.reduce((total, item) => total + item, 0),
    done: t >= 2.55,
  };
}
var PIPE_WALL_ANGLE = (88 * DeterministicMath.PI) / 180,
  PIPE_RADIUS = 10.5 / (1 - DeterministicMath.cos(PIPE_WALL_ANGLE)),
  PIPE_FLAT_HALF = 17 - PIPE_RADIUS * DeterministicMath.sin(PIPE_WALL_ANGLE),
  PIPE_COPING_X = PIPE_FLAT_HALF + PIPE_RADIUS * DeterministicMath.sin(PIPE_WALL_ANGLE),
  PIPE_WALL_HEIGHT = PIPE_RADIUS * (1 - DeterministicMath.cos(PIPE_WALL_ANGLE)),
  PIPE_LIMITS = {
    snowWalls: !1,
    maxSpeed: 43,
  },
  clampPipe = (e, t = 0, n = 1) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  pipeSmoothstep = (e) => {
    let t = clampPipe(e);
    return t * t * (3 - 2 * t);
  },
  halfpipeCenter = (e) => 0,
  halfpipeCourseTangent = (e) => 0,
  halfpipeLineDistance = (e, t) => DeterministicMath.abs(e),
  halfpipeBranchOffset = (e, t) => 0,
  HALFPIPE_BRANCHES = [],
  _baseHeightList = [
    [0, 0],
    [8, 0],
    [24, 0.4],
    [54, 0.4],
    [94, 0.34],
    [694, 0.34],
    [744, 0.12],
    [768, 0],
    [805, 0],
  ],
  _baseHeightListB = [0];
for (let j = 1; j < _baseHeightList.length; j++) _baseHeightListB.push(_baseHeightListB[j - 1] + ((_baseHeightList[j][0] - _baseHeightList[j - 1][0]) * (_baseHeightList[j][1] + _baseHeightList[j - 1][1])) / 2);
function halfpipeBaseHeight(e) {
  let t = clampPipe(e, 0, 805),
    n = 0;
  for (; n + 2 < _baseHeightList.length && t > _baseHeightList[n + 1][0]; ) n++;
  let r = _baseHeightList[n],
    i = _baseHeightList[n + 1],
    a = i[0] - r[0],
    o = (t - r[0]) / a;
  return 1020 - _baseHeightListB[n] - a * (r[1] * o + (i[1] - r[1]) * (o ** 3 - o ** 4 / 2));
}
function pipeWallHeight(e, t = 1) {
  let n = DeterministicMath.abs(e),
    r = clampPipe(n - PIPE_FLAT_HALF, 0, PIPE_COPING_X - PIPE_FLAT_HALF);
  if (t >= 1) return n >= PIPE_COPING_X ? PIPE_WALL_HEIGHT : PIPE_RADIUS - DeterministicMath.sqrt(PIPE_RADIUS ** 2 - r ** 2);
  if (t <= 0) return 0;
  let i = PIPE_COPING_X - PIPE_FLAT_HALF,
    pipeRadius = pipeRadiusAt(t),
    s = r / i,
    c = (r * r) / (pipeRadius + DeterministicMath.sqrt(pipeRadius * pipeRadius - r * r)),
    l = i * DeterministicMath.tan((PIPE_WALL_ANGLE * t) / 2),
    u = 1 - pipeSmoothstep((t - 0.25) / 0.5);
  return c + (l * pipeSmoothstep(s) - c) * u;
}
function pipeRadiusAt(e) {
  return e >= 1 ? PIPE_RADIUS : e > 0 ? (PIPE_COPING_X - PIPE_FLAT_HALF) / DeterministicMath.sin(PIPE_WALL_ANGLE * e) : 1 / 0;
}
function pipeSlopeX(e, t) {
  let n = DeterministicMath.abs(e);
  if (n <= PIPE_FLAT_HALF || n >= PIPE_COPING_X || t <= 0) return 0;
  let r = n - PIPE_FLAT_HALF,
    i = PIPE_COPING_X - PIPE_FLAT_HALF,
    pipeRadius = pipeRadiusAt(t),
    s = r / DeterministicMath.sqrt(pipeRadius * pipeRadius - r * r);
  if (t >= 1) return DeterministicMath.sign(e) * s;
  let c = r / i,
    l = 1 - pipeSmoothstep((t - 0.25) / 0.5),
    u = i * DeterministicMath.tan((PIPE_WALL_ANGLE * t) / 2);
  return DeterministicMath.sign(e) * (s + ((u * 6 * c * (1 - c)) / i - s) * l);
}
var pipeShare = (e) => pipeSmoothstep((e - 54) / 40) * (1 - pipeSmoothstep((e - 694) / 50));
function mountainShoulder(e, t) {
  let n = clampPipe((DeterministicMath.abs(e) - 100) / 120);
  if (!n) return 0;
  let r = (t - 788 / 2 + 4) / 420,
    i = (DeterministicMath.abs(e) - 195) / 120;
  return 28 * pipeSmoothstep(n) * DeterministicMath.exp(-i * i - r * r);
}
function pipeHeight(e, t) {
  let n = DeterministicMath.abs(e),
    r = pipeWallHeight(e, pipeShare(t)),
    i = mountainShoulder(e, t),
    o = pipeSmoothstep((n - 44) / 28) * (DeterministicMath.sin(e * 0.13 + t * 0.035) * 0.55 + DeterministicMath.sin(t * 0.09) * 0.3);
  return halfpipeBaseHeight(t) + r + i + o;
}
var pipeWave = (e, t, n) => n,
  HALFPIPE_JUMPS = [],
  HALFPIPE_RAILS = [],
  HALFPIPE_JIB_SECTIONS = [],
  JIB_PLATFORMS = [],
  halfpipeJibSectionCenter = (halfpipeJibSection, t) => halfpipeCenter(t),
  HALFPIPE_ROLLERS = [],
  HALFPIPE_SNOW_FORMS = [],
  PARK_BANKS = HALFPIPE_SNOW_FORMS,
  HALFPIPE_ZONES = [
    [0, `START / APPROACH`],
    [35, `FOREST APPROACH`],
    [54, `PIPE ENTRY`],
    [94, `SUPERPIPE`],
    [694, `LAST HIT`],
    [744, `RUNOUT / BRAKE`],
    [780, `FINISH / T-BAR`],
  ],
  clampCarve = (e, t, maxSpeed) => DeterministicMath.max(t, DeterministicMath.min(maxSpeed, e)),
  CARVE_VELOCITY_KEEP = 0.6,
  CARVE_EDGE_DRAG = 0.05,
  onPipeWall = (e, t) => pipeShare(t) > 0 && DeterministicMath.abs(e) > PIPE_FLAT_HALF && DeterministicMath.abs(e) < PIPE_COPING_X;
function pipeGradient(e, t) {
  let n = DeterministicMath.abs(e),
    r = pipeShare(t);
  return {
    x: r > 0 && n < 43 ? pipeSlopeX(e, r) : (pipeHeight(e + 0.002, t) - pipeHeight(e - 0.002, t)) / 0.004,
    z: (pipeHeight(e, t + 0.05) - pipeHeight(e, t - 0.05)) / 0.1,
  };
}
function carveOnPipe(e, t, n, carveTransfer = 0) {
  let i = pipeGradient(e.x, e.z),
    hypot = DeterministicMath.hypot(i.x, 1, i.z),
    s = -i.x / hypot,
    c = 1 / hypot,
    l = -i.z / hypot,
    velocityX = e.velocityX,
    velocityZ = e.velocityZ;
  DeterministicMath.hypot(velocityX, velocityZ) < 0.01 && ((velocityX = DeterministicMath.sin(e.travelHeading)), (velocityZ = DeterministicMath.cos(e.travelHeading)));
  let f = pipeGradient(e.x - velocityX * t, e.z - velocityZ * t),
    p = f.x * velocityX + f.z * velocityZ,
    m = velocityX * s + p * c + velocityZ * l;
  ((velocityX -= s * m), (p -= c * m), (velocityZ -= l * m));
  let h = e.speed / DeterministicMath.max(0.001, DeterministicMath.hypot(velocityX, p, velocityZ));
  ((velocityX *= h), (p *= h), (velocityZ *= h));
  let turnRate = e.edge * (0.8 + clampCarve(e.speed / 85, 0, 0.44)) * (1 + carveTransfer * 0.14) * (n ? 0.7 : 1),
    _ = turnRate * t,
    v = DeterministicMath.cos(_),
    y = DeterministicMath.sin(_),
    b = velocityX * v + (c * velocityZ - l * p) * y,
    x = p * v + (l * velocityX - s * velocityZ) * y,
    S = velocityZ * v + (s * p - c * velocityX) * y,
    C = 9.81 * 1.7,
    w = C * c * s,
    T = C * (c * c - 1),
    ee = C * c * l,
    te = -l * s,
    E = -l * c,
    ne = 1 - l * l,
    re = DeterministicMath.hypot(te, E, ne) || 1,
    ie = (w * te + T * E + ee * ne) / (re * re);
  ((w = te * ie + (w - te * ie) * CARVE_VELOCITY_KEEP),
    (T = E * ie + (T - E * ie) * CARVE_VELOCITY_KEEP),
    (ee = ne * ie + (ee - ne * ie) * CARVE_VELOCITY_KEEP),
    (velocityX = b + w * t),
    (p = x + T * t),
    (velocityZ = S + ee * t));
  let ae = DeterministicMath.hypot(velocityX, p, velocityZ),
    oe = e.tucking ? 0.0024 : 0.0028,
    se = ((b * b * (1 + i.x * i.x)) / pipeRadiusAt(pipeShare(e.z))) * DeterministicMath.sqrt((1 + i.x * i.x) / (1 + i.x * i.x + i.z * i.z)),
    speed = clampCarve(
      ae - (0.13 + oe * e.speed * e.speed + DeterministicMath.abs(e.edge) * 0.38 + se * (CARVE_EDGE_DRAG + DeterministicMath.abs(e.edge) * 0.04) + (n ? 17 : 0)) * t,
      0,
      PIPE_LIMITS.maxSpeed,
    ),
    le = speed / DeterministicMath.max(0.001, ae);
  ((e.velocityX = velocityX * le),
    (e.velocityZ = velocityZ * le),
    (e.speed = speed),
    (e.travelHeading = DeterministicMath.atan2(velocityX, velocityZ)),
    (e.turnRate = turnRate),
    (e.lateral = e.edge * e.speed * 0.35 + e.skid * e.speed * 0.1));
}
var clampButter = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  BUTTER_PRESS_LEAN = 0.7,
  BUTTER_WINDUP_SECONDS = 1.25,
  BUTTER_SPIN_STIFFNESS = 12,
  BUTTER_SPIN_DECEL = 30,
  BUTTER_SPIN_LAG = 0.08,
  BUTTER_OVERSPIN = (DeterministicMath.PI * 160) / 180,
  BUTTER_DRIVE = DeterministicMath.PI,
  BUTTER_RELEASE_RANGE = DeterministicMath.PI / 4;
DeterministicMath.PI + 1.1;
var BUTTER_FAST_SPEED = 60 / 3.6,
  BUTTER_FAST_LOAD = 1.5;
2 * DeterministicMath.PI + 1.1;
var FACEPLANT_PITCH = 0.7,
  CAUGHT_PITCH_MIN = 0.26,
  CAUGHT_PITCH_MAX = 1.4,
  BUTTER_TURN_MAX = 1.2,
  BUTTER_TURN_SPEED = 4,
  butterTurn = (e, speed, n) => clampButter((-n * DeterministicMath.sin(DeterministicMath.atan(e))) / DeterministicMath.max(speed, BUTTER_TURN_SPEED), -BUTTER_TURN_MAX, BUTTER_TURN_MAX),
  X_AXIS = new Vector3(1, 0, 0),
  _faceplantQuaternion = new Quaternion(),
  faceplant = (airOrientation) => airOrientation.premultiply(quaternionFromAxisAngle(_faceplantQuaternion, X_AXIS, FACEPLANT_PITCH)),
  Butter = class {
    constructor() {
      ((this.load = 0),
        (this.pressure = new PressBounce()),
        (this.end = 0),
        (this.velocity = 0),
        (this.active = !1),
        (this.entry = ``),
        (this.entryPoints = 0),
        (this.ready = !1),
        (this.fast = !1),
        (this.riding = !1),
        (this.ridingAge = 0),
        (this.armed = !1),
        (this.forLanding = !1),
        (this.requestedEnd = 1),
        (this.spent = !1),
        (this.age = 0),
        (this.groundHeld = 0),
        (this.cooldown = 0),
        (this.travel = 0),
        (this.direction = 0),
        (this.rotation = new Quaternion()),
        (this.landed = {
          pitch: 0,
          end: 1,
        }),
        (this.caughtPitch = 0),
        (this.normal = new Vector3()));
    }
    reset(e = !1) {
      let cooldown = this.cooldown;
      (this.pressure.reset(),
        (this.load = 0),
        (this.end = 0),
        (this.velocity = 0),
        (this.active = !1),
        (this.entry = ``),
        (this.entryPoints = 0),
        (this.ready = !1),
        (this.armed = !1),
        (this.forLanding = !1),
        (this.spent = !1),
        (this.riding = !1),
        (this.ridingAge = 0),
        (this.fast = !1),
        (this.age = 0),
        (this.groundHeld = 0),
        (this.cooldown = e ? cooldown : 0),
        (this.travel = 0),
        (this.direction = 0),
        (this.grade = void 0),
        (this.caughtPitch = 0),
        (this.landed.pitch = 0),
        (this.landed.end = 1));
    }
    get turned() {
      return this.travel;
    }
    get driveEnd() {
      return this.fast ? 2 * DeterministicMath.PI : BUTTER_DRIVE;
    }
    get limited() {
      return this.travel >= this.driveEnd - 1e-6;
    }
    get cooldownRemaining() {
      return this.cooldown;
    }
    get preparing() {
      return this.armed && !this.spent && this.cooldown === 0;
    }
    contact(e, t, end = this.requestedEnd) {
      if (e.grind || e.airborne || !this.preparing || this.active) return !1;
      let impact = this.pressure.impact(t);
      return (
        impact === `overload` && (this.spent = !0),
        impact === `loaded`
          ? ((this.active = !0),
            (this.spent = !0),
            (this.end = end),
            (this.fast = e.speed + 1e-9 >= BUTTER_FAST_SPEED),
            (this.caughtPitch = 0),
            (this.age = 0),
            (this.travel = 0),
            (this.direction = 0),
            (this.ready = !1),
            (this.riding = !1),
            (this.velocity = clampButter(e.spinVelocity, -10, 10)),
            (e.landingSettling = !1),
            !0)
          : !1
      );
    }
    catchLanding(e, airOrientation, landingNormal) {
      (this.normal.copy(landingNormal).applyQuaternion(this.rotation.copy(airOrientation).invert()),
        e.switchStance && ((this.normal.x *= -1), (this.normal.z *= -1)));
      let { x: r, y: i, z: o } = this.normal,
        s = DeterministicMath.min(0.9 * o, -0.84 * o) + 0.04 * i - 0.073 * DeterministicMath.abs(r),
        c = DeterministicMath.min(0.82 * i - 0.25, 1.2 * i + 0.06 * o - 0.25, 1.65 * i + 0.04 * o - 0.18);
      return (
        (this.landed.pitch = DeterministicMath.asin(clampButter(DeterministicMath.abs(o), 0, 1))),
        (this.landed.end = o < 0 ? 1 : -1),
        this.forLanding &&
          this.armed &&
          this.preparing &&
          !this.active &&
          !e.grind &&
          e.airTime <= 1.2 &&
          i > 0 &&
          this.landed.pitch <= 1.4 &&
          s + 0.06 < c
      );
    }
    landingFor(e) {
      let t = this.forLanding && this.armed && !e.grind;
      return (
        (this.forLanding = !1),
        t
          ? !this.preparing || this.active
            ? ((this.spent = !0), null)
            : e.airTime > 1.2
              ? ((this.spent = !0), `faceplant`)
              : `press`
          : null
      );
    }
    pressLanding(e, landingImpact) {
      let pitch = this.landed.pitch,
        r = pitch > CAUGHT_PITCH_MIN;
      this.landed.pitch = 0;
      let i = this.contact(e, clampButter(landingImpact, 2, BOUNCE_STIFFNESS), r ? this.landed.end : this.requestedEnd);
      return (i ? ((this.pressure.lean = BUTTER_PRESS_LEAN), (this.caughtPitch = r ? DeterministicMath.min(pitch, CAUGHT_PITCH_MAX) : 0)) : (this.spent = !0), i);
    }
    pose(e) {
      if (!this.active || e.grind) return;
      ((e.landingPrepare = -1),
        (e.landingFlip = this.caughtPitch),
        (e.spinTightness = this.load * 0.85),
        (e.spinWindup = clampButter(this.velocity / 3, -1, 1)));
      let t = clampButter((this.age - 0.25) / BUTTER_WINDUP_SECONDS, 0, 1);
      ((e.flipWindup = this.end), (e.flipTightness = this.pressure.shift * 0.84 + 0.16 * t * t * (3 - 2 * t)));
    }
    step(e, t, n, grade = 0) {
      if (e.grind) return (this.reset(), !1);
      ((this.cooldown = DeterministicMath.max(0, this.cooldown - n)), this.cooldown < 1e-9 && (this.cooldown = 0));
      let armed = this.armed;
      if (
        ((this.armed = !!t.butter),
        this.armed &&
          !armed &&
          ((this.requestedEnd = t.brake && !t.forward ? -1 : 1),
          e.airborne ? (this.forLanding = !0) : this.cooldown > 0 && (this.spent = !0)),
        this.armed || (this.forLanding = !1),
        !this.armed && !this.active && (this.spent = !1),
        e.airborne)
      )
        return ((this.grade = void 0), (this.groundHeld = 0), (this.riding = !1), !1);
      if (
        (this.forLanding && ((this.forLanding = !1), (this.spent = !0)),
        (this.entry = ``),
        (this.entryPoints = 0),
        armed && this.grade !== void 0 && !e.landingSettling)
      ) {
        let t = e.speed * DeterministicMath.max(0, DeterministicMath.sin(DeterministicMath.atan(grade) - DeterministicMath.atan(this.grade)));
        t > 0.7 && this.contact(e, t);
      }
      if (
        ((this.grade = grade),
        (this.groundHeld = this.preparing && !this.active && !e.landingSettling ? this.groundHeld + n : 0),
        this.groundHeld + 1e-9 >= 0.1 && this.contact(e, 2, this.requestedEnd) && (this.pressure.lean = BUTTER_PRESS_LEAN),
        !this.active)
      )
        return (this.settle(e, n), !1);
      ((this.age += n),
        this.pressure.update(!0, n),
        (this.load = this.pressure.compression),
        (this.direction ||= DeterministicMath.sign(DeterministicMath.abs(this.velocity) > 0.3 ? this.velocity : t.steer)));
      let o = 0,
        s = DeterministicMath.max(1, DeterministicMath.ceil(n * 120)),
        c = n / s,
        driveEnd = this.driveEnd,
        d = driveEnd - BUTTER_DRIVE + BUTTER_OVERSPIN;
      for (let j = 0; j < s; j++) {
        let e = clampButter((this.travel - d) / (driveEnd - d), 0, 1),
          n = e * e * (3 - 2 * e),
          r = this.armed && t.steer * this.direction > 0.06,
          i = DeterministicMath.min(6.5, 3 + this.load * 4) * (this.fast ? BUTTER_FAST_LOAD : 1),
          s = r ? this.direction * i * (1 - n) : 0,
          u = r ? clampButter((DeterministicMath.abs(this.velocity) - i) / 3.5, 0, 1) : 0,
          f = clampButter((this.travel - driveEnd) / BUTTER_RELEASE_RANGE, 0, 1),
          p = f * f * (3 - 2 * f),
          m = 6 - 4.5 * u * (1 - n) + n * 2 + p * 10 + (t.steer * this.direction < -0.06 ? 4 : 0),
          exp = DeterministicMath.exp(-m * c),
          velocity = this.velocity;
        this.velocity = s + (velocity - s) * exp;
        let _ = s * c + ((velocity - s) * (1 - exp)) / m;
        ((this.travel += DeterministicMath.abs(_)), (o += _));
      }
      let f = e.heading + e.spin + (e.switchStance ? DeterministicMath.PI : 0);
      e.spin += o;
      let p = this.end * bounceCompression(e.flipTightness, this.load);
      ((e.x += p * (DeterministicMath.sin(f) - DeterministicMath.sin(f + o))),
        (e.z += p * (DeterministicMath.cos(f) - DeterministicMath.cos(f + o))),
        (e.spinVelocity = this.velocity));
      let m = this.load * (5 + e.speed * 0.18 + DeterministicMath.abs(this.velocity) * 0.5);
      ((e.speed = DeterministicMath.max(0, e.speed - m * n)), this.pose(e));
      let h = this.travel >= this.driveEnd - 1e-6 && DeterministicMath.abs(this.velocity) < 1.5;
      return ((this.ready = this.age > 0.12 && (!this.armed || h || this.age + 1e-9 >= 2.5)), !0);
    }
    launch(e, t, n = 0, r = 0) {
      if (((this.entry = ``), (this.entryPoints = 0), (this.riding = !1), !this.active))
        return {
          pop: 0,
          spin: 0,
          flip: 0,
        };
      let i = DeterministicMath.round((e.spin + n) / DeterministicMath.PI),
        o = i * DeterministicMath.PI;
      (this.rotation.set(0, DeterministicMath.sin(-o / 2), 0, DeterministicMath.cos(-o / 2)),
        t.multiply(this.rotation),
        DeterministicMath.abs(i) % 2 && (e.switchStance = !e.switchStance));
      let s = this.load > 0.12,
        c = DeterministicMath.max(this.travel, r),
        l = c > 2 * DeterministicMath.PI - 0.12 ? ` 360` : c > DeterministicMath.PI - 0.12 ? ` 180` : ``;
      (s && (this.entry = `${this.end > 0 ? `NOSE` : `TAIL`} BUTTER${l}`),
        (this.entryPoints = butterEntryPoints(this.age, this.load, c, e.speed)));
      let u = {
        pop: this.pressure.release(),
        spin: this.velocity,
        flip: 0,
      };
      return (
        (this.cooldown = 1),
        this.pressure.reset(),
        (this.active = !1),
        (this.ready = !1),
        (this.load = 0),
        (this.velocity = 0),
        (this.end = 0),
        u
      );
    }
    release(e, t) {
      let velocity = this.velocity,
        r = (velocity * DeterministicMath.abs(velocity)) / (2 * BUTTER_SPIN_DECEL) + (velocity * BUTTER_SPIN_LAG) / 2,
        i = DeterministicMath.round((e.spin + r) / DeterministicMath.PI) * DeterministicMath.PI;
      (this.launch(e, t, r, DeterministicMath.abs(i)), (e.spin -= i), (e.spinVelocity = velocity), (this.riding = !0), (this.ridingAge = 0));
    }
    settle(e, t) {
      if (!this.riding) return;
      this.ridingAge += t;
      let n = clampButter(this.ridingAge / BUTTER_SPIN_LAG, 0, 1),
        r = BUTTER_SPIN_DECEL * n * n * (3 - 2 * n);
      ((e.spinVelocity += clampButter(-BUTTER_SPIN_STIFFNESS * BUTTER_SPIN_STIFFNESS * e.spin - 2 * BUTTER_SPIN_STIFFNESS * e.spinVelocity, -r, r) * t),
        (e.spin += e.spinVelocity * t),
        DeterministicMath.abs(e.spin) < 0.002 &&
          DeterministicMath.abs(e.spinVelocity) < 0.02 &&
          ((e.spin = 0), (e.spinVelocity = 0), (this.riding = !1)));
    }
  },
  SKI_GRAB_NAMES = [
    `MUTE GRAB`,
    `TAIL GRAB`,
    `JAPAN GRAB`,
    `SAFETY GRAB`,
    `BLUNT GRAB`,
    `ROCKET AIR`,
    `TRUE NOSE GRAB`,
    `BACK SCRATCHER`,
  ],
  BOARD_GRAB_NAMES = [
    `WEDDLE GRAB`,
    `NOSE GRAB`,
    `METHOD GRAB`,
    `INDY GRAB`,
    `STALEFISH GRAB`,
    `MELON GRAB`,
    `TAILFISH GRAB`,
    `SEATBELT GRAB`,
  ],
  GrabLedger = class {
    constructor() {
      ((this.mask = 0),
        (this.style = -1),
        (this.streak = 0),
        (this.qualified = !1),
        (this.board = !1),
        (this.time = 0),
        (this.longest = 0));
    }
    reset() {
      ((this.mask = 0),
        (this.style = -1),
        (this.streak = 0),
        (this.qualified = !1),
        (this.time = 0),
        (this.longest = 0),
        (this.board = !1));
    }
    update(dt, t, style = 0, board = !1) {
      if (!t || !Number.isInteger(style) || style < 0 || style >= SKI_GRAB_NAMES.length) {
        ((this.style = -1), (this.streak = 0), (this.qualified = !1));
        return;
      }
      dt <= 0 ||
        ((this.board = board),
        style !== this.style && ((this.style = style), (this.streak = 0), (this.qualified = !1)),
        (this.streak += dt),
        this.qualified
          ? (this.time += dt)
          : this.streak + 1e-9 >= 0.25 && ((this.qualified = !0), (this.mask |= 1 << style), (this.time += this.streak)),
        this.qualified && (this.longest = DeterministicMath.max(this.longest, this.streak)));
    }
    get names() {
      return this.namesOn(this.board);
    }
    namesOn(board) {
      return (board ? BOARD_GRAB_NAMES : SKI_GRAB_NAMES).filter((item, index) => this.mask & (1 << index));
    }
    get count() {
      let mask = this.mask,
        count = 0;
      while (mask > 0) {
        mask &= mask - 1;
        count++;
      }
      return count;
    }
  },
  FULL_TURN = DeterministicMath.PI * 2,
  wrapAngle = (e) => DeterministicMath.atan2(DeterministicMath.sin(e), DeterministicMath.cos(e)),
  INSIDE_ENTER = -0.2,
  INSIDE_LEAVE = -0.05,
  TWIST_ENTRY_ANGLE = (60 * DeterministicMath.PI) / 180,
  SETTLED_UP = 0.6,
  TIPPED_UP = 0.5,
  INVERTED_LOWEST = -0.17,
  FULL_INVERT_LOWEST = -0.8,
  TURN_TWIST_LIMIT = 1.25,
  WORLD_TIP_LOWEST = 0.26,
  UPRIGHT_MARGIN = 0.35,
  COUNT_WORDS = [``, ``, `DOUBLE `, `TRIPLE `, `QUAD `],
  countWord = (count) => COUNT_WORDS[count] ?? `${count}X `,
  FLIP_NAMES = {
    back: `BACKFLIP`,
    front: `FRONTFLIP`,
    side: `SIDEFLIP`,
  },
  OFF_AXIS_NAMES = {
    back: `WILDCAT`,
    front: `TAMEDOG`,
    heels: `BACKFLIP`,
    toes: `FRONTFLIP`,
  },
  SPIN_STEPS = {
    step: 180,
    from: 0,
  },
  QUARTER_STEPS = {
    step: 90,
    from: 0,
  },
  RAIL_SPIN_STEPS = {
    step: 180,
    from: 90,
  },
  flipDirectionForStance = (direction, switchStance) => (!switchStance || direction === `side` ? direction : direction === `back` ? `front` : `back`),
  RotationJudge = class {
    constructor() {
      ((this.flips = []),
        (this.twist = 0),
        (this.base = new Quaternion()),
        (this.body = new Quaternion()),
        (this.previous = new Quaternion()),
        (this.delta = new Quaternion()),
        (this.inverse = new Quaternion()),
        (this.up = new Vector3()),
        (this.lastUp = new Vector3()),
        (this.move = new Vector3()),
        (this.frame = new Vector3()),
        (this.nose = new Vector3()),
        (this.hip = new Vector3()),
        (this.facing = 0),
        (this.unseen = 0),
        (this.blind = !1),
        (this.inside = !1),
        (this.entry = 0),
        (this.deepest = 0),
        (this.deepMove = new Vector3()),
        (this.deepFrame = new Vector3()),
        (this.settled = !0),
        (this.tippedTwist = 0),
        (this.lowest = 1),
        (this.lowestFrame = new Vector3()),
        (this.worldUp = new Vector3()),
        (this.lowestWorld = 1),
        (this.tippedWorldTwist = 0),
        (this.turned = 0),
        (this.discount = 0),
        (this.flatFromTakeoff = !1),
        (this.nameAsLanded = !1));
    }
    reset(e, t = 0) {
      (this.base.copy(e).invert(),
        this.previous.identity(),
        (this.flips.length = 0),
        (this.twist = 0),
        (this.unseen = 0),
        (this.blind = !1),
        (this.inside = !1),
        (this.lowest = 1),
        (this.settled = !0),
        (this.tippedTwist = 0),
        (this.facing = 0),
        this.lastUp.set(0, 1, 0),
        (this.lowestWorld = 1),
        (this.tippedWorldTwist = 0),
        (this.turned = 0),
        (this.discount = 0));
    }
    observe(e, t) {
      this.track(e);
    }
    correct(e, t, n = !0) {
      this.track(e, n);
    }
    facingOf(multiply) {
      return (
        this.nose.set(0, 0, 1).applyQuaternion(multiply),
        this.hip.set(1, 0, 0).applyQuaternion(multiply),
        DeterministicMath.atan2(this.nose.x - this.hip.z, this.nose.z + this.hip.x)
      );
    }
    track(e, t = !0) {
      let multiply = this.body.copy(this.base).multiply(e);
      (this.delta.copy(multiply).multiply(this.previous.invert()),
        this.previous.copy(multiply),
        this.delta.w < 0 && this.delta.set(-this.delta.x, -this.delta.y, -this.delta.z, -this.delta.w));
      let hypot = DeterministicMath.hypot(this.delta.x, this.delta.y, this.delta.z),
        i = 2 * DeterministicMath.atan2(hypot, this.delta.w),
        o = hypot > 1e-12 ? (this.delta.y / hypot) * i : 0;
      if (
        ((this.unseen += o),
        t && (this.turned += i),
        this.up.set(0, 1, 0).applyQuaternion(multiply),
        this.flatFromTakeoff ? this.worldUp.copy(this.up) : this.worldUp.set(0, 1, 0).applyQuaternion(e),
        this.worldUp.y < this.lowestWorld && (this.lowestWorld = this.worldUp.y),
        1 + this.up.y > UPRIGHT_MARGIN)
      ) {
        let facing = this.facingOf(multiply),
          r = wrapAngle(facing - this.facing);
        (this.blind && (r += FULL_TURN * DeterministicMath.round((this.unseen - r) / FULL_TURN)),
          t || (r = this.blind ? r - o : 0),
          (r -= this.discount),
          (this.twist += r),
          (this.facing = facing),
          (this.unseen = 0),
          (this.blind = !1),
          (this.discount = 0),
          this.up.y < TIPPED_UP && (this.tippedTwist += DeterministicMath.abs(r)),
          this.worldUp.y < TIPPED_UP && (this.tippedWorldTwist += DeterministicMath.abs(r)));
      } else ((this.blind = !0), t || (this.discount += o));
      if (
        (this.frame.subVectors(this.up, this.lastUp),
        this.lastUp.copy(this.up),
        this.move.copy(this.frame).applyQuaternion(this.inverse.copy(multiply).invert()),
        this.up.y < this.lowest && ((this.lowest = this.up.y), this.lowestFrame.copy(this.frame)),
        this.up.y > SETTLED_UP && (this.settled = !0),
        !this.inside)
      )
        this.up.y < INSIDE_ENTER &&
          ((this.inside = !0),
          (this.entry = DeterministicMath.atan2(this.up.x, this.up.z)),
          (this.deepest = this.up.y),
          this.deepMove.copy(this.move),
          this.deepFrame.copy(this.frame));
      else if (
        (this.up.y < this.deepest &&
          ((this.deepest = this.up.y), this.deepMove.copy(this.move), this.deepFrame.copy(this.frame)),
        this.up.y > INSIDE_LEAVE && ((this.inside = !1), DeterministicMath.abs(wrapAngle(DeterministicMath.atan2(this.up.x, this.up.z) - this.entry)) > TWIST_ENTRY_ANGLE))
      ) {
        let sense = this.deepMove.clone().normalize(),
          t = this.flips.at(-1);
        (t && !this.settled && t.sense.dot(sense) < -0.3
          ? this.flips.pop()
          : this.flips.push({
              direction: flipDirection(sense),
              family: deepFlipDirection(this.deepFrame),
              sense: sense,
            }),
          (this.settled = !1));
      }
    }
    result(switchStance = !1, t = !1, n = SPIN_STEPS, board = !1) {
      let i = t || this.nameAsLanded,
        o = ((i ? 35 : 15) * DeterministicMath.PI) / 180,
        s = DeterministicMath.min(DeterministicMath.abs(this.twist), this.turned),
        c = n.step < 180 ? n.step / 2 : i ? 35 : 15,
        l = (e) => {
          let t = (e * 180) / DeterministicMath.PI + c - n.from;
          return t < 0 ? 0 : DeterministicMath.floor(t / n.step) * n.step + n.from;
        },
        rotations = l(s),
        inversions = this.flips.length,
        f = this.lowest < FULL_INVERT_LOWEST,
        direction = inversions ? this.flips[0].family : deepFlipDirection(this.lowestFrame),
        m = (inversions > 0 || this.lowest < INVERTED_LOWEST) && this.tippedTwist >= DeterministicMath.PI - o,
        h = direction === `side` && !f && this.lowestWorld < WORLD_TIP_LOWEST && this.tippedWorldTwist >= DeterministicMath.PI - o,
        offAxis = (rotations >= 360 || (f && inversions === 1 && rotations >= 180)) && (m || h),
        _ = ``,
        type = ``,
        y = this.twist > 0 !== switchStance,
        b = !board || !rotations ? `` : switchStance ? (y ? `CAB ` : `SWITCH BS `) : y ? `FS ` : `BS `,
        x = ``;
      if (offAxis) {
        let t = flipDirectionForStance(direction, switchStance),
          count = DeterministicMath.max(1, inversions),
          r = count > 1 ? this.turned : s > 2 * FULL_TURN ? this.turned + DeterministicMath.PI : 1 / 0;
        rotations = l(f ? DeterministicMath.min(s + count * FULL_TURN, r) : DeterministicMath.min(DeterministicMath.abs(this.twist), this.turned * TURN_TWIST_LIMIT));
        let i = t === `front` ? (f ? `MISTY` : `BIO`) : f ? `RODEO` : t === `side` ? `FLATSPIN` : `CORK`;
        ((_ = `${countWord(count)}${i} ${rotations}`), (type = i), b && ((x = b), (_ = `${b}${countWord(count)}${i === `BIO` ? `CORK` : i} ${rotations}`)));
      } else if (inversions) {
        let t = [];
        for (let flip of this.flips) {
          let direction = flipDirectionForStance(flip.direction, switchStance),
            i = t.at(-1);
          i?.direction === direction
            ? i.count++
            : t.push({
                direction: direction,
                count: 1,
              });
        }
        if (
          ((_ = t.map((item) => `${countWord(item.count)}${FLIP_NAMES[item.direction]}`).join(` + `) + (rotations ? ` ${rotations}` : ``)),
          (type = t.map((item) => FLIP_NAMES[item.direction]).join(` + `)),
          board)
        ) {
          let t = [];
          for (let flip of this.flips) {
            let r = flipDirectionForStance(flip.direction, switchStance),
              i = t.at(-1),
              a = OFF_AXIS_NAMES[r === `side` ? (flip.sense.x > 0 ? `heels` : `toes`) : r];
            i?.flip === a
              ? i.count++
              : t.push({
                  flip: a,
                  count: 1,
                });
          }
          _ = t.map((item) => `${countWord(item.count)}${item.flip}`).join(` + `) + (rotations ? ` ${rotations}` : ``);
        }
      } else rotations && ((x = b), (_ = `${b}${rotations}`), (type = rotations > 180 ? `SPIN` : `180`));
      return (
        _ && switchStance && !x && (_ = `SWITCH ${_}`),
        type && switchStance && (type = `SWITCH ${type}`),
        type && rotations && DeterministicMath.abs(this.twist) >= DeterministicMath.PI / 2 && (type += this.twist > 0 ? ` LEFT` : ` RIGHT`),
        {
          name: _,
          rotations: rotations,
          inversions: inversions,
          offAxis: offAxis,
          type: type,
        }
      );
    }
  };
function flipDirection(sense) {
  return DeterministicMath.abs(sense.x) > DeterministicMath.abs(sense.z) * 1.2 ? `side` : sense.z < 0 ? `back` : `front`;
}
function deepFlipDirection(deepFrame) {
  return DeterministicMath.abs(deepFrame.x) > DeterministicMath.abs(deepFrame.z) * 1.2 ? `side` : deepFrame.z > 0 ? `back` : `front`;
}
var SPINE_EASE = 3,
  ROLL_LEAN = 0.66,
  SPINE_EASE_FAST = 2.9,
  MAX_CORK_TILT = (40 * DeterministicMath.PI) / 180,
  CORK_INPUT_RANGE = 2,
  TAKEOFF_LEAN = 0.28,
  SPINE_EASE_LANDING = 7,
  ROLL_LEAN_ANGLE = (95 * DeterministicMath.PI) / 180,
  INVERTED_UP = -0.3,
  CORK_TURN_MIN = 0.05,
  OVER_INPUT = 0.25,
  AirRotation = class {
    constructor() {
      ((this.orientation = new Quaternion()),
        (this.judge = new RotationJudge()),
        (this.momentum = new Vector3()),
        (this.inverse = new Quaternion()),
        (this.local = new Vector3()),
        (this.omega = new Vector3()),
        (this.step = new Quaternion()),
        (this.half = new Quaternion()),
        (this.up = new Vector3()),
        (this.nose = new Vector3()),
        (this.hip = new Vector3()),
        (this.regular = new Vector3()),
        (this.corkAxis = new Vector3()),
        (this.flipAxis = new Vector3()),
        (this.carrier = new Vector3()),
        (this.regularCarrier = new Vector3()),
        (this.takeoffLateral = new Vector3(1, 0, 0)),
        (this.takeoffForward = new Vector3(0, 0, 1)),
        (this.takeoffUp = new Vector3(0, 1, 0)),
        (this.pitchHeld = !1),
        (this.corkTransition = new SettleSpring()),
        (this.overTransition = new SettleSpring()),
        (this.spineEase = SPINE_EASE),
        (this.rollLean = ROLL_LEAN * DeterministicMath.tan(ROLL_LEAN_ANGLE / 2)),
        (this.turned = 0),
        (this.heading = 0),
        (this.wasInverted = !1),
        (this.speed = 0),
        (this.corked = !1),
        (this.regularScale = 1),
        (this.regularSpin = 0),
        (this.spinAngle = 0),
        (this.flipAngle = 0),
        (this.inversions = 0));
    }
    reset(e = 0, t = 0, n) {
      ((this.pitchHeld = !1),
        n ? this.orientation.copy(n) : quaternionFromEuler(this.orientation, e, t, 0, `YXZ`),
        this.takeoffLateral.set(DeterministicMath.cos(t), 0, -DeterministicMath.sin(t)),
        this.takeoffForward.set(DeterministicMath.sin(t), 0, DeterministicMath.cos(t)),
        n && (this.takeoffLateral.set(1, 0, 0).applyQuaternion(n), this.takeoffForward.set(0, 0, 1).applyQuaternion(n)),
        this.takeoffUp.crossVectors(this.takeoffForward, this.takeoffLateral).normalize());
      let r = DeterministicMath.hypot(this.takeoffForward.x, this.takeoffForward.z) || 1,
        i = DeterministicMath.atan2(
          -(this.takeoffUp.x * this.takeoffForward.x + this.takeoffUp.z * this.takeoffForward.z) / r,
          this.takeoffUp.y,
        );
      ((this.rollLean = ROLL_LEAN * DeterministicMath.tan(DeterministicMath.max(0.2, DeterministicMath.min(1.1, (ROLL_LEAN_ANGLE - i) / 2)))),
        this.corkTransition.reset(),
        this.overTransition.reset(),
        (this.turned = 0),
        (this.corked = !1),
        (this.speed = 0),
        (this.spinAngle = 0),
        (this.flipAngle = 0),
        (this.inversions = 0),
        (this.heading = this.bodyHeading),
        (this.wasInverted = this.upright < INVERTED_UP),
        this.judge.reset(this.orientation, t));
    }
    controlPitch(e, t, flipVelocity, rollVelocity) {
      let i = e !== 0;
      if (i && !this.pitchHeld && DeterministicMath.abs(flipVelocity) < 0.1 && DeterministicMath.abs(rollVelocity) < 0.1) {
        let e = t ? -1 : 1;
        (this.takeoffLateral.set(e, 0, 0).applyQuaternion(this.orientation),
          this.takeoffForward.set(0, 0, e).applyQuaternion(this.orientation),
          this.takeoffUp.crossVectors(this.takeoffForward, this.takeoffLateral).normalize());
      }
      this.pitchHeld = i;
    }
    update(e, t, n, r = !1, i = 0, s = !1) {
      if (n <= 0) return;
      let c = DeterministicMath.max(DeterministicMath.abs(e), DeterministicMath.abs(t), DeterministicMath.abs(i)),
        l = DeterministicMath.max(1, DeterministicMath.ceil(n * 240)),
        u = n / l,
        d = 0;
      for (let j = 0; j < l; j++) {
        this.turned < CORK_TURN_MIN && (this.corkTransition.reset(), this.overTransition.reset());
        let update = this.corkTransition.update(r, u * 0.5),
          l = this.overTransition.update(s, u * 0.5),
          f = MAX_CORK_TILT * DeterministicMath.max(-1, DeterministicMath.min(1, t / CORK_INPUT_RANGE)) * DeterministicMath.max(0, DeterministicMath.min(1, -e / CORK_INPUT_RANGE)) * (1 - l);
        (this.flipAxis
          .copy(this.takeoffLateral)
          .multiplyScalar(DeterministicMath.cos(f))
          .addScaledVector(this.takeoffForward, DeterministicMath.sin(f)),
          this.momentum
            .copy(this.flipAxis)
            .multiplyScalar(e)
            .addScaledVector(this.takeoffUp, t * (ROLL_LEAN + (TAKEOFF_LEAN - ROLL_LEAN) * l))
            .addScaledVector(this.takeoffForward, -i * this.rollLean));
        let p = DeterministicMath.abs(e) / (DeterministicMath.abs(e) + DeterministicMath.abs(i) || 1),
          m = SPINE_EASE + (SPINE_EASE_FAST - SPINE_EASE) * p;
        ((this.spineEase = m + (SPINE_EASE_LANDING - m) * l), this.velocity(this.orientation, e, t, i, c, update, this.omega));
        let h = this.omega.length();
        (quaternionFromAxisAngle(this.step, this.omega.normalize(), h * u * 0.5),
          this.velocity(this.half.copy(this.orientation).premultiply(this.step), e, t, i, c, update, this.omega));
        let g = this.omega.length();
        (quaternionFromAxisAngle(this.step, this.omega.normalize(), g * u),
          this.orientation.premultiply(this.step).normalize(),
          this.judge.observe(this.orientation, this.carrier),
          (d += g * u),
          (this.turned += g * u),
          this.corkTransition.update(r, u * 0.5),
          this.overTransition.update(s, u * 0.5),
          update > 0.5 && DeterministicMath.abs(e) > 0.3 && DeterministicMath.abs(t) > 0.3 && (this.corked = !0));
        let bodyHeading = this.bodyHeading,
          v = bodyHeading - this.heading;
        (v > DeterministicMath.PI ? (v -= DeterministicMath.PI * 2) : v < -DeterministicMath.PI && (v += DeterministicMath.PI * 2),
          (this.spinAngle += (1 - update) * this.regularSpin * this.regularScale * u + update * v),
          (this.flipAngle += ((1 - update) * e * this.regularScale + update * this.omega.x * g) * u),
          (this.heading = bodyHeading));
        let y = this.upright < INVERTED_UP;
        (y && !this.wasInverted && this.inversions++, (this.wasInverted = y));
      }
      this.speed = d / n;
    }
    velocity(orientation, t, n, r, i, update, omega) {
      let c = DeterministicMath.abs(t) / DeterministicMath.max(DeterministicMath.abs(t), DeterministicMath.abs(n), 1e-9);
      this.regularSpin = n * (1 - c);
      let l = -n * c;
      this.regular
        .set(0, this.regularSpin, -r)
        .applyQuaternion(orientation)
        .addScaledVector(this.takeoffLateral, t)
        .addScaledVector(this.takeoffForward, l);
      let u = DeterministicMath.max(DeterministicMath.hypot(t, this.regularSpin, l, r), this.regular.length());
      ((this.regularScale = u > 1e-9 ? i / u : 0),
        this.regular.multiplyScalar(this.regularScale),
        this.regularCarrier
          .set(0, 0, -r)
          .applyQuaternion(orientation)
          .addScaledVector(this.takeoffLateral, t)
          .addScaledVector(this.takeoffForward, l)
          .multiplyScalar(this.regularScale),
        DeterministicMath.abs(t) + DeterministicMath.abs(l) < 1e-5 && DeterministicMath.abs(r) > 1e-5 && this.regularCarrier.copy(this.regular),
        this.turnAxis(orientation, this.corkAxis),
        this.corkAxis.multiplyScalar(i));
      let d = this.local.length() > 1e-9 ? i / this.local.length() : 0;
      return (
        this.carrier
          .copy(this.regularCarrier)
          .multiplyScalar(1 - update)
          .addScaledVector(this.momentum, update * d),
        omega.copy(this.regular).lerp(this.corkAxis, update)
      );
    }
    correct(vector, t = !0) {
      (vector.x === 0 && vector.y === 0 && vector.z === 0) ||
        (this.orientation.premultiply(vector).normalize(),
        this.judge.correct(this.orientation, vector, t),
        (this.heading = this.bodyHeading),
        (this.wasInverted = this.upright < INVERTED_UP));
    }
    turnAxis(orientation, corkAxis) {
      (this.inverse.copy(orientation).invert(),
        this.local.copy(this.momentum).applyQuaternion(this.inverse),
        (this.local.y *= this.spineEase),
        corkAxis.copy(this.local).applyQuaternion(orientation).normalize());
    }
    get upright() {
      return this.up.set(0, 1, 0).applyQuaternion(this.orientation).y;
    }
    get bodyHeading() {
      (this.nose.set(0, 0, 1).applyQuaternion(this.orientation),
        this.hip.set(1, 0, 0).applyQuaternion(this.orientation));
      let e = this.nose.x - this.hip.z,
        t = this.nose.z + this.hip.x;
      return e * e + t * t < 1e-12 ? this.heading : DeterministicMath.atan2(e, t);
    }
    get landingYaw() {
      return this.bodyHeading;
    }
    get tilt() {
      return DeterministicMath.acos(DeterministicMath.max(-1, DeterministicMath.min(1, this.upright)));
    }
  },
  LANDING_PITCH_RANGE = 0.35,
  LANDING_ROLL_RANGE = (45 * DeterministicMath.PI) / 180,
  _landingAxis = new Vector3();
function landingAlignment(airOrientation, landingNormal) {
  let n = DeterministicMath.asin(DeterministicMath.max(-1, DeterministicMath.min(1, _landingAxis.set(0, 0, 1).applyQuaternion(airOrientation).dot(landingNormal)))) / LANDING_ROLL_RANGE,
    r = DeterministicMath.asin(DeterministicMath.max(-1, DeterministicMath.min(1, _landingAxis.set(1, 0, 0).applyQuaternion(airOrientation).dot(landingNormal)))) / LANDING_PITCH_RANGE;
  return n * n + r * r >= 1;
}
var clampLean = (i, t, gradeLimit) => DeterministicMath.max(t, DeterministicMath.min(gradeLimit, i)),
  _leanQuaternion = new Quaternion();
function leanPose(e, t, n, target, i = 0, gradeLimit = 1.3) {
  let l = clampLean(e, -gradeLimit, gradeLimit);
  return (
    quaternionFromEuler(target, -DeterministicMath.atan(l), 0, DeterministicMath.atan(clampLean(i, -gradeLimit, gradeLimit) / DeterministicMath.hypot(1, l)) - n * 0.045, `YXZ`),
    target.multiply(quaternionFromAxisAngle(_leanQuaternion, Object3D.DEFAULT_UP, t))
  );
}
var YawAssist = class {
    constructor(gradeLimit = 1.3) {
      ((this.released = 0),
        (this.locked = !1),
        (this.yaw = 0),
        (this.rail = !1),
        (this.holdYaw = !1),
        (this.velocity = new Vector3()),
        (this.desired = new Vector3()),
        (this.error = new Quaternion()),
        (this.target = new Quaternion()),
        (this.correction = new Quaternion()),
        (this.gradeLimit = gradeLimit));
    }
    reset() {
      ((this.released = 0), (this.locked = !1), this.velocity.set(0, 0, 0));
    }
    update(dt, t, yaw, r, i, s, c, rail = !1, u = 0, d = 0, holdYaw = !1, p = 0) {
      if ((this.correction.identity(), dt <= 0)) return this.correction;
      ((this.released = c ? 0 : this.released + dt),
        (c || rail !== this.rail || holdYaw !== this.holdYaw) && (this.locked = !1),
        (this.rail = rail),
        (this.holdYaw = holdYaw));
      let m = !c && this.released > 0.035 && s < 2.8;
      if ((m && !this.locked && ((this.yaw = rail ? yaw : DeterministicMath.round((yaw + d - p) / DeterministicMath.PI) * DeterministicMath.PI), (this.locked = !0)), m)) {
        (rail || holdYaw) && (this.yaw = yaw);
        let e = Number.isFinite(i) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - i) / 1.2)) : 0;
        (leanPose(r * e, this.yaw + (rail || holdYaw ? 0 : p), 0, this.target, u * e, this.gradeLimit),
          this.error.copy(t).invert().premultiply(this.target).normalize(),
          this.error.w < 0 && this.error.set(-this.error.x, -this.error.y, -this.error.z, -this.error.w),
          this.desired.set(this.error.x, this.error.y, this.error.z));
        let o = this.desired.length(),
          s = 2 * DeterministicMath.atan2(o, this.error.w);
        this.desired.multiplyScalar(o > 1e-8 ? DeterministicMath.min(4.8, s * 8) / o : 0);
      } else this.desired.set(0, 0, 0);
      let h = (c ? 40 : 30) * dt;
      (this.desired.sub(this.velocity).clampLength(0, h), this.velocity.add(this.desired));
      let g = this.velocity.length();
      return (
        g > 1e-8 && quaternionFromAxisAngle(this.correction, this.desired.copy(this.velocity).multiplyScalar(1 / g), g * dt),
        this.correction
      );
    }
  },
  MAX_LEVEL_TILT = DeterministicMath.tan((8 * DeterministicMath.PI) / 180),
  LevelAssist = class {
    constructor(gradeLimit = 1.3) {
      ((this.target = new Quaternion()),
        (this.error = new Quaternion()),
        (this.axis = new Vector3()),
        (this.up = new Vector3()),
        (this.correction = new Quaternion()),
        (this.gradeLimit = gradeLimit));
    }
    update(dt, t, n, r, i = 0, s = 0, c = 0) {
      if ((this.correction.identity(), dt <= 0)) return this.correction;
      this.up.set(0, 1, 0).applyQuaternion(t);
      let l = DeterministicMath.min(MAX_LEVEL_TILT, DeterministicMath.tan(DeterministicMath.acos(DeterministicMath.max(-1, DeterministicMath.min(1, this.up.y))))),
        u = DeterministicMath.max(0, DeterministicMath.min(1, c));
      (leanPose(l + (i - l) * u, n, 0, this.target, s * u, this.gradeLimit),
        this.error.copy(t).invert().premultiply(this.target).normalize(),
        this.error.w < 0 && this.error.set(-this.error.x, -this.error.y, -this.error.z, -this.error.w),
        this.axis.set(this.error.x, this.error.y, this.error.z));
      let d = this.axis.length(),
        f = 2 * DeterministicMath.atan2(d, this.error.w);
      if (d < 1e-8 || f < 1e-4) return this.correction;
      let p = DeterministicMath.max(0, DeterministicMath.min(1, (r - 0.03) / 0.12)),
        m = DeterministicMath.min(2.2, f * 7) * p;
      return (quaternionFromAxisAngle(this.correction, this.axis.multiplyScalar(1 / d), DeterministicMath.min(f, m * dt)), this.correction);
    }
  },
  GRAVITY = 17.5,
  PIPE_POP_ANGLE = DeterministicMath.PI / 2 + (2 * DeterministicMath.PI) / 180,
  PIPE_POP_HEIGHT = 0.15,
  capPipeSpeed = (e) => (e <= 22 ? e : DeterministicMath.min(27, 22 + (e - 22) * 0.5)),
  capAirSpeed = (e) => (e <= 30 ? e : 30 + (e - 30) * 0.5),
  pipeSpotShare = (e, pipeScoredZ) => DeterministicMath.max(0, DeterministicMath.min(1, (e - pipeScoredZ) / 40)),
  TOO_CLOSE_NOTICE = `TOO CLOSE: NO POINTS`;
function railLeanPose(e, spin, edge, target, i = 0) {
  return leanPose(e, spin, edge, target, i, 32);
}
function canPipePop(e, t, velocityX) {
  return pipeShare(t) > 0.8 && DeterministicMath.abs(e) > PIPE_FLAT_HALF + 1 && DeterministicMath.abs(e) < PIPE_COPING_X && DeterministicMath.sign(e) * velocityX > 0.12;
}
function pipeEntry(e, t, n) {
  if (DeterministicMath.abs(t) < PIPE_COPING_X || DeterministicMath.abs(e.x) >= PIPE_COPING_X || DeterministicMath.sign(t) * e.velocityX >= 0) return null;
  let sign = DeterministicMath.sign(t),
    i = (sign * PIPE_COPING_X - t) / (e.x - t),
    o = n + (e.z - n) * i;
  if (pipeShare(o) <= 0 || DeterministicMath.abs(pipeGradient(sign * (PIPE_COPING_X - 1e-5), o).x) < 0.005) return null;
  let s = pipeGradient(sign * (PIPE_COPING_X + 1e-5), o);
  return {
    x: sign * (PIPE_COPING_X - 1e-5),
    y: pipeHeight(sign * PIPE_COPING_X, o),
    z: o,
    velocityX: e.velocityX,
    velocityZ: e.velocityZ,
    vertical: s.x * e.velocityX + s.z * e.velocityZ,
    gx: s.x,
    gz: s.z,
  };
}
function pipeExit(e, t, n, charge) {
  if (DeterministicMath.abs(t) >= PIPE_COPING_X || DeterministicMath.abs(e.x) < PIPE_COPING_X || DeterministicMath.sign(e.x) * e.velocityX <= 0) return null;
  let i = DeterministicMath.sign(e.x),
    o = (i * PIPE_COPING_X - t) / (e.x - t),
    s = n + (e.z - n) * o,
    c = pipeShare(s);
  if (c <= 0) return null;
  let l = pipeGradient(t, n),
    u = pipeGradient(i * (PIPE_COPING_X - 1e-5), s);
  if (DeterministicMath.abs(u.x) < 0.005) return null;
  let velocityX = e.velocityX,
    f = l.x * velocityX + l.z * e.velocityZ,
    velocityZ = e.velocityZ,
    hypot = DeterministicMath.hypot(velocityX, f, velocityZ),
    h = e.speed / DeterministicMath.max(0.001, hypot);
  ((velocityX *= h), (f *= h), (velocityZ *= h));
  let g = DeterministicMath.hypot(l.x, 1, l.z),
    _ = DeterministicMath.hypot(u.x, 1, u.z),
    v = -l.x / g,
    y = 1 / g,
    b = -l.z / g,
    x = -u.x / _,
    S = 1 / _,
    C = -u.z / _,
    w = y * C - b * S,
    T = b * x - v * C,
    ee = v * S - y * x,
    te = v * x + y * S + b * C,
    E = w * velocityX + T * f + ee * velocityZ,
    ne = velocityX * te + T * velocityZ - ee * f + (w * E) / (1 + te),
    re = f * te + ee * velocityX - w * velocityZ + (T * E) / (1 + te),
    ie = velocityZ * te + w * f - T * velocityX + (ee * E) / (1 + te);
  if (re - u.z * ie < 0.12) return null;
  let ae = (PIPE_POP_ANGLE - PIPE_WALL_ANGLE) * c,
    oe = i * ne,
    se = re - u.z * ie,
    ce = i * (oe * DeterministicMath.cos(ae) - se * DeterministicMath.sin(ae)),
    le = oe * DeterministicMath.sin(ae) + se * DeterministicMath.cos(ae) + u.z * ie,
    ue = DeterministicMath.hypot(ne, re, ie) / DeterministicMath.hypot(ce, le, ie);
  ((ce *= ue), (le *= ue));
  let de = ie * ue,
    fe = DeterministicMath.max(0, DeterministicMath.min(1, charge)) * 2.2,
    pe = {
      x: i * (PIPE_COPING_X - 1e-5),
      y: pipeHeight(i * PIPE_COPING_X, s),
      z: s,
      gx: u.x,
      gz: u.z,
    };
  if (c > 0.98) {
    let e = capPipeSpeed(DeterministicMath.hypot(oe, se)),
      t = capAirSpeed(DeterministicMath.hypot(e, ie)),
      velocityZ = DeterministicMath.sign(ie) * DeterministicMath.sqrt(DeterministicMath.max(0, t * t - e * e)),
      r = DeterministicMath.max(0.5, e - -u.z * velocityZ),
      o = DeterministicMath.min(r * 0.5, (PIPE_POP_HEIGHT * GRAVITY) / (2 * DeterministicMath.max(0.5, r + fe - u.z * velocityZ))),
      s = DeterministicMath.min(1, DeterministicMath.hypot(ne, re, ie) / DeterministicMath.max(0.001, DeterministicMath.hypot(o, r, velocityZ)));
    return (
      (velocityZ *= s),
      (r *= s),
      (o *= s),
      {
        ...pe,
        velocityX: -i * o,
        vertical: r + fe,
        velocityZ: velocityZ,
      }
    );
  }
  let me = DeterministicMath.atan(DeterministicMath.abs(u.x)) + ae,
    he = ce + i * DeterministicMath.cos(me) * fe;
  return {
    ...pe,
    velocityX: i * he > 0 ? 0 : he,
    vertical: le + DeterministicMath.sin(me) * fe,
    velocityZ: de,
  };
}
function pipeWallNormal(e, t, n) {
  let hypot = DeterministicMath.hypot(t, 1, n),
    i = -t / hypot,
    o = 1 / hypot,
    s = -n / hypot,
    c = DeterministicMath.min(0, e.velocityX * i + e.vy * o + e.velocityZ * s),
    l = e.velocityX - i * c,
    u = e.vy - o * c,
    d = e.velocityZ - s * c;
  return {
    x: l,
    y: u,
    z: d,
    speed: DeterministicMath.hypot(l, u, d),
    impact: -c,
  };
}
var _pipeForward = new Vector3(),
  _pipeLeanQuaternion = new Quaternion(),
  _pipeNormal = new Vector3(),
  _pipeAcross = new Vector3(),
  _pipeFlat = new Vector3(),
  pipeFlatVector = (e, t) =>
    _pipeFlat.set(e, 0, t)
      .addScaledVector(_pipeNormal, -(e * _pipeNormal.x + t * _pipeNormal.z))
      .addScaledVector(_pipeAcross, -(e * _pipeAcross.x + t * _pipeAcross.z));
function pipeWallPose(e, heading, airOrientation, r, i) {
  let o = pipeWallNormal(e, r, i),
    hypot = DeterministicMath.hypot(r, 1, i);
  (_pipeNormal.set(-r / hypot, 1 / hypot, -i / hypot), _pipeForward.set(0, 0, 1).applyQuaternion(airOrientation));
  let c = DeterministicMath.cos(heading),
    l = DeterministicMath.sin(heading);
  if (
    (_pipeForward.set(_pipeForward.x * c + _pipeForward.z * l, _pipeForward.y, _pipeForward.z * c - _pipeForward.x * l),
    _pipeForward.addScaledVector(_pipeNormal, -_pipeForward.dot(_pipeNormal)),
    _pipeAcross.set(0, -1, 0).addScaledVector(_pipeNormal, _pipeNormal.y).normalize(),
    pipeFlatVector(o.x, o.z),
    _pipeFlat.lengthSq() < 0.01 * o.speed * o.speed && pipeFlatVector(l, c),
    _pipeFlat.lengthSq() < 1e-8 || _pipeForward.lengthSq() < 1e-8)
  )
    return 0;
  _pipeFlat.normalize();
  let u = DeterministicMath.atan2(_pipeForward.dot(_pipeFlat), _pipeForward.dot(_pipeAcross));
  return (u < 0 && (u += DeterministicMath.PI), u <= DeterministicMath.PI / 2 ? 0 : u - DeterministicMath.PI / 2 < DeterministicMath.PI - u ? u - DeterministicMath.PI / 2 : u - DeterministicMath.PI);
}
function pipeWallClimb(e, heading, n, r, i) {
  if (!Number.isFinite(i)) return 0;
  let o = DeterministicMath.cos(heading),
    s = DeterministicMath.sin(heading),
    exp = DeterministicMath.exp(-0.003 * i),
    l = e.velocityX * exp,
    u = e.velocityZ * exp;
  return (
    _pipeForward.set(l * o - u * s, e.vy - GRAVITY * i, l * s + u * o),
    railLeanPose(n * s + r * o, 0, 0, _pipeLeanQuaternion, n * o - r * s).invert(),
    _pipeForward.applyQuaternion(_pipeLeanQuaternion),
    DeterministicMath.hypot(_pipeForward.x, _pipeForward.z) < 0.5 ? 0 : DeterministicMath.atan2(_pipeForward.x, _pipeForward.z)
  );
}
function pipeCollisionPoint(collisionStart, vector) {
  let n = 0,
    r = [0.25, 0.5, 0.75, 1];
  if (vector.x !== collisionStart.x)
    for (let item of [-PIPE_COPING_X, PIPE_COPING_X]) {
      let i = (item - collisionStart.x) / (vector.x - collisionStart.x);
      i > 0 && i < 1 && r.push(i);
    }
  r.sort((a, b) => a - b);
  for (let i of r) {
    let r = collisionStart.x + (vector.x - collisionStart.x) * i,
      a = collisionStart.z + (vector.z - collisionStart.z) * i;
    if (collisionStart.y + (vector.y - collisionStart.y) * i > pipeHeight(r, a)) {
      n = i;
      continue;
    }
    let o = n,
      s = i;
    for (let k = 0; k < 14; k++) {
      let n = (o + s) / 2,
        r = collisionStart.x + (vector.x - collisionStart.x) * n,
        i = collisionStart.z + (vector.z - collisionStart.z) * n;
      collisionStart.y + (vector.y - collisionStart.y) * n > pipeHeight(r, i) ? (o = n) : (s = n);
    }
    let c = collisionStart.x + (vector.x - collisionStart.x) * s,
      l = collisionStart.z + (vector.z - collisionStart.z) * s;
    return {
      x: c,
      y: pipeHeight(c, l),
      z: l,
    };
  }
  return null;
}
function pipeAirProfile(vector, j, offset) {
  let r = 1 / 120,
    i = DeterministicMath.floor(j / r),
    o = j / r - i,
    exp = DeterministicMath.exp(-0.003 * r),
    c = DeterministicMath.exp(-0.003 * r * i),
    l = (r * exp * (1 - c)) / (1 - exp) + o * r * c * exp;
  return (
    (offset.x = vector.velocityX * l),
    (offset.z = vector.velocityZ * l),
    (offset.y = vector.vy * j - GRAVITY * r * r * ((i * (i + 1)) / 2 + o * (i + 1))),
    offset
  );
}
var PipeSpot = class {
    constructor() {
      ((this.next = -1),
        (this.at = 1 / 0),
        (this.gx = 0),
        (this.gz = 0),
        (this.offset = {
          x: 0,
          y: 0,
          z: 0,
        }),
        (this.result = {
          time: 1 / 0,
          x: 0,
          z: 0,
        }));
    }
    reset() {
      ((this.next = -1), (this.at = 1 / 0));
    }
    update(vector) {
      if (vector.airTime >= this.next) {
        ((this.next = vector.airTime + 0.1), (this.at = 1 / 0));
        let t = 0;
        for (let j = 0.04; j <= 6; j += 0.04) {
          let r = pipeAirProfile(vector, j, this.offset);
          if (vector.y + r.y > pipeHeight(vector.x + r.x, vector.z + r.z)) {
            t = j;
            continue;
          }
          let i = t,
            a = j;
          for (let k = 0; k < 12; k++) {
            let j = (i + a) / 2,
              n = pipeAirProfile(vector, j, this.offset);
            vector.y + n.y > pipeHeight(vector.x + n.x, vector.z + n.z) ? (i = j) : (a = j);
          }
          let o = pipeAirProfile(vector, a, this.offset),
            s = pipeGradient(vector.x + o.x, vector.z + o.z);
          ((this.at = vector.airTime + a), (this.gx = s.x), (this.gz = s.z));
          break;
        }
      }
      return (
        (this.result.time = DeterministicMath.max(0, this.at - vector.airTime)),
        (this.result.x = this.gx),
        (this.result.z = this.gz),
        this.result
      );
    }
  },
  SPIN_OFF_SQUARE = (35 * DeterministicMath.PI) / 180,
  offMultiple = (e, t) => DeterministicMath.abs(e - DeterministicMath.round(e / t) * t),
  ASSIST_MIN = 0.5,
  ASSIST_HALF = 0.5,
  assistCurve = (e, t) => DeterministicMath.tan(t * DeterministicMath.atan(e)),
  assistStrength = (i) => DeterministicMath.max(ASSIST_MIN, Number.isFinite(i) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - i) / 1.2)) : 0),
  LandingAssist = class {
    constructor() {
      ((this.assist = new YawAssist(32)), (this.turn = new Quaternion()), (this.axis = new Vector3()));
    }
    reset() {
      this.assist.reset();
    }
    update(e, t, n, r, i, o, s, c = !1, l = 0, u = 0, d = !1, f = 0, p = 0) {
      let m = offMultiple(p, DeterministicMath.PI) > SPIN_OFF_SQUARE,
        h = assistStrength(i),
        update = this.assist.update(e, t, n, assistCurve(r, h), DeterministicMath.min(i, 0.3), o, s, c, assistCurve(l, h), u, d || m, f),
        _ = DeterministicMath.hypot(update.x, update.y, update.z);
      return _ < 1e-9
        ? update
        : (this.axis.set(update.x / _, update.y / _, update.z / _), this.turn.setFromAxisAngle(this.axis, 2 * DeterministicMath.atan2(_, update.w) * ASSIST_HALF));
    }
  };
function pipeAirRotation() {
  let airRotation = new AirRotation();
  return ((airRotation.judge.flatFromTakeoff = !0), (airRotation.judge.nameAsLanded = !0), airRotation);
}
var AirLevel = class {
  constructor() {
    this.level = new LevelAssist(32);
  }
  update(e, t, n, r, i = 0, o = 0, s = 0) {
    let c = DeterministicMath.max(ASSIST_MIN, s);
    return this.level.update(e, t, n, r, assistCurve(i, c), assistCurve(o, c), 1);
  }
};
function kickerCrossing(e, t, collisionStart, vector) {
  if (vector.z <= collisionStart.z) return null;
  for (let i of t) {
    if (collisionStart.z >= i.z || vector.z < i.z) continue;
    let t = (i.z - collisionStart.z) / (vector.z - collisionStart.z),
      a = collisionStart.x + (vector.x - collisionStart.x) * t;
    if (collisionStart.y + (vector.y - collisionStart.y) * t > e(a, i.z)) continue;
    let o = 0,
      s = t;
    for (let k = 0; k < 12; k++) {
      let t = (o + s) / 2,
        i = collisionStart.x + (vector.x - collisionStart.x) * t,
        a = collisionStart.z + (vector.z - collisionStart.z) * t;
      collisionStart.y + (vector.y - collisionStart.y) * t > e(i, a) ? (o = t) : (s = t);
    }
    let c = collisionStart.x + (vector.x - collisionStart.x) * s,
      l = collisionStart.z + (vector.z - collisionStart.z) * s;
    return {
      x: c,
      y: e(c, l),
      z: l,
    };
  }
  return null;
}
var WALL_PROBE_STEP = 0.16;
function terrainSlope(e, t, n) {
  let r = (e(t + 0.12, n) - e(t - 0.12, n)) / 0.24,
    i = (e(t, n + 0.12) - e(t, n - 0.12)) / 0.24;
  return {
    dx: r,
    dz: i,
    length: DeterministicMath.hypot(r, i),
  };
}
function wallHit(e, vector, n) {
  let r = n.x - vector.x,
    i = n.z - vector.z,
    hypot = DeterministicMath.hypot(r, i);
  if (hypot < 1e-7) return null;
  let s = DeterministicMath.max(1, DeterministicMath.ceil(hypot / WALL_PROBE_STEP)),
    c = e(vector.x, vector.z);
  for (let a = 1; a <= s; a++) {
    let o = a / s,
      l = vector.x + r * o,
      u = vector.z + i * o,
      d = e(l, u),
      f = d > c + 0.001;
    if (((c = d), !f || d < vector.y + (n.y - vector.y) * o - 0.1)) continue;
    let p = terrainSlope(e, l, u);
    if (!(p.length < 2.75 || r * p.dx + i * p.dz <= 0))
      return {
        t: (a - 1) / s,
        nx: -p.dx / p.length,
        nz: -p.dz / p.length,
      };
  }
  return null;
}
function snowWallContact(e, vector, n, r = 0.55) {
  let i = wallHit(e, vector, n),
    a = terrainSlope(e, n.x, n.z),
    o = (n.x - vector.x) * a.dx + (n.z - vector.z) * a.dz;
  if (!i && (e(n.x, n.z) < n.y - 0.1 || a.length < 2.75 || n.y > vector.y + 1e-6 || o < -1e-6)) return null;
  let s = i?.nx ?? -a.dx / a.length,
    c = i?.nz ?? -a.dz / a.length,
    l = i ? vector.x + (n.x - vector.x) * i.t : n.x,
    u = i ? vector.z + (n.z - vector.z) * i.t : n.z;
  for (let j = 0; j < 4 && !(terrainSlope(e, l, u).length < 2.75 && e(l, u) <= n.y + 0.1); j += 0.12)
    ((l += s * 0.12), (u += c * 0.12));
  return {
    x: l + s * r,
    z: u + c * r,
    nx: s,
    nz: c,
  };
}
function pipeSnowWall(e, collisionStart, n) {
  let r = n.x - collisionStart.x,
    i = n.z - collisionStart.z,
    hypot = DeterministicMath.hypot(r, i);
  if (hypot < 1e-7) return null;
  let s = r / hypot,
    c = i / hypot,
    l = hypot,
    u = DeterministicMath.max(1, DeterministicMath.ceil(l / WALL_PROBE_STEP)),
    d = l / u,
    f = e(collisionStart.x, collisionStart.z);
  for (let j = 1; j <= u; j++) {
    let r = d * j,
      i = collisionStart.x + s * r,
      o = collisionStart.z + c * r,
      l = e(i, o),
      u = (l - f) / d < -0.5;
    if (((f = l), !u)) continue;
    let p = terrainSlope(e, i, o);
    if (p.length < 2.75 || s * p.dx + c * p.dz >= -0.3) continue;
    let m = e(collisionStart.x, collisionStart.z),
      h = (e, t) => (DeterministicMath.abs(e) < DeterministicMath.abs(t) ? e : t),
      g = h((e(collisionStart.x + 0.4, collisionStart.z) - m) / 0.4, (m - e(collisionStart.x - 0.4, collisionStart.z)) / 0.4),
      _ = h((e(collisionStart.x, collisionStart.z + 0.4) - m) / 0.4, (m - e(collisionStart.x, collisionStart.z - 0.4)) / 0.4),
      v = g * s + _ * c;
    return {
      grade: DeterministicMath.abs(v) < 1 ? v : 0,
      dx: g,
      dz: _,
    };
  }
  return null;
}
var STANCE_UP = new Vector3(0, 1, 0),
  clampRagdoll = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  Ragdoll = class {
    get shedsEquipment() {
      return !this.gentle && this.age >= (this.bracing ? 0.13 : 0.025);
    }
    constructor(ground, snowWalls = !1) {
      ((this.collisions = null),
        (this.nodes = {}),
        (this.links = []),
        (this.velocity = new Vector3()),
        (this.rest = {}),
        (this.origin = new Vector3()),
        (this.before = new Vector3()),
        (this.q = new Quaternion()),
        (this.target = new Quaternion()),
        (this.stance = new Quaternion()),
        (this.normal = new Vector3()),
        (this.along = new Vector3()),
        (this.right = new Vector3()),
        (this.forward = new Vector3()),
        (this.basis = new Matrix4()),
        (this.delta = new Vector3()),
        (this.inverse = new Quaternion()),
        (this.offsets = []),
        (this.collisionStart = new Vector3()),
        (this.bends = {}),
        (this.identity = new Quaternion()),
        (this.bend = new Quaternion()),
        (this.slideHeading = 0),
        (this.yawCarry = 0),
        (this.slideOnBack = !1),
        (this.contacts = 0),
        (this.age = 0),
        (this.bracing = !1),
        (this.impact = 0),
        (this.gentle = !1),
        (this.ground = ground),
        (this.snowWalls = snowWalls));
      let n = (e, t, n, r, i, a = 1) => {
        ((this.rest[e] = new Vector3(t, n, r)),
          (this.nodes[e] = {
            p: new Vector3(),
            old: new Vector3(),
            frame: new Vector3(),
            radius: i,
            mass: a,
          }),
          this.offsets.push(new Vector3()));
      };
      (n(`Hips`, 0, 0.99, 0, 0.19, 7),
        n(`Chest`, 0, 1.43, 0, 0.21, 8),
        n(`Neck`, 0, 1.65, 0, 0.1, 2),
        n(`Head`, 0, 1.83, 0, 0.16, 3));
      for (let item of [`L`, `R`]) {
        let t = item === `L` ? -1 : 1;
        (n(`Leg_${item}`, t * 0.14, 0.99, 0, 0.14, 3),
          n(`Knee_${item}`, t * 0.14, 0.54, 0.045, 0.13, 2),
          n(`Foot_${item}`, t * 0.14, 0.14, 0, 0.11, 2),
          n(`Arm_${item}`, t * 0.245, 1.49, 0, 0.14, 2),
          n(`Elbow_${item}`, t * 0.44, 1.245, -0.012, 0.1),
          n(`Hand_${item}`, t * 0.47, 0.94, 0.09, 0.08));
        for (let [t, n] of [
          [`Leg_${item}`, `Knee_${item}`],
          [`Knee_${item}`, `Foot_${item}`],
          [`Arm_${item}`, `Elbow_${item}`],
          [`Elbow_${item}`, `Hand_${item}`],
        ])
          this.bends[n] = {
            parent: t,
            rest: this.rest[n].clone().sub(this.rest[t]),
            from: new Quaternion(),
          };
      }
      let list = [`Hips`, `Chest`, `Leg_L`, `Leg_R`, `Arm_L`, `Arm_R`, `Neck`, `Head`];
      for (let j = 0; j < list.length; j++)
        for (let t = j + 1; t < list.length; t++)
          this.links.push({
            a: list[j],
            b: list[t],
            length: this.rest[list[j]].distanceTo(this.rest[list[t]]),
            minimum: !1,
          });
      for (let [b, item] of Object.entries(this.bends))
        this.links.push({
          a: item.parent,
          b: b,
          length: item.rest.length(),
          minimum: !1,
        });
    }
    start(e, t, n, r, i, c, l, u, impact, f, p, m, g = 0, _ = !1, gentle = !1) {
      ((this.age = 0),
        (this.bracing = _),
        (this.impact = impact),
        (this.gentle = gentle),
        (this.contacts = 0),
        m
          ? quaternionFromEuler(this.q, 0, r, 0)
              .multiply(m)
              .multiply(quaternionFromAxisAngle(this.stance, STANCE_UP, g))
          : quaternionFromEuler(this.q, c, r + i, 0, `YXZ`),
        (this.slideHeading = DeterministicMath.hypot(l, u) > 0.5 ? DeterministicMath.atan2(l, u) : r),
        this.forward.set(0, 0, 1).applyQuaternion(this.q),
        (this.slideOnBack =
          new Vector3(0, 1, 0).applyQuaternion(this.q).y > 0.25
            ? this.forward.x * DeterministicMath.sin(this.slideHeading) + this.forward.z * DeterministicMath.cos(this.slideHeading) < 0
            : DeterministicMath.cos(g) < 0),
        (this.yawCarry = clampRagdoll(p * 0.025, -0.18, 0.18)));
      for (let item of Object.values(this.bends)) item.from.identity();
      (this.origin.set(e, t + 0.99, n),
        this.velocity.set(l * 0.94, -clampRagdoll(impact * (gentle ? 0.18 : 0.3), 0.4, 15), u * 0.94),
        this.pose(),
        this.resolveSnowWalls(!0),
        this.support());
      for (let item of Object.values(this.nodes))
        (item.old.copy(item.p).addScaledVector(this.velocity, -1 / 120), item.frame.copy(item.p));
    }
    seed(e) {
      if (!(!e.Hips || !e.Chest || !e.Leg_L || !e.Leg_R)) {
        (this.origin.copy(e.Hips),
          this.right.subVectors(e.Leg_R, e.Leg_L).normalize(),
          this.along.subVectors(e.Chest, e.Hips).normalize(),
          this.forward.crossVectors(this.right, this.along).normalize(),
          this.along.crossVectors(this.forward, this.right).normalize(),
          this.q.setFromRotationMatrix(this.basis.makeBasis(this.right, this.along, this.forward)),
          this.inverse.copy(this.q).invert());
        for (let [item, n] of Object.entries(this.bends))
          !e[item] ||
            !e[n.parent] ||
            (this.delta.subVectors(e[item], e[n.parent]).normalize().applyQuaternion(this.inverse),
            n.from.setFromUnitVectors(n.rest.clone().normalize(), this.delta));
        (this.pose(), this.resolveSnowWalls(!0), this.support());
        for (let item of Object.values(this.nodes))
          (item.old.copy(item.p).addScaledVector(this.velocity, -1 / 120), item.frame.copy(item.p));
      }
    }
    pose() {
      let e = 1 - DeterministicMath.exp(-this.age * 9);
      for (let [item, n] of Object.entries(this.nodes)) {
        let i = this.bends[item];
        i
          ? (quaternionSlerp(this.bend.copy(i.from), this.identity, e),
            n.p.copy(i.rest).applyQuaternion(this.bend).applyQuaternion(this.q).add(this.nodes[i.parent].p))
          : n.p.copy(this.rest[item]).sub(this.rest.Hips).applyQuaternion(this.q).add(this.origin);
      }
    }
    support() {
      let e = 0;
      for (let item of Object.values(this.nodes)) e = DeterministicMath.max(e, this.ground(item.p.x, item.p.z) + item.radius - item.p.y);
      if (e <= 0) return !1;
      this.origin.y += e;
      for (let item of Object.values(this.nodes)) item.p.y += e;
      return (this.contacts++, !0);
    }
    resolveSnowWalls(e = !1) {
      if (this.snowWalls)
        for (let item of Object.values(this.nodes)) {
          let vector = e
              ? {
                  x: this.origin.x,
                  y: item.p.y - item.radius,
                  z: this.origin.z,
                }
              : {
                  x: item.old.x,
                  y: item.old.y - item.radius,
                  z: item.old.z,
                },
            r = {
              x: item.p.x,
              y: item.p.y - item.radius,
              z: item.p.z,
            },
            i = snowWallContact(this.ground, vector, r, 0.18) ?? snowWallContact(this.ground, r, r, 0.18);
          if (!i) continue;
          let a = i.x - item.p.x,
            o = i.z - item.p.z;
          ((this.origin.x += a), (this.origin.z += o));
          for (let item of Object.values(this.nodes)) ((item.p.x += a), (item.p.z += o));
          let s = this.velocity.x * i.nx + this.velocity.z * i.nz;
          (s < 0 && ((this.velocity.x -= i.nx * s), (this.velocity.z -= i.nz * s)), this.contacts++);
        }
    }
    update(dt, t) {
      if (dt <= 0) return;
      for (let item of Object.values(this.nodes)) item.frame.copy(item.p);
      let n = DeterministicMath.max(1, DeterministicMath.ceil(dt * 120)),
        i = dt / n;
      this.contacts = 0;
      for (let j = 0; j < n; j++) {
        ((this.age += i), this.before.copy(this.origin));
        for (let item of Object.values(this.nodes)) item.old.copy(item.p);
        let { x: e, z: n } = this.origin;
        this.normal
          .set(
            this.ground(e - 0.3, n) - this.ground(e + 0.3, n),
            0.6,
            this.ground(e, n - 0.3) - this.ground(e, n + 0.3),
          )
          .normalize();
        let o = this.slideHeading + this.yawCarry * DeterministicMath.exp(-this.age * 3);
        if (
          (this.along
            .set(DeterministicMath.sin(o), 0, DeterministicMath.cos(o))
            .addScaledVector(this.normal, -(this.normal.x * DeterministicMath.sin(o) + this.normal.z * DeterministicMath.cos(o)))
            .normalize(),
          this.forward.copy(this.normal).multiplyScalar(this.slideOnBack ? 1 : -1),
          this.right.crossVectors(this.along, this.forward).normalize(),
          this.target.setFromRotationMatrix(this.basis.makeBasis(this.right, this.along, this.forward)),
          quaternionSlerp(this.q, this.target, 1 - DeterministicMath.exp(-(this.gentle ? 10 : this.bracing ? 8 : 7) * i)),
          (this.velocity.y -= 17.5 * i),
          this.velocity.multiplyScalar(DeterministicMath.exp(-(t ? (this.gentle ? 0.25 : 0.5) : 0.18) * i)),
          this.origin.addScaledVector(this.velocity, i),
          this.pose(),
          this.collisions)
        ) {
          let e = 0;
          for (let item of Object.values(this.nodes)) this.offsets[e++].subVectors(item.p, this.origin);
          (this.collisionStart.copy(this.before),
            this.collisions.move(this.collisionStart, this.origin, this.velocity, this.offsets, 0.21).touched &&
              (this.contacts++, this.pose()));
        }
        if ((this.resolveSnowWalls(), this.support())) {
          let e = this.velocity.dot(this.normal);
          e < 0 && this.velocity.addScaledVector(this.normal, -e);
          let t = this.velocity.length();
          this.velocity.multiplyScalar(DeterministicMath.max(0, 1 - (2.4 * i) / DeterministicMath.max(t, 0.001)));
        }
      }
    }
    sample(e, t, n) {
      let r = this.nodes[e];
      return n.copy(r.frame).lerp(r.p, clampRagdoll(t, 0, 1));
    }
    translate(e, t) {
      ((this.origin.x += e), (this.origin.z += t));
      for (let item of Object.values(this.nodes)) for (let r of [item.p, item.old, item.frame]) ((r.x += e), (r.z += t));
    }
  };
function impactKind(impact, t) {
  let n = impact / DeterministicMath.max(impact, t, 0.001);
  return impact < 3 ? `scrape` : impact < 14 || n < 0.48 ? `balance` : impact < 25 || n < 0.72 ? `fall` : `crash`;
}
function kickerShape(run, lipLength, lipAngle, r) {
  let i = (lipAngle * DeterministicMath.PI) / 180,
    atan = DeterministicMath.atan(r),
    s = DeterministicMath.sin(atan),
    c = DeterministicMath.cos(atan),
    l = DeterministicMath.sin(i),
    u = run - lipLength,
    radius = u / (l - s),
    f = radius * (c - DeterministicMath.cos(i)),
    tan = DeterministicMath.tan(i);
  return {
    radius: radius,
    rise: f + tan * lipLength,
    at: (e) => {
      if (e >= u) return f + tan * (e - u);
      let t = s + DeterministicMath.max(0, e) / radius;
      return radius * (c - DeterministicMath.sqrt(DeterministicMath.max(0, 1 - t * t)));
    },
  };
}
var halfpipeCourse = __export({
    AIR_ANGLE: () => HALFPIPE_AIR_ANGLE,
    AIR_GRAVITY: () => HALFPIPE_AIR_GRAVITY,
    AIR_RATE: () => HALFPIPE_AIR_RATE,
    AIR_REACH: () => 1,
    AIR_WINDOW: () => HALFPIPE_AIR_WINDOW,
    BRANCHES: () => HALFPIPE_BRANCHES,
    COURSE_LENGTH: () => 805,
    COURSE_WIDTH: () => 180,
    FINISH_HALF_WIDTH: () => 28,
    FINISH_Z: () => 780,
    FLAT_SLAM: () => 33,
    FLIP_RATE: () => HALFPIPE_FLIP_RATE,
    FORWARD_TUCK_SPEED: () => 18,
    FORWARD_TUCK_TIME: () => HALFPIPE_FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => HALFPIPE_FUNNEL_ANGLE,
    FUNNEL_PULL: () => HALFPIPE_FUNNEL_PULL,
    FUNNEL_REACH: () => HALFPIPE_FUNNEL_REACH,
    GRAB_SPIN_RATE: () => HALFPIPE_GRAB_SPIN_RATE,
    JIB_PLATFORMS: () => JIB_PLATFORMS,
    JIB_SECTIONS: () => HALFPIPE_JIB_SECTIONS,
    JUMPS: () => HALFPIPE_JUMPS,
    KICKER_BACK: () => KICKER_BACK,
    LIFT_DURATION: () => 161,
    LIFT_SPEED: () => 5,
    LIFT_TOWER_SPACING: () => 60,
    PARK_BANKS: () => PARK_BANKS,
    PARK_ENTRY_Z: () => 25,
    POP_CATCH: () => HALFPIPE_POP_CATCH,
    POP_CLEAR: () => HALFPIPE_POP_CLEAR,
    POP_CLIMB: () => POP_CLIMB,
    POP_GAP: () => HALFPIPE_POP_GAP,
    POP_KICK: () => 24,
    POP_STEP: () => HALFPIPE_POP_STEP,
    RAILS: () => HALFPIPE_RAILS,
    RAIL_HOPS: () => 2,
    RAIL_LIP: () => HALFPIPE_RAIL_LIP,
    RAIL_PULL: () => RAIL_PULL,
    RAIL_SPIN_RATE: () => HALFPIPE_RAIL_SPIN_RATE,
    RAIL_SWAPS: () => 2,
    ROLLERS: () => HALFPIPE_ROLLERS,
    SNOW_FORMS: () => HALFPIPE_SNOW_FORMS,
    SPIN_RATE: () => HALFPIPE_SPIN_RATE,
    SPIN_TURN_RATE: () => SPIN_TURN_RATE,
    SkiSimulation: () => HalfpipeSimulation,
    UP_RUN: () => 3,
    UP_START: () => HALFPIPE_UP_START,
    ZONES: () => HALFPIPE_ZONES,
    baseHeight: () => halfpipeBaseHeight,
    branchOffset: () => halfpipeBranchOffset,
    cabinTravel: () => halfpipeCabinTravel,
    center: () => halfpipeCenter,
    clamp: () => halfpipeClamp,
    climbsOut: () => halfpipeClimbsOut,
    courseTangent: () => halfpipeCourseTangent,
    damp: () => halfpipeDamp,
    groundHeight: () => halfpipeGroundHeight,
    groundLaunch: () => groundLaunch,
    groundPop: () => halfpipeGroundPop,
    jibGrooming: () => halfpipeJibGrooming,
    jibLips: () => halfpipeJibLips,
    jibSectionCenter: () => halfpipeJibSectionCenter,
    jibTerraces: () => jibTerraces,
    jumpCenter: () => halfpipeJumpCenter,
    jumpStyle: () => halfpipeJumpStyle,
    lerp: () => halfpipeLerp,
    liftX: () => halfpipeLiftX,
    lineDistance: () => halfpipeLineDistance,
    mountainHeight: () => halfpipeMountainHeight,
    mountainShoulder: () => mountainShoulder,
    onKickerWall: () => onKickerWall,
    parkBanks: () => parkBanks,
    parkGrooming: () => halfpipeParkGrooming,
    popLine: () => halfpipePopLine,
    railCrest: () => halfpipeRailCrest,
    railFrame: () => halfpipeRailFrame,
    railHeading: () => halfpipeRailHeading,
    railLipRun: () => railLipRun,
    railPoint: () => halfpipeRailPoint,
    railPopGap: () => railPopGap,
    railTop: () => halfpipeRailTop,
    rampHeight: () => halfpipeRampHeight,
    rampLaunch: () => halfpipeRampLaunch,
    riderSurface: () => halfpipeRiderSurface,
    sculptedSnow: () => halfpipeSculptedSnow,
    snowGrade: () => halfpipeSnowGrade,
    snowSurface: () => snowSurface,
    terrainHeight: () => halfpipeTerrainHeight,
    zoneAt: () => halfpipeZoneAt,
  }),
  halfpipeClamp = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  halfpipeLerp = (e, t, n) => e + (t - e) * n,
  halfpipeDamp = (e, t, n, r) => halfpipeLerp(e, t, 1 - DeterministicMath.exp(-n * r)),
  halfpipeLandingEase = (e) => {
    let t = halfpipeClamp(e, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  },
  halfpipeTableEase = (e) => {
    let t = halfpipeClamp(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  HALFPIPE_START_HEADING = DeterministicMath.atan(halfpipeCourseTangent(25));
(DeterministicMath.cos(HALFPIPE_START_HEADING), DeterministicMath.sin(HALFPIPE_START_HEADING), halfpipeBaseHeight(17));
var halfpipeJumpStyle = (e) =>
    e.kick === `high` ? `HIGH KICK` : e.kind === `step-up` ? `STEP UP` : e.kind === `hip` ? `HIP` : `FLOW`,
  _jumpCenterMap = new Map();
function halfpipeJumpCenter(halfpipeJump, t) {
  let get = _jumpCenterMap.get(halfpipeJump);
  (!get || !Object.is(get.z, halfpipeJump.z)) &&
    _jumpCenterMap.set(
      halfpipeJump,
      (get = {
        z: halfpipeJump.z,
        x: halfpipeCenter(halfpipeJump.z),
        tangent: halfpipeCourseTangent(halfpipeJump.z),
      }),
    );
  let r = DeterministicMath.max(0, t - halfpipeJump.z),
    i = get.x + get.tangent * r;
  return halfpipeLerp(halfpipeCenter(t), i, halfpipeTableEase(r / halfpipeJump.table)) + halfpipeJump.offset + halfpipeJump.transfer * halfpipeClamp(r / 65, 0, 1);
}
function halfpipeRampLaunch(halfpipeJump, speed, charge, travelHeading = 0) {
  let i = DeterministicMath.atan(DeterministicMath.tan((halfpipeJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.max(0.2, DeterministicMath.cos(travelHeading))),
    o = 1.2 + halfpipeClamp(charge, 0, 1) * 2.2;
  return {
    horizontal: speed * DeterministicMath.cos(i) - o * DeterministicMath.sin(i),
    vertical: speed * DeterministicMath.sin(i) + o * DeterministicMath.cos(i),
  };
}
var POP_CLIMB = DeterministicMath.tan((12 * DeterministicMath.PI) / 180),
  onHalfpipeKicker = (e, t) =>
    HALFPIPE_JUMPS.some((halfpipeJump) => {
      if (t < halfpipeJump.z - halfpipeJump.run || t > halfpipeJump.z + 1) return !1;
      let r = halfpipeJumpCenter(halfpipeJump, t),
        i = DeterministicMath.abs(e - r) - halfpipeJump.width / 2;
      return i >= 0 && i < 1.5 && halfpipeTerrainHeight(e, t) < halfpipeTerrainHeight(r + DeterministicMath.sign(e - r) * (halfpipeJump.width / 2 - 0.6), t) - 1;
    }),
  onKickerWall = (e, t) => {
    let n = !1;
    for (let halfpipeJump of HALFPIPE_JUMPS) {
      let i = t - halfpipeJump.z,
        mound = halfpipeJump.mound;
      if (i < -halfpipeJump.run || i > halfpipeJump.table + halfpipeJump.landing) continue;
      let s = mound?.shoulder ?? 3,
        c = DeterministicMath.abs(e - halfpipeJumpCenter(halfpipeJump, t)) - halfpipeJump.width / 2;
      if (c <= (mound?.height ? s - 1 : 1)) return !1;
      n ||= !!mound?.height && c < s + (mound.wall ?? 4) + 1;
    }
    return n;
  },
  MAX_WALK_SLOPE = DeterministicMath.tan((60 * DeterministicMath.PI) / 180);
function steepAhead(e, t, n, r) {
  for (let i = 1; i <= 5; i++) {
    let a = terrainSlope(halfpipeTerrainHeight, e + (n * i) / 10, t + (r * i) / 10);
    if (a.length >= MAX_WALK_SLOPE && a.dx * n + a.dz * r > 0) return !0;
  }
  return !1;
}
function groundLaunch(e, t, velocityX, velocityZ, i) {
  let { slope, crossSlope } = halfpipeRiderSurface(e, t, 0),
    c = HALFPIPE_JUMPS.some((halfpipeJump) => t >= halfpipeJump.z - halfpipeJump.run && t <= halfpipeJump.z && DeterministicMath.abs(e - halfpipeJumpCenter(halfpipeJump, t)) < halfpipeJump.width / 2);
  if (!c) {
    let n = halfpipeTerrainHeight(e, t);
    (steepAhead(e, t, 1, 0) ? (crossSlope = (n - halfpipeTerrainHeight(e - 0.5, t)) / 0.5) : steepAhead(e, t, -1, 0) && (crossSlope = (halfpipeTerrainHeight(e + 0.5, t) - n) / 0.5),
      steepAhead(e, t, 0, 1) ? (slope = (n - halfpipeTerrainHeight(e, t - 0.5)) / 0.5) : steepAhead(e, t, 0, -1) && (slope = (halfpipeTerrainHeight(e, t + 0.5) - n) / 0.5));
  }
  let l = (c ? 1.2 + halfpipeClamp(i, 0, 1) * 2.2 : 3.6 + halfpipeClamp(i, 0, 1) * 2.6) / DeterministicMath.hypot(crossSlope, 1, slope),
    u = crossSlope * velocityX + slope * velocityZ,
    d = DeterministicMath.hypot(velocityX, velocityZ) * POP_CLIMB;
  return {
    velocityX: velocityX - crossSlope * l,
    velocityZ: velocityZ - slope * l,
    vertical: (u > d && (onHalfpipeKicker(e, t) || onKickerWall(e, t)) ? d : u) + l,
  };
}
var halfpipeGroundPop = (e, t, velocityX, velocityZ, i) => groundLaunch(e, t, velocityX, velocityZ, i).vertical;
function kickerSideHeight(halfpipeJump, t, n) {
  let r = halfpipeJumpCenter(halfpipeJump, n),
    i = DeterministicMath.max(0.6, halfpipeJump.width / 2 - 0.05),
    o = DeterministicMath.max(r - i, DeterministicMath.min(r + i - 1, t - 0.5));
  return halfpipeTerrainHeight(o + 1, n) - halfpipeTerrainHeight(o, n);
}
function halfpipeSnowGrade(e, t, travelHeading) {
  for (let halfpipeJump of HALFPIPE_JUMPS)
    if (t <= halfpipeJump.z && t >= halfpipeJump.z - halfpipeJump.lipLength + 0.5 && DeterministicMath.abs(e - halfpipeJumpCenter(halfpipeJump, t)) < halfpipeJump.width / 2)
      return kickerSideHeight(halfpipeJump, e, t) * DeterministicMath.sin(travelHeading) + DeterministicMath.tan((halfpipeJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.cos(travelHeading);
  let r = DeterministicMath.sin(travelHeading) * 0.5,
    i = DeterministicMath.cos(travelHeading) * 0.5;
  return halfpipeTerrainHeight(e + r, t + i) - halfpipeTerrainHeight(e - r, t - i);
}
function halfpipeRiderSurface(e, t, heading, r = !1) {
  let i = pipeGradient(e, t);
  return {
    slope: i.x * DeterministicMath.sin(heading) + i.z * DeterministicMath.cos(heading),
    crossSlope: i.x * DeterministicMath.cos(heading) - i.z * DeterministicMath.sin(heading),
    lip: 0,
  };
}
var RAIL_FRAME_CACHE = new WeakMap();
function railFrameOf(halfpipeRail) {
  let get = RAIL_FRAME_CACHE.get(halfpipeRail);
  if (!get) {
    let n = DeterministicMath.atan(halfpipeCourseTangent(halfpipeRail.z)) + (halfpipeRail.angle * DeterministicMath.PI) / 180;
    ((get = {
      h: n,
      sin: DeterministicMath.sin(n),
      cos: DeterministicMath.cos(n),
      c: halfpipeCenter(halfpipeRail.z),
    }),
      RAIL_FRAME_CACHE.set(halfpipeRail, get));
  }
  return get;
}
var halfpipeRailHeading = (halfpipeRail) => railFrameOf(halfpipeRail).h;
function halfpipeRailPoint(halfpipeRail, t) {
  let railFrame = railFrameOf(halfpipeRail);
  return {
    x: railFrame.c + halfpipeRail.offset + railFrame.sin * halfpipeRail.length * t,
    z: halfpipeRail.z + railFrame.cos * halfpipeRail.length * t,
  };
}
function halfpipeRailFrame(halfpipeRail, t, n) {
  let railFrame = railFrameOf(halfpipeRail),
    i = t - railFrame.c - halfpipeRail.offset,
    a = n - halfpipeRail.z;
  return {
    t: (i * railFrame.sin + a * railFrame.cos) / halfpipeRail.length,
    side: i * railFrame.cos - a * railFrame.sin,
  };
}
var RAIL_PROFILES = {
    flat: () => 0,
    kink: (e) => (e < 0.3 ? 0.65 * halfpipeTableEase(e / 0.3) : e < 0.62 ? 0.65 : 0.65 * (1 - halfpipeTableEase((e - 0.62) / 0.38))),
    down: (e) => 0.35 - 0.6 * e,
    "down-flat-down": (e) => (e < 0.28 ? 0.36 * (1 - halfpipeTableEase(e / 0.28)) : e < 0.64 ? 0 : -0.25 * halfpipeTableEase((e - 0.64) / 0.36)),
    rainbow: (e) => 1.5 * DeterministicMath.sin(DeterministicMath.PI * e),
    cannon: (e) => 1.9 * DeterministicMath.pow(halfpipeTableEase((e - 0.55) / 0.45), 1.3),
  },
  HALFPIPE_UP_START = 0.5,
  halfpipeClimbsOut = (halfpipeRail) => halfpipeRail.entry === `ride` && halfpipeRail.profile !== `rainbow`,
  railClimb = (halfpipeRail, i) => (halfpipeClimbsOut(halfpipeRail) ? -HALFPIPE_UP_START * (1 - halfpipeTableEase((i * halfpipeRail.length) / 3)) : 0);
function halfpipeRailTop(halfpipeRail, t) {
  let n = halfpipeRailPoint(halfpipeRail, 0),
    r = halfpipeRailPoint(halfpipeRail, 1),
    i = halfpipeClamp(t, 0, 1);
  return halfpipeLerp(halfpipeGroundHeight(n.x, n.z), halfpipeGroundHeight(r.x, r.z), i) + halfpipeRail.height + RAIL_PROFILES[halfpipeRail.profile](i) + railClimb(halfpipeRail, i);
}
var HALFPIPE_RAIL_LIP = 8.5,
  railLipRun = (halfpipeRail) => halfpipeRail.entryRun ?? 8.5,
  HALFPIPE_POP_GAP = 2.5,
  HALFPIPE_POP_STEP = 0.8,
  HALFPIPE_POP_CLEAR = 0.35,
  HALFPIPE_POP_CATCH = 0.45,
  railPopGap = (halfpipeRail) => halfpipeRail.entryGap ?? 2.5,
  halfpipePopLine = (halfpipeRail) => halfpipeRailTop(halfpipeRail, 0) - ((halfpipeRailTop(halfpipeRail, 0.1) - halfpipeRailTop(halfpipeRail, 0)) / (0.1 * halfpipeRail.length)) * railPopGap(halfpipeRail),
  HALFPIPE_AIR_GRAVITY = GRAVITY,
  halfpipeRailCrest = (halfpipeRail) => (halfpipeRail.entry === `pop` ? -railPopGap(halfpipeRail) : 0),
  RAIL_POP_CACHE = new WeakMap();
function railPopFrame(halfpipeRail) {
  let get = RAIL_POP_CACHE.get(halfpipeRail);
  if (!get) {
    let n = railPopGap(halfpipeRail),
      r = halfpipeRailPoint(halfpipeRail, -n / halfpipeRail.length),
      i = halfpipeRail.entryHeight ?? halfpipePopLine(halfpipeRail) - (halfpipeRail.popStep ?? 0.8) - halfpipeGroundHeight(r.x, r.z),
      o = halfpipeRailHeading(halfpipeRail),
      s = DeterministicMath.sin(o) * 0.5,
      c = DeterministicMath.cos(o) * 0.5,
      l = halfpipeRail.popLaunch === `ballistic` ? halfpipeGroundHeight(r.x + s, r.z + c) - halfpipeGroundHeight(r.x - s, r.z - c) : 0;
    ((get = {
      height: i,
      power: ((DeterministicMath.tan(((halfpipeRail.popAngle ?? 24) * DeterministicMath.PI) / 180) - l) * (railLipRun(halfpipeRail) - n)) / i,
    }),
      RAIL_POP_CACHE.set(halfpipeRail, get));
  }
  return get;
}
function halfpipeJibLips(e, t) {
  let n = 0;
  for (let halfpipeRail of HALFPIPE_RAILS) {
    let i = halfpipeRailFrame(halfpipeRail, e, t),
      o = i.t * halfpipeRail.length;
    if (halfpipeRail.entry === `transfer` && o < 0) continue;
    let s = railLipRun(halfpipeRail);
    if (o < -s || o > halfpipeRail.length + 14 || DeterministicMath.abs(i.side) > 4.2) continue;
    let c = halfpipeRail.height + RAIL_PROFILES[halfpipeRail.profile](0) + railClimb(halfpipeRail, 0),
      l = halfpipeTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6),
      u;
    if (halfpipeRail.entry === `pop`) {
      let n = railPopFrame(halfpipeRail),
        i = railPopGap(halfpipeRail);
      if (halfpipeRail.popLaunch === `manual` && o <= -i) {
        let c = halfpipeRailPoint(halfpipeRail, -i / halfpipeRail.length),
          l = halfpipeGroundHeight(c.x, c.z) + n.height;
        u = DeterministicMath.max(0, l - halfpipeGroundHeight(e, t)) * halfpipeTableEase((o + s) / (s - i - 1.5));
      } else if (halfpipeRail.popLaunch === `ballistic` && o <= -i) {
        let e = (o + s) / (s - i);
        u = n.height * (halfpipeTableEase(e) + (e * e * e - e * e) * n.power);
      } else u = o <= -i ? n.height * DeterministicMath.pow((o + s) / (s - i), n.power) : n.height * (1 - halfpipeTableEase((o + i) / 1.4));
    } else u = halfpipeRail.entry === `transfer` ? 0 : c * (o <= 0 ? halfpipeTableEase(1 + o / s) : 1 - halfpipeTableEase(o / 3));
    let d = o - halfpipeRail.length,
      f =
        (halfpipeRail.exitLanding === !1 ? 0 : 1) *
        halfpipeTableEase((d + 0.5) / 3) *
        (1 - halfpipeTableEase((d - 2) / 12)) *
        DeterministicMath.min(0.42, DeterministicMath.max(0, halfpipeRail.height + RAIL_PROFILES[halfpipeRail.profile](1) - 0.3)),
      p =
        halfpipeTableEase((o - 2) / 5) *
        (1 - halfpipeTableEase((o - halfpipeRail.length + (halfpipeRail.exitLanding === !1 ? 5 : 3)) / 5)) *
        DeterministicMath.exp(-DeterministicMath.pow((DeterministicMath.abs(i.side) - 2.6) / 0.9, 2)) *
        0.22;
    n = DeterministicMath.max(n, (u + f) * l + p);
  }
  return n;
}
function halfpipeJibGrooming(e, t) {
  let n = 0;
  for (let halfpipeJibSection of HALFPIPE_JIB_SECTIONS) {
    let i = halfpipeTableEase((t - halfpipeJibSection.start + 16) / 14) * (1 - halfpipeTableEase((t - halfpipeJibSection.end - 4) / 16));
    n = DeterministicMath.max(n, i * (1 - halfpipeTableEase((DeterministicMath.abs(e - halfpipeJibSectionCenter(halfpipeJibSection, t)) - halfpipeJibSection.halfWidth) / 10)));
  }
  return n;
}
var blendMound = (e, t) => {
    let n = DeterministicMath.min(0.8, e, t);
    return DeterministicMath.max(e, t) + (n > 0 ? DeterministicMath.pow(DeterministicMath.max(0, 1 - DeterministicMath.abs(e - t) / n), 2) * n * 0.25 : 0);
  },
  KICKER_BACK = 0.65,
  MOUND_CACHE = new WeakMap();
function moundHeight(halfpipeJump, t, n) {
  let r = n - halfpipeJump.z,
    mound = halfpipeJump.mound;
  if (r < -halfpipeJump.run) return 0;
  let get = MOUND_CACHE.get(halfpipeJump);
  if (!get) {
    let t = halfpipeJump.z - halfpipeJump.run;
    ((get = kickerShape(halfpipeJump.run, halfpipeJump.lipLength, halfpipeJump.lipAngle, halfpipeBaseHeight(t + 0.5) - halfpipeBaseHeight(t - 0.5))), MOUND_CACHE.set(halfpipeJump, get));
  }
  let s, c;
  if (r <= 0) ((s = DeterministicMath.max(0, halfpipeBaseHeight(halfpipeJump.z - halfpipeJump.run) + get.at(r + halfpipeJump.run) - halfpipeBaseHeight(n))), (c = (s * mound.height) / halfpipeJump.height));
  else {
    let t = halfpipeClamp((r - halfpipeJump.table) / halfpipeJump.landing, 0, 1),
      a = t * t * t * (35 + t * (-105 + t * (126 + t * (-70 + 15 * t)))),
      o = halfpipeLerp(halfpipeLandingEase(t), a, mound.landingBias ?? 0);
    ((c = (mound.height + (mound.levelLanding ? halfpipeBaseHeight(halfpipeJump.z) - halfpipeBaseHeight(n) : 0)) * (1 - o)),
      (s = c + (halfpipeJump.height - mound.height) * (1 - halfpipeTableEase(r / KICKER_BACK))));
  }
  let l = DeterministicMath.abs(t - halfpipeJumpCenter(halfpipeJump, n)),
    u = halfpipeJump.width / 2,
    d = 1 - halfpipeClamp((l - u) / 0.55, 0, 1),
    f = 1 - halfpipeClamp((l - u - (mound.shoulder ?? 3)) / (mound.wall ?? 4), 0, 1);
  return (c + (s - c) * d) * f;
}
function halfpipeRampHeight(e, t) {
  let n = 0;
  for (let halfpipeJump of HALFPIPE_JUMPS) {
    let i = t - halfpipeJump.z,
      o = halfpipeJump.approach ?? (halfpipeJump.main ? 64 : 42);
    if (i < -halfpipeJump.run - o || i > halfpipeJump.table + halfpipeJump.landing) continue;
    if (halfpipeJump.mound) {
      n = blendMound(n, moundHeight(halfpipeJump, e, t));
      continue;
    }
    let s = DeterministicMath.abs(e - halfpipeJumpCenter(halfpipeJump, t)),
      c = i > 0 ? (halfpipeJump.kick === `high` ? 13 : 8) * halfpipeTableEase(i / halfpipeJump.table) : 0,
      l = halfpipeJump.foundation ?? (halfpipeJump.main ? 2 : 0.9),
      u = halfpipeLerp(9, 2.4, halfpipeTableEase((i + halfpipeJump.run) / (halfpipeJump.run * 0.7))),
      d = halfpipeTableEase((halfpipeJump.width / 2 + c + (i > 0.65 ? 9 : u) - s) / (i > 0.65 ? 9 : u)),
      f = l * halfpipeTableEase((i + halfpipeJump.run + o) / o) * (1 - halfpipeTableEase((i - 2) / (halfpipeJump.table * 0.55))) * halfpipeTableEase((halfpipeJump.width / 2 + 12 - s) / 7);
    if (i < -halfpipeJump.run) n = blendMound(n, f);
    else if (i <= 0) {
      let e = halfpipeJump.z - halfpipeJump.lipLength,
        tan = DeterministicMath.tan((halfpipeJump.lipAngle * DeterministicMath.PI) / 180),
        s = halfpipeJump.height - tan * halfpipeJump.lipLength + halfpipeBaseHeight(halfpipeJump.z) - halfpipeBaseHeight(e),
        c = ((tan - (halfpipeBaseHeight(e + 0.5) - halfpipeBaseHeight(e - 0.5))) * (halfpipeJump.run - halfpipeJump.lipLength)) / (s - l),
        u =
          i >= -halfpipeJump.lipLength
            ? halfpipeJump.height + tan * i + halfpipeBaseHeight(halfpipeJump.z) - halfpipeBaseHeight(t)
            : l + DeterministicMath.pow((i + halfpipeJump.run) / (halfpipeJump.run - halfpipeJump.lipLength), DeterministicMath.max(1.5, c)) * (s - l);
      ((f = DeterministicMath.max(f, u * d)), (n = blendMound(n, f)));
    } else {
      let e = halfpipeTableEase(i / halfpipeJump.table),
        t = 1 - halfpipeLandingEase((i - halfpipeJump.table) / halfpipeJump.landing),
        o = halfpipeBaseHeight(halfpipeJump.z) + halfpipeJump.height + halfpipeJump.landingRise - halfpipeBaseHeight(halfpipeJump.z + halfpipeJump.table),
        s = e * t * o,
        c = halfpipeJump.height * (1 - halfpipeTableEase(i / KICKER_BACK)),
        l = DeterministicMath.max(0, 1 - DeterministicMath.abs(c - s) / 0.8);
      n = blendMound(n, DeterministicMath.max(f, (DeterministicMath.max(c, s) + l * l * 0.2) * d));
    }
  }
  return n;
}
function halfpipeSculptedSnow(e, t) {
  let n = e - halfpipeCenter(t),
    r = 0;
  for (let halfpipeSnowForm of HALFPIPE_SNOW_FORMS) {
    let i = (t - halfpipeSnowForm.z) / halfpipeSnowForm.radiusZ;
    if (DeterministicMath.abs(i) > 2.8) continue;
    let o = (n - halfpipeSnowForm.offset) / halfpipeSnowForm.radiusX;
    r += halfpipeSnowForm.height * DeterministicMath.exp(-o * o * 1.5 - i * i * 1.8);
  }
  return r;
}
function jibTerraces(e, t) {
  let n = 0;
  for (let jibPlatform of JIB_PLATFORMS) {
    let i = DeterministicMath.abs(e - halfpipeCenter(t) - jibPlatform.offset);
    if (i > jibPlatform.halfWidth + jibPlatform.cut || t < jibPlatform.start - jibPlatform.approach || t > jibPlatform.end + jibPlatform.exit) continue;
    let o = halfpipeTableEase((t - jibPlatform.start + jibPlatform.approach) / jibPlatform.approach) * (1 - halfpipeTableEase((t - jibPlatform.end) / jibPlatform.exit)),
      s =
        (jibPlatform.height +
          (jibPlatform.level === void 0 ? 0 : halfpipeBaseHeight(jibPlatform.level) - halfpipeBaseHeight(t)) +
          (jibPlatform.stepRise ?? 0) * halfpipeTableEase((t - jibPlatform.start - 13) / 20) -
          (jibPlatform.descent ? jibPlatform.descent.drop * halfpipeClamp((t - jibPlatform.descent.start) / (jibPlatform.descent.end - jibPlatform.descent.start), 0, 1) : 0)) *
        o;
    if (jibPlatform.downhillApproach && t < jibPlatform.start) {
      let e = jibPlatform.start - jibPlatform.approach,
        n = halfpipeClamp((t - e) / jibPlatform.approach, 0, 1),
        i = halfpipeBaseHeight(e),
        o = halfpipeBaseHeight(jibPlatform.level ?? jibPlatform.start) + jibPlatform.height,
        c = DeterministicMath.min(0, (o - i) / jibPlatform.approach),
        l = halfpipeClamp(halfpipeBaseHeight(e + 0.5) - halfpipeBaseHeight(e - 0.5), c * 3, 0),
        u = jibPlatform.level === void 0 ? halfpipeClamp(halfpipeBaseHeight(jibPlatform.start + 0.5) - halfpipeBaseHeight(jibPlatform.start - 0.5), c * 3, 0) : 0,
        d = n * n,
        f = d * n,
        p =
          (2 * f - 3 * d + 1) * i + (f - 2 * d + n) * jibPlatform.approach * l + (-2 * f + 3 * d) * o + (f - d) * jibPlatform.approach * u;
      s = DeterministicMath.max(0, p - halfpipeBaseHeight(t));
    }
    n = DeterministicMath.max(n, s * (1 - halfpipeClamp((i - jibPlatform.halfWidth) / jibPlatform.cut, 0, 1)));
  }
  for (let halfpipeJibSection of HALFPIPE_JIB_SECTIONS) {
    if (halfpipeJibSection.branch === void 0 || t < halfpipeJibSection.start - 50 || t > halfpipeJibSection.end + 16) continue;
    let i = 1 - halfpipeTableEase((DeterministicMath.abs(e - halfpipeJibSectionCenter(halfpipeJibSection, t)) - halfpipeJibSection.halfWidth - 2) / 7);
    if (!i) continue;
    let o = halfpipeTableEase((t - halfpipeJibSection.start + 50) / 34) * (1 - halfpipeTableEase((t - halfpipeJibSection.end + 4) / 20)),
      s = halfpipeBaseHeight(halfpipeJibSection.start - 16) + 1.2 - (t - halfpipeJibSection.start + 16) * 0.075;
    n = DeterministicMath.max(n, halfpipeClamp(s - halfpipeBaseHeight(t), 0, 3.5) * o * i);
  }
  return n;
}
function parkBanks(e, t) {
  let n = 0;
  for (let parkBank of PARK_BANKS) {
    let i = DeterministicMath.abs(t - parkBank.z) / parkBank.radiusZ;
    if (i >= 1) continue;
    let o = DeterministicMath.abs(e - halfpipeCenter(t) - parkBank.offset) / parkBank.radiusX;
    o < 1 && (n = DeterministicMath.max(n, parkBank.height * (1 - halfpipeTableEase(i)) * (1 - halfpipeTableEase(o))));
  }
  return n;
}
function halfpipeParkGrooming(e, t) {
  let n = 0;
  for (let halfpipeJump of HALFPIPE_JUMPS) {
    let i = t - halfpipeJump.z,
      o = halfpipeJump.mound ? 20 : 12;
    if (i < -halfpipeJump.run - o || i > halfpipeJump.table + halfpipeJump.landing + 15) continue;
    let s = DeterministicMath.abs(e - halfpipeJumpCenter(halfpipeJump, t)),
      c = i > 0 ? (halfpipeJump.kick === `high` ? 13 : 8) * halfpipeTableEase(i / halfpipeJump.table) : 0;
    n = DeterministicMath.max(
      n,
      halfpipeTableEase((i + halfpipeJump.run + o) / 16) * (1 - halfpipeTableEase((i - halfpipeJump.table - halfpipeJump.landing + 8) / 23)) * (1 - halfpipeTableEase((s - halfpipeJump.width / 2 - c - 2) / 12)),
    );
  }
  return DeterministicMath.max(n, halfpipeJibGrooming(e, t));
}
function halfpipeGroundHeight(e, t) {
  return pipeHeight(e, t);
}
function halfpipeTerrainHeight(e, t) {
  let n = snowSurface(e, t);
  return DeterministicMath.max(n, stairHeight(e, t, n));
}
function snowSurface(e, t) {
  return halfpipeGroundHeight(e, t) + halfpipeJibLips(e, t);
}
var STAIR_RAIL = HALFPIPE_RAILS.find((halfpipeRail) => halfpipeRail.stairs),
  STAIR_BEFORE = 1.2,
  STAIR_AFTER = 1.5,
  STAIR_SIDE = 0.45,
  STAIR_BOUNDS = (() => {
    if (!STAIR_RAIL?.stairs) return null;
    let e = [halfpipeRailPoint(STAIR_RAIL, 0), halfpipeRailPoint(STAIR_RAIL, 1)],
      t = STAIR_RAIL.stairs.width + STAIR_SIDE + 2;
    return {
      minX: DeterministicMath.min(e[0].x, e[1].x) - t,
      maxX: DeterministicMath.max(e[0].x, e[1].x) + t,
      minZ: DeterministicMath.min(e[0].z, e[1].z) - t,
      maxZ: DeterministicMath.max(e[0].z, e[1].z) + t,
    };
  })();
function stairHeight(e, t, n) {
  let halfpipeRail = STAIR_RAIL,
    i = STAIR_BOUNDS;
  if (!halfpipeRail?.stairs || !i || e < i.minX || e > i.maxX || t < i.minZ || t > i.maxZ) return -1 / 0;
  let { width, steps, clearance } = halfpipeRail.stairs,
    l = (halfpipeRail.length - 1) / steps,
    u = (halfpipeRail.stairs.railSide === `right` ? 1 : halfpipeRail.stairs.railSide === `left` ? -1 : 0) * (width / 2 - 0.12),
    d = halfpipeRailFrame(halfpipeRail, e, t),
    f = d.t * halfpipeRail.length,
    p = DeterministicMath.abs(d.side - u) - width / 2,
    m = 0.5,
    h = m + steps * l;
  if (p > STAIR_SIDE || f < m - STAIR_BEFORE || f > h + STAIR_AFTER) return -1 / 0;
  let g = (e) => halfpipeRailTop(halfpipeRail, halfpipeClamp(e, 0, halfpipeRail.length) / halfpipeRail.length) - clearance,
    _ = f <= m + l ? g(m) : g(f <= h ? f - l : h - l),
    v = halfpipeTableEase((f - m + STAIR_BEFORE) / STAIR_BEFORE) * (1 - halfpipeTableEase((f - h) / STAIR_AFTER)) * (1 - halfpipeTableEase(p / STAIR_SIDE));
  return n + DeterministicMath.max(0, _ - n) * v;
}
function halfpipeMountainHeight(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.abs(e - halfpipeCenter(t)) - 115),
    r = DeterministicMath.sin(t * 0.006 + e * 0.003) * 0.4 + DeterministicMath.cos(t * 0.012 - e * 0.008) * 0.21 + DeterministicMath.sin(t * 0.021 + e * 0.013) * 0.12;
  return pipeWave(e, t, halfpipeBaseHeight(t) + mountainShoulder(e - halfpipeCenter(t), t) + DeterministicMath.pow(n, 0.84) * (0.64 + r * 0.88) + DeterministicMath.max(0, -t - 100) * 0.54) - 2;
}
function halfpipeLiftX(e, lane = 0) {
  return -36 + lane;
}
function halfpipeCabinTravel(liftClock, cabinIndex = 0, n = 6) {
  let r = (((liftClock / 161 + (cabinIndex / n) * 2) % 2) + 2) % 2,
    i = (DeterministicMath.PI * 3) / 2,
    o = r * 805;
  if (DeterministicMath.abs(o - 805) < i) {
    let e = (o - 805 + i) / 3;
    return {
      up: r < 1,
      z: -3 * DeterministicMath.sin(e),
      lane: -3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let s = o > 2 * 805 - i ? o - 2 * 805 : o;
  if (DeterministicMath.abs(s) < i) {
    let e = (s + i) / 3;
    return {
      up: r < 1,
      z: 805 + 3 * DeterministicMath.sin(e),
      lane: 3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let c = (r < 1 ? 1 - r : r - 1) * 805,
    l = (e) => i * (1 - halfpipeTableEase((e - i) / (50 - i))),
    u = c - l(c) + l(805 - c);
  return {
    up: r < 1,
    z: u,
    lane: r < 1 ? -3 : 3,
    p: r,
  };
}
function halfpipeZoneAt(e) {
  let t = HALFPIPE_ZONES[0][1];
  for (let [halfpipeZone, r] of HALFPIPE_ZONES) e >= halfpipeZone && (t = r);
  return t;
}
var HALFPIPE_SPIN_RATE = 6.3,
  HALFPIPE_RAIL_SPIN_RATE = 4.2,
  RAIL_PULL = HALFPIPE_AIR_GRAVITY * 0.5,
  HALFPIPE_FLIP_RATE = HALFPIPE_SPIN_RATE,
  SPIN_TURN_RATE = HALFPIPE_SPIN_RATE * 1.08,
  HALFPIPE_GRAB_SPIN_RATE = SPIN_TURN_RATE * 1.4,
  SPIN_DAMPING = 6.5,
  dampSpin = (e, t, n, r, i = 28) => halfpipeDamp(e, t, t ? (r ? i : 10) : SPIN_DAMPING, n),
  HALFPIPE_FORWARD_TUCK_TIME = 1.25,
  HALFPIPE_FUNNEL_REACH = 1.5,
  HALFPIPE_FUNNEL_ANGLE = (25 * DeterministicMath.PI) / 180,
  HALFPIPE_FUNNEL_PULL = 1 / 12,
  HALFPIPE_AIR_ANGLE = (35 * DeterministicMath.PI) / 180,
  HALFPIPE_AIR_RATE = 0.7,
  HALFPIPE_AIR_WINDOW = 0.45,
  headingDelta = (travelHeading, t) => DeterministicMath.atan2(DeterministicMath.sin(travelHeading - t), DeterministicMath.cos(travelHeading - t)),
  HalfpipeSimulation = class e {
    constructor() {
      ((this.equipmentDetached = !1),
        (this.collisions = null),
        (this.collisionStart = new Vector3()),
        (this.collisionEnd = new Vector3()),
        (this.collisionVelocity = new Vector3()),
        (this.collisionOffsets = [new Vector3(0, 0.28, 0), new Vector3(0, 0.85, 0), new Vector3(0, 1.47, 0)]),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.switchStance = !1),
        (this.x = halfpipeCenter(90)),
        (this.z = 90),
        (this.y = halfpipeTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.carveTransfer = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.airTime = 0),
        (this.maxAir = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.grabLedger = new GrabLedger()),
        (this.scoreFactors = null),
        (this.lastScoreFactors = null),
        (this.spin = 0),
        (this.flip = 0),
        (this.grabTime = 0),
        (this.trickScore = 0),
        (this.score = 0),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.butter = new Butter()),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.trick = ``),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.elapsed = 0),
        (this.liftTime = 0),
        (this.liftClock = 0),
        (this.runs = 0),
        (this.crashes = 0),
        (this.cabinIndex = 0),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.previousSteer = 0),
        (this.corkSet = !1),
        (this.railPitchHeld = 0),
        (this.rollVelocity = 0),
        (this.airRotation = pipeAirRotation()),
        (this.airOrientation = this.airRotation.orientation),
        (this.landingAssist = new LandingAssist()),
        (this.airLevel = new AirLevel()),
        (this.groundTarget = new Quaternion()),
        (this.poleProgressZ = 14),
        (this.pipePopBuffer = 0),
        (this.pipeScoredZ = -1 / 0),
        (this.pipeTakeoffZ = -1 / 0),
        (this.pipeShare = 1),
        (this.pipeSameSpot = !1),
        (this.pipeRecentAirs = []),
        (this.pipeSpot = new PipeSpot()),
        (this.landingUp = new Vector3()),
        (this.landingNormal = new Vector3()),
        (this.stanceTurn = new Quaternion()),
        (this.landingSettling = !1),
        (this.ragdoll = new Ragdoll(halfpipeTerrainHeight, PIPE_LIMITS.snowWalls)),
        (this.crashDuration = 0),
        (this.crashSeverity = 0),
        (this.recovery = 0),
        (this.landingSpin = 0),
        (this.landingFlip = 0),
        (this.crashTime = 0),
        (this.landing = 0),
        (this.landingImpact = 0),
        (this.landingBoost = 0),
        (this.crouch = 0),
        (this.grind = !1),
        (this.jumpHeld = !1),
        (this.charge = 0),
        (this.topSpeed = 0),
        (this.skid = 0),
        (this.skidSide = 1),
        (this.polePhase = 0),
        (this.poling = 0),
        (this.takeoffKick = 0),
        (this.jumpDistance = 0),
        (this.lastJumpDistance = 0),
        (this.recoveryPushTime = 0),
        (this.event = ``),
        (this.rail = null),
        (this.railT = 0),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.barSave = null),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railTarget = null),
        (this.railSteer = 0),
        (this.railPresses = 0),
        (this.chain = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.airRepeatKey = ``),
        (this.chainRepeatKeys = []),
        (this.trickTally = new Map()),
        (this.repeat = 0),
        (this.lost = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.board = !1),
        (this.airSource = `jump`),
        (this.airGrid = SPIN_STEPS));
    }
    collideWithSnow() {
      if (!PIPE_LIMITS.snowWalls || this.rail || this.crashTime > 0) return !1;
      let e = snowWallContact(halfpipeTerrainHeight, this.collisionStart, this) ?? (this.airborne && this.vy < 0 ? snowWallContact(halfpipeTerrainHeight, this, this) : null);
      if (!e) return !1;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
        landingImpact = DeterministicMath.max(0, -this.velocityX * e.nx - this.velocityZ * e.nz);
      ((this.x = e.x),
        (this.z = e.z),
        this.airborne || (this.y = halfpipeTerrainHeight(this.x, this.z)),
        (this.velocityX += e.nx * landingImpact),
        (this.velocityZ += e.nz * landingImpact));
      let r = impactKind(landingImpact, hypot);
      return r === `fall` || r === `crash`
        ? ((this.landingImpact = landingImpact), this.beginCrash(landingImpact, !1, r), !0)
        : ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          r === `balance` &&
            ((this.landingSpin = halfpipeClamp(((e.nx * DeterministicMath.cos(this.heading) - e.nz * DeterministicMath.sin(this.heading)) * landingImpact) / 16, -0.8, 0.8)),
            (this.landingFlip = halfpipeClamp((-(e.nx * DeterministicMath.sin(this.heading) + e.nz * DeterministicMath.cos(this.heading)) * landingImpact) / 20, -0.6, 0.6))),
          !1);
    }
    leaveSnowEdge(e) {
      if (!PIPE_LIMITS.snowWalls) return;
      let t = pipeSnowWall(halfpipeTerrainHeight, this.collisionStart, this);
      if (!t) return;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ);
      this.y = this.collisionStart.y;
      let r = DeterministicMath.cos(this.heading),
        i = DeterministicMath.sin(this.heading),
        o = railLeanPose(t.dx * i + t.dz * r, this.spin, this.edge, new Quaternion(), t.dx * r - t.dz * i);
      (this.takeoff(t.grade * hypot, hypot, `ground`, o),
        (this.takeoffKick = 0),
        (this.railPitchHeld = Number(e.forward) | (Number(e.brake) << 1)),
        (this.charge = 0));
    }
    collideWithPark() {
      if (!this.collisions || this.rail || this.crashTime > 0) return !1;
      (this.collisionEnd.set(this.x, this.y, this.z),
        this.collisionVelocity.set(this.velocityX, this.airborne ? this.vy : 0, this.velocityZ));
      let e = this.collisionVelocity.length(),
        t = this.airborne
          ? -1
          : HALFPIPE_RAILS.findIndex((halfpipeRail) => {
              let t = halfpipeRailFrame(halfpipeRail, this.x, this.z),
                n = halfpipeRailHeading(halfpipeRail);
              return (
                halfpipeRail.entry === `ride` &&
                t.t >= -0.7 / halfpipeRail.length &&
                t.t < 0 &&
                DeterministicMath.abs(t.side) < halfpipeRail.width / 2 + 0.1 &&
                this.y >= halfpipeRailTop(halfpipeRail, 0) - 0.65 &&
                this.velocityX * DeterministicMath.sin(n) + this.velocityZ * DeterministicMath.cos(n) > 0
              );
            }),
        move = this.collisions.move(
          this.collisionStart,
          this.collisionEnd,
          this.collisionVelocity,
          this.collisionOffsets,
          0.27,
          t >= 0 ? `rail-${t}` : ``,
        );
      if (!move.touched) return !1;
      ((this.x = this.collisionEnd.x),
        (this.y = this.collisionEnd.y),
        (this.z = this.collisionEnd.z),
        (this.velocityX = this.collisionVelocity.x),
        (this.velocityZ = this.collisionVelocity.z),
        this.airborne && (this.vy = this.collisionVelocity.y));
      let r = impactKind(move.impact, e);
      if (r === `fall` || r === `crash`)
        return ((this.landingImpact = move.impact), this.beginCrash(move.impact, !1, r), (this.notice = `BAIL`), !0);
      if (
        ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
        this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        r === `balance` && !this.airborne)
      ) {
        let e = move.normal.x * DeterministicMath.cos(this.heading) - move.normal.z * DeterministicMath.sin(this.heading),
          t = move.normal.x * DeterministicMath.sin(this.heading) + move.normal.z * DeterministicMath.cos(this.heading);
        ((this.landingSpin = halfpipeClamp((e * move.impact) / 16, -0.8, 0.8)),
          (this.landingFlip = halfpipeClamp((-t * move.impact) / 20, -0.6, 0.6)));
      }
      return !1;
    }
    get trickEvent() {
      let event = this.event;
      if (!event || event === `arrive`) return null;
      let t = (event === `land` && !this.rail) || event === `butter`;
      return {
        t: this.elapsed,
        kind: event,
        text: event === `crash` || t ? this.notice : this.chain.length ? this.trick : ``,
        score: event === `crash` ? this.lost : t ? this.lastScore : 0,
        impact: this.landingImpact,
      };
    }
    toLobby() {
      ((this.pipePopBuffer = 0),
        this.butter.reset(),
        (this.railPitchHeld = 0),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.crashTime = 0),
        (this.recovery = 0),
        (this.airborne = !1),
        (this.rail = null),
        (this.grind = !1),
        (this.x = halfpipeCenter(90)),
        (this.z = 90),
        (this.y = halfpipeTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.vy = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.skid = 0),
        (this.crouch = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.spinVelocity = 0),
        (this.flipVelocity = 0),
        (this.spinWindup = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.landingPrepare = 0),
        (this.trick = ``),
        (this.trickScore = 0),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.liftTime = 0),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.switchStance = !1),
        this.clearChain());
    }
    boardLift(liftClock) {
      if ((this.butter.reset(), !(this.phase !== `intro` && this.phase !== `finished`))) {
        if (
          ((this.phase = `gondola`),
          (this.liftTime = 0),
          (this.speed = 0),
          (this.paused = !1),
          (this.liftClock = liftClock ?? 0),
          (this.cabinIndex = 0),
          liftClock !== void 0)
        ) {
          let t = 1 / 0;
          for (let cabinIndex = 0; cabinIndex < 6; cabinIndex++) {
            let r = halfpipeCabinTravel(liftClock, cabinIndex);
            r.up && r.p < t && ((t = r.p), (this.cabinIndex = cabinIndex));
          }
        }
        ((this.airborne = !1),
          (this.grind = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.crouch = 0),
          this.placeOnTow());
      }
    }
    placeOnTow() {
      let e = halfpipeCabinTravel(this.liftClock, this.cabinIndex),
        t = halfpipeCabinTravel(this.liftClock + 0.03, this.cabinIndex);
      ((this.z = e.z),
        (this.x = halfpipeLiftX(e.z, e.lane)),
        (this.y = halfpipeTerrainHeight(this.x, this.z)),
        (this.heading = DeterministicMath.atan2(halfpipeLiftX(t.z, t.lane) - this.x, t.z - this.z)),
        (this.travelHeading = this.heading),
        (this.speed = 805 / 161));
    }
    arrive() {
      (Object.assign(this, new e(), {
        liftClock: this.liftClock,
        liftTime: this.liftTime,
        cabinIndex: this.cabinIndex,
        runs: this.runs,
        collisions: this.collisions,
      }),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `skiing`),
        (this.z = 14),
        (this.x = -2),
        (this.y = halfpipeTerrainHeight(this.x, 14)),
        (this.speed = 3),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = DeterministicMath.atan(halfpipeCourseTangent(14))),
        (this.travelHeading = this.heading),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.pipeScoredZ = -1 / 0),
        (this.pipeTakeoffZ = -1 / 0),
        (this.pipeShare = 1),
        (this.pipeRecentAirs = []),
        (this.elapsed = 0),
        (this.score = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.crashes = 0),
        (this.crashTime = 0),
        (this.landingImpact = 0),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.switchStance = !1),
        (this.trick = ``),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.topSpeed = 0),
        (this.spin = 0),
        (this.flip = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.skid = 0),
        (this.poling = 0),
        (this.polePhase = 0),
        (this.lastJumpDistance = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.spinReversal = this.flipReversal = 0),
        (this.rail = null),
        (this.grind = !1),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        this.clearChain(),
        this.trickTally.clear(),
        (this.lost = 0),
        (this.notice = `FIND YOUR LINE`),
        (this.noticeTime = 3),
        (this.event = `arrive`));
    }
    fastTravel() {
      if (this.phase !== `gondola` || this.paused) return;
      let e = (1 - halfpipeCabinTravel(this.liftClock, this.cabinIndex).p) * 161;
      ((this.liftClock += e), (this.liftTime += e), this.arrive());
    }
    recover() {
      ((this.pipePopBuffer = 0),
        this.butter.reset(!0),
        (this.lastScoreFactors = null),
        this.phase === `skiing` &&
          ((this.railPitchHeld = 0),
          (this.landingSettling = !1),
          this.landingAssist.reset(),
          (this.recoveryPushTime = 0),
          (this.x = halfpipeCenter(this.z)),
          (this.y = halfpipeTerrainHeight(this.x, this.z)),
          (this.vy = 0),
          (this.lateral = 0),
          (this.speed = 5),
          (this.airborne = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.crashTime = 0),
          (this.skid = 0),
          (this.travelHeading = DeterministicMath.atan(halfpipeCourseTangent(this.z))),
          (this.heading = this.travelHeading),
          (this.edge = 0),
          (this.turnRate = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.flipVelocity = 0),
          (this.flipWindup = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.spinVelocity = 0),
          (this.spinWindup = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 0),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.recovery = 0),
          (this.landingSpin = 0),
          (this.landingFlip = 0),
          (this.carveTransfer = 0),
          (this.previousSteer = 0),
          (this.spinReversal = this.flipReversal = 0),
          (this.rail = null),
          (this.grind = !1),
          (this.railSpin = 0),
          (this.railSpinVelocity = 0),
          (this.railSpinTravel = 0),
          this.clearChain(),
          (this.notice = `BACK ON TRACK`),
          (this.noticeTime = 2)));
    }
    rideOutButter() {
      let e = halfpipeRiderSurface(this.x, this.z, this.heading);
      (this.butter.release(this, railLeanPose(e.slope, this.spin, this.edge, this.airOrientation, e.crossSlope)),
        (this.flipTightness = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.spinWindup = 0));
      let repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length,
        lastScore = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat));
      ((this.butter.entryPoints = 0),
        !(lastScore <= 0) &&
          ((this.lastScore = lastScore),
          (this.score += lastScore),
          (this.runScore.tricks += lastScore),
          this.trickTally.set(`BUTTER`, (this.trickTally.get(`BUTTER`) ?? 0) + 1),
          lastScore > this.bestCombo && ((this.bestCombo = lastScore), (this.bestTrick = this.butter.entry)),
          (this.notice = `STOMPED. ${this.butter.entry}`),
          (this.noticeTime = 3),
          (this.event = `butter`)));
    }
    takeoff(vertical, speed = this.speed, airSource = `jump`, r) {
      this.railPitchHeld = 0;
      let i = halfpipeRiderSurface(this.x, this.z, this.heading, this.grind),
        o = this.landingSettling
          ? this.airOrientation.clone()
          : (r ?? railLeanPose(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope)),
        launch = this.butter.launch(this, o);
      ((this.speed = speed),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        this.pipeSpot.reset(),
        (this.pipePopBuffer = 0));
      let c = pipeShare(this.z) > 0 && DeterministicMath.abs(this.x) < PIPE_COPING_X + 0.1;
      ((this.pipeTakeoffZ = c ? this.z : -1 / 0),
        (this.pipeShare = c ? pipeSpotShare(this.z, this.pipeScoredZ) : 1),
        (this.airborne = !0),
        (this.vy = vertical + launch.pop),
        (this.airTime = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.corkSet = !1),
        this.airRotation.reset(0, 0, o),
        (this.rollVelocity = 0),
        this.landingAssist.reset(),
        (this.landingSettling = !1),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.spinVelocity = launch.spin),
        (this.flipVelocity = launch.flip),
        (this.velocityZ = this.speed * DeterministicMath.cos(this.travelHeading)),
        (this.velocityX = this.speed * DeterministicMath.sin(this.travelHeading)),
        (this.grabTime = 0),
        this.grabLedger.reset(),
        (this.scoreFactors = null),
        (this.maxAir = 0),
        (this.jumpDistance = 0),
        (this.trickScore = this.projectChain(0, 0, 0, 0)),
        (this.trick = this.chainText(``)),
        (this.event = `jump`),
        (this.takeoffKick = 1),
        (this.airSource = airSource),
        (this.airGrid = SPIN_STEPS),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = 0));
    }
    mountRail(rail, t, n, spinVelocity = 0) {
      (this.butter.reset(), (this.landingSettling = !1), this.landingAssist.reset());
      let i = halfpipeRailHeading(rail),
        o = DeterministicMath.atan2(DeterministicMath.sin(this.travelHeading - i), DeterministicMath.cos(this.travelHeading - i)),
        railSpin = DeterministicMath.atan2(DeterministicMath.sin(n - i), DeterministicMath.cos(n - i));
      ((this.spin = 0),
        (this.spinTightness = 0),
        (this.rail = rail),
        (this.railT = halfpipeClamp(t, 0, 1)),
        (this.grind = !0),
        (this.airborne = !1),
        (this.vy = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railSpinVelocity = spinVelocity),
        (this.railTarget = null),
        (this.railPresses = 0),
        (this.railSpin = railSpin),
        (this.railSpinTravel = 0),
        (this.switchStance = !1),
        (this.skid = 0),
        (this.charge = 0),
        (this.speed = DeterministicMath.max(9, this.speed * DeterministicMath.max(0.35, DeterministicMath.cos(o)))),
        (this.travelHeading = this.heading = i),
        (this.velocityX = this.speed * DeterministicMath.sin(i)),
        (this.velocityZ = this.speed * DeterministicMath.cos(i)));
      let c = halfpipeRailPoint(rail, this.railT);
      ((this.x = c.x), (this.z = c.z), (this.y = halfpipeRailTop(rail, this.railT)));
    }
    chainText(e) {
      return [...this.chain, e].filter(Boolean).join(` → `);
    }
    railName() {
      return [this.railSwaps ? `RAIL ${this.railSwaps * 90}` : `RAIL SLIDE`, ...this.railHops].join(` + `);
    }
    barPoints() {
      return railPoints(this.railTime, this.railSwaps) + this.railHopPoints;
    }
    hopValue(railHops) {
      let rotations = this.airRotation.judge.result(!1, !0, QUARTER_STEPS).rotations;
      if (rotations < 90 || railHops.length >= 2) return null;
      let n = `HOP ${rotations}`,
        repeat = (this.trickTally.get(n) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === n).length;
      return {
        name: n,
        points: DeterministicMath.round((rotations / 90) * 450 * repeatFactor(repeat)),
      };
    }
    projectChain(e, t, n, r, i = 0) {
      let o = lineMultiplier(this.chainLinks + r);
      return (
        this.chainButter +
        i +
        DeterministicMath.round((this.chainTricks + e) * o) +
        DeterministicMath.round((this.chainGrabs + t) * o) +
        DeterministicMath.round((this.chainRails + n) * o)
      );
    }
    pushAirLink() {
      ((this.chainButter += this.butterPoints),
        this.butterPoints > 0 && this.chainRepeatKeys.push(`BUTTER`),
        (this.butter.entryPoints = 0),
        (this.chainTricks += DeterministicMath.round(this.airPoints * repeatFactor(this.repeat))),
        (this.chainGrabs += this.grabPoints),
        this.airName && this.chain.push(this.airName),
        this.airIsLink && this.airRepeatKey && this.chainRepeatKeys.push(this.airRepeatKey),
        this.airIsLink && this.chainLinks++,
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    pushRailLink() {
      ((this.chainRails += this.barPoints()), this.chain.push(this.railName()), this.chainLinks++);
    }
    clearChain() {
      ((this.scoreFactors = null),
        (this.chain = []),
        (this.chainRepeatKeys = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    judgeAir(e = !1, t = !1) {
      if (!e && this.barSave && halfpipeRailFrame(this.barSave.r, this.x, this.z).t <= 1) {
        let hopValue = this.hopValue(this.barSave.railHops),
          t = this.chain.length - 1;
        ((this.trick = [...this.chain.slice(0, t), [this.chain[t], ...(hopValue ? [hopValue.name] : [])].join(` + `)].join(` → `)),
          (this.trickScore = this.projectChain(0, 0, hopValue?.points ?? 0, 0)));
        return;
      }
      let n =
          t ||
          ((this.velocityZ > 0.5 || this.pipeTakeoffZ > -1 / 0) &&
            (this.airSource !== `ground` || (this.airTime >= 1.05 && this.maxAir >= 1.3)) &&
            this.pipeShare > 0),
        result = this.airRotation.judge.result(this.switchStance, e, t ? QUARTER_STEPS : this.airGrid, this.board),
        i = t ? `ON` : this.airSource === `rail` ? `OFF` : ``,
        o = result.name && i ? `${result.name} ${i}` : result.name,
        namesOn = this.grabLedger.namesOn(this.board),
        repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length;
      ((this.butterPoints = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat))),
        (this.airName = [this.butterPoints > 0 ? this.butter.entry : ``, ...(n ? [o, ...namesOn] : [])]
          .filter(Boolean)
          .join(` + `)));
      let l = rotationJudge({
        airTime: this.airTime,
        maxAir: this.maxAir,
        ...result,
        switchStance: this.switchStance,
      });
      ((this.airRepeatKey = n ? (result.type && i ? `${result.type} ${i}` : result.type) || `STRAIGHT AIR` : ``),
        (this.repeat = this.airRepeatKey
          ? this.pipeRecentAirs.filter((pipeRecentAir) => pipeRecentAir === this.airRepeatKey).length +
            this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === this.airRepeatKey).length
          : 0),
        (this.airPoints = n ? DeterministicMath.round(l.total * this.pipeShare) : 0),
        (this.grabPoints = n
          ? DeterministicMath.round(
              grabPoints(this.grabLedger.time, namesOn.length, l.rotation, repeatFactor(this.repeat), this.grabLedger.longest) * this.pipeShare,
            )
          : 0),
        (this.airIsLink = n && (this.airTime >= 0.5 || o !== `` || namesOn.length > 0)),
        (this.scoreFactors = n
          ? {
              turns: l.turns,
              grabs: namesOn.length,
              grabMultiplier: grabMultiplier(namesOn.length, this.grabLedger.longest),
              lineMultiplier: lineMultiplier(this.chainLinks + +!!this.airIsLink),
              offAxis: result.offAxis,
              switchStance: this.switchStance,
              flips: l.flips,
              pipe: this.pipeShare,
            }
          : null),
        (this.trickScore = this.projectChain(
          DeterministicMath.round(this.airPoints * repeatFactor(this.repeat)),
          this.grabPoints,
          0,
          +!!this.airIsLink,
          this.butterPoints,
        )),
        (this.trick = this.trickScore > 0 ? this.chainText(this.airName) : ``),
        (this.pipeSameSpot = this.pipeShare === 0 && (!!result.name || namesOn.length > 0)));
    }
    landOnRail(e = !1) {
      let t = DeterministicMath.abs(this.flipVelocity) > 0.1;
      for (let halfpipeRail of HALFPIPE_RAILS) {
        let r = halfpipeRailFrame(halfpipeRail, this.x, this.z),
          i = r.t * halfpipeRail.length,
          o = halfpipeRail.entry === `pop`;
        if (i < (o ? -0.45 : 0) || r.t > 1 || DeterministicMath.abs(r.side) > halfpipeRail.width / 2 + 0.5) continue;
        let s = halfpipeRailTop(halfpipeRail, r.t);
        if (
          (e && (halfpipeRail.popLaunch === `ballistic` || halfpipeRail.popLaunch === `manual`)) ||
          (e
            ? !o || i > 3 || t || this.y > s + 0.1 || this.y < s - 0.35
            : this.y > s + 0.05 || this.y < s - (o && i < 3 ? 0.35 : 0.75))
        )
          continue;
        if (this.airRotation.upright < 0.45)
          return ((this.landingImpact = DeterministicMath.max(2, -this.vy)), this.beginCrash(this.landingImpact), !0);
        let c = this.heading + this.airRotation.landingYaw + (this.switchStance ? DeterministicMath.PI : 0);
        return this.barSave?.r === halfpipeRail
          ? (this.resumeBar(halfpipeRail, r.t, c), !0)
          : (this.judgeAir(!0, !0),
            this.pushAirLink(),
            this.landedJumps++,
            (this.totalAirTime += this.airTime),
            (this.lastJumpDistance = this.jumpDistance),
            (this.landingImpact = 0),
            (this.landing = 0.6),
            this.mountRail(halfpipeRail, r.t, c, this.spinVelocity),
            (this.event = `land`),
            (this.spin = 0),
            (this.flip = 0),
            (this.rollVelocity = 0),
            (this.trick = this.chainText(this.railName())),
            (this.trickScore = this.projectChain(0, 0, 0, 0)),
            (this.flipVelocity = 0),
            (this.flipTightness = 0),
            (this.spinVelocity = 0),
            (this.spinTightness = 0),
            (this.landingPrepare = 1),
            !0);
      }
      return !1;
    }
    resumeBar(halfpipeRail, t, n) {
      let barSave = this.barSave;
      ((this.barSave = null), this.chain.pop(), this.chainLinks--, (this.chainRails -= barSave.rails));
      let i = this.hopValue(barSave.railHops),
        airTime = this.airTime;
      (this.mountRail(halfpipeRail, t, n, this.spinVelocity),
        (this.railTime = barSave.railTime + airTime),
        (this.railPresses = barSave.railPresses),
        (this.railSpinTravel = barSave.railSpinTravel),
        (this.railSwaps = barSave.railSwaps),
        (this.railHops = i ? [...barSave.railHops, i.name] : barSave.railHops),
        (this.railHopPoints = barSave.railHopPoints + (i?.points ?? 0)),
        i && this.chainRepeatKeys.push(i.name),
        (this.landing = 0.3),
        (this.landingImpact = 0),
        (this.event = ``),
        (this.spin = 0),
        (this.flip = 0),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipTightness = 0),
        (this.spinVelocity = 0),
        (this.spinTightness = 0),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)));
    }
    shiftAcross(halfpipeRail, t) {
      let n = halfpipeRailHeading(halfpipeRail);
      ((this.x += DeterministicMath.cos(n) * t), (this.z -= DeterministicMath.sin(n) * t));
    }
    funnelToRail(e, t) {
      for (let halfpipeRail of HALFPIPE_RAILS) {
        if (halfpipeRail.entry !== `ride`) continue;
        let r = halfpipeRailFrame(halfpipeRail, this.x, this.z),
          i = r.t * halfpipeRail.length,
          o = railLipRun(halfpipeRail);
        if (i < -o || i >= 0 || DeterministicMath.abs(r.side) > 1.5) continue;
        let s = headingDelta(this.travelHeading, halfpipeRailHeading(halfpipeRail));
        if (DeterministicMath.abs(s) > HALFPIPE_FUNNEL_ANGLE || this.speed < 4 || t.steer * DeterministicMath.sign(r.side) > 0.3) return;
        let c = halfpipeTableEase((i + o) / o);
        (this.shiftAcross(halfpipeRail, -DeterministicMath.sign(r.side) * DeterministicMath.min(DeterministicMath.abs(r.side), HALFPIPE_FUNNEL_PULL * c * this.speed * e)),
          (this.travelHeading -= s * (1 - DeterministicMath.exp(-3 * c * e))));
        return;
      }
    }
    funnelInAir(e) {
      for (let halfpipeRail of HALFPIPE_RAILS) {
        let n = halfpipeRailFrame(halfpipeRail, this.x, this.z),
          r = n.t * halfpipeRail.length,
          i = halfpipeRail.entry === `pop` && r >= -railPopGap(halfpipeRail) && r <= 3;
        if ((n.t < -0.02 && !i) || n.t > 1 || DeterministicMath.abs(n.side) > 1) continue;
        let o = this.y - halfpipeRailTop(halfpipeRail, halfpipeClamp(n.t, 0, 1));
        if (
          !(!i && (this.vy >= 0 || o < -0.2 || o > -this.vy * 0.45)) &&
          !(DeterministicMath.abs(headingDelta(this.travelHeading, halfpipeRailHeading(halfpipeRail))) > HALFPIPE_AIR_ANGLE)
        ) {
          this.shiftAcross(halfpipeRail, -DeterministicMath.sign(n.side) * DeterministicMath.min(DeterministicMath.abs(n.side), HALFPIPE_AIR_RATE * e));
          return;
        }
      }
    }
    popOffKicker(e, t, n) {
      for (let halfpipeRail of HALFPIPE_RAILS) {
        if (halfpipeRail.entry !== `pop` || halfpipeRail.popLaunch === `manual` || this.speed < 5) continue;
        let r = halfpipeRailFrame(halfpipeRail, this.x, this.z),
          i = railPopGap(halfpipeRail);
        if (
          halfpipeRailFrame(halfpipeRail, e, t).t * halfpipeRail.length >= -i ||
          r.t * halfpipeRail.length < -i ||
          railPopFrame(halfpipeRail).height * halfpipeTableEase((3.2 - DeterministicMath.abs(r.side)) / 1.6) < 0.4
        )
          continue;
        let o = halfpipeRailHeading(halfpipeRail),
          s = halfpipeRailPoint(halfpipeRail, -i / halfpipeRail.length),
          c = {
            x: s.x + DeterministicMath.cos(o) * r.side,
            z: s.z - DeterministicMath.sin(o) * r.side,
          },
          hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
          u = hypot * DeterministicMath.max(0.2, DeterministicMath.cos(headingDelta(this.travelHeading, o))),
          d = (halfpipeRailTop(halfpipeRail, 0.1) - halfpipeRailTop(halfpipeRail, 0)) / (0.1 * halfpipeRail.length),
          f = halfpipeTerrainHeight(c.x, c.z),
          p = DeterministicMath.max(0.3, -r.t * halfpipeRail.length),
          m = halfpipeRailTop(halfpipeRail, 0) - d * p - f,
          h = p / DeterministicMath.max(u, 1),
          _ = DeterministicMath.max(DeterministicMath.sqrt(2 * HALFPIPE_AIR_GRAVITY * (m + HALFPIPE_POP_CLEAR)), (m - 0.1) / h + (HALFPIPE_AIR_GRAVITY * h) / 2),
          v = halfpipeRail.popLaunch === `ballistic`,
          y = ((halfpipeRail.popAngle ?? 24) * DeterministicMath.PI) / 180,
          b = v ? this.speed * DeterministicMath.cos(y) : hypot,
          x = v ? this.speed * DeterministicMath.sin(y) : _ + d * u;
        ((this.y = f), this.takeoff(x, b, `jump`, railLeanPose(x / b, this.spin, this.edge, new Quaternion(), 0)), (this.charge = 0));
        return;
      }
    }
    slide(e, t) {
      let rail = this.rail,
        heading = halfpipeRailHeading(rail);
      ((this.grind = !0), (this.railTime += e));
      let i = halfpipeClamp(this.railT, 0, 1),
        o = DeterministicMath.max(0, i - 0.02),
        s = DeterministicMath.min(1, i + 0.02),
        c = (halfpipeRailTop(rail, s) - halfpipeRailTop(rail, o)) / ((s - o) * rail.length);
      ((this.speed = DeterministicMath.max(9, this.speed - ((RAIL_PULL * c) / DeterministicMath.hypot(1, c)) * e)),
        (this.railT += (this.speed * e) / rail.length));
      let l = halfpipeClamp(this.railT, 0, 1),
        u = halfpipeRailPoint(rail, l);
      ((this.x = u.x),
        (this.z = u.z),
        (this.y = halfpipeRailTop(rail, l)),
        (this.travelHeading = this.heading = heading),
        (this.velocityX = this.speed * DeterministicMath.sin(heading)),
        (this.velocityZ = this.speed * DeterministicMath.cos(heading)),
        (this.turnRate = 0),
        (this.lateral = 0),
        (this.skid = 0));
      let d = DeterministicMath.abs(t.steer) > 0.06 ? halfpipeClamp(t.steer, -1, 1) : 0,
        railSteer = DeterministicMath.sign(d);
      (railSteer &&
        railSteer !== this.railSteer &&
        this.railPresses < 2 &&
        (this.railPresses++,
        (this.railTarget = (this.railTarget ?? DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2)) + (railSteer * DeterministicMath.PI) / 2)),
        (this.railSteer = railSteer));
      let p;
      if (this.railTarget !== null) {
        let t = this.railTarget - this.railSpin;
        ((p = DeterministicMath.sign(t) * DeterministicMath.min(DeterministicMath.abs(t), HALFPIPE_RAIL_SPIN_RATE * e)),
          (this.railSpinVelocity = p / e),
          DeterministicMath.abs(t - p) < 1e-6 && ((this.railTarget = null), (this.railSpinVelocity = 0)));
      } else ((this.railSpinVelocity = halfpipeDamp(this.railSpinVelocity, 0, 1.65, e)), (p = this.railSpinVelocity * e));
      if (
        ((this.railSpin += p),
        (this.railSpinTravel += DeterministicMath.abs(p)),
        this.railTarget === null && DeterministicMath.abs(this.railSpinVelocity) < 0.45)
      ) {
        let t = DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2);
        this.railSpin = halfpipeDamp(this.railSpin, t, 4.8, e);
      }
      let m = DeterministicMath.floor((this.railSpinTravel + 0.12) / (DeterministicMath.PI / 2));
      (m > this.railSwaps && (this.railSwaps = DeterministicMath.min(m, 2)),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)),
        (this.scoreFactors = {
          turns: 0,
          grabs: 0,
          grabMultiplier: 1,
          lineMultiplier: lineMultiplier(this.chainLinks + 1),
          offAxis: !1,
          switchStance: !1,
        }),
        t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
        !t.jump && this.jumpHeld
          ? this.dismount(4.6 + this.charge * 3.4, !0, t)
          : this.railT >= 1 && this.dismount(0.5, !1, t));
    }
    dismount(e, t, n) {
      let rail = this.rail,
        railSpin = this.railSpin,
        railSpinVelocity = this.railSpinVelocity,
        s = halfpipeClamp(this.railT, 0, 1),
        c = 0.02,
        l = (halfpipeRailTop(rail, DeterministicMath.min(1, s + c)) - halfpipeRailTop(rail, DeterministicMath.max(0, s - c))) / ((DeterministicMath.min(1, s + c) - DeterministicMath.max(0, s - c)) * rail.length);
      ((this.barSave = {
        r: rail,
        railTime: this.railTime,
        railSwaps: this.railSwaps,
        railSpinTravel: this.railSpinTravel,
        railPresses: this.railPresses,
        railHops: this.railHops,
        railHopPoints: this.railHopPoints,
        rails: this.barPoints(),
      }),
        this.pushRailLink(),
        (this.rail = null),
        (this.grind = !1));
      let u = railLeanPose(l, railSpin, 0, new Quaternion());
      (this.takeoff(this.speed * l + e, this.speed, `rail`, u),
        (this.airGrid = DeterministicMath.abs(DeterministicMath.round(railSpin / (DeterministicMath.PI / 2))) % 2 ? RAIL_SPIN_STEPS : SPIN_STEPS),
        this.airRotation.reset(0, railSpin, u),
        (this.spinVelocity = railSpinVelocity),
        (this.charge = 0),
        t || ((this.event = `dismount`), (this.railPitchHeld = Number(n.forward) | (Number(n.brake) << 1))));
    }
    faceplant() {
      (faceplant(this.airOrientation), this.beginCrash(this.landingImpact), (this.notice = `FACEPLANT`));
    }
    beginCrash(landingImpact, t = !1, n) {
      if (((this.pipePopBuffer = 0), this.crashTime > 0)) return;
      ((this.equipmentDetached = !1),
        (this.lastScoreFactors = null),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.recoveryPushTime = 0),
        (this.crashSeverity = halfpipeClamp(
          n
            ? (landingImpact / 42) * 0.8 + (DeterministicMath.max(0, this.y - halfpipeTerrainHeight(this.x, this.z)) / 45) * 0.2
            : (this.speed / 43) * 0.35 + (landingImpact / 42) * 0.45 + (this.maxAir / 45) * 0.2,
          0.12,
          1,
        )));
      let r = n ? n === `fall` : !t && landingImpact < 16 && this.maxAir < 5.5 && this.speed < 27;
      ((this.crashDuration = r ? 0.8 + this.crashSeverity * 0.4 : 1.35 + this.crashSeverity * 1.35),
        (this.crashTime = this.crashDuration),
        (this.recovery = 0),
        this.ragdoll.start(
          this.x,
          this.y,
          this.z,
          this.heading,
          this.spin + (this.switchStance ? DeterministicMath.PI : 0),
          this.flip,
          this.velocityX,
          this.velocityZ,
          landingImpact,
          this.flipVelocity,
          this.spinVelocity,
          this.airOrientation,
          this.switchStance ? DeterministicMath.PI : 0,
          t,
          r,
        ),
        this.crashes++,
        (this.airborne = !1),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.event = `crash`),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = this.trickScore),
        (this.notice = t ? `LANDED FLAT` : `BAIL`),
        (this.noticeTime = this.crashDuration),
        (this.trick = ``),
        (this.trickScore = 0),
        this.clearChain());
    }
    updateCrash(e) {
      ((this.ragdoll.collisions = this.collisions),
        (this.crashTime = DeterministicMath.max(0, this.crashTime - e)),
        (this.recovery = 1 - halfpipeClamp(this.crashTime / (this.ragdoll.gentle ? 0.45 : 0.6), 0, 1)),
        this.ragdoll.update(e, this.crashTime < (this.ragdoll.gentle ? 0.55 : 0.75)),
        (this.equipmentDetached = this.crashTime > 0 && this.ragdoll.shedsEquipment));
      let t = this.ragdoll.nodes.Hips.p,
        n = halfpipeClamp(t.z, -22, 805),
        r = halfpipeClamp(t.x, halfpipeCenter(n) - 123, halfpipeCenter(n) + 123);
      (this.ragdoll.translate(r - t.x, n - t.z),
        (this.x = r),
        (this.z = n),
        (this.y = halfpipeTerrainHeight(r, n)),
        (this.velocityX = this.ragdoll.velocity.x),
        (this.velocityZ = this.ragdoll.velocity.z),
        (this.speed = DeterministicMath.min(PIPE_LIMITS.maxSpeed, DeterministicMath.hypot(this.velocityX, this.velocityZ))),
        this.speed > 1.5 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        this.crashTime === 0 &&
          ((this.speed = halfpipeClamp(this.speed, 4, this.ragdoll.gentle ? 32 : 23)),
          (this.vy = 0),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.skid = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.spinVelocity = 0),
          (this.flipVelocity = 0),
          (this.spinWindup = 0),
          (this.flipWindup = 0),
          (this.spinTightness = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.switchStance = !1),
          (this.heading = this.travelHeading),
          (this.recovery = 0),
          (this.crouch = 0.5),
          (this.poling = 0),
          (this.charge = 0),
          (this.jumpHeld = !1),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.polePhase = 0),
          (this.recoveryPushTime = 6),
          (this.velocityX = DeterministicMath.sin(this.travelHeading) * this.speed),
          (this.velocityZ = DeterministicMath.cos(this.travelHeading) * this.speed),
          (this.notice = `BACK ON YOUR FEET`),
          (this.noticeTime = 2)));
    }
    update(dt, t) {
      let n = DeterministicMath.max(1, DeterministicMath.ceil(dt * 120)),
        r = dt / n,
        i = ``;
      for (let j = 0; j < n; j++) (this.pipeStep(r, t), this.event && (i = this.event));
      this.event = i;
    }
    pipeStep(e, t) {
      if (
        ((this.board = !!t.board),
        (this.event = ``),
        !this.airborne && !this.grind && (this.barSave = null),
        this.grind || (this.railSteer = DeterministicMath.abs(t.steer) > 0.06 ? DeterministicMath.sign(t.steer) : 0),
        this.crashTime <= 0 && (this.equipmentDetached = !1),
        this.paused)
      )
        return;
      if (
        ((this.liftClock += e),
        (this.noticeTime = DeterministicMath.max(0, this.noticeTime - e)),
        (this.landing = DeterministicMath.max(0, this.landing - e * 3.4)),
        (this.landingBoost = DeterministicMath.max(0, this.landingBoost - e)),
        (this.takeoffKick = DeterministicMath.max(0, this.takeoffKick - e * 4)),
        this.phase === `gondola`)
      ) {
        ((this.liftTime += e),
          this.placeOnTow(),
          halfpipeCabinTravel(this.liftClock, this.cabinIndex).p >= 0.999999999 && this.arrive());
        return;
      }
      if (this.phase !== `skiing`) return;
      if (
        ((this.railPitchHeld &= Number(t.forward) | (Number(t.brake) << 1)),
        (this.poleProgressZ = DeterministicMath.max(this.poleProgressZ, this.z)),
        (this.elapsed += e),
        this.crashTime > 0)
      ) {
        (this.butter.reset(), this.updateCrash(e));
        return;
      }
      ((this.recoveryPushTime = this.speed >= 18 ? 0 : DeterministicMath.max(0, this.recoveryPushTime - e)),
        this.pipePopBuffer > 0 &&
          ((this.pipePopBuffer =
            this.airborne || !canPipePop(this.x, this.z, this.velocityX) ? 0 : DeterministicMath.max(0, this.pipePopBuffer - e)),
          this.pipePopBuffer === 0 && (this.charge = 0)));
      let airborne = this.airborne;
      ((this.landingSpin = halfpipeDamp(this.landingSpin, 0, 5, e)), (this.landingFlip = halfpipeDamp(this.landingFlip, 0, 5, e)));
      let step = this.butter.step(
        this,
        t,
        e,
        !this.airborne && (t.butter || this.butter.active) ? halfpipeSnowGrade(this.x, this.z, this.travelHeading) : 0,
      );
      this.butter.ready && !this.rail && this.rideOutButter();
      let i = !step && t.brake && !this.airborne && !this.rail;
      ((this.forwardHeld = !step && t.forward && !this.airborne && !this.rail && !i ? this.forwardHeld + e : 0),
        (this.tucking =
          !step &&
          t.forward &&
          !this.airborne &&
          !this.rail &&
          !i &&
          (this.switchStance || this.forwardHeld >= 1.25 || this.speed >= 18)),
        (this.crouch = halfpipeDamp(this.crouch, !this.airborne && (this.tucking || t.jump) ? 1 : 0, 9, e)),
        DeterministicMath.abs(t.steer) > 0.15 && (this.skidSide = DeterministicMath.sign(t.steer)),
        (this.skid = halfpipeDamp(this.skid, i ? this.skidSide * halfpipeClamp(this.speed / 9, 0, 1) : 0, 7, e)));
      let o = !step && DeterministicMath.abs(t.steer) > 0.05 ? halfpipeClamp(t.steer, -1, 1) : 0;
      ((this.carveTransfer *= DeterministicMath.exp(-6 * e)),
        !this.airborne &&
          !i &&
          this.previousSteer * o < 0 &&
          (this.carveTransfer = DeterministicMath.abs(this.edge) * halfpipeClamp(this.speed / 18, 0, 1)),
        (this.previousSteer = this.airborne || (!o && DeterministicMath.abs(this.edge) < 0.1) ? 0 : o || this.previousSteer));
      let s = halfpipeClamp(13 / DeterministicMath.max(this.speed, 1), 0.45, 1),
        l = o ? (11 + this.carveTransfer * 11) * s : 9,
        u = halfpipeTableEase((1 - this.landing) / 0.68);
      this.edge = halfpipeDamp(this.edge, !this.airborne && !this.rail ? o * u : 0, l, e);
      let d = !step && t.forward && !this.switchStance && !this.tucking && !this.airborne && !this.rail && !i && !t.jump;
      if (((this.poling = halfpipeDamp(this.poling, +!!d, 12, e)), this.airborne))
        ((this.velocityX *= DeterministicMath.exp(-0.003 * e)),
          (this.velocityZ *= DeterministicMath.exp(-0.003 * e)),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          (this.turnRate = 0),
          (this.lateral = 0));
      else if (
        (this.landingSettling &&
          !this.rail &&
          !step &&
          ((this.spinVelocity += (-100 * this.spin - 20 * this.spinVelocity) * e),
          (this.spin += this.spinVelocity * e)),
        step ||
          ((this.spinWindup = halfpipeDamp(this.spinWindup, 0, 10, e)), (this.spinTightness = halfpipeDamp(this.spinTightness, 0, 14, e))),
        (this.landingPrepare = this.butter.active ? -1 : 0),
        onPipeWall(this.x, this.z))
      ) {
        carveOnPipe(this, e, i, this.carveTransfer);
        let speed = this.speed;
        if (d) {
          let polePhase = this.polePhase;
          if (((this.polePhase = (this.polePhase + e / 0.95) % 1), polePhase < 0.34 && this.polePhase >= 0.34)) {
            let e = DeterministicMath.cos(this.travelHeading) < 0 ? 1 - halfpipeTableEase((this.poleProgressZ - this.z - 8) / 8) : 1;
            ((this.speed = DeterministicMath.min(PIPE_LIMITS.maxSpeed, this.speed + e * 1.65 * halfpipeClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += e * DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0));
          }
        } else this.poling < 0.02 && (this.polePhase = 0);
        let n = speed > 0.001 ? this.speed / speed : 1;
        ((this.velocityX *= n), (this.velocityZ *= n));
      } else {
        let t = halfpipeLineDistance(this.x, this.z) > 24 && halfpipeParkGrooming(this.x, this.z) < 0.5,
          n = this.edge * (0.8 + halfpipeClamp(this.speed / 85, 0, 0.44)) * (1 + this.carveTransfer * 0.14) * (i ? 0.7 : 1);
        ((this.turnRate = this.rail ? 0 : n),
          (this.travelHeading += this.turnRate * e),
          step &&
            (this.travelHeading += butterTurn(halfpipeSnowGrade(this.x, this.z, this.travelHeading + DeterministicMath.PI / 2), this.speed, 9.81 * 1.7) * e));
        let o = halfpipeSnowGrade(this.x, this.z, this.travelHeading);
        if (pipeShare(this.z) > 0 && DeterministicMath.abs(this.x) >= PIPE_COPING_X && DeterministicMath.abs(this.x) < PIPE_COPING_X + 2) {
          let e = pipeGradient(this.x, this.z);
          o = e.x * DeterministicMath.sin(this.travelHeading) + e.z * DeterministicMath.cos(this.travelHeading);
        }
        if (PIPE_LIMITS.snowWalls && o < -1) {
          let e = {
              x: this.x + DeterministicMath.sin(this.travelHeading) * 0.5,
              y: this.y,
              z: this.z + DeterministicMath.cos(this.travelHeading) * 0.5,
            },
            t = pipeSnowWall(halfpipeTerrainHeight, this, e);
          t && (o = t.grade);
        }
        let s = -o,
          c = (this.tucking ? 0.0024 : 0.0028) * (t ? 1.38 : 1),
          l = 9.81 * DeterministicMath.sin(DeterministicMath.atan(s)) * 1.7 - 0.13 - c * this.speed * this.speed - DeterministicMath.abs(this.edge) * 0.38;
        if ((this.rail || (this.speed = halfpipeClamp(this.speed + (l - (i ? 17 : 0)) * e, 0, PIPE_LIMITS.maxSpeed)), d)) {
          let polePhase = this.polePhase;
          if (((this.polePhase = (this.polePhase + e / 0.95) % 1), polePhase < 0.34 && this.polePhase >= 0.34)) {
            let e = DeterministicMath.cos(this.travelHeading) < 0 ? 1 - halfpipeTableEase((this.poleProgressZ - this.z - 8) / 8) : 1;
            ((this.speed = DeterministicMath.min(PIPE_LIMITS.maxSpeed, this.speed + e * 1.65 * halfpipeClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += e * DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0));
          }
        } else this.poling < 0.02 && (this.polePhase = 0);
        let u = this.skid * this.speed * 0.1,
          f = this.speed / DeterministicMath.hypot(1, o);
        ((this.velocityZ = f * DeterministicMath.cos(this.travelHeading) - u * DeterministicMath.sin(this.travelHeading)),
          (this.velocityX = f * DeterministicMath.sin(this.travelHeading) + u * DeterministicMath.cos(this.travelHeading)),
          (this.lateral = this.edge * this.speed * 0.35 + u));
      }
      this.topSpeed = DeterministicMath.max(this.topSpeed, this.speed * 3.6);
      let p = DeterministicMath.atan2(
        DeterministicMath.sin(this.travelHeading + this.skid * 0.72 - this.heading),
        DeterministicMath.cos(this.travelHeading + this.skid * 0.72 - this.heading),
      );
      if (!this.airborne) {
        let t = p * (1 - DeterministicMath.exp(-12 * e));
        (this.landingSettling &&
          this.airOrientation.premultiply(this.stanceTurn.set(0, DeterministicMath.sin(-t / 2), 0, DeterministicMath.cos(t / 2))),
          (this.heading += t));
      }
      let m = this.x,
        h = this.z;
      (this.collisionStart.set(this.x, this.y, this.z),
        (this.x += this.velocityX * e),
        (this.z += this.velocityZ * e),
        (this.z = DeterministicMath.max(-22, this.z)));
      let _ = halfpipeCenter(this.z);
      if (DeterministicMath.abs(this.x - _) > 86) {
        let sign = DeterministicMath.sign(this.x - _);
        this.x = _ + sign * 86;
        let n = this.velocityX - halfpipeCourseTangent(this.z) * this.velocityZ;
        sign * n > 0 && ((this.velocityX -= n), (this.speed *= DeterministicMath.exp(-e * 2.8)));
      }
      if ((!this.airborne && !this.rail && this.funnelToRail(e, t), !(!this.airborne && this.collideWithSnow()))) {
        if (!this.airborne && !this.rail)
          for (let halfpipeRail of HALFPIPE_RAILS) {
            let t = halfpipeRailFrame(halfpipeRail, this.x, this.z);
            if (t.t >= 0 && t.t <= 1 && DeterministicMath.abs(t.side) < halfpipeRail.width / 2 + 0.35 && this.y >= halfpipeRailTop(halfpipeRail, t.t) - 0.4) {
              this.mountRail(halfpipeRail, t.t, this.heading + this.spin + (this.switchStance ? DeterministicMath.PI : 0), this.spinVelocity);
              break;
            }
          }
        if (this.rail) this.slide(e, t);
        else if (!this.airborne) {
          for (let halfpipeJump of HALFPIPE_JUMPS)
            if (h <= halfpipeJump.z && this.z > halfpipeJump.z && DeterministicMath.abs(this.x - halfpipeCenter(this.z) - halfpipeJump.offset) < halfpipeJump.width / 2 + 1 && this.speed > 7) {
              let t = halfpipeCenter(this.z) + halfpipeJump.offset,
                n = DeterministicMath.max(t - halfpipeJump.width / 2 + 0.6, DeterministicMath.min(t + halfpipeJump.width / 2 - 0.6, this.x));
              if (this.y < halfpipeTerrainHeight(n, halfpipeJump.z - 0.01) - 1) continue;
              let r = halfpipeRampLaunch(halfpipeJump, this.speed, this.charge, this.travelHeading),
                i = halfpipeRiderSurface(n, halfpipeJump.z - 0.01, this.heading),
                o = railLeanPose(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope);
              ((this.y = halfpipeTerrainHeight(this.x, halfpipeJump.z - 0.01)),
                this.takeoff(r.vertical, r.horizontal, `jump`, o),
                (this.velocityX += halfpipeJump.transfer * 0.22),
                (this.charge = 0));
              break;
            }
          let vector = this.airborne ? null : pipeExit(this, m, h, this.charge);
          if (vector) {
            ((this.x = vector.x), (this.z = vector.z), (this.y = vector.y));
            let e = DeterministicMath.cos(this.heading),
              t = DeterministicMath.sin(this.heading),
              charge = this.charge,
              i = railLeanPose(vector.gx * t + vector.gz * e, this.spin, this.edge, new Quaternion(), vector.gx * e - vector.gz * t);
            (this.takeoff(vector.vertical, DeterministicMath.hypot(vector.velocityX, vector.velocityZ), `jump`, i),
              (this.takeoffKick = charge),
              (this.velocityX = vector.velocityX),
              (this.velocityZ = vector.velocityZ),
              (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
              (this.charge = 0));
          }
          let r = this.airborne ? null : pipeEntry(this, m, h);
          if (r) {
            ((this.x = r.x), (this.y = r.y), (this.z = r.z));
            let e = DeterministicMath.cos(this.heading),
              n = DeterministicMath.sin(this.heading),
              i = railLeanPose(r.gx * n + r.gz * e, this.spin, this.edge, new Quaternion(), r.gx * e - r.gz * n);
            (this.takeoff(r.vertical, DeterministicMath.hypot(r.velocityX, r.velocityZ), `ground`, i),
              (this.velocityX = r.velocityX),
              (this.velocityZ = r.velocityZ),
              (this.takeoffKick = 0),
              (this.charge = 0),
              (this.railPitchHeld = Number(t.forward) | (Number(t.brake) << 1)));
          }
          if (
            (this.airborne || this.popOffKicker(m, h, t),
            this.airborne || this.leaveSnowEdge(t),
            !this.airborne &&
              ((this.y = halfpipeTerrainHeight(this.x, this.z)),
              t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
              !t.jump && this.jumpHeld && canPipePop(this.x, this.z, this.velocityX) && (this.pipePopBuffer = 2),
              !t.jump && this.jumpHeld && this.pipePopBuffer <= 0))
          ) {
            let e = groundLaunch(this.x, this.z, this.velocityX, this.velocityZ, this.charge);
            (this.takeoff(e.vertical, DeterministicMath.hypot(e.velocityX, e.velocityZ), `ground`),
              (this.velocityX = e.velocityX),
              (this.velocityZ = e.velocityZ),
              (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
              (this.charge = 0));
          }
        }
        if (!(!this.airborne && this.collideWithPark())) {
          if (this.airborne) {
            let r = !airborne;
            if (
              (r ||
                ((this.vy -= HALFPIPE_AIR_GRAVITY * e),
                (this.y += this.vy * e),
                (this.airTime += e),
                (this.jumpDistance += DeterministicMath.hypot(this.velocityX, this.velocityZ) * e)),
              this.collideWithSnow())
            )
              return;
            if (!r) {
              let vector = pipeCollisionPoint(this.collisionStart, this);
              vector && ((this.x = vector.x), (this.y = vector.y), (this.z = vector.z));
            }
            let i = halfpipeTerrainHeight(this.x, this.z),
              o = pipeGradient(this.x, this.z),
              update = this.pipeSpot.update(this),
              c =
                this.y <= i + 1e-6
                  ? {
                      slope: o.z,
                      crossSlope: o.x,
                    }
                  : {
                      slope: update.z,
                      crossSlope: update.x,
                    },
              l = c ? c.slope : halfpipeTerrainHeight(this.x, this.z + 0.5) - halfpipeTerrainHeight(this.x, this.z - 0.5),
              u = c ? c.crossSlope : halfpipeTerrainHeight(this.x + 0.5, this.z) - halfpipeTerrainHeight(this.x - 0.5, this.z),
              d = l * this.velocityZ + u * this.velocityX,
              f = this.y <= i + 1e-6 ? 0 : update.time;
            this.landingPrepare = halfpipeDamp(DeterministicMath.max(0, this.landingPrepare), 1 - halfpipeTableEase((f - 0.1) / 0.45), 14, e);
            let p = DeterministicMath.abs(t.steer) > 0.06 ? halfpipeClamp(t.steer, -1, 1) : 0,
              m = Number(t.forward && !(this.railPitchHeld & 1)) - Number(t.brake && !(this.railPitchHeld & 2));
            this.airRotation.controlPitch(m, this.switchStance && !t.board, this.flipVelocity, this.rollVelocity);
            let h = DeterministicMath.abs(t.airRoll ?? 0) > 0.06 ? halfpipeClamp(t.airRoll ?? 0, -1, 1) : 0;
            ((this.spinTightness = halfpipeDamp(this.spinTightness, DeterministicMath.abs(p), p ? 12 : 10, e)),
              (this.airGrab = halfpipeDamp(this.airGrab, +!!t.grab, 12, e)));
            let g = halfpipeLerp(HALFPIPE_SPIN_RATE, halfpipeLerp(SPIN_TURN_RATE, HALFPIPE_GRAB_SPIN_RATE, this.airGrab), this.spinTightness),
              _ = p * g,
              v = m * g;
            ((this.spinReversal = p * this.spinVelocity < 0 ? 0.12 : DeterministicMath.max(0, this.spinReversal - e)),
              (!m || DeterministicMath.sign(m) !== this.flipReversal) && (this.flipReversal = 0),
              m * this.flipVelocity < -0.12 && (this.flipReversal = DeterministicMath.sign(m)),
              DeterministicMath.abs(v - this.flipVelocity) < g * 0.05 && (this.flipReversal = 0),
              (this.spinVelocity = dampSpin(
                this.spinVelocity,
                _,
                e,
                this.spinReversal > 0 || this.flipReversal !== 0,
                this.flipReversal ? 3.2 : 28,
              )),
              (this.flipVelocity = dampSpin(this.flipVelocity, v, e, this.flipReversal !== 0, 3.2)),
              (this.rollVelocity = dampSpin(this.rollVelocity, h * g, e, h * this.rollVelocity < 0, 5)),
              this.flipReversal &&
                (this.spinVelocity =
                  DeterministicMath.sign(this.spinVelocity) * DeterministicMath.min(DeterministicMath.abs(this.spinVelocity), DeterministicMath.abs(this.flipVelocity))));
            let y = this.flipReversal ? halfpipeClamp(this.spinVelocity / g, -1, 1) : p;
            this.spinWindup = halfpipeDamp(this.spinWindup, y, p ? 17 : 8, e);
            let b = this.flipReversal ? halfpipeClamp(this.flipVelocity / g, -1, 1) : m;
            ((this.flipWindup = halfpipeDamp(this.flipWindup, b, m ? 24 : 9, e)),
              (this.flipTightness = halfpipeDamp(this.flipTightness, DeterministicMath.abs(b), m ? 14 : 10, e)),
              !m && DeterministicMath.abs(this.flipVelocity) < 0.015 && (this.flipVelocity = 0),
              !p && DeterministicMath.abs(this.spinVelocity) < 0.015 && (this.spinVelocity = 0),
              (this.spin += this.spinVelocity * e),
              (this.flip += this.flipVelocity * e),
              !h && DeterministicMath.abs(this.rollVelocity) < 0.015 && (this.rollVelocity = 0),
              t.cork && this.airTime <= 0.25 && (this.corkSet = !0));
            let x = !!t.cork && this.corkSet;
            this.airRotation.update(this.flipVelocity, this.spinVelocity, e, x, this.rollVelocity, !!t.over && x);
            let S = !!(p || m || h || t.grab),
              C = u * DeterministicMath.sin(this.heading) + l * DeterministicMath.cos(this.heading),
              w =
                !S &&
                HALFPIPE_RAILS.some((halfpipeRail) => {
                  for (let item of [0, 0.25, 0.5, 0.75]) {
                    let n = halfpipeRailFrame(halfpipeRail, this.x + this.velocityX * item, this.z + this.velocityZ * item);
                    if (n.t >= 0 && n.t <= 1 && DeterministicMath.abs(n.side) < halfpipeRail.width / 2 + 0.7 && this.y >= halfpipeRailTop(halfpipeRail, n.t) - 0.1)
                      return !0;
                  }
                  return !1;
                }),
              T = DeterministicMath.abs(this.flipVelocity) < 0.1 && DeterministicMath.abs(this.rollVelocity) < 0.1 ? this.spinVelocity / SPIN_DAMPING : 0,
              ee =
                this.airRotation.upright > 0.64 &&
                DeterministicMath.abs(this.airRotation.flipAngle) < 0.5 &&
                this.airRotation.inversions === 0 &&
                !this.airRotation.corked &&
                !m &&
                !h &&
                !t.cork &&
                DeterministicMath.abs(this.flipVelocity) < 0.1 &&
                DeterministicMath.abs(this.rollVelocity) < 0.1 &&
                !w,
              te = t.grab && ee,
              E = !!(p || m || h),
              vector = this.landingAssist.update(
                e,
                this.airOrientation,
                this.airRotation.landingYaw,
                w ? 0 : C,
                f,
                this.airRotation.speed,
                E || (t.grab && !te) || (this.airTime < 0.22 && this.vy > 0),
                w,
                w ? 0 : u * DeterministicMath.cos(this.heading) - l * DeterministicMath.sin(this.heading),
                T,
                te,
                w ? 0 : pipeWallClimb(this, this.heading, u, l, f),
                this.airRotation.spinAngle + T,
              );
            if (
              (this.airRotation.correct(vector, !1),
              ee && (DeterministicMath.abs(this.spinVelocity) > 0.5 || p) && vector.x === 0 && vector.y === 0 && vector.z === 0)
            ) {
              let t = Number.isFinite(f) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - f) / 1.2)) : 0;
              this.airRotation.correct(
                this.airLevel.update(
                  e,
                  this.airOrientation,
                  this.airRotation.landingYaw,
                  this.airTime,
                  w ? 0 : C,
                  w ? 0 : u * DeterministicMath.cos(this.heading) - l * DeterministicMath.sin(this.heading),
                  t,
                ),
                !1,
              );
            }
            (t.grab && (this.grabTime += e),
              this.grabLedger.update(e, t.grab, t.grabStyle ?? 0, !!t.board),
              (this.maxAir = DeterministicMath.max(this.maxAir, this.y - halfpipeTerrainHeight(this.x, this.z))),
              this.judgeAir(),
              r || this.funnelInAir(e));
            let re = !r && this.landOnRail(this.vy >= 0);
            if (!re && this.collideWithPark()) return;
            if (!re && !r && this.y <= i) {
              ((this.landingImpact = DeterministicMath.max(0, d - this.vy) / DeterministicMath.hypot(1, u, l)),
                (this.y = i),
                (this.airborne = !1),
                (this.landing = 1),
                (this.lastJumpDistance = this.jumpDistance));
              let landingYaw = this.airRotation.landingYaw,
                t = onPipeWall(this.x, this.z),
                n = t ? pipeWallPose(this, this.heading, this.airOrientation, u, l) : 0,
                r = t ? DeterministicMath.abs(DeterministicMath.sin(n)) : DeterministicMath.abs(DeterministicMath.sin(landingYaw));
              this.landingNormal
                .set(
                  -u * DeterministicMath.cos(this.heading) + l * DeterministicMath.sin(this.heading),
                  1,
                  -u * DeterministicMath.sin(this.heading) - l * DeterministicMath.cos(this.heading),
                )
                .normalize();
              let o = this.landingUp.set(0, 1, 0).applyQuaternion(this.airOrientation).dot(this.landingNormal),
                acos = DeterministicMath.acos(halfpipeClamp(o, -1, 1)),
                c =
                  !this.butter.catchLanding(this, this.airOrientation, this.landingNormal) &&
                  o < 0.25 &&
                  (o < 0 || this.landingImpact > 3 || this.airTime > 0.3),
                f = this.landingImpact > 33 && this.airTime > 0.35,
                p = c || f ? null : this.butter.landingFor(this),
                m = !c && !f && p !== `faceplant`,
                h = !1;
              if (m) {
                (this.judgeAir(!0), (this.lastScoreFactors = this.scoreFactors));
                let i = DeterministicMath.round((landingYaw + T) / DeterministicMath.PI);
                DeterministicMath.abs(i) % 2 == 1 &&
                  ((this.switchStance = !this.switchStance),
                  this.airOrientation.multiply(this.stanceTurn.set(0, 1, 0, 0)));
                let o = r >= 0.3 || landingAlignment(this.airOrientation, this.landingNormal),
                  c = !o && this.airTime > 0.65,
                  f = c && this.speed > 3 && this.velocityZ > 0.5 && d < -0.15,
                  m = DeterministicMath.max(0, (this.speed * this.speed + this.vy * d) / (DeterministicMath.hypot(this.speed, d) || 1));
                if (
                  ((this.speed = halfpipeClamp(
                    m * (c ? 1 : 0.975 - r * 0.065 - halfpipeClamp(acos, 0, 1) * 0.045) + (f ? 2.6 : 0),
                    0,
                    PIPE_LIMITS.maxSpeed,
                  )),
                  (this.landingBoost = f ? 2.2 : 0),
                  onPipeWall(this.x, this.z))
                ) {
                  let e = pipeWallNormal(this, u, l),
                    t = c && d < -0.15 ? 2.6 * this.pipeShare : 0,
                    n = DeterministicMath.min(1 + t / DeterministicMath.max(0.001, e.speed), PIPE_LIMITS.maxSpeed / DeterministicMath.max(0.001, e.speed));
                  ((this.velocityX = e.x * n),
                    (this.velocityZ = e.z * n),
                    (this.speed = e.speed * n),
                    (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
                    (this.landingBoost = t ? 2.2 : 0));
                }
                this.pushAirLink();
                let g = lineMultiplier(this.chainLinks),
                  _ = o ? sketchyFactor(r) : 1;
                _ < 1 &&
                  this.lastScoreFactors &&
                  (this.lastScoreFactors = {
                    ...this.lastScoreFactors,
                    landing: _,
                  });
                let v = DeterministicMath.round(DeterministicMath.round(this.chainTricks * g) * _) + this.chainButter,
                  y = DeterministicMath.round(this.chainGrabs * g * _),
                  b = DeterministicMath.round(this.chainRails * g * _),
                  x =
                    c && this.chainLinks > 0
                      ? DeterministicMath.round(450 * this.pipeShare) + DeterministicMath.round((v - this.chainButter + y + b) * STOMP_LINE_SHARE)
                      : 0;
                ((this.lastScore = v + y + b + x),
                  (this.score += this.lastScore),
                  this.lastScore > 0 && (this.pipeScoredZ = DeterministicMath.max(this.pipeScoredZ, this.pipeTakeoffZ)),
                  (this.runScore.tricks += v),
                  (this.runScore.grabs += y),
                  (this.runScore.rails += b),
                  (this.runScore.landings += x));
                for (let chainRepeatKey of this.chainRepeatKeys) this.trickTally.set(chainRepeatKey, (this.trickTally.get(chainRepeatKey) ?? 0) + 1);
                this.pipeRecentAirs = [
                  ...this.pipeRecentAirs,
                  ...this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey !== `BUTTER`),
                ].slice(-3);
                let S = this.chain.join(` → `);
                (this.landedJumps++,
                  (this.cleanLandings += Number(c)),
                  (this.totalAirTime += this.airTime),
                  this.lastScore > this.bestCombo &&
                    ((this.bestCombo = this.lastScore), (this.bestTrick = S || `STRAIGHT AIR`)),
                  (this.spin = headingDelta(landingYaw, i * DeterministicMath.PI)),
                  (this.landingSpin = t ? n : this.spin),
                  (this.landingFlip = acos * (DeterministicMath.sign(this.landingUp.z) || 1)),
                  (h = p === `press` && this.butter.pressLanding(this, this.landingImpact)),
                  (this.spinVelocity = h ? this.butter.velocity : halfpipeClamp(this.spinVelocity, -3, 3)),
                  (this.landingSettling = !h),
                  (this.notice =
                    !this.lastScore && this.pipeSameSpot
                      ? TOO_CLOSE_NOTICE
                      : this.lastScore > 0
                        ? S
                          ? `${o ? `SAVED IT` : `STOMPED`}. ${S}`
                          : c
                            ? `CLEAN LANDING`
                            : ``
                        : ``),
                  (this.noticeTime = this.notice ? 3 : 0),
                  (this.event = `land`),
                  this.clearChain());
              } else p === `faceplant` ? this.faceplant() : this.beginCrash(this.landingImpact, f && !c);
              ((this.vy = 0),
                (this.flip = 0),
                (this.trick = ``),
                (this.rollVelocity = 0),
                (this.flipVelocity = 0),
                (this.flipTightness = 0),
                (this.spinTightness = 0),
                (this.landingPrepare = 1),
                h && this.butter.pose(this));
            }
          }
          if (!this.airborne && !airborne && this.landingSettling && !this.grind && this.crashTime <= 0) {
            let t = halfpipeRiderSurface(this.x, this.z, this.heading),
              slope = t.slope;
            railLeanPose(slope, this.spin, this.edge, this.groundTarget, t.crossSlope);
            let r = quaternionAngle(this.airOrientation, this.groundTarget);
            (rotateTowards(this.airOrientation, this.groundTarget, DeterministicMath.min(8 * e, r * (1 - DeterministicMath.exp(-18 * e)))),
              r < 0.035 &&
                DeterministicMath.abs(this.spin) < 0.002 &&
                DeterministicMath.abs(this.spinVelocity) < 0.02 &&
                ((this.landingSettling = !1), (this.spin = 0), (this.spinVelocity = 0)));
          }
          ((this.jumpHeld = t.jump),
            this.z >= 780 &&
              this.crashTime <= 0 &&
              ((this.z = 780), (this.phase = `finished`), (this.speed = 0), this.runs++));
        }
      }
    }
  },
  clampLeanB = (i, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, i)),
  _leanQuaternionB = new Quaternion();
function leanPoseB(e, spin, edge, r, i = 0) {
  let c = clampLeanB(e, -1.3, 1.3);
  return (
    quaternionFromEuler(r, -DeterministicMath.atan(c), 0, DeterministicMath.atan(clampLeanB(i, -1.3, 1.3) / DeterministicMath.hypot(1, c)) - edge * 0.045, `YXZ`),
    r.multiply(quaternionFromAxisAngle(_leanQuaternionB, Object3D.DEFAULT_UP, spin))
  );
}
function turnedQuaternion(e, t, n) {
  return n.copy(e).multiply(quaternionFromAxisAngle(_leanQuaternionB, Object3D.DEFAULT_UP, t));
}
var YawAssistB = class {
    constructor() {
      ((this.released = 0),
        (this.locked = !1),
        (this.yaw = 0),
        (this.rail = !1),
        (this.holdYaw = !1),
        (this.velocity = new Vector3()),
        (this.desired = new Vector3()),
        (this.error = new Quaternion()),
        (this.target = new Quaternion()),
        (this.correction = new Quaternion()));
    }
    reset() {
      ((this.released = 0), (this.locked = !1), this.velocity.set(0, 0, 0));
    }
    update(dt, t, yaw, r, i, s, c, rail = !1, u = 0, d = 0, holdYaw = !1) {
      if ((this.correction.identity(), dt <= 0)) return this.correction;
      ((this.released = c ? 0 : this.released + dt),
        (c || rail !== this.rail || holdYaw !== this.holdYaw) && (this.locked = !1),
        (this.rail = rail),
        (this.holdYaw = holdYaw));
      let p = !c && this.released > 0.035 && s < 2.8;
      if ((p && !this.locked && ((this.yaw = rail ? yaw : DeterministicMath.round((yaw + d) / DeterministicMath.PI) * DeterministicMath.PI), (this.locked = !0)), p)) {
        (rail || holdYaw) && (this.yaw = yaw);
        let e = Number.isFinite(i) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - i) / 1.2)) : 0;
        (leanPoseB(r * e, this.yaw, 0, this.target, u * e),
          this.error.copy(t).invert().premultiply(this.target).normalize(),
          this.error.w < 0 && this.error.set(-this.error.x, -this.error.y, -this.error.z, -this.error.w),
          this.desired.set(this.error.x, this.error.y, this.error.z));
        let o = this.desired.length(),
          s = 2 * DeterministicMath.atan2(o, this.error.w);
        this.desired.multiplyScalar(o > 1e-8 ? DeterministicMath.min(4.8, s * 8) / o : 0);
      } else this.desired.set(0, 0, 0);
      let m = (c ? 40 : 30) * dt;
      (this.desired.sub(this.velocity).clampLength(0, m), this.velocity.add(this.desired));
      let h = this.velocity.length();
      return (
        h > 1e-8 && quaternionFromAxisAngle(this.correction, this.desired.copy(this.velocity).multiplyScalar(1 / h), h * dt),
        this.correction
      );
    }
  },
  MAX_LEVEL_TILT_B = DeterministicMath.tan((8 * DeterministicMath.PI) / 180),
  LevelAssistB = class {
    constructor() {
      ((this.target = new Quaternion()),
        (this.error = new Quaternion()),
        (this.axis = new Vector3()),
        (this.up = new Vector3()),
        (this.correction = new Quaternion()));
    }
    update(dt, t, spin, r, i = 0, s = 0, c = 0) {
      if ((this.correction.identity(), dt <= 0)) return this.correction;
      this.up.set(0, 1, 0).applyQuaternion(t);
      let l = DeterministicMath.min(MAX_LEVEL_TILT_B, DeterministicMath.tan(DeterministicMath.acos(DeterministicMath.max(-1, DeterministicMath.min(1, this.up.y))))),
        u = DeterministicMath.max(0, DeterministicMath.min(1, c));
      (leanPoseB(l + (i - l) * u, spin, 0, this.target, s * u),
        this.error.copy(t).invert().premultiply(this.target).normalize(),
        this.error.w < 0 && this.error.set(-this.error.x, -this.error.y, -this.error.z, -this.error.w),
        this.axis.set(this.error.x, this.error.y, this.error.z));
      let d = this.axis.length(),
        f = 2 * DeterministicMath.atan2(d, this.error.w);
      if (d < 1e-8 || f < 1e-4) return this.correction;
      let p = DeterministicMath.max(0, DeterministicMath.min(1, (r - 0.03) / 0.12)),
        m = DeterministicMath.min(2.2, f * 7) * p;
      return (quaternionFromAxisAngle(this.correction, this.axis.multiplyScalar(1 / d), DeterministicMath.min(f, m * dt)), this.correction);
    }
  },
  FL_SECTION_SHIFT = 275,
  FL_PLATFORM_Z = 1236 + FL_SECTION_SHIFT,
  FL_PLATFORM_END = FL_PLATFORM_Z + 230,
  FL_PLATFORM_START = FL_PLATFORM_Z - 146,
  _forestLineSimulationData = {
    snowWalls: !0,
    maxSpeed: 43,
  },
  flSmoothstep = (e) => {
    let t = DeterministicMath.max(0, DeterministicMath.min(1, e));
    return t * t * (3 - 2 * t);
  },
  flWander = (from) =>
    (14 * DeterministicMath.sin((from * DeterministicMath.PI) / 424) + 5 * DeterministicMath.sin((from * DeterministicMath.PI) / 192)) *
    flSmoothstep((from - 48) / 65) *
    (1 - flSmoothstep((from - FL_PLATFORM_END + FL_SECTION_SHIFT + 120) / 120)),
  FL_BENDS = [
    {
      from: FL_PLATFORM_START - FL_SECTION_SHIFT - 20,
      to: FL_PLATFORM_Z - FL_SECTION_SHIFT + 130,
      into: 25,
      out: 40,
    },
    {
      from: 630,
      to: 790,
      into: 25,
      out: 40,
    },
  ].map((item) => {
    let a = flWander(item.from);
    return {
      ...item,
      a: a,
      chord: (flWander(item.to) - a) / (item.to - item.from),
    };
  }),
  flBentCenter = (from) => {
    let t = flWander(from),
      n = t;
    for (let flBend of FL_BENDS) {
      let i = flSmoothstep((from - flBend.from + flBend.into) / flBend.into) * (1 - flSmoothstep((from - flBend.to) / flBend.out));
      i <= 0 || (n += (flBend.a + flBend.chord * (from - flBend.from) - t) * i);
    }
    return n;
  },
  _fOREST_LINE_ZONESData = {
    z: 2130,
    run: 36,
    lip: 28,
    lipLength: 3,
    width: 22,
    table: 46,
    landing: 150,
  },
  _fOREST_LINE_ZONESDataB = {
    z: 1950,
    height: 2.4,
    radiusZ: 32,
    radiusX: 34,
    bench: 2004,
  },
  FL_DRIFT = {
    drift: 22,
    driftFrom: 2400,
    driftTo: 2520,
    turn: -67,
    turnFrom: 2860,
    turnTo: 3120,
  },
  flDrift = (e) =>
    FL_DRIFT.drift * flSmoothstep((e - FL_DRIFT.driftFrom) / (FL_DRIFT.driftTo - FL_DRIFT.driftFrom)) +
    FL_DRIFT.turn * flSmoothstep((e - FL_DRIFT.turnFrom) / (FL_DRIFT.turnTo - FL_DRIFT.turnFrom)),
  _fOREST_LINE_ZONESDataC = {
    z: 2624,
    apron: 30,
    gap: 28,
    landing: 90,
    deck: {
      length: 50,
      halfWidth: 6.5,
      below: 1.5,
    },
    kickers: [
      {
        side: `LEFT`,
        offset: 13,
        run: 22,
        lip: 25,
        width: 9,
      },
      {
        side: `RIGHT`,
        offset: -13,
        run: 18,
        lip: 22,
        width: 9,
      },
    ],
  },
  FL_STEP_DOWN = {
    knuckle: 3217,
    apron: 72,
    offset: -6,
    height: 1.5,
    step: 0.1,
    gap: 2,
    lead: 10,
    lengths: [30, 30, 30],
  },
  FL_STEP_RUNOUT = {
    start: FL_STEP_DOWN.knuckle + 6,
    length: 90,
  },
  FL_TRIPLE_PIPE = {
    z: FL_STEP_DOWN.knuckle - 6,
    offset: 13,
    run: 16,
    lip: 22,
    width: 9,
    table: 14,
    landing: 80,
  },
  FL_FINAL_JUMPS = {
    first: 3400,
    count: 3,
    run: 20,
    lip: 29,
    width: 9,
    table: 12,
    landings: [70, 50, 50],
    ease: 14,
    apron: 16,
    cut: 1.2,
    pair: 6.5,
    shoulder: 4,
    wall: 6,
  },
  FL_FINAL_JUMP_Z = FL_FINAL_JUMPS.landings.reduce(
    (total, landing, index) => (index ? [...total, total[index - 1] + FL_FINAL_JUMPS.table + FL_FINAL_JUMPS.landings[index - 1] + FL_FINAL_JUMPS.ease + FL_FINAL_JUMPS.apron + FL_FINAL_JUMPS.run] : [FL_FINAL_JUMPS.first]),
    [],
  ),
  FL_LAST_LANDING_END = FL_FINAL_JUMP_Z[FL_FINAL_JUMPS.count - 1] + FL_FINAL_JUMPS.table + FL_FINAL_JUMPS.landings[FL_FINAL_JUMPS.count - 1],
  FOREST_LINE_FINISH_Z = FL_LAST_LANDING_END + 74,
  FOREST_LINE_COURSE_LENGTH = FOREST_LINE_FINISH_Z + 64,
  FOREST_LINE_LIFT_DURATION = FOREST_LINE_COURSE_LENGTH / 6,
  FL_CENTER_SLOPE = flBentCenter(234.5) - flBentCenter(233.5),
  FL_CENTER_AT_234 = flBentCenter(234),
  _flCenterAt = NaN,
  _flCenterValue = 0,
  forestLineCenter = (e) => {
    if (e === _flCenterAt) return _flCenterValue;
    let from = DeterministicMath.max(0, e - 175);
    return ((_flCenterValue = from <= 234 ? flBentCenter(from) : from <= 334 ? FL_CENTER_AT_234 + FL_CENTER_SLOPE * (from - 234) : flBentCenter(from - 100) + FL_CENTER_SLOPE * 100 + flDrift(e)), (_flCenterAt = e), _flCenterValue);
  },
  forestLineCourseTangent = (e) => forestLineCenter(e + 0.5) - forestLineCenter(e - 0.5),
  flNoCollider = (e) => -99,
  FOREST_LINE_BRANCHES = [];
function forestLineBranchOffset(e, branch) {
  let n = FOREST_LINE_BRANCHES[branch];
  return n.offset * flSmoothstep((e - n.start) / 116) * (1 - flSmoothstep((e - n.end + 116) / 116));
}
function forestLineLineDistance(e, t) {
  let n = DeterministicMath.abs(e - forestLineCenter(t));
  for (let j = 0; j < FOREST_LINE_BRANCHES.length; j++) t >= FOREST_LINE_BRANCHES[j].start && t <= FOREST_LINE_BRANCHES[j].end && (n = DeterministicMath.min(n, DeterministicMath.abs(e - forestLineCenter(t) - forestLineBranchOffset(t, j))));
  return n;
}
var FL_TABLES = [
    {
      z: 376 + FL_SECTION_SHIFT,
      table: 20,
      landing: 90,
      grade: 0.48,
      landingGrade: 0.3,
      run: 19,
      angle: 14,
      width: 9,
      offset: -11,
      name: `GROVE TRANSFER`,
    },
    {
      z: 888 + FL_SECTION_SHIFT,
      table: 34,
      landing: 120,
      grade: 0.68,
      landingGrade: 0.43,
      run: 30,
      angle: 20,
      width: 12,
      offset: 12,
      name: `RIDGE GAP`,
    },
  ],
  FL_FIRST_RAIL = {
    z: 361 + FL_SECTION_SHIFT,
    offset: 5.5,
    length: 40,
  },
  FL_MID_Z = 703 + FL_SECTION_SHIFT,
  FL_DROP_IN = {
    z: 252,
    run: 20,
    lip: 24,
    table: 4,
    landing: 52,
  },
  FL_ROLLER_PAIRS = [
    [89, 111],
    [166, 188],
  ],
  FL_ROLLER_GRADE = 0.34,
  FL_GRADES = [
    [0, 0],
    [36, 0],
    [44, 0.34],
    [60, 0.34],
    [68, 0.06],
    ...FL_ROLLER_PAIRS.flatMap(([e, t]) => [
      [e - 2, 0.06],
      [e + 4, FL_ROLLER_GRADE],
      [t - 8, FL_ROLLER_GRADE],
      [t, 0.06],
    ]),
    [FL_ROLLER_PAIRS[1][1] + 6, 0.06],
    [FL_ROLLER_PAIRS[1][1] + 16, 0.18],
    [FL_DROP_IN.z - FL_DROP_IN.run - 16, 0.18],
    [FL_DROP_IN.z - FL_DROP_IN.run, 0.12],
    [FL_DROP_IN.z + FL_DROP_IN.table, 0.36],
    [FL_DROP_IN.z + FL_DROP_IN.table + 8, 0.52],
    [FL_DROP_IN.z + FL_DROP_IN.table + FL_DROP_IN.landing - 6, 0.5],
    [FL_DROP_IN.z + FL_DROP_IN.table + FL_DROP_IN.landing + 24, 0.035],
    [407, 0.035],
    [504 + FL_SECTION_SHIFT, 0.035],
    [534 + FL_SECTION_SHIFT, 0.4],
    [561 + FL_SECTION_SHIFT, 0.4],
    [596 + FL_SECTION_SHIFT, 0.035],
    [FL_MID_Z, 0.035],
    [FL_MID_Z + 9, 0.62],
    [800 + FL_SECTION_SHIFT, 0.62],
    [830 + FL_SECTION_SHIFT, 0.3],
    [856 + FL_SECTION_SHIFT, 0],
  ],
  FL_FIRST_TABLE = FL_TABLES[0];
FL_GRADES.push([FL_FIRST_TABLE.z - 140, 0.035], [FL_FIRST_TABLE.z - 112, FL_FIRST_TABLE.grade], [FL_FIRST_TABLE.z - 65, FL_FIRST_TABLE.grade], [FL_FIRST_TABLE.z - 32, 0]);
for (let flTable of FL_TABLES)
  FL_GRADES.push(
    [flTable.z + flTable.table, 0],
    [flTable.z + flTable.table + 28, flTable.landingGrade],
    [flTable.z + flTable.table + flTable.landing - 25, flTable.landingGrade],
    [flTable.z + flTable.table + flTable.landing + 20, 0.035],
  );
FL_GRADES.push([FL_PLATFORM_Z + 2, 0.035], [FL_PLATFORM_Z + 12, 0.2], [FL_PLATFORM_Z + 46, 0.2], [FL_PLATFORM_Z + 58, 0.58], [FL_PLATFORM_Z + 130, 0.58], [FL_PLATFORM_Z + 160, 0.12]);
{
  let e = _fOREST_LINE_ZONESData,
    t = e.z - e.run,
    n = e.z + e.table,
    r = _fOREST_LINE_ZONESDataC,
    i = r.z + r.gap,
    a = FL_STEP_DOWN,
    o = FL_STEP_RUNOUT,
    s = FL_FINAL_JUMPS;
  FL_GRADES.push(
    [1700, 0.14],
    [1800, 0.16],
    [1830, 0.28],
    [1880, 0.28],
    [1905, 0.05],
    [_fOREST_LINE_ZONESDataB.bench, 0.05],
    [_fOREST_LINE_ZONESDataB.bench + 24, 0.5],
    [t - 30, 0.5],
    [t - 6, 0.06],
    [e.z, 0.03],
    [n, 0.03],
    [n + 14, 0.38],
    [n + 26, 0.62],
    [n + 80, 0.62],
    [n + 110, 0.34],
    [n + 140, 0.16],
    [r.z - r.kickers[0].run - r.apron, 0.16],
    [r.z - r.kickers[0].run - r.apron + 20, 0.06],
    [i - 2, 0.05],
    [i + 6, 0.28],
    [i + 16, 0.34],
    [i + r.landing - 15, 0.34],
    [i + r.landing + 10, 0.14],
    [3e3, 0.14],
    [a.knuckle - a.apron - 20, 0.14],
    [a.knuckle - a.apron, 0.05],
    [a.knuckle, 0.05],
    [o.start, 0.3],
    [o.start + 10, 0.34],
    [o.start + o.length - 15, 0.34],
    [o.start + o.length + 10, 0.16],
    ...FL_FINAL_JUMP_Z.flatMap((item, index) => [
      [item - s.run - s.apron, 0.06],
      [item + s.table, 0.06],
      [item + s.table + s.landings[index], 0.14],
    ]),
    [FL_LAST_LANDING_END + 28, 0.1],
    [FOREST_LINE_FINISH_Z - 16, 0],
    [FOREST_LINE_COURSE_LENGTH, 0],
  );
}
var FL_GRADE_POINTS = FL_GRADES.sort((a, b) => a[0] - b[0]),
  cumulativeDrop = (e) => e.reduce((total, item, index) => [...total, index ? total[index - 1] + ((item[0] - e[index - 1][0]) * (item[1] + e[index - 1][1])) / 2 : 0], []);
function dropAt(list, t, n) {
  let r = 0,
    i = list.length - 2;
  for (; r < i; ) {
    let t = (r + i) >> 1;
    n > list[t + 1][0] ? (r = t + 1) : (i = t);
  }
  let a = list[r],
    o = list[r + 1],
    s = o[0] - a[0],
    c = (n - a[0]) / s;
  return t[r] + s * (a[1] * c + (o[1] - a[1]) * (c ** 3 - c ** 4 / 2));
}
var FL_TOP_HEIGHT = 1680,
  FL_UPPER_GRADES = [
    [0, 0],
    [36, 0],
    [44, 0.4],
    [56, 0.4],
    [66, 0.05],
    [190, 0.05],
    [200, 0.24],
    [216, 0.24],
    [232, 0.12],
    [256, 0.36],
    [264, 0.52],
    [302, 0.5],
    [332, 0.035],
    [407, 0.035],
  ],
  FL_LOWER_GRADES = [
    [FL_PLATFORM_Z + 160, 0.12],
    [FL_PLATFORM_Z + 185, 0.035],
    [FL_PLATFORM_Z + 214, 0],
    [FL_PLATFORM_Z + 294, 0],
  ],
  FL_GRADE_DROPS = cumulativeDrop(FL_GRADE_POINTS),
  FL_UPPER_DROPS = cumulativeDrop(FL_UPPER_GRADES),
  FL_LOWER_DROPS = cumulativeDrop(FL_LOWER_GRADES),
  FL_BASE_HEIGHT = FL_TOP_HEIGHT + FL_GRADE_DROPS[FL_GRADE_POINTS.findIndex(([e]) => e === 407)] - FL_UPPER_DROPS[FL_UPPER_GRADES.length - 1];
function forestLineBaseHeight(e) {
  return FL_BASE_HEIGHT - dropAt(FL_GRADE_POINTS, FL_GRADE_DROPS, DeterministicMath.max(0, DeterministicMath.min(FOREST_LINE_COURSE_LENGTH, e)));
}
function flRoughBaseHeight(e) {
  if (e <= 407) return forestLineBaseHeight(e) - (FL_TOP_HEIGHT - dropAt(FL_UPPER_GRADES, FL_UPPER_DROPS, DeterministicMath.max(0, e)));
  let t = FL_LOWER_GRADES[0][0],
    n = FL_LOWER_GRADES[FL_LOWER_GRADES.length - 1][0];
  return e < t ? 0 : forestLineBaseHeight(e) - (forestLineBaseHeight(t) - dropAt(FL_LOWER_GRADES, FL_LOWER_DROPS, DeterministicMath.min(e, n)));
}
function forestLineMountainShoulder(e, t) {
  let n = flSmoothstep((DeterministicMath.abs(e) - 72) / 105);
  return n && (18 + 8 * DeterministicMath.sin(t * 0.006) ** 2) * n * (0.7 + 0.3 * DeterministicMath.sin(t * 0.002) ** 2);
}
function flNoMound(e, t, n) {
  return n;
}
var FOREST_LINE_RAILS = [],
  FOREST_LINE_JUMPS = [],
  FOREST_LINE_JIB_PLATFORMS = [],
  FOREST_LINE_JIB_SECTIONS = [],
  FOREST_LINE_SNOW_FORMS = [],
  FOREST_LINE_PARK_BANKS = [],
  forestLineJibSectionCenter = (forestLineJibSection, t) => forestLineCenter(t) + (forestLineJibSection.branch === void 0 ? 0 : forestLineBranchOffset(t, forestLineJibSection.branch));
function flAddRail(e, offset, n, r, i = {}) {
  let a = {
    z: e,
    offset: offset,
    length: n,
    name: r,
    width: 0.14,
    build: `box`,
    profile: `flat`,
    angle: 0,
    height: 2.65,
    entry: `pop`,
    popLaunch: `ballistic`,
    entryRun: 14,
    entryGap: 3,
    popAngle: 8,
    exitLanding: !1,
    paint: `#181e25`,
    ...i,
  };
  return (FOREST_LINE_RAILS.push(a), a);
}
function flAddRailPair(e, item, n, r, i, build, height = 2.65, c = {}, l = 0, bend) {
  let d = flAddRail(e, item, r, `${n} / ENTRY`, {
      build: build,
      width: build === `tube` ? 0.18 : build === `twin` ? 0.16 : 0.14,
      height: height,
      finish: `worn-tank`,
      ...c,
    }),
    atan = DeterministicMath.atan(forestLineCourseTangent(e)),
    p = e + DeterministicMath.cos(atan) * r;
  return [
    d,
    flAddRail(p, forestLineCenter(e) + item + DeterministicMath.sin(atan) * r - forestLineCenter(p), i, `${n} / DOWN`, {
      build: `tube`,
      width: 0.18,
      profile: `down`,
      height: height - 0.35,
      entry: `transfer`,
      angle: ((atan - DeterministicMath.atan(forestLineCourseTangent(p))) * 144) / DeterministicMath.PI + l,
      bend: bend,
    }),
  ];
}
function flRailAxis(e) {
  let t = DeterministicMath.atan(forestLineCourseTangent(e.z)) + (e.angle * DeterministicMath.PI) / 180,
    bend = e.bend,
    r = bend?.shape === `right` ? -bend.size : bend?.shape === `left` ? bend.size : 0,
    i = (bend?.shape === `shift-left` ? bend.size : bend?.shape === `shift-right` ? -bend.size : 0) + r,
    o = t + (r && DeterministicMath.atan((2 * r) / (((bend?.to ?? 1) - (bend?.from ?? 0)) * e.length)));
  return {
    x: forestLineCenter(e.z) + e.offset + DeterministicMath.sin(t) * e.length + DeterministicMath.cos(t) * i,
    z: e.z + DeterministicMath.cos(t) * e.length - DeterministicMath.sin(t) * i,
    h: o,
  };
}
function flAddPipe(e, gap, n, r, i) {
  let o = DeterministicMath.atan(forestLineCourseTangent(e.z)) + (e.angle * DeterministicMath.PI) / 180,
    s = forestLineCenter(e.z) + e.offset,
    c = e.z - DeterministicMath.cos(o) * (gap + n);
  return flAddRail(c, s - DeterministicMath.sin(o) * (gap + n) - forestLineCenter(c), n, r, {
    ...i,
    angle: ((o - DeterministicMath.atan(forestLineCourseTangent(c))) * 180) / DeterministicMath.PI,
  });
}
function flAddRailOnAxis(e, knuckle, n, r, i) {
  let o = flRailAxis(e);
  return flAddRail(knuckle, o.x + DeterministicMath.tan(o.h) * (knuckle - o.z) - forestLineCenter(knuckle), n, r, {
    ...i,
    angle: ((o.h - DeterministicMath.atan(forestLineCourseTangent(knuckle))) * 180) / DeterministicMath.PI,
  });
}
var FL_SECTIONS = [
  {
    z: 70,
    name: `DROP IN`,
  },
  {
    z: 628 + FL_SECTION_SHIFT,
    name: `HIGH STREET`,
  },
];
for (let flSection of FL_SECTIONS)
  FOREST_LINE_JIB_SECTIONS.push({
    name: flSection.name,
    start: flSection.z - 24,
    end: flSection.z + 108,
    halfWidth: 42,
  });
var FL_POP_RAIL = {
  entry: `pop`,
  popLaunch: `manual`,
  entryRun: 18,
  entryGap: 2,
  popAngle: 8,
};
(flAddRail(81, 0, 26, `DROP IN / FIRST BAR`, {
  build: `box`,
  profile: `down`,
  width: 0.16,
  height: 2,
  follow: !0,
  ...FL_POP_RAIL,
}),
  flAddRail(158, 7, 26, `DROP IN / KINK PIPE`, {
    build: `tube`,
    profile: `kink`,
    width: 0.18,
    height: 2.3,
    follow: !0,
    ...FL_POP_RAIL,
  }),
  flAddRail(158, -7, 26, `DROP IN / DOWN BAR`, {
    build: `box`,
    profile: `down`,
    width: 0.16,
    height: 2.3,
    follow: !0,
    ...FL_POP_RAIL,
  }));
var FL_RAIL_BY_BUILD = {};
for (let [item, t, n, height, i, a, o, bend] of [
  [
    -32,
    32,
    40,
    3,
    `box`,
    2.65,
    0,
    {
      size: 16.3,
      from: 0,
      to: 0.85,
      shape: `shift-left`,
    },
  ],
  [
    -16,
    22,
    47,
    2.65,
    `tube`,
    2.3,
    3,
    {
      size: 2.2,
      from: 0.45,
      to: 0.87,
      shape: `shift-left`,
    },
  ],
  [20, 27, 42, 2.65, `twin`, 2.3, 0, void 0],
]) {
  let [c, l] = flAddRailPair(
    628 + FL_SECTION_SHIFT,
    item,
    `HIGH STREET / ${i.toUpperCase()}`,
    t,
    n,
    i,
    height,
    {
      entryRun: 14,
      entryGap: 5,
      entryHeight: a,
      popAngle: 10,
    },
    o,
    bend,
  );
  (i === `tube` && (c.width = 0.55), (FL_RAIL_BY_BUILD[i] = l));
}
var FL_WAVE_RAILS = {
    start: FL_MID_Z + 14,
    length: 70,
    height: 2.65,
  },
  FL_TRANSFERS = [];
for (let [item, t, n] of [
  [
    `box`,
    `HILL RAIL`,
    {
      build: `box`,
      width: 0.14,
    },
  ],
  [
    `twin`,
    `WAVE RAIL`,
    {
      build: `tube`,
      width: 0.18,
      wave: {
        size: 0.8,
        waves: 2,
      },
    },
  ],
]) {
  let r = FL_WAVE_RAILS,
    i = r.start + r.length,
    a = flAddRailOnAxis(FL_RAIL_BY_BUILD[item], r.start, r.length, `HIGH STREET / ${item.toUpperCase()} / ${t}`, {
      ...n,
      height: r.height,
      follow: !0,
      entry: `transfer`,
      finish: `worn-tank`,
    });
  FL_TRANSFERS.push({
    start: i,
    end: i + 70,
    offset: a.offset,
    halfWidth: 9,
  });
}
for (let [item, t] of FL_TABLES.entries()) {
  let { run, offset } = t,
    angle = t.angle,
    a = 2.4,
    o = kickerShape(run, a, angle, forestLineBaseHeight(t.z - run + 0.5) - forestLineBaseHeight(t.z - run - 0.5)),
    height = forestLineBaseHeight(t.z - run) + o.rise - forestLineBaseHeight(t.z);
  (FOREST_LINE_JUMPS.push({
    z: t.z,
    offset,
    name: t.name,
    run,
    lipAngle: angle,
    lipLength: a,
    height: height,
    width: t.width,
    table: t.table,
    landing: t.landing,
    landingRise: -height,
    transfer: 0,
    kind: `kicker`,
    kick: `flow`,
    main: !1,
    approach: 75,
    mound: {
      height: 0,
      shoulder: 0,
      wall: 1,
    },
  }),
    !(item > 0) &&
      (flAddRail(FL_FIRST_RAIL.z, FL_FIRST_RAIL.offset, FL_FIRST_RAIL.length, `GROVE / RIGHT BOW`, {
        build: `tube`,
        height: 2.3,
        width: 0.18,
        entryRun: 14,
        entryGap: 5,
        entryHeight: 1.9,
        popAngle: 10,
        bend: {
          size: 2,
          from: 0.5,
          shape: `right`,
        },
      }),
      flAddRail(t.z + t.table + 18, offset - 3, 36, `${t.name} / LANDING PIPE`, {
        entry: `transfer`,
        build: `tube`,
        width: 0.2,
        height: 2.1,
        profile: `down`,
      })));
}
var FL_PLATFORM_SIZE = {
    height: 1.8,
    half: 4.2,
    sink: 1.5,
  },
  FL_GIANT_TAP_Z =
    FL_MID_Z -
    10 -
    {
      back: 10,
    }.back,
  FL_TAP_PLATFORM_Z = FL_GIANT_TAP_Z + 5;
(FOREST_LINE_JIB_PLATFORMS.push({
  start: FL_TAP_PLATFORM_Z - FL_PLATFORM_SIZE.half,
  end: FL_TAP_PLATFORM_Z + FL_PLATFORM_SIZE.half,
  offset: 2,
  height: FL_PLATFORM_SIZE.height,
  halfWidth: FL_PLATFORM_SIZE.half,
  cut: 0.45,
  approach: 0.45,
  exit: 0.45,
  level: FL_TAP_PLATFORM_Z,
}),
  flAddRail(FL_GIANT_TAP_Z, 2, 10, `HIGH STREET / GIANT STEEL TAP`, {
    feature: `sphere`,
    build: `tube`,
    width: 10,
    profile: `rainbow`,
    entry: `transfer`,
    height: FL_PLATFORM_SIZE.height + 5 - FL_PLATFORM_SIZE.sink + forestLineBaseHeight(FL_TAP_PLATFORM_Z) - forestLineBaseHeight(FL_GIANT_TAP_Z),
  }));
function flAddTap(e, offset, n, run, i, a, table, landing) {
  let lipLength = 2.4,
    l = kickerShape(run, lipLength, i, forestLineBaseHeight(e - run + 0.5) - forestLineBaseHeight(e - run - 0.5)),
    height = forestLineBaseHeight(e - run) + l.rise - forestLineBaseHeight(e);
  FOREST_LINE_JUMPS.push({
    z: e,
    offset: offset,
    name: n,
    run: run,
    lipAngle: i,
    lipLength: lipLength,
    height: height,
    width: a,
    table: table,
    landing: landing,
    landingRise: -height,
    transfer: 0,
    kind: `kicker`,
    kick: `flow`,
    main: !1,
    mound: {
      height: 0,
      shoulder: 0,
      wall: 1,
    },
  });
}
function flAddKicker(e, offset, n, run, i, width, table, landing, cut, u = {}) {
  let lipLength = 2.5,
    f = kickerShape(run, lipLength, i, forestLineBaseHeight(e - run + 0.5) - forestLineBaseHeight(e - run - 0.5)),
    height = forestLineBaseHeight(e - run) + f.rise - forestLineBaseHeight(e);
  FOREST_LINE_JUMPS.push({
    z: e,
    offset: offset,
    name: n,
    run: run,
    lipAngle: i,
    lipLength: lipLength,
    height: height,
    width: width,
    table: table,
    landing: landing,
    landingRise: -height,
    transfer: 0,
    kind: `kicker`,
    kick: `flow`,
    main: !1,
    approach: 30,
    mound: {
      height: DeterministicMath.max(0, height - cut),
      landingBias: u.landingBias ?? 0.5,
      levelLanding: !0,
      shoulder: u.shoulder ?? 5,
      wall: u.wall ?? 5,
      drop: u.drop,
    },
  });
}
flAddKicker(FL_DROP_IN.z, 0, `DROP IN / FIRST HIT`, FL_DROP_IN.run, FL_DROP_IN.lip, 10, FL_DROP_IN.table, FL_DROP_IN.landing, 3);
var FL_BANK = {
    crown: 493,
    bump: 24,
    rise: 5.5,
    wide: 16,
    up: 20,
    end: 0.35,
    height: 1.4,
    gap: 4,
    run: 10,
    knuckle: 512,
    down: 37,
  },
  FL_BLUE_PIPE = {
    build: `tube`,
    width: 0.6,
    finish: `worn-tank`,
    paint: `#377dad`,
  };
(FOREST_LINE_PARK_BANKS.push({
  z: FL_BANK.crown,
  offset: 0,
  height: FL_BANK.rise,
  radiusX: FL_BANK.wide,
  radiusZ: FL_BANK.bump,
}),
  flAddRailOnAxis(
    flAddRail(FL_BANK.crown - FL_BANK.bump * FL_BANK.end - FL_BANK.up, 0, FL_BANK.up, `BLUE PIPES / UP PIPE`, {
      ...FL_BLUE_PIPE,
      height: FL_BANK.height,
      follow: !0,
      entryRun: FL_BANK.run,
      entryGap: FL_BANK.gap,
      entryHeight: FL_BANK.height - 0.6,
      popAngle: 12,
    }),
    FL_BANK.knuckle,
    FL_BANK.down,
    `BLUE PIPES / DOWN PIPE`,
    {
      ...FL_BLUE_PIPE,
      height: 1.8,
      follow: !0,
      entry: `ride`,
      entryRun: 10,
    },
  ),
  flAddTap(FL_GIANT_TAP_Z - 19, 2, `GIANT TAP / TAKEOFF`, 28, 20, 8, 20, 60));
var FL_PLATFORM_KICKER = {
  run: 20,
  lipAngle: 18,
  width: 10,
  table: 46,
  cut: 0.5,
  railStart: 5,
  railHeight: 1.3,
};
(flAddKicker(FL_PLATFORM_Z, 0, `PLATFORM / KICKER`, FL_PLATFORM_KICKER.run, FL_PLATFORM_KICKER.lipAngle, FL_PLATFORM_KICKER.width, FL_PLATFORM_KICKER.table, 60, FL_PLATFORM_KICKER.cut, {
  shoulder: 2,
  wall: 3,
  landingBias: 0.6,
  drop: 30,
}),
  flAddRail(FL_PLATFORM_Z + FL_PLATFORM_KICKER.railStart, 0, FL_PLATFORM_KICKER.table - FL_PLATFORM_KICKER.railStart - 0.5, `PLATFORM / LONG RAIL`, {
    build: `tube`,
    width: 0.2,
    height: FL_PLATFORM_KICKER.railHeight,
    entry: `transfer`,
  }),
  flAddRail(FL_PLATFORM_START, 0, 58, `FOREST / LONG S`, {
    build: `tube`,
    width: 0.2,
    height: 2.7,
    entryRun: 20,
    entryGap: 8,
    entryHeight: 2,
    popAngle: 10,
    bend: {
      size: 1.2,
      from: 0.3,
    },
  }));
var FL_SECOND_TABLE = FL_TABLES[1],
  FL_DOWN_RAIL = {
    z: FL_SECOND_TABLE.z + FL_SECOND_TABLE.table + 4,
    offset: -4,
    length: 69,
  },
  FL_DOWN_PLATFORM = {
    start: FL_DOWN_RAIL.z - 20,
    end: FL_DOWN_RAIL.z + 3 + 5,
    rise: 0.6,
    ramp: 8,
    bend: 5,
    halfWidth: 4.5,
    side: 0.9,
  };
(FOREST_LINE_JIB_PLATFORMS.push({
  start: FL_DOWN_PLATFORM.start,
  end: FL_DOWN_PLATFORM.end,
  offset: FL_DOWN_RAIL.offset + FL_DOWN_PLATFORM.side,
  height: FL_DOWN_PLATFORM.rise,
  halfWidth: FL_DOWN_PLATFORM.halfWidth,
  cut: 0.5,
  approach: FL_DOWN_PLATFORM.ramp,
  exit: FL_DOWN_PLATFORM.bend,
  level: FL_DOWN_PLATFORM.start,
}),
  FOREST_LINE_JIB_PLATFORMS.push({
    start: FL_DOWN_RAIL.z + 21 + 5,
    end: FL_DOWN_RAIL.z + 35 + 5,
    offset: FL_DOWN_RAIL.offset + 2,
    height: 0,
    halfWidth: 3.4,
    cut: 1,
    approach: 0.5,
    exit: 18,
    level: FL_DOWN_RAIL.z + 21 + 5,
  }),
  flAddRail(FL_DOWN_RAIL.z, FL_DOWN_RAIL.offset, FL_DOWN_RAIL.length, `RIDGE / STAIR RAIL`, {
    build: `tube`,
    width: 0.14,
    height: 1.9,
    follow: !0,
    entryRun: 10,
    entryGap: 4,
    entryHeight: 1.6,
    popAngle: 8,
    stairs: {
      width: 4.4,
      steps: DeterministicMath.round((120 * FL_DOWN_RAIL.length) / 64),
      clearance: 1.65,
      railSide: `right`,
    },
  }));
var FL_PIPE_LINE = {
  offset: FL_DOWN_RAIL.offset - 7,
  end: FL_DOWN_RAIL.z - 5,
  pipe: {
    length: 20,
    height: 2.3,
  },
  gap: 2.5,
  snake: {
    length: 30,
    height: 2.6,
    wave: 0.8,
    waves: 2,
    gap: 3,
    lip: 6,
  },
};
{
  let e = FL_PIPE_LINE;
  flAddPipe(
    flAddRail(e.end - e.pipe.length, e.offset, e.pipe.length, `RIDGE / FLAT PIPE`, {
      build: `tube`,
      width: 0.2,
      height: e.pipe.height,
      entry: `transfer`,
      finish: `worn-tank`,
    }),
    e.gap,
    e.snake.length,
    `RIDGE / SNAKE`,
    {
      build: `tube`,
      width: 0.18,
      height: e.snake.height,
      follow: !0,
      wave: {
        size: e.snake.wave,
        waves: e.snake.waves,
        level: !0,
      },
      finish: `worn-tank`,
      entry: `pop`,
      popLaunch: `manual`,
      entryRun: 20,
      entryGap: e.snake.gap,
      popAngle: e.snake.lip,
    },
  );
}
var FL_LOGO = {
    z: FOREST_LINE_FINISH_Z - 50,
    offset: 29,
    height: 3,
    depth: 0.8,
    sink: 0.3,
    yaw: 0,
    plinth: 0.9,
    margin: 0.9,
  },
  FL_LOGOS = [
    {
      name: `STEEZ8 LOGO`,
      x: forestLineCenter(FL_LOGO.z) + FL_LOGO.offset,
      z: FL_LOGO.z,
      width: (FL_LOGO.height * 172) / 36,
      height: FL_LOGO.height,
      depth: FL_LOGO.depth,
      sink: FL_LOGO.sink,
      yaw: (FL_LOGO.yaw * DeterministicMath.PI) / 180,
    },
  ];
(FOREST_LINE_JIB_PLATFORMS.push({
  start: FL_LOGO.z - FL_LOGO.depth / 2 - FL_LOGO.margin,
  end: FL_LOGO.z + FL_LOGO.depth / 2 + FL_LOGO.margin,
  offset: FL_LOGO.offset,
  height: FL_LOGO.plinth,
  halfWidth: FL_LOGOS[0].width / 2 + FL_LOGO.margin,
  cut: 0.45,
  approach: 0.45,
  exit: 0.45,
  level: FL_LOGO.z,
}),
  FOREST_LINE_PARK_BANKS.push({
    z: _fOREST_LINE_ZONESDataB.z,
    offset: 0,
    height: _fOREST_LINE_ZONESDataB.height,
    radiusX: _fOREST_LINE_ZONESDataB.radiusX,
    radiusZ: _fOREST_LINE_ZONESDataB.radiusZ,
  }));
function flAddJump(e, offset, n, run, i, a, width, table, landing, kick, approach) {
  let d = kickerShape(run, a, i, forestLineBaseHeight(e - run + 0.5) - forestLineBaseHeight(e - run - 0.5)),
    height = forestLineBaseHeight(e - run) + d.rise - forestLineBaseHeight(e);
  FOREST_LINE_JUMPS.push({
    z: e,
    offset: offset,
    name: n,
    run: run,
    lipAngle: i,
    lipLength: a,
    height: height,
    width: width,
    table: table,
    landing: landing,
    landingRise: -height,
    transfer: 0,
    kind: `kicker`,
    kick: kick,
    main: !1,
    approach: approach,
    mound: {
      height: 0,
      shoulder: 0,
      wall: 1,
    },
  });
}
flAddJump(_fOREST_LINE_ZONESData.z, 0, `BIG HIT`, _fOREST_LINE_ZONESData.run, _fOREST_LINE_ZONESData.lip, _fOREST_LINE_ZONESData.lipLength, _fOREST_LINE_ZONESData.width, _fOREST_LINE_ZONESData.table, _fOREST_LINE_ZONESData.landing, `high`, 90);
for (let kicker of _fOREST_LINE_ZONESDataC.kickers) {
  let t = _fOREST_LINE_ZONESDataC,
    deck = t.deck,
    r = forestLineBaseHeight(t.z - kicker.run) + kickerShape(kicker.run, 2.4, kicker.lip, forestLineBaseHeight(t.z - kicker.run + 0.5) - forestLineBaseHeight(t.z - kicker.run - 0.5)).rise;
  flAddJump(t.z, kicker.offset, `GAP / ${kicker.side}`, kicker.run, kicker.lip, 2.4, kicker.width, t.gap, t.landing, `flow`, 60);
  let i = r - deck.below - forestLineBaseHeight(t.z + t.gap);
  FOREST_LINE_JIB_PLATFORMS.push({
    start: t.z + t.gap,
    end: t.z + t.gap + deck.length,
    offset: kicker.offset,
    height: i,
    halfWidth: deck.halfWidth,
    cut: 1.2,
    approach: 0.5,
    exit: 1,
    descent: {
      start: t.z + t.gap,
      end: t.z + t.gap + deck.length - 2,
      drop: i,
    },
  });
}
flAddJump(FL_TRIPLE_PIPE.z, FL_TRIPLE_PIPE.offset, `TRIPLE PIPE / MEDIUM JUMP`, FL_TRIPLE_PIPE.run, FL_TRIPLE_PIPE.lip, 2.4, FL_TRIPLE_PIPE.width, FL_TRIPLE_PIPE.table, FL_TRIPLE_PIPE.landing, `flow`, 50);
for (let [item, t] of FL_FINAL_JUMP_Z.entries())
  for (let [n, offset] of [
    [`LEFT`, FL_FINAL_JUMPS.pair],
    [`RIGHT`, -FL_FINAL_JUMPS.pair],
  ])
    flAddKicker(t, offset, `THE LINE / ${item + 1} ${n}`, FL_FINAL_JUMPS.run, FL_FINAL_JUMPS.lip, FL_FINAL_JUMPS.width, FL_FINAL_JUMPS.table, FL_FINAL_JUMPS.landings[item], FL_FINAL_JUMPS.cut, {
      shoulder: FL_FINAL_JUMPS.shoulder,
      wall: FL_FINAL_JUMPS.wall,
      landingBias: 0.5,
    });
var FL_STEP_RAIL;
for (let [item, t] of FL_STEP_DOWN.lengths.entries()) {
  let n = `TRIPLE PIPE / ${[`FLAT`, `DOWN`, `LAST`][item]}`,
    i = {
      ...FL_BLUE_PIPE,
      height: FL_STEP_DOWN.height - FL_STEP_DOWN.step * item,
      follow: !0,
    };
  if (!FL_STEP_RAIL) FL_STEP_RAIL = flAddRail(FL_STEP_DOWN.knuckle - FL_STEP_DOWN.lead - FL_STEP_DOWN.gap - t, FL_STEP_DOWN.offset, t, n, i);
  else {
    let e = flRailAxis(FL_STEP_RAIL);
    FL_STEP_RAIL = flAddRailOnAxis(FL_STEP_RAIL, e.z + DeterministicMath.cos(e.h) * FL_STEP_DOWN.gap, t, n, {
      ...i,
      entry: `transfer`,
    });
  }
}
var FL_STEP_LINE = {
    z: 2993,
    offset: -8,
    length: 24,
    height: 1.15,
    lead: 0.3,
    gap: 38,
    tail: 3,
    block: {
      height: 5.4,
      half: 6.6,
      landing: 26,
    },
    kicker: {
      run: 12,
      lip: 20,
      lipLength: 2.4,
      width: 13,
    },
  },
  FL_STEP_COS = DeterministicMath.cos(DeterministicMath.atan(forestLineCourseTangent(FL_STEP_LINE.z)));
FOREST_LINE_JIB_PLATFORMS.push({
  start: FL_STEP_LINE.z - FL_STEP_LINE.lead * FL_STEP_COS,
  end: FL_STEP_LINE.z + (FL_STEP_LINE.length + FL_STEP_LINE.tail) * FL_STEP_COS,
  offset: FL_STEP_LINE.offset,
  height: FL_STEP_LINE.block.height,
  halfWidth: FL_STEP_LINE.block.half,
  cut: 0.4,
  approach: 0.4,
  exit: FL_STEP_LINE.block.landing,
});
var FL_STEP_SPACING = FL_STEP_LINE.lead + FL_STEP_LINE.gap,
  FL_STEP_START = FL_STEP_LINE.z - FL_STEP_SPACING * FL_STEP_COS;
for (let j = 0; j < 4; j++) FL_STEP_START = FL_STEP_LINE.z - FL_STEP_SPACING * DeterministicMath.cos(DeterministicMath.atan(forestLineCourseTangent(FL_STEP_START)));
var FL_STEP_HEADING = DeterministicMath.atan(forestLineCourseTangent(FL_STEP_START));
(flAddJump(
  FL_STEP_START,
  forestLineCenter(FL_STEP_LINE.z) + FL_STEP_LINE.offset - FL_STEP_SPACING * DeterministicMath.sin(FL_STEP_HEADING) - forestLineCenter(FL_STEP_START),
  `THE BEND / GAP KICKER`,
  FL_STEP_LINE.kicker.run,
  FL_STEP_LINE.kicker.lip,
  FL_STEP_LINE.kicker.lipLength,
  FL_STEP_LINE.kicker.width,
  FL_STEP_LINE.gap,
  60,
  `flow`,
  60,
),
  flAddRail(FL_STEP_LINE.z, FL_STEP_LINE.offset, FL_STEP_LINE.length, `THE BEND / RAINBOW`, {
    build: `tube`,
    profile: `rainbow`,
    width: 0.45,
    height: FL_STEP_LINE.height,
    finish: `polished`,
    legs: [0.25, 0.75],
    entry: `transfer`,
    popLaunch: void 0,
    catchRising: !0,
    angle: ((FL_STEP_HEADING - DeterministicMath.atan(forestLineCourseTangent(FL_STEP_LINE.z))) * 180) / DeterministicMath.PI,
  }));
var FL_GROVE_GAP = {
  gap: 3,
  length: 30,
};
{
  let e = FOREST_LINE_RAILS.find((forestLineRail) => forestLineRail.name === `GROVE / RIGHT BOW`),
    t = flRailAxis(e);
  flAddRailOnAxis(e, t.z + DeterministicMath.cos(t.h) * FL_GROVE_GAP.gap, FL_GROVE_GAP.length, `GROVE / SECOND BAR`, {
    build: `tube`,
    width: e.width,
    height: e.height,
    follow: !0,
    entry: `transfer`,
  });
}
var FOREST_LINE_ROLLERS = [],
  FOREST_LINE_ZONES = [
    [0, `FOREST LINE / DROP IN`],
    [195, `FIRST HIT`],
    [403, `BLUE PIPES`],
    [236 + FL_SECTION_SHIFT, `THE GROVE`],
    [604 + FL_SECTION_SHIFT, `HIGH STREET`],
    [FL_MID_Z + 8, `THE HILL`],
    [858 + FL_SECTION_SHIFT, `RIDGE GAP`],
    [FL_PLATFORM_START - 30, `THE FOREST`],
    [FL_PLATFORM_Z - 50, `PLATFORM`],
    [FL_PLATFORM_Z + 165, `LOWER FOREST`],
    [_fOREST_LINE_ZONESDataB.z - 40, `THE KNOLL`],
    [_fOREST_LINE_ZONESData.z - _fOREST_LINE_ZONESData.run - 60, `BIG HIT`],
    [_fOREST_LINE_ZONESData.z + _fOREST_LINE_ZONESData.table + _fOREST_LINE_ZONESData.landing + 30, `DEEP FOREST`],
    [_fOREST_LINE_ZONESDataC.z - _fOREST_LINE_ZONESDataC.kickers[0].run - _fOREST_LINE_ZONESDataC.apron, `THE GAPS`],
    [_fOREST_LINE_ZONESDataC.z + _fOREST_LINE_ZONESDataC.gap + _fOREST_LINE_ZONESDataC.landing, `THE BEND`],
    [FL_STEP_DOWN.knuckle - 92, `TRIPLE PIPE`],
    [FL_FINAL_JUMP_Z[0] - 40, `THE LINE`],
    [FOREST_LINE_FINISH_Z - 64, `HOME / BRAKE`],
    [FOREST_LINE_FINISH_Z, `FOREST LINE / FINISH`],
  ],
  forestLineCourse = __export({
    AIR_ANGLE: () => FOREST_LINE_AIR_ANGLE,
    AIR_GRAVITY: () => FOREST_LINE_AIR_GRAVITY,
    AIR_RATE: () => FOREST_LINE_AIR_RATE,
    AIR_REACH: () => 1,
    AIR_WINDOW: () => FOREST_LINE_AIR_WINDOW,
    BALL_BOUNCE: () => 0,
    BALL_CAP: () => BALL_CAP,
    BALL_GLANCE: () => BALL_GLANCE,
    BALL_GRIP: () => BALL_GRIP,
    BALL_LIFT: () => BALL_LIFT,
    BALL_SKIN: () => BALL_SKIN,
    BRANCHES: () => FOREST_LINE_BRANCHES,
    COURSE_LENGTH: () => FOREST_LINE_COURSE_LENGTH,
    COURSE_WIDTH: () => 260,
    DROP_FACE: () => DROP_FACE,
    FINISH_HALF_WIDTH: () => 30,
    FINISH_Z: () => FOREST_LINE_FINISH_Z,
    FLAT_SLAM: () => 33,
    FLIP_RATE: () => FOREST_LINE_FLIP_RATE,
    FORWARD_TUCK_SPEED: () => 18,
    FORWARD_TUCK_TIME: () => FOREST_LINE_FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => FOREST_LINE_FUNNEL_ANGLE,
    FUNNEL_PULL: () => FOREST_LINE_FUNNEL_PULL,
    FUNNEL_REACH: () => FOREST_LINE_FUNNEL_REACH,
    GRAB_SPIN_RATE: () => FOREST_LINE_GRAB_SPIN_RATE,
    JIB_PLATFORMS: () => FOREST_LINE_JIB_PLATFORMS,
    JIB_SECTIONS: () => FOREST_LINE_JIB_SECTIONS,
    JUMPS: () => FOREST_LINE_JUMPS,
    KICKER_BACK: () => FOREST_LINE_KICKER_BACK,
    LIFT_DURATION: () => FOREST_LINE_LIFT_DURATION,
    LIFT_SPEED: () => 6,
    LIFT_TOWER_SPACING: () => 100,
    LIP_EDGE: () => LIP_EDGE,
    LIP_GRACE: () => LIP_GRACE,
    LIP_STEP: () => LIP_STEP,
    PARK_BANKS: () => FOREST_LINE_PARK_BANKS,
    PARK_ENTRY_Z: () => 34,
    POP_CATCH: () => FOREST_LINE_POP_CATCH,
    POP_CLEAR: () => FOREST_LINE_POP_CLEAR,
    POP_CLIMB: () => FOREST_LINE_POP_CLIMB,
    POP_GAP: () => FOREST_LINE_POP_GAP,
    POP_KICK: () => 24,
    POP_STEP: () => FOREST_LINE_POP_STEP,
    RAILS: () => FOREST_LINE_RAILS,
    RAIL_HOPS: () => 2,
    RAIL_LIP: () => FOREST_LINE_RAIL_LIP,
    RAIL_PULL: () => FOREST_LINE_RAIL_PULL,
    RAIL_SPIN_RATE: () => FOREST_LINE_RAIL_SPIN_RATE,
    RAIL_SWAPS: () => 2,
    ROLLERS: () => FOREST_LINE_ROLLERS,
    SNOW_FORMS: () => FOREST_LINE_SNOW_FORMS,
    SPIN_RATE: () => FOREST_LINE_SPIN_RATE,
    SPIN_TURN_RATE: () => FOREST_LINE_SPIN_TURN_RATE,
    SkiSimulation: () => ForestLineSimulation,
    UP_RUN: () => 3,
    UP_START: () => FOREST_LINE_UP_START,
    ZONES: () => FOREST_LINE_ZONES,
    baseHeight: () => forestLineBaseHeight,
    branchOffset: () => forestLineBranchOffset,
    cabinTravel: () => forestLineCabinTravel,
    center: () => forestLineCenter,
    clamp: () => forestLineClamp,
    climbsOut: () => forestLineClimbsOut,
    courseTangent: () => forestLineCourseTangent,
    damp: () => forestLineDamp,
    groundHeight: () => forestLineGroundHeight,
    groundLaunch: () => forestLineGroundLaunch,
    groundPop: () => forestLineGroundPop,
    jibGrooming: () => forestLineJibGrooming,
    jibLips: () => forestLineJibLips,
    jibSectionCenter: () => forestLineJibSectionCenter,
    jibTerraces: () => forestLineJibTerraces,
    jumpCenter: () => forestLineJumpCenter,
    jumpStyle: () => forestLineJumpStyle,
    lerp: () => forestLineLerp,
    liftX: () => forestLineLiftX,
    lineDistance: () => forestLineLineDistance,
    mountainHeight: () => forestLineMountainHeight,
    mountainShoulder: () => forestLineMountainShoulder,
    onKickerWall: () => forestLineOnKickerWall,
    parkBanks: () => forestLineParkBanks,
    parkGrooming: () => forestLineParkGrooming,
    popLine: () => forestLinePopLine,
    railBend: () => railBend,
    railCrest: () => forestLineRailCrest,
    railFrame: () => forestLineRailFrame,
    railHeading: () => forestLineRailHeading,
    railHeadingAt: () => railHeadingAt,
    railLipRun: () => forestLineRailLipRun,
    railPoint: () => forestLineRailPoint,
    railPopGap: () => forestLineRailPopGap,
    railTop: () => forestLineRailTop,
    railWave: () => railWave,
    rampHeight: () => forestLineRampHeight,
    rampLaunch: () => forestLineRampLaunch,
    riderSurface: () => forestLineRiderSurface,
    sculptedSnow: () => forestLineSculptedSnow,
    snowGrade: () => forestLineSnowGrade,
    snowSurface: () => forestLineSnowSurface,
    terrainHeight: () => forestLineTerrainHeight,
    zoneAt: () => forestLineZoneAt,
  }),
  forestLineClamp = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  forestLineLerp = (e, t, n) => e + (t - e) * n,
  forestLineDamp = (e, t, n, r) => forestLineLerp(e, t, 1 - DeterministicMath.exp(-n * r)),
  forestLineLandingEase = (e) => {
    let t = forestLineClamp(e, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  },
  forestLineTableEase = (e) => {
    let t = forestLineClamp(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  FL_ENTRY_X = forestLineCenter(34),
  FL_ENTRY_HEADING = DeterministicMath.atan(forestLineCourseTangent(34)),
  FL_ENTRY_COS = DeterministicMath.cos(FL_ENTRY_HEADING),
  FL_ENTRY_SIN = DeterministicMath.sin(FL_ENTRY_HEADING),
  FL_ENTRY_HEIGHT = forestLineBaseHeight(26),
  forestLineJumpStyle = (e) => (e.kick === `high` ? `HIGH KICK` : e.kind === `step-up` ? `STEP UP` : e.kind === `hip` ? `HIP` : `FLOW`),
  _forestLineJumpCenterMap = new Map();
function forestLineJumpCenter(forestLineJump, t) {
  let get = _forestLineJumpCenterMap.get(forestLineJump);
  (!get || !Object.is(get.z, forestLineJump.z)) &&
    _forestLineJumpCenterMap.set(
      forestLineJump,
      (get = {
        z: forestLineJump.z,
        x: forestLineCenter(forestLineJump.z),
        tangent: forestLineCourseTangent(forestLineJump.z),
      }),
    );
  let r = DeterministicMath.max(0, t - forestLineJump.z),
    i = get.x + get.tangent * r;
  return forestLineLerp(forestLineCenter(t), i, forestLineTableEase(r / forestLineJump.table)) + forestLineJump.offset + forestLineJump.transfer * forestLineClamp(r / 65, 0, 1);
}
function forestLineRampLaunch(forestLineJump, speed, charge, travelHeading = 0) {
  let i = DeterministicMath.atan(DeterministicMath.tan((forestLineJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.max(0.2, DeterministicMath.cos(travelHeading))),
    o = 1.2 + forestLineClamp(charge, 0, 1) * 2.2;
  return {
    horizontal: speed * DeterministicMath.cos(i) - o * DeterministicMath.sin(i),
    vertical: speed * DeterministicMath.sin(i) + o * DeterministicMath.cos(i),
  };
}
var FOREST_LINE_POP_CLIMB = DeterministicMath.tan((12 * DeterministicMath.PI) / 180),
  forestLineOnHalfpipeKicker = (e, t) =>
    FOREST_LINE_JUMPS.some((forestLineJump) => {
      if (t < forestLineJump.z - forestLineJump.run || t > forestLineJump.z + 1) return !1;
      let r = forestLineJumpCenter(forestLineJump, t),
        i = DeterministicMath.abs(e - r) - forestLineJump.width / 2;
      return i >= 0 && i < 1.5 && forestLineTerrainHeight(e, t) < forestLineTerrainHeight(r + DeterministicMath.sign(e - r) * (forestLineJump.width / 2 - 0.6), t) - 1;
    }),
  forestLineOnKickerWall = (e, t) => {
    let n = !1;
    for (let forestLineJump of FOREST_LINE_JUMPS) {
      let i = t - forestLineJump.z,
        mound = forestLineJump.mound;
      if (i < -forestLineJump.run || i > forestLineJump.table + forestLineJump.landing) continue;
      let s = mound?.shoulder ?? 3,
        c = DeterministicMath.abs(e - forestLineJumpCenter(forestLineJump, t)) - forestLineJump.width / 2;
      if (c <= (mound?.height ? s - 1 : 1)) return !1;
      n ||= !!mound?.height && c < s + (mound.wall ?? 4) + 1;
    }
    return n;
  },
  FL_MAX_WALK_SLOPE = DeterministicMath.tan((60 * DeterministicMath.PI) / 180);
function forestLineSteepAhead(e, t, n, r) {
  for (let i = 1; i <= 5; i++) {
    let a = terrainSlope(forestLineTerrainHeight, e + (n * i) / 10, t + (r * i) / 10);
    if (a.length >= FL_MAX_WALK_SLOPE && a.dx * n + a.dz * r > 0) return !0;
  }
  return !1;
}
function forestLineGroundLaunch(e, t, velocityX, velocityZ, i) {
  let { slope, crossSlope } = forestLineRiderSurface(e, t, 0),
    c = FOREST_LINE_JUMPS.some((forestLineJump) => t >= forestLineJump.z - forestLineJump.run && t <= forestLineJump.z && DeterministicMath.abs(e - forestLineJumpCenter(forestLineJump, t)) < forestLineJump.width / 2);
  if (!c) {
    let n = forestLineTerrainHeight(e, t);
    (forestLineSteepAhead(e, t, 1, 0) ? (crossSlope = (n - forestLineTerrainHeight(e - 0.5, t)) / 0.5) : forestLineSteepAhead(e, t, -1, 0) && (crossSlope = (forestLineTerrainHeight(e + 0.5, t) - n) / 0.5),
      forestLineSteepAhead(e, t, 0, 1) ? (slope = (n - forestLineTerrainHeight(e, t - 0.5)) / 0.5) : forestLineSteepAhead(e, t, 0, -1) && (slope = (forestLineTerrainHeight(e, t + 0.5) - n) / 0.5));
  }
  let l = (c ? 1.2 + forestLineClamp(i, 0, 1) * 2.2 : 3.6 + forestLineClamp(i, 0, 1) * 2.6) / DeterministicMath.hypot(crossSlope, 1, slope),
    u = crossSlope * velocityX + slope * velocityZ,
    d = DeterministicMath.hypot(velocityX, velocityZ) * FOREST_LINE_POP_CLIMB;
  return {
    velocityX: velocityX - crossSlope * l,
    velocityZ: velocityZ - slope * l,
    vertical: (u > d && (forestLineOnHalfpipeKicker(e, t) || forestLineOnKickerWall(e, t)) ? d : u) + l,
  };
}
var forestLineGroundPop = (e, t, velocityX, velocityZ, i) => forestLineGroundLaunch(e, t, velocityX, velocityZ, i).vertical;
function forestLineKickerSideHeight(forestLineJump, t, n) {
  let r = forestLineJumpCenter(forestLineJump, n),
    i = DeterministicMath.max(0.6, forestLineJump.width / 2 - 0.05),
    o = DeterministicMath.max(r - i, DeterministicMath.min(r + i - 1, t - 0.5));
  return forestLineTerrainHeight(o + 1, n) - forestLineTerrainHeight(o, n);
}
function forestLineSnowGrade(e, t, travelHeading) {
  for (let forestLineJump of FOREST_LINE_JUMPS)
    if (t <= forestLineJump.z && t >= forestLineJump.z - forestLineJump.lipLength + 0.5 && DeterministicMath.abs(e - forestLineJumpCenter(forestLineJump, t)) < forestLineJump.width / 2)
      return forestLineKickerSideHeight(forestLineJump, e, t) * DeterministicMath.sin(travelHeading) + DeterministicMath.tan((forestLineJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.cos(travelHeading);
  let r = DeterministicMath.sin(travelHeading) * 0.5,
    i = DeterministicMath.cos(travelHeading) * 0.5;
  return forestLineTerrainHeight(e + r, t + i) - forestLineTerrainHeight(e - r, t - i);
}
function forestLineRiderSurface(e, t, heading, r = !1) {
  let i = forestLineTerrainHeight(e + 0.5, t) - forestLineTerrainHeight(e - 0.5, t),
    o = forestLineTerrainHeight(e, t + 0.5) - forestLineTerrainHeight(e, t - 0.5),
    lip = 0;
  for (let forestLineJump of FOREST_LINE_JUMPS)
    if (t <= forestLineJump.z && t > forestLineJump.z - forestLineJump.lipLength - 3 && DeterministicMath.abs(e - forestLineJumpCenter(forestLineJump, t)) < forestLineJump.width / 2) {
      ((lip = forestLineTableEase((t - forestLineJump.z + forestLineJump.lipLength + 3) / 3)),
        (i = forestLineKickerSideHeight(forestLineJump, e, t)),
        t >= forestLineJump.z - forestLineJump.lipLength + 0.5 && (o = DeterministicMath.tan((forestLineJump.lipAngle * DeterministicMath.PI) / 180)));
      break;
    }
  for (let forestLineRail of FOREST_LINE_RAILS) {
    if (
      t < forestLineRail.z - (forestLineRail.entryRun ?? 20) - 4 ||
      t > forestLineRail.z + forestLineRail.length + 20 ||
      forestLineRail.popLaunch !== `manual` ||
      t > forestLineRail.z ||
      t < forestLineRail.z - forestLineRailPopGap(forestLineRail) - 1
    )
      continue;
    let r = forestLineRailFrame(forestLineRail, e, t),
      i = r.t * forestLineRail.length + forestLineRailPopGap(forestLineRail);
    if (i > -0.6 && i < 1 && DeterministicMath.abs(r.side) < 3.2) {
      let r = t - DeterministicMath.max(0, i) * DeterministicMath.cos(forestLineRailHeading(forestLineRail));
      o = (forestLineTerrainHeight(e, r) - forestLineTerrainHeight(e, r - 0.5)) / 0.5;
      break;
    }
  }
  if (r)
    for (let forestLineRail of FOREST_LINE_RAILS) {
      if (t < forestLineRail.z - (forestLineRail.entryRun ?? 20) - 4 || t > forestLineRail.z + forestLineRail.length + 20) continue;
      let r = forestLineRailFrame(forestLineRail, e, t);
      if (r.t >= 0 && r.t <= 1 && DeterministicMath.abs(r.side) < 0.8) {
        let e = DeterministicMath.max(0, r.t - 0.01),
          t = DeterministicMath.min(1, r.t + 0.01),
          railHeading = railHeadingAt(forestLineRail, r.t),
          c = (forestLineRailTop(forestLineRail, t) - forestLineRailTop(forestLineRail, e)) / ((t - e) * forestLineRail.length);
        ((i = DeterministicMath.sin(railHeading) * c), (o = DeterministicMath.cos(railHeading) * c));
        break;
      }
    }
  return {
    slope: i * DeterministicMath.sin(heading) + o * DeterministicMath.cos(heading),
    crossSlope: i * DeterministicMath.cos(heading) - o * DeterministicMath.sin(heading),
    lip: lip,
  };
}
var _forestLineRailFrameOfWeakMap = new WeakMap();
function forestLineRailFrameOf(forestLineRail) {
  let get = _forestLineRailFrameOfWeakMap.get(forestLineRail);
  if (!get) {
    let n = DeterministicMath.atan(forestLineCourseTangent(forestLineRail.z)) + (forestLineRail.angle * DeterministicMath.PI) / 180;
    ((get = {
      h: n,
      sin: DeterministicMath.sin(n),
      cos: DeterministicMath.cos(n),
      c: forestLineCenter(forestLineRail.z),
    }),
      _forestLineRailFrameOfWeakMap.set(forestLineRail, get));
  }
  return get;
}
var forestLineRailHeading = (forestLineRail) => forestLineRailFrameOf(forestLineRail).h;
function railBend(rail, t) {
  if (!rail.bend) return 0;
  let n = forestLineClamp((t - rail.bend.from) / ((rail.bend.to ?? 1) - rail.bend.from), 0, 1);
  return rail.bend.shape === `right` || rail.bend.shape === `left`
    ? (rail.bend.shape === `left` ? 1 : -1) * rail.bend.size * n * n
    : rail.bend.shape === `shift-left` || rail.bend.shape === `shift-right`
      ? (rail.bend.shape === `shift-left` ? 1 : -1) * rail.bend.size * n * n * (3 - 2 * n)
      : rail.bend.size * DeterministicMath.SQRT2 * DeterministicMath.sin(2 * DeterministicMath.PI * n) * DeterministicMath.sin(DeterministicMath.PI * n);
}
function railWave(forestLineRail, i) {
  if (!forestLineRail.wave) return 0;
  let n = 2 * DeterministicMath.PI * forestLineRail.wave.waves * forestLineClamp(i, 0, 1);
  return forestLineRail.wave.level ? (forestLineRail.wave.size * (1 - DeterministicMath.cos(n))) / 2 : forestLineRail.wave.size * DeterministicMath.sin(n);
}
function railHeadingAt(rail, t) {
  if (!rail.bend) return forestLineRailFrameOf(rail).h;
  let n = forestLineClamp(t, 0.004, 0.996);
  return forestLineRailFrameOf(rail).h + DeterministicMath.atan((railBend(rail, n + 0.004) - railBend(rail, n - 0.004)) / (0.008 * rail.length));
}
function forestLineRailPoint(forestLineRail, t) {
  let forestLineRailFrame = forestLineRailFrameOf(forestLineRail),
    r = railBend(forestLineRail, t);
  return {
    x: forestLineRailFrame.c + forestLineRail.offset + forestLineRailFrame.sin * forestLineRail.length * t + forestLineRailFrame.cos * r,
    z: forestLineRail.z + forestLineRailFrame.cos * forestLineRail.length * t - forestLineRailFrame.sin * r,
  };
}
function forestLineRailFrame(forestLineRail, t, n) {
  let forestLineRailFrame = forestLineRailFrameOf(forestLineRail),
    i = t - forestLineRailFrame.c - forestLineRail.offset,
    a = n - forestLineRail.z,
    o = (i * forestLineRailFrame.sin + a * forestLineRailFrame.cos) / forestLineRail.length;
  return {
    t: o,
    side: i * forestLineRailFrame.cos - a * forestLineRailFrame.sin - railBend(forestLineRail, o),
  };
}
var FOREST_LINE_RAIL_PROFILES = {
    flat: () => 0,
    kink: (e) => (e < 0.3 ? 0.65 * forestLineTableEase(e / 0.3) : e < 0.62 ? 0.65 : 0.65 * (1 - forestLineTableEase((e - 0.62) / 0.38))),
    down: (e) => 0.35 - 0.6 * e,
    "down-flat-down": (e) => (e < 0.28 ? 0.36 * (1 - forestLineTableEase(e / 0.28)) : e < 0.64 ? 0 : -0.25 * forestLineTableEase((e - 0.64) / 0.36)),
    rainbow: (e) => 1.5 * DeterministicMath.sin(DeterministicMath.PI * e),
    cannon: (e) => 1.9 * DeterministicMath.pow(forestLineTableEase((e - 0.55) / 0.45), 1.3),
  },
  FOREST_LINE_UP_START = 0.5,
  forestLineClimbsOut = (item) => item.entry === `ride` && item.profile !== `rainbow`,
  forestLineRailClimb = (item, i) => (forestLineClimbsOut(item) ? -FOREST_LINE_UP_START * (1 - forestLineTableEase((i * item.length) / 3)) : 0);
function forestLineRailTop(forestLineRail, t) {
  let n = forestLineRailPoint(forestLineRail, 0),
    r = forestLineRailPoint(forestLineRail, 1),
    i = forestLineClamp(t, 0, 1);
  if (forestLineRail.feature === `sphere`) return forestLineGroundHeight(n.x, n.z) + forestLineRail.height + (DeterministicMath.sqrt(DeterministicMath.max(0, 1 - (i * 2 - 1) ** 2)) * forestLineRail.length) / 2;
  if (forestLineRail.follow) {
    let t = forestLineRailPoint(forestLineRail, i);
    return forestLineGroundHeight(t.x, t.z) + forestLineRail.height + railWave(forestLineRail, i);
  }
  return forestLineLerp(forestLineGroundHeight(n.x, n.z), forestLineGroundHeight(r.x, r.z), i) + forestLineRail.height + FOREST_LINE_RAIL_PROFILES[forestLineRail.profile](i) + forestLineRailClimb(forestLineRail, i);
}
var FOREST_LINE_RAIL_LIP = 8.5,
  forestLineRailLipRun = (item) => item.entryRun ?? 8.5,
  FOREST_LINE_POP_GAP = 2.5,
  FOREST_LINE_POP_STEP = 0.8,
  FOREST_LINE_POP_CLEAR = 0.35,
  FOREST_LINE_POP_CATCH = 0.45,
  forestLineRailPopGap = (forestLineRail) => forestLineRail.entryGap ?? 2.5,
  forestLinePopLine = (forestLineRail) => forestLineRailTop(forestLineRail, 0) - ((forestLineRailTop(forestLineRail, 0.1) - forestLineRailTop(forestLineRail, 0)) / (0.1 * forestLineRail.length)) * forestLineRailPopGap(forestLineRail),
  FOREST_LINE_AIR_GRAVITY = 17.5,
  forestLineRailCrest = (forestLineRail) => (forestLineRail.entry === `pop` ? -forestLineRailPopGap(forestLineRail) : 0),
  FL_RAIL_POP_CACHE = new WeakMap();
function flRailPopFrame(item) {
  let get = FL_RAIL_POP_CACHE.get(item);
  if (!get) {
    let n = forestLineRailPopGap(item),
      r = forestLineRailPoint(item, -n / item.length),
      i = item.entryHeight ?? forestLineRailTop(item, 0) + (item.popLaunch === `manual` ? -0.5 : 0.12) - forestLineGroundHeight(r.x, r.z),
      o = forestLineRailHeading(item),
      s = DeterministicMath.sin(o) * 0.5,
      c = DeterministicMath.cos(o) * 0.5,
      l = item.popLaunch ? forestLineGroundHeight(r.x + s, r.z + c) - forestLineGroundHeight(r.x - s, r.z - c) : 0;
    ((get = {
      height: i,
      power: ((DeterministicMath.tan(((item.popAngle ?? 24) * DeterministicMath.PI) / 180) - l) * (forestLineRailLipRun(item) - n)) / i,
    }),
      FL_RAIL_POP_CACHE.set(item, get));
  }
  return get;
}
var LIP_GRACE = 0.1,
  LIP_EDGE = 0.5,
  LIP_STEP = 0.5,
  SPAN_CELL = 16,
  NO_SPANS = [];
function spanIndex(fOREST_LINE_JUMPS, t) {
  let n = null,
    r = 0;
  return (i) => {
    if (!fOREST_LINE_JUMPS.length) return NO_SPANS;
    if (!n) {
      let i = fOREST_LINE_JUMPS.map(t);
      r = DeterministicMath.floor(DeterministicMath.min(...i.map((item) => item[0])) / SPAN_CELL);
      let from = Array.from(
        {
          length: DeterministicMath.floor(DeterministicMath.max(...i.map((item) => item[1])) / SPAN_CELL) - r + 1,
        },
        () => [],
      );
      (fOREST_LINE_JUMPS.forEach((item, index) => {
        for (let n = DeterministicMath.floor(i[index][0] / SPAN_CELL); n <= DeterministicMath.floor(i[index][1] / SPAN_CELL); n++) from[n - r].push(item);
      }),
        (n = from));
    }
    let o = DeterministicMath.floor(i / SPAN_CELL) - r;
    return o === o ? (n[o] ?? NO_SPANS) : fOREST_LINE_JUMPS;
  };
}
var FL_MANUAL_POPS = spanIndex(
    FOREST_LINE_RAILS.filter((forestLineRail) => forestLineRail.popLaunch === `manual`),
    (forestLineRail) => [forestLineRail.z - forestLineRailPopGap(forestLineRail) - 2, forestLineRail.z],
  ),
  FL_RAIL_SPANS = spanIndex(FOREST_LINE_RAILS, (e) => [e.z - (e.entryRun ?? 20) - 4, e.z + e.length + 20]),
  FL_JUMP_SPANS = spanIndex(FOREST_LINE_JUMPS, (e) => [e.z - e.run - (e.approach ?? (e.main ? 64 : 42)), e.z + e.table + e.landing]),
  FL_MOUND_SPANS = spanIndex(FOREST_LINE_JUMPS, (e) => [e.z - e.run - (e.mound ? 20 : 12), e.z + e.table + e.landing + 15]),
  FL_PLATFORM_SPANS = spanIndex(FOREST_LINE_JIB_PLATFORMS, (e) => [e.start - e.approach, e.end + e.exit]);
function flManualPopAt(e, t) {
  return FL_MANUAL_POPS(t).some((item) => {
    if (item.popLaunch !== `manual` || t > item.z || t < item.z - forestLineRailPopGap(item) - 2) return !1;
    let r = forestLineRailFrame(item, e, t),
      i = r.t * item.length + forestLineRailPopGap(item);
    return i > -1.5 && i < 1 && DeterministicMath.abs(r.side) < 3.2;
  });
}
function forestLineJibLips(e, t) {
  let n = 0;
  for (let item of FL_RAIL_SPANS(t)) {
    if (t < item.z - (item.entryRun ?? 20) - 4 || t > item.z + item.length + 20) continue;
    let i = forestLineRailFrame(item, e, t),
      o = i.t * item.length;
    if (item.entry === `transfer` && o < 0) continue;
    let s = forestLineRailLipRun(item);
    if (o < -s || o > item.length + 14 || DeterministicMath.abs(i.side) > 4.2) continue;
    let c = item.height + FOREST_LINE_RAIL_PROFILES[item.profile](0) + forestLineRailClimb(item, 0),
      l = forestLineTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6),
      u;
    if (item.entry === `pop`) {
      let e = flRailPopFrame(item),
        t = forestLineRailPopGap(item);
      if (item.popLaunch && o <= -t) {
        let n = (o + s) / (s - t);
        u = e.height * (forestLineTableEase(n) + (n * n * n - n * n) * e.power);
      } else
        u =
          o <= -t
            ? e.height * DeterministicMath.pow((o + s) / (s - t), e.power)
            : e.height * (1 - forestLineTableEase((o + t) / (item.popLaunch === `manual` ? LIP_EDGE : 1.4)));
    } else u = item.entry === `transfer` ? 0 : c * (o <= 0 ? forestLineTableEase(1 + o / s) : 1 - forestLineTableEase(o / 3));
    let d = o - item.length,
      f =
        (item.exitLanding === !1 ? 0 : 1) *
        forestLineTableEase((d + 0.5) / 3) *
        (1 - forestLineTableEase((d - 2) / 12)) *
        DeterministicMath.min(0.42, DeterministicMath.max(0, item.height + FOREST_LINE_RAIL_PROFILES[item.profile](1) - 0.3)),
      p =
        forestLineTableEase((o - 2) / 5) *
        (1 - forestLineTableEase((o - item.length + (item.exitLanding === !1 ? 5 : 3)) / 5)) *
        DeterministicMath.exp(-DeterministicMath.pow((DeterministicMath.abs(i.side) - 2.6) / 0.9, 2)) *
        0.22;
    n = DeterministicMath.max(n, (u + f) * l + p);
  }
  return n;
}
function forestLineJibGrooming(e, t) {
  let n = 0;
  for (let forestLineJibSection of FOREST_LINE_JIB_SECTIONS) {
    let i = forestLineTableEase((t - forestLineJibSection.start + 16) / 14) * (1 - forestLineTableEase((t - forestLineJibSection.end - 4) / 16));
    n = DeterministicMath.max(n, i * (1 - forestLineTableEase((DeterministicMath.abs(e - forestLineJibSectionCenter(forestLineJibSection, t)) - forestLineJibSection.halfWidth) / 10)));
  }
  for (let flLogo of FL_LOGOS)
    n = DeterministicMath.max(n, (1 - forestLineTableEase((DeterministicMath.abs(e - flLogo.x) - flLogo.width / 2 - 3) / 8)) * (1 - forestLineTableEase((DeterministicMath.abs(t - flLogo.z) - flLogo.depth / 2 - 3) / 8)));
  return n;
}
var forestLineBlendMound = (e, t) => {
    let n = DeterministicMath.min(0.8, e, t);
    return DeterministicMath.max(e, t) + (n > 0 ? DeterministicMath.pow(DeterministicMath.max(0, 1 - DeterministicMath.abs(e - t) / n), 2) * n * 0.25 : 0);
  },
  FOREST_LINE_KICKER_BACK = 0.65,
  BALL_SKIN = 0.3,
  BALL_CAP = 0.35,
  BALL_GLANCE = 0.5,
  BALL_GRIP = 0.12,
  BALL_LIFT = 0.4,
  DROP_FACE = 0.5,
  FL_MOUND_CACHE = new WeakMap();
function flMoundHeight(item, t, n) {
  let r = n - item.z,
    mound = item.mound;
  if (r < -item.run) return 0;
  let get = FL_MOUND_CACHE.get(item);
  if (!get) {
    let t = item.z - item.run;
    ((get = kickerShape(item.run, item.lipLength, item.lipAngle, forestLineBaseHeight(t + 0.5) - forestLineBaseHeight(t - 0.5))), FL_MOUND_CACHE.set(item, get));
  }
  let s, c;
  if (r <= 0) ((s = DeterministicMath.max(0, forestLineBaseHeight(item.z - item.run) + get.at(r + item.run) - forestLineBaseHeight(n))), (c = (s * mound.height) / item.height));
  else {
    let t = forestLineClamp((r - item.table) / item.landing, 0, 1),
      o = t * t * t * (35 + t * (-105 + t * (126 + t * (-70 + 15 * t)))),
      l = forestLineLerp(forestLineLandingEase(t), o, mound.landingBias ?? 0),
      u = mound.height + (mound.levelLanding ? forestLineBaseHeight(item.z) - forestLineBaseHeight(n) : 0);
    ((c = (u - (mound.drop ? DeterministicMath.min(mound.drop, u) * forestLineTableEase((r - item.table) / DROP_FACE) : 0)) * (1 - l)),
      (s = c + (item.height - mound.height) * (1 - forestLineTableEase(r / FOREST_LINE_KICKER_BACK))));
  }
  let l = DeterministicMath.abs(t - forestLineJumpCenter(item, n)),
    u = item.width / 2,
    d = 1 - forestLineClamp((l - u) / 0.55, 0, 1),
    f = 1 - forestLineClamp((l - u - (mound.shoulder ?? 3)) / (mound.wall ?? 4), 0, 1);
  return (c + (s - c) * d) * f;
}
function forestLineRampHeight(e, t) {
  let n = 0;
  for (let item of FL_JUMP_SPANS(t)) {
    let i = t - item.z,
      o = item.approach ?? (item.main ? 64 : 42);
    if (i < -item.run - o || i > item.table + item.landing) continue;
    if (item.mound) {
      n = forestLineBlendMound(n, flMoundHeight(item, e, t));
      continue;
    }
    let s = DeterministicMath.abs(e - forestLineJumpCenter(item, t)),
      c = i > 0 ? (item.kick === `high` ? 13 : 8) * forestLineTableEase(i / item.table) : 0,
      l = item.foundation ?? (item.main ? 2 : 0.9),
      u = forestLineLerp(9, 2.4, forestLineTableEase((i + item.run) / (item.run * 0.7))),
      d = forestLineTableEase((item.width / 2 + c + (i > 0.65 ? 9 : u) - s) / (i > 0.65 ? 9 : u)),
      f = l * forestLineTableEase((i + item.run + o) / o) * (1 - forestLineTableEase((i - 2) / (item.table * 0.55))) * forestLineTableEase((item.width / 2 + 12 - s) / 7);
    if (i < -item.run) n = forestLineBlendMound(n, f);
    else if (i <= 0) {
      let e = item.z - item.lipLength,
        tan = DeterministicMath.tan((item.lipAngle * DeterministicMath.PI) / 180),
        s = item.height - tan * item.lipLength + forestLineBaseHeight(item.z) - forestLineBaseHeight(e),
        c = ((tan - (forestLineBaseHeight(e + 0.5) - forestLineBaseHeight(e - 0.5))) * (item.run - item.lipLength)) / (s - l),
        u =
          i >= -item.lipLength
            ? item.height + tan * i + forestLineBaseHeight(item.z) - forestLineBaseHeight(t)
            : l + DeterministicMath.pow((i + item.run) / (item.run - item.lipLength), DeterministicMath.max(1.5, c)) * (s - l);
      ((f = DeterministicMath.max(f, u * d)), (n = forestLineBlendMound(n, f)));
    } else {
      let e = forestLineTableEase(i / item.table),
        t = 1 - forestLineLandingEase((i - item.table) / item.landing),
        o = forestLineBaseHeight(item.z) + item.height + item.landingRise - forestLineBaseHeight(item.z + item.table),
        s = e * t * o,
        c = item.height * (1 - forestLineTableEase(i / FOREST_LINE_KICKER_BACK)),
        l = DeterministicMath.max(0, 1 - DeterministicMath.abs(c - s) / 0.8);
      n = forestLineBlendMound(n, DeterministicMath.max(f, (DeterministicMath.max(c, s) + l * l * 0.2) * d));
    }
  }
  return n;
}
function forestLineSculptedSnow(e, t) {
  let n = e - forestLineCenter(t),
    r = 0;
  for (let forestLineSnowForm of FOREST_LINE_SNOW_FORMS) {
    let i = (t - forestLineSnowForm.z) / forestLineSnowForm.radiusZ;
    if (DeterministicMath.abs(i) > 2.8) continue;
    let o = (n - forestLineSnowForm.offset) / forestLineSnowForm.radiusX;
    r += forestLineSnowForm.height * DeterministicMath.exp(-o * o * 1.5 - i * i * 1.8);
  }
  return r;
}
function forestLineJibTerraces(e, t) {
  let n = 0;
  for (let item of FL_PLATFORM_SPANS(t)) {
    let i = DeterministicMath.abs(e - forestLineCenter(t) - item.offset);
    if (i > item.halfWidth + item.cut || t < item.start - item.approach || t > item.end + item.exit) continue;
    let o = forestLineTableEase((t - item.start + item.approach) / item.approach) * (1 - forestLineTableEase((t - item.end) / item.exit)),
      s =
        (item.height +
          (item.level === void 0 ? 0 : forestLineBaseHeight(item.level) - forestLineBaseHeight(t)) +
          (item.stepRise ?? 0) * forestLineTableEase((t - item.start - 13) / 20) -
          (item.descent ? item.descent.drop * forestLineClamp((t - item.descent.start) / (item.descent.end - item.descent.start), 0, 1) : 0)) *
        o;
    if (item.downhillApproach && t < item.start) {
      let e = item.start - item.approach,
        n = forestLineClamp((t - e) / item.approach, 0, 1),
        i = forestLineBaseHeight(e),
        o = forestLineBaseHeight(item.level ?? item.start) + item.height,
        c = DeterministicMath.min(0, (o - i) / item.approach),
        l = forestLineClamp(forestLineBaseHeight(e + 0.5) - forestLineBaseHeight(e - 0.5), c * 3, 0),
        u = item.level === void 0 ? forestLineClamp(forestLineBaseHeight(item.start + 0.5) - forestLineBaseHeight(item.start - 0.5), c * 3, 0) : 0,
        d = n * n,
        f = d * n,
        p =
          (2 * f - 3 * d + 1) * i + (f - 2 * d + n) * item.approach * l + (-2 * f + 3 * d) * o + (f - d) * item.approach * u;
      s = DeterministicMath.max(0, p - forestLineBaseHeight(t));
    }
    n = DeterministicMath.max(n, s * (1 - forestLineClamp((i - item.halfWidth) / item.cut, 0, 1)));
  }
  for (let forestLineJibSection of FOREST_LINE_JIB_SECTIONS) {
    if (forestLineJibSection.branch === void 0 || t < forestLineJibSection.start - 50 || t > forestLineJibSection.end + 16) continue;
    let i = 1 - forestLineTableEase((DeterministicMath.abs(e - forestLineJibSectionCenter(forestLineJibSection, t)) - forestLineJibSection.halfWidth - 2) / 7);
    if (!i) continue;
    let o = forestLineTableEase((t - forestLineJibSection.start + 50) / 34) * (1 - forestLineTableEase((t - forestLineJibSection.end + 4) / 20)),
      s = forestLineBaseHeight(forestLineJibSection.start - 16) + 1.2 - (t - forestLineJibSection.start + 16) * 0.075;
    n = DeterministicMath.max(n, forestLineClamp(s - forestLineBaseHeight(t), 0, 3.5) * o * i);
  }
  return n;
}
function forestLineParkBanks(e, t) {
  let n = 0;
  for (let forestLineParkBank of FOREST_LINE_PARK_BANKS) {
    let i = DeterministicMath.abs(t - forestLineParkBank.z) / forestLineParkBank.radiusZ;
    if (i >= 1) continue;
    let o = DeterministicMath.abs(e - forestLineCenter(t) - forestLineParkBank.offset) / forestLineParkBank.radiusX;
    o < 1 && (n = DeterministicMath.max(n, forestLineParkBank.height * (1 - forestLineTableEase(i)) * (1 - forestLineTableEase(o))));
  }
  return n;
}
function forestLineParkGrooming(e, t) {
  let n = 0;
  for (let item of FL_MOUND_SPANS(t)) {
    let i = t - item.z,
      o = item.mound ? 20 : 12;
    if (i < -item.run - o || i > item.table + item.landing + 15) continue;
    let s = DeterministicMath.abs(e - forestLineJumpCenter(item, t)),
      c = i > 0 ? (item.kick === `high` ? 13 : 8) * forestLineTableEase(i / item.table) : 0;
    n = DeterministicMath.max(
      n,
      forestLineTableEase((i + item.run + o) / 16) * (1 - forestLineTableEase((i - item.table - item.landing + 8) / 23)) * (1 - forestLineTableEase((s - item.width / 2 - c - 2) / 12)),
    );
  }
  return DeterministicMath.max(n, forestLineJibGrooming(e, t));
}
function forestLineGroundHeight(e, t) {
  let n = DeterministicMath.abs(e + 102);
  if (n <= 6) return forestLineBaseHeight(t);
  let r = e - forestLineCenter(t),
    i = forestLineLineDistance(e, t),
    o = forestLineTableEase((i - 18) / 26),
    s = o && (DeterministicMath.sin(e * 0.081 + t * 0.029) * 0.9 + DeterministicMath.sin(t * 0.082 - e * 0.049) * 0.6) * o,
    c = DeterministicMath.pow(DeterministicMath.max(0, DeterministicMath.abs(r) - 76), 1.37) * 0.018,
    l = 0;
  for (let forestLineRoller of FOREST_LINE_ROLLERS) {
    let n = (t - forestLineRoller) / 23;
    DeterministicMath.abs(n) < 1 && (l += (1 + DeterministicMath.cos(n * DeterministicMath.PI)) * 1.1 * forestLineTableEase((25 - i) / 10));
  }
  let u = forestLineTableEase((DeterministicMath.abs(r) - 12) / 25),
    d = u && DeterministicMath.sin(t * 0.006) * r * 0.022 * u,
    f = o && o * (1.35 * DeterministicMath.sin(t * 0.014 + r * 0.036) + 0.55 * DeterministicMath.sin(t * 0.027 - r * 0.041)),
    p = DeterministicMath.max(forestLineParkGrooming(e, t), 1 - forestLineTableEase((i - 12) / 6), 1 - forestLineTableEase((DeterministicMath.abs(e + 102) - 2.3) / 0.8)),
    m = o && o * (1.3 * DeterministicMath.sin(t * 0.021 + r * 0.05) + 0.6 * DeterministicMath.sin(t * 0.041 - r * 0.07)),
    h =
      forestLineBaseHeight(t) +
      c +
      forestLineMountainShoulder(r, t) +
      (s * 0.55 + f + m + l + d + forestLineSculptedSnow(e, t) * 1.12) * (1 - p * 0.97) +
      forestLineRampHeight(e, t) +
      forestLineJibTerraces(e, t) +
      forestLineParkBanks(e, t);
  if (DeterministicMath.abs(t) < 32 && DeterministicMath.abs(e - (forestLineCenter(0) - 12)) < 26) {
    let n = (1 - forestLineTableEase((DeterministicMath.abs(t) - 14) / 18)) * (1 - forestLineTableEase((DeterministicMath.abs(e - (forestLineCenter(0) - 12)) - 13) / 13));
    return forestLineLerp(h, forestLineBaseHeight(0), n);
  }
  if (DeterministicMath.abs(t - 34) < 30 && DeterministicMath.abs(e - FL_ENTRY_X) < 32) {
    let n = e - FL_ENTRY_X,
      r = t - 34,
      i = n * FL_ENTRY_COS - r * FL_ENTRY_SIN,
      o = n * FL_ENTRY_SIN + r * FL_ENTRY_COS;
    return forestLineLerp(h, FL_ENTRY_HEIGHT, (1 - forestLineTableEase((DeterministicMath.abs(i) - 15) / 9)) * forestLineTableEase((o + 23) / 9) * (1 - forestLineTableEase((o - 4) / 10)));
  }
  return forestLineLerp(forestLineBaseHeight(t), flNoMound(e, t, h), forestLineTableEase((n - 6) / 7));
}
var STAIR_CACHE_SIZE = 16,
  STAIR_CACHE = new Float64Array(3 * STAIR_CACHE_SIZE).fill(NaN),
  stairCacheSlot = 0;
function forestLineTerrainHeight(e, t) {
  for (let j = 0; j < 3 * STAIR_CACHE_SIZE; j += 3)
    if (STAIR_CACHE[j] === e && STAIR_CACHE[j + 1] === t && (e !== 0 || 1 / STAIR_CACHE[j] == 1 / e) && (t !== 0 || 1 / STAIR_CACHE[j + 1] == 1 / t))
      return STAIR_CACHE[j + 2];
  let n = forestLineSnowSurface(e, t),
    r = DeterministicMath.max(n, forestLineStairHeight(e, t, n));
  return ((STAIR_CACHE[stairCacheSlot] = e), (STAIR_CACHE[stairCacheSlot + 1] = t), (STAIR_CACHE[stairCacheSlot + 2] = r), (stairCacheSlot = (stairCacheSlot + 3) % (3 * STAIR_CACHE_SIZE)), r);
}
function forestLineSnowSurface(e, t) {
  return forestLineGroundHeight(e, t) + forestLineJibLips(e, t);
}
var FL_STAIR_RAIL = FOREST_LINE_RAILS.find((forestLineRail) => forestLineRail.stairs && !forestLineRail.follow),
  FL_STAIR_BEFORE = 1.2,
  FL_STAIR_AFTER = 1.5,
  FL_STAIR_SIDE = 0.45,
  FOREST_LINE_STAIR_BOUNDS = (() => {
    if (!FL_STAIR_RAIL?.stairs) return null;
    let e = [forestLineRailPoint(FL_STAIR_RAIL, 0), forestLineRailPoint(FL_STAIR_RAIL, 1)],
      t = FL_STAIR_RAIL.stairs.width + FL_STAIR_SIDE + 2;
    return {
      minX: DeterministicMath.min(e[0].x, e[1].x) - t,
      maxX: DeterministicMath.max(e[0].x, e[1].x) + t,
      minZ: DeterministicMath.min(e[0].z, e[1].z) - t,
      maxZ: DeterministicMath.max(e[0].z, e[1].z) + t,
    };
  })();
function forestLineStairHeight(e, t, n) {
  let forestLineRail = FL_STAIR_RAIL,
    i = FOREST_LINE_STAIR_BOUNDS;
  if (!forestLineRail?.stairs || !i || e < i.minX || e > i.maxX || t < i.minZ || t > i.maxZ) return -1 / 0;
  let { width, steps, clearance } = forestLineRail.stairs,
    l = (forestLineRail.length - 1) / steps,
    u = (forestLineRail.stairs.railSide === `right` ? 1 : forestLineRail.stairs.railSide === `left` ? -1 : 0) * (width / 2 - 0.12),
    d = forestLineRailFrame(forestLineRail, e, t),
    f = d.t * forestLineRail.length,
    p = DeterministicMath.abs(d.side - u) - width / 2,
    m = 0.5,
    h = m + steps * l;
  if (p > FL_STAIR_SIDE || f < m - FL_STAIR_BEFORE || f > h + FL_STAIR_AFTER) return -1 / 0;
  let g = (e) => forestLineRailTop(forestLineRail, forestLineClamp(e, 0, forestLineRail.length) / forestLineRail.length) - clearance,
    _ = f <= m + l ? g(m) : g(f <= h ? f - l : h - l),
    v = forestLineTableEase((f - m + FL_STAIR_BEFORE) / FL_STAIR_BEFORE) * (1 - forestLineTableEase((f - h) / FL_STAIR_AFTER)) * (1 - forestLineTableEase(p / FL_STAIR_SIDE));
  return n + DeterministicMath.max(0, _ - n) * v;
}
function forestLineMountainHeight(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.abs(e - forestLineCenter(t)) - 115),
    r = DeterministicMath.sin(t * 0.006 + e * 0.003) * 0.4 + DeterministicMath.cos(t * 0.012 - e * 0.008) * 0.21 + DeterministicMath.sin(t * 0.021 + e * 0.013) * 0.12;
  return flNoMound(e, t, forestLineBaseHeight(t) + forestLineMountainShoulder(e - forestLineCenter(t), t) + DeterministicMath.pow(n, 0.84) * (0.64 + r * 0.88) + DeterministicMath.max(0, -t - 100) * 0.54) - 2;
}
function forestLineLiftX(e, lane = 0) {
  return -99 + lane;
}
function forestLineCabinTravel(liftClock, cabinIndex = 0, n = 12) {
  let r = (((liftClock / FOREST_LINE_LIFT_DURATION + (cabinIndex / n) * 2) % 2) + 2) % 2,
    i = (DeterministicMath.PI * 3) / 2,
    o = r * FOREST_LINE_COURSE_LENGTH;
  if (DeterministicMath.abs(o - FOREST_LINE_COURSE_LENGTH) < i) {
    let e = (o - FOREST_LINE_COURSE_LENGTH + i) / 3;
    return {
      up: r < 1,
      z: -3 * DeterministicMath.sin(e),
      lane: -3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let s = o > 2 * FOREST_LINE_COURSE_LENGTH - i ? o - 2 * FOREST_LINE_COURSE_LENGTH : o;
  if (DeterministicMath.abs(s) < i) {
    let e = (s + i) / 3;
    return {
      up: r < 1,
      z: FOREST_LINE_COURSE_LENGTH + 3 * DeterministicMath.sin(e),
      lane: 3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let c = (r < 1 ? 1 - r : r - 1) * FOREST_LINE_COURSE_LENGTH,
    l = (e) => i * (1 - forestLineTableEase((e - i) / (50 - i))),
    u = c - l(c) + l(FOREST_LINE_COURSE_LENGTH - c);
  return {
    up: r < 1,
    z: u,
    lane: r < 1 ? -3 : 3,
    p: r,
  };
}
function forestLineZoneAt(e) {
  let t = FOREST_LINE_ZONES[0][1];
  for (let [forestLineZone, r] of FOREST_LINE_ZONES) e >= forestLineZone && (t = r);
  return t;
}
var FOREST_LINE_SPIN_RATE = 6.3,
  FOREST_LINE_RAIL_SPIN_RATE = 4.2,
  FOREST_LINE_RAIL_PULL = FOREST_LINE_AIR_GRAVITY * 0.5,
  FOREST_LINE_FLIP_RATE = FOREST_LINE_SPIN_RATE,
  FOREST_LINE_SPIN_TURN_RATE = FOREST_LINE_SPIN_RATE * 1.08,
  FOREST_LINE_GRAB_SPIN_RATE = FOREST_LINE_SPIN_TURN_RATE * 1.4,
  FL_SPIN_DAMPING = 6.5,
  forestLineDampSpin = (e, t, n, r, i = 28) => forestLineDamp(e, t, t ? (r ? i : 10) : FL_SPIN_DAMPING, n),
  FOREST_LINE_FORWARD_TUCK_TIME = 1.25,
  FOREST_LINE_FUNNEL_REACH = 1.5,
  FOREST_LINE_FUNNEL_ANGLE = (25 * DeterministicMath.PI) / 180,
  FOREST_LINE_FUNNEL_PULL = 1 / 12,
  FOREST_LINE_AIR_ANGLE = (35 * DeterministicMath.PI) / 180,
  FOREST_LINE_AIR_RATE = 0.7,
  FOREST_LINE_AIR_WINDOW = 0.45,
  forestLineHeadingDelta = (travelHeading, t) => DeterministicMath.atan2(DeterministicMath.sin(travelHeading - t), DeterministicMath.cos(travelHeading - t)),
  ForestLineSimulation = class e {
    constructor() {
      ((this.equipmentDetached = !1),
        (this.collisions = null),
        (this.collisionStart = new Vector3()),
        (this.collisionEnd = new Vector3()),
        (this.collisionVelocity = new Vector3()),
        (this.collisionOffsets = [new Vector3(0, 0.28, 0), new Vector3(0, 0.85, 0), new Vector3(0, 1.47, 0)]),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.switchStance = !1),
        (this.x = forestLineCenter(90)),
        (this.z = 90),
        (this.y = forestLineTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.carveTransfer = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.airTime = 0),
        (this.maxAir = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.grabLedger = new GrabLedger()),
        (this.scoreFactors = null),
        (this.lastScoreFactors = null),
        (this.spin = 0),
        (this.flip = 0),
        (this.grabTime = 0),
        (this.trickScore = 0),
        (this.score = 0),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.butter = new Butter()),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.trick = ``),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.elapsed = 0),
        (this.liftTime = 0),
        (this.liftClock = 0),
        (this.runs = 0),
        (this.crashes = 0),
        (this.cabinIndex = 0),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.previousSteer = 0),
        (this.corkSet = !1),
        (this.railPitchHeld = 0),
        (this.rollVelocity = 0),
        (this.airRotation = new AirRotation()),
        (this.airOrientation = this.airRotation.orientation),
        (this.landingAssist = new YawAssistB()),
        (this.airLevel = new LevelAssistB()),
        (this.groundTarget = new Quaternion()),
        (this.landingUp = new Vector3()),
        (this.landingNormal = new Vector3()),
        (this.stanceTurn = new Quaternion()),
        (this.landingSettling = !1),
        (this.ragdoll = new Ragdoll(forestLineTerrainHeight, _forestLineSimulationData.snowWalls)),
        (this.crashDuration = 0),
        (this.crashSeverity = 0),
        (this.recovery = 0),
        (this.landingSpin = 0),
        (this.landingFlip = 0),
        (this.crashTime = 0),
        (this.landing = 0),
        (this.landingImpact = 0),
        (this.landingBoost = 0),
        (this.crouch = 0),
        (this.grind = !1),
        (this.jumpHeld = !1),
        (this.charge = 0),
        (this.lipGrace = 0),
        (this.topSpeed = 0),
        (this.skid = 0),
        (this.skidSide = 1),
        (this.polePhase = 0),
        (this.poling = 0),
        (this.takeoffKick = 0),
        (this.jumpDistance = 0),
        (this.lastJumpDistance = 0),
        (this.recoveryPushTime = 0),
        (this.event = ``),
        (this.rail = null),
        (this.railT = 0),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.barSave = null),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railTarget = null),
        (this.railSteer = 0),
        (this.railPresses = 0),
        (this.chain = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.airRepeatKey = ``),
        (this.chainRepeatKeys = []),
        (this.trickTally = new Map()),
        (this.repeat = 0),
        (this.lost = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.board = !1),
        (this.airSource = `jump`),
        (this.airGrid = SPIN_STEPS),
        (this.ballTaps = 0));
    }
    collideWithSnow() {
      if (!_forestLineSimulationData.snowWalls || this.rail || this.crashTime > 0) return !1;
      let e = snowWallContact(forestLineTerrainHeight, this.collisionStart, this) ?? (this.airborne && this.vy < 0 ? snowWallContact(forestLineTerrainHeight, this, this) : null);
      if (!e) return !1;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
        landingImpact = DeterministicMath.max(0, -this.velocityX * e.nx - this.velocityZ * e.nz);
      ((this.x = e.x),
        (this.z = e.z),
        this.airborne || (this.y = forestLineTerrainHeight(this.x, this.z)),
        (this.velocityX += e.nx * landingImpact),
        (this.velocityZ += e.nz * landingImpact));
      let r = impactKind(landingImpact, hypot);
      return r === `fall` || r === `crash`
        ? ((this.landingImpact = landingImpact), this.beginCrash(landingImpact, !1, r), !0)
        : ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          r === `balance` &&
            ((this.landingSpin = forestLineClamp(((e.nx * DeterministicMath.cos(this.heading) - e.nz * DeterministicMath.sin(this.heading)) * landingImpact) / 16, -0.8, 0.8)),
            (this.landingFlip = forestLineClamp((-(e.nx * DeterministicMath.sin(this.heading) + e.nz * DeterministicMath.cos(this.heading)) * landingImpact) / 20, -0.6, 0.6))),
          !1);
    }
    leaveSnowEdge(e) {
      if (!_forestLineSimulationData.snowWalls) return;
      let t = pipeSnowWall(forestLineTerrainHeight, this.collisionStart, this);
      if (!t) return;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ);
      this.y = this.collisionStart.y;
      let r = DeterministicMath.cos(this.heading),
        i = DeterministicMath.sin(this.heading),
        o = leanPoseB(t.dx * i + t.dz * r, this.spin, this.edge, new Quaternion(), t.dx * r - t.dz * i);
      (this.takeoff(t.grade * hypot, hypot, `ground`, o),
        (this.takeoffKick = 0),
        (this.railPitchHeld = Number(e.forward) | (Number(e.brake) << 1)));
      let flManualPop = flManualPopAt(this.collisionStart.x, this.collisionStart.z);
      (flManualPop && !e.jump && this.jumpHeld && (this.vy += 3.6 + this.charge * 2.6),
        (this.lipGrace = flManualPop && e.jump ? LIP_GRACE : 0),
        this.lipGrace || (this.charge = 0));
    }
    collideWithPark() {
      if (!this.collisions || this.rail || this.crashTime > 0) return !1;
      (this.collisionEnd.set(this.x, this.y, this.z),
        this.collisionVelocity.set(this.velocityX, this.airborne ? this.vy : 0, this.velocityZ));
      let e = this.collisionVelocity.length(),
        t = this.airborne
          ? -1
          : FOREST_LINE_RAILS.findIndex((forestLineRail) => {
              let t = forestLineRailFrame(forestLineRail, this.x, this.z),
                n = forestLineRailHeading(forestLineRail);
              return (
                forestLineRail.entry === `ride` &&
                t.t >= -0.7 / forestLineRail.length &&
                t.t < 0 &&
                DeterministicMath.abs(t.side) < forestLineRail.width / 2 + 0.1 &&
                this.y >= forestLineRailTop(forestLineRail, 0) - 0.65 &&
                this.velocityX * DeterministicMath.sin(n) + this.velocityZ * DeterministicMath.cos(n) > 0
              );
            }),
        move = this.collisions.move(
          this.collisionStart,
          this.collisionEnd,
          this.collisionVelocity,
          this.collisionOffsets,
          0.27,
          t >= 0 ? `rail-${t}` : ``,
        );
      if (!move.touched) return !1;
      ((this.x = this.collisionEnd.x),
        (this.y = this.collisionEnd.y),
        (this.z = this.collisionEnd.z),
        (this.velocityX = this.collisionVelocity.x),
        (this.velocityZ = this.collisionVelocity.z),
        this.airborne && (this.vy = this.collisionVelocity.y));
      let r = impactKind(move.impact, e);
      if (r === `fall` || r === `crash`)
        return ((this.landingImpact = move.impact), this.beginCrash(move.impact, !1, r), (this.notice = `BAIL`), !0);
      if (
        ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
        this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        r === `balance` && !this.airborne)
      ) {
        let e = move.normal.x * DeterministicMath.cos(this.heading) - move.normal.z * DeterministicMath.sin(this.heading),
          t = move.normal.x * DeterministicMath.sin(this.heading) + move.normal.z * DeterministicMath.cos(this.heading);
        ((this.landingSpin = forestLineClamp((e * move.impact) / 16, -0.8, 0.8)),
          (this.landingFlip = forestLineClamp((-t * move.impact) / 20, -0.6, 0.6)));
      }
      return !1;
    }
    get trickEvent() {
      let event = this.event;
      if (!event || event === `arrive`) return null;
      let t = (event === `land` && !this.rail) || event === `butter`;
      return {
        t: this.elapsed,
        kind: event,
        text: event === `crash` || t ? this.notice : this.chain.length ? this.trick : ``,
        score: event === `crash` ? this.lost : t ? this.lastScore : 0,
        impact: this.landingImpact,
      };
    }
    toLobby() {
      (this.butter.reset(),
        (this.railPitchHeld = 0),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.crashTime = 0),
        (this.recovery = 0),
        (this.airborne = !1),
        (this.rail = null),
        (this.grind = !1),
        (this.x = forestLineCenter(90)),
        (this.z = 90),
        (this.y = forestLineTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.vy = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.skid = 0),
        (this.crouch = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.spinVelocity = 0),
        (this.flipVelocity = 0),
        (this.spinWindup = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.landingPrepare = 0),
        (this.trick = ``),
        (this.trickScore = 0),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.liftTime = 0),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.switchStance = !1),
        this.clearChain());
    }
    boardLift(liftClock) {
      if ((this.butter.reset(), !(this.phase !== `intro` && this.phase !== `finished`))) {
        if (
          ((this.phase = `gondola`),
          (this.liftTime = 0),
          (this.speed = 0),
          (this.paused = !1),
          (this.liftClock = liftClock ?? 0),
          (this.cabinIndex = 0),
          liftClock !== void 0)
        ) {
          let t = 1 / 0;
          for (let cabinIndex = 0; cabinIndex < 12; cabinIndex++) {
            let r = forestLineCabinTravel(liftClock, cabinIndex);
            r.up && r.p < t && ((t = r.p), (this.cabinIndex = cabinIndex));
          }
        }
        ((this.airborne = !1),
          (this.grind = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.crouch = 0),
          this.placeOnTow());
      }
    }
    placeOnTow() {
      let e = forestLineCabinTravel(this.liftClock, this.cabinIndex),
        t = forestLineCabinTravel(this.liftClock + 0.03, this.cabinIndex);
      ((this.z = e.z),
        (this.x = forestLineLiftX(e.z, e.lane)),
        (this.y = forestLineTerrainHeight(this.x, this.z)),
        (this.heading = DeterministicMath.atan2(forestLineLiftX(t.z, t.lane) - this.x, t.z - this.z)),
        (this.travelHeading = this.heading),
        (this.speed = FOREST_LINE_COURSE_LENGTH / FOREST_LINE_LIFT_DURATION));
    }
    arrive() {
      (Object.assign(this, new e(), {
        liftClock: this.liftClock,
        liftTime: this.liftTime,
        cabinIndex: this.cabinIndex,
        runs: this.runs,
        collisions: this.collisions,
      }),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `skiing`),
        (this.z = 20),
        (this.x = -7),
        (this.y = forestLineTerrainHeight(this.x, 20)),
        (this.speed = 3),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = DeterministicMath.atan(forestLineCourseTangent(20))),
        (this.travelHeading = this.heading),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.elapsed = 0),
        (this.score = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.crashes = 0),
        (this.crashTime = 0),
        (this.landingImpact = 0),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.switchStance = !1),
        (this.trick = ``),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.topSpeed = 0),
        (this.spin = 0),
        (this.flip = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.skid = 0),
        (this.poling = 0),
        (this.polePhase = 0),
        (this.lastJumpDistance = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.spinReversal = this.flipReversal = 0),
        (this.rail = null),
        (this.grind = !1),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        this.clearChain(),
        this.trickTally.clear(),
        (this.lost = 0),
        (this.notice = `FIND YOUR LINE`),
        (this.noticeTime = 3),
        (this.event = `arrive`));
    }
    fastTravel() {
      if (this.phase !== `gondola` || this.paused) return;
      let e = (1 - forestLineCabinTravel(this.liftClock, this.cabinIndex).p) * FOREST_LINE_LIFT_DURATION;
      ((this.liftClock += e), (this.liftTime += e), this.arrive());
    }
    recover() {
      (this.butter.reset(!0),
        (this.lastScoreFactors = null),
        this.phase === `skiing` &&
          ((this.railPitchHeld = 0),
          (this.landingSettling = !1),
          this.landingAssist.reset(),
          (this.recoveryPushTime = 0),
          (this.x = forestLineCenter(this.z)),
          (this.y = forestLineTerrainHeight(this.x, this.z)),
          (this.vy = 0),
          (this.lateral = 0),
          (this.speed = 5),
          (this.airborne = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.crashTime = 0),
          (this.skid = 0),
          (this.travelHeading = DeterministicMath.atan(forestLineCourseTangent(this.z))),
          (this.heading = this.travelHeading),
          (this.edge = 0),
          (this.turnRate = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.flipVelocity = 0),
          (this.flipWindup = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.spinVelocity = 0),
          (this.spinWindup = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 0),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.recovery = 0),
          (this.landingSpin = 0),
          (this.landingFlip = 0),
          (this.carveTransfer = 0),
          (this.previousSteer = 0),
          (this.spinReversal = this.flipReversal = 0),
          (this.rail = null),
          (this.grind = !1),
          (this.railSpin = 0),
          (this.railSpinVelocity = 0),
          (this.railSpinTravel = 0),
          this.clearChain(),
          (this.notice = `BACK ON TRACK`),
          (this.noticeTime = 2)));
    }
    rideOutButter() {
      let e = forestLineRiderSurface(this.x, this.z, this.heading);
      (this.butter.release(this, leanPoseB(e.slope, this.spin, this.edge, this.airOrientation, e.crossSlope)),
        (this.flipTightness = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.spinWindup = 0));
      let repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length,
        lastScore = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat));
      ((this.butter.entryPoints = 0),
        !(lastScore <= 0) &&
          ((this.lastScore = lastScore),
          (this.score += lastScore),
          (this.runScore.tricks += lastScore),
          this.trickTally.set(`BUTTER`, (this.trickTally.get(`BUTTER`) ?? 0) + 1),
          lastScore > this.bestCombo && ((this.bestCombo = lastScore), (this.bestTrick = this.butter.entry)),
          (this.notice = `STOMPED. ${this.butter.entry}`),
          (this.noticeTime = 3),
          (this.event = `butter`)));
    }
    takeoff(vertical, speed = this.speed, airSource = `jump`, r) {
      ((this.railPitchHeld = 0), (this.lipGrace = 0));
      let i = forestLineRiderSurface(this.x, this.z, this.heading, this.grind),
        o = this.landingSettling
          ? this.airOrientation.clone()
          : (r ?? leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope)),
        launch = this.butter.launch(this, o);
      ((this.speed = speed),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.airborne = !0),
        (this.vy = vertical + launch.pop),
        (this.airTime = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.corkSet = !1),
        this.airRotation.reset(0, 0, o),
        (this.rollVelocity = 0),
        this.landingAssist.reset(),
        (this.landingSettling = !1),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.spinVelocity = launch.spin),
        (this.flipVelocity = launch.flip),
        (this.velocityZ = this.speed * DeterministicMath.cos(this.travelHeading)),
        (this.velocityX = this.speed * DeterministicMath.sin(this.travelHeading)),
        (this.grabTime = 0),
        this.grabLedger.reset(),
        (this.scoreFactors = null),
        (this.maxAir = 0),
        (this.jumpDistance = 0),
        (this.trickScore = this.projectChain(0, 0, 0, 0)),
        (this.trick = this.chainText(``)),
        (this.event = `jump`),
        (this.takeoffKick = 1),
        (this.airSource = airSource),
        (this.airGrid = SPIN_STEPS),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = 0));
    }
    mountRail(rail, t, n, spinVelocity = 0) {
      (this.butter.reset(), (this.landingSettling = !1), this.landingAssist.reset());
      let i = railHeadingAt(rail, t),
        o = DeterministicMath.atan2(DeterministicMath.sin(this.travelHeading - i), DeterministicMath.cos(this.travelHeading - i)),
        railSpin = DeterministicMath.atan2(DeterministicMath.sin(n - i), DeterministicMath.cos(n - i));
      ((this.spin = 0),
        (this.spinTightness = 0),
        (this.rail = rail),
        (this.railT = forestLineClamp(t, 0, 1)),
        (this.grind = !0),
        (this.airborne = !1),
        (this.vy = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railSpinVelocity = spinVelocity),
        (this.railTarget = null),
        (this.railPresses = 0),
        (this.railSpin = railSpin),
        (this.railSpinTravel = 0),
        (this.switchStance = !1),
        (this.skid = 0),
        (this.charge = 0),
        (this.speed = DeterministicMath.max(9, this.speed * DeterministicMath.max(0.35, DeterministicMath.cos(o)))),
        (this.travelHeading = this.heading = i),
        (this.velocityX = this.speed * DeterministicMath.sin(i)),
        (this.velocityZ = this.speed * DeterministicMath.cos(i)));
      let c = forestLineRailPoint(rail, this.railT);
      ((this.x = c.x), (this.z = c.z), (this.y = forestLineRailTop(rail, this.railT)));
    }
    chainText(e) {
      return [...this.chain, e].filter(Boolean).join(` → `);
    }
    railName() {
      return [this.railSwaps ? `RAIL ${this.railSwaps * 90}` : `RAIL SLIDE`, ...this.railHops].join(` + `);
    }
    barPoints() {
      return railPoints(this.railTime, this.railSwaps) + this.railHopPoints;
    }
    hopValue(railHops) {
      let rotations = this.airRotation.judge.result(!1, !0, QUARTER_STEPS).rotations;
      if (rotations < 90 || railHops.length >= 2) return null;
      let n = `HOP ${rotations}`,
        repeat = (this.trickTally.get(n) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === n).length;
      return {
        name: n,
        points: DeterministicMath.round((rotations / 90) * 450 * repeatFactor(repeat)),
      };
    }
    projectChain(e, t, n, r, i = 0) {
      let o = lineMultiplier(this.chainLinks + r);
      return (
        this.chainButter +
        i +
        DeterministicMath.round((this.chainTricks + e) * o) +
        DeterministicMath.round((this.chainGrabs + t) * o) +
        DeterministicMath.round((this.chainRails + n) * o)
      );
    }
    pushAirLink() {
      ((this.chainButter += this.butterPoints),
        this.butterPoints > 0 && this.chainRepeatKeys.push(`BUTTER`),
        (this.butter.entryPoints = 0),
        (this.chainTricks += DeterministicMath.round(this.airPoints * repeatFactor(this.repeat))),
        (this.chainGrabs += this.grabPoints),
        this.airName && this.chain.push(this.airName),
        this.airIsLink && this.airRepeatKey && this.chainRepeatKeys.push(this.airRepeatKey),
        this.airIsLink && this.chainLinks++,
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    pushRailLink() {
      ((this.chainRails += this.barPoints()), this.chain.push(this.railName()), this.chainLinks++);
    }
    clearChain() {
      ((this.scoreFactors = null),
        (this.chain = []),
        (this.chainRepeatKeys = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    judgeAir(e = !1, t = !1) {
      if (!e && this.barSave && forestLineRailFrame(this.barSave.r, this.x, this.z).t <= 1) {
        let hopValue = this.hopValue(this.barSave.railHops),
          t = this.chain.length - 1;
        ((this.trick = [...this.chain.slice(0, t), [this.chain[t], ...(hopValue ? [hopValue.name] : [])].join(` + `)].join(` → `)),
          (this.trickScore = this.projectChain(0, 0, hopValue?.points ?? 0, 0)));
        return;
      }
      let n =
          t || (this.velocityZ > 0.5 && (this.airSource !== `ground` || (this.airTime >= 1.05 && this.maxAir >= 1.3))),
        result = this.airRotation.judge.result(this.switchStance, e, t ? QUARTER_STEPS : this.airGrid, this.board),
        i = t ? `ON` : this.airSource === `rail` ? `OFF` : ``,
        o = result.name && i ? `${result.name} ${i}` : result.name,
        namesOn = this.grabLedger.namesOn(this.board),
        repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length;
      ((this.butterPoints = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat))),
        (this.airName = [this.butterPoints > 0 ? this.butter.entry : ``, ...(n ? [o, ...namesOn] : [])]
          .filter(Boolean)
          .join(` + `)));
      let l = rotationJudge({
        airTime: this.airTime,
        maxAir: this.maxAir,
        ...result,
        switchStance: this.switchStance,
      });
      ((this.airRepeatKey = n ? (result.type && i ? `${result.type} ${i}` : result.type) || `STRAIGHT AIR` : ``),
        (this.repeat = this.airRepeatKey
          ? (this.trickTally.get(this.airRepeatKey) ?? 0) +
            this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === this.airRepeatKey).length
          : 0),
        (this.airPoints = n ? l.total : 0),
        (this.grabPoints = n
          ? grabPoints(this.grabLedger.time, namesOn.length, l.rotation, repeatFactor(this.repeat), this.grabLedger.longest)
          : 0),
        (this.airIsLink = n && (this.airTime >= 0.5 || o !== `` || namesOn.length > 0)),
        (this.scoreFactors = n
          ? {
              turns: l.turns,
              grabs: namesOn.length,
              grabMultiplier: grabMultiplier(namesOn.length, this.grabLedger.longest),
              lineMultiplier: lineMultiplier(this.chainLinks + +!!this.airIsLink),
              offAxis: result.offAxis,
              switchStance: this.switchStance,
              flips: l.flips,
            }
          : null),
        (this.trickScore = this.projectChain(
          DeterministicMath.round(this.airPoints * repeatFactor(this.repeat)),
          this.grabPoints,
          0,
          +!!this.airIsLink,
          this.butterPoints,
        )),
        (this.trick = this.trickScore > 0 ? this.chainText(this.airName) : ``));
    }
    tapBall() {
      for (let forestLineRail of FOREST_LINE_RAILS) {
        if (
          this.z < forestLineRail.z - (forestLineRail.entryRun ?? 20) - 4 ||
          this.z > forestLineRail.z + forestLineRail.length + 20 ||
          forestLineRail.feature !== `sphere` ||
          this.z < forestLineRail.z - 6 ||
          this.z > forestLineRail.z + forestLineRail.length + 6
        )
          continue;
        let t = forestLineRailPoint(forestLineRail, 0.5),
          n = forestLineRailPoint(forestLineRail, 0),
          r = forestLineRail.length / 2,
          i = forestLineGroundHeight(n.x, n.z) + forestLineRail.height,
          o = this.x - t.x,
          s = this.y - i,
          c = this.z - t.z,
          hypot = DeterministicMath.hypot(o, s, c);
        if (hypot > r + 0.3 || hypot < 1e-6 || s < r * 0.35) continue;
        let u = o / hypot,
          d = s / hypot,
          f = c / hypot,
          p = this.velocityX * u + this.vy * d + this.velocityZ * f;
        if (-p > 0.5 * DeterministicMath.hypot(this.velocityX, this.vy, this.velocityZ)) continue;
        if (((this.x = t.x + u * (r + BALL_SKIN)), (this.y = i + d * (r + BALL_SKIN)), (this.z = t.z + f * (r + BALL_SKIN)), p >= 0))
          return !0;
        let m = 1 * p,
          h = this.vy;
        ((this.velocityX -= m * u), (this.vy -= m * d), (this.velocityZ -= m * f));
        let g = DeterministicMath.hypot(this.velocityX, this.vy, this.velocityZ),
          _ = g > 1e-6 ? DeterministicMath.max(0, 1 + (BALL_GRIP * p) / g) : 1;
        return (
          (this.velocityX *= _),
          (this.vy *= _),
          (this.velocityZ *= _),
          this.vy > h && (this.vy = h + (this.vy - h) * BALL_LIFT),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          this.ballTaps++,
          !0
        );
      }
      return !1;
    }
    landOnRail(e = !1) {
      let t = DeterministicMath.abs(this.flipVelocity) > 0.1;
      for (let forestLineRail of FOREST_LINE_RAILS) {
        if (this.z < forestLineRail.z - 24 || this.z > forestLineRail.z + forestLineRail.length + 20) continue;
        let r = forestLineRailFrame(forestLineRail, this.x, this.z),
          i = r.t * forestLineRail.length,
          o = forestLineRail.entry === `pop`;
        if (i < (o ? -0.45 : 0) || forestLineRail.feature === `sphere` || r.t > 1 || DeterministicMath.abs(r.side) > forestLineRail.width / 2 + 0.5) continue;
        let s = forestLineRailTop(forestLineRail, r.t);
        if (
          (e && (forestLineRail.popLaunch === `ballistic` || forestLineRail.popLaunch === `manual`)) ||
          (e
            ? (!o && !forestLineRail.catchRising) || i > 3 || t || this.y > s + 0.1 || this.y < s - 0.35
            : this.y > s + 0.05 || this.y < s - (o && i < 3 ? 0.35 : 0.75))
        )
          continue;
        if (this.airRotation.upright < 0.45)
          return ((this.landingImpact = DeterministicMath.max(2, -this.vy)), this.beginCrash(this.landingImpact), !0);
        let c = this.heading + this.airRotation.landingYaw + (this.switchStance ? DeterministicMath.PI : 0);
        return this.barSave?.r === forestLineRail
          ? (this.resumeBar(forestLineRail, r.t, c), !0)
          : (this.judgeAir(!0, !0),
            this.pushAirLink(),
            this.landedJumps++,
            (this.totalAirTime += this.airTime),
            (this.lastJumpDistance = this.jumpDistance),
            (this.landingImpact = 0),
            (this.landing = 0.6),
            this.mountRail(forestLineRail, r.t, c, this.spinVelocity),
            (this.event = `land`),
            (this.spin = 0),
            (this.flip = 0),
            (this.rollVelocity = 0),
            (this.trick = this.chainText(this.railName())),
            (this.trickScore = this.projectChain(0, 0, 0, 0)),
            (this.flipVelocity = 0),
            (this.flipTightness = 0),
            (this.spinVelocity = 0),
            (this.spinTightness = 0),
            (this.landingPrepare = 1),
            !0);
      }
      return !1;
    }
    resumeBar(forestLineRail, t, n) {
      let barSave = this.barSave;
      ((this.barSave = null), this.chain.pop(), this.chainLinks--, (this.chainRails -= barSave.rails));
      let i = this.hopValue(barSave.railHops),
        airTime = this.airTime;
      (this.mountRail(forestLineRail, t, n, this.spinVelocity),
        (this.railTime = barSave.railTime + airTime),
        (this.railPresses = barSave.railPresses),
        (this.railSpinTravel = barSave.railSpinTravel),
        (this.railSwaps = barSave.railSwaps),
        (this.railHops = i ? [...barSave.railHops, i.name] : barSave.railHops),
        (this.railHopPoints = barSave.railHopPoints + (i?.points ?? 0)),
        i && this.chainRepeatKeys.push(i.name),
        (this.landing = 0.3),
        (this.landingImpact = 0),
        (this.event = ``),
        (this.spin = 0),
        (this.flip = 0),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipTightness = 0),
        (this.spinVelocity = 0),
        (this.spinTightness = 0),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)));
    }
    shiftAcross(forestLineRail, t) {
      let n = forestLineRailHeading(forestLineRail);
      ((this.x += DeterministicMath.cos(n) * t), (this.z -= DeterministicMath.sin(n) * t));
    }
    funnelToRail(e, t) {
      for (let forestLineRail of FOREST_LINE_RAILS) {
        if (this.z < forestLineRail.z - (forestLineRail.entryRun ?? 20) - 4 || this.z > forestLineRail.z + forestLineRail.length + 20 || forestLineRail.entry !== `ride`) continue;
        let r = forestLineRailFrame(forestLineRail, this.x, this.z),
          i = r.t * forestLineRail.length,
          o = forestLineRailLipRun(forestLineRail);
        if (i < -o || i >= 0 || DeterministicMath.abs(r.side) > 1.5) continue;
        let s = forestLineHeadingDelta(this.travelHeading, forestLineRailHeading(forestLineRail));
        if (DeterministicMath.abs(s) > FOREST_LINE_FUNNEL_ANGLE || this.speed < 4 || t.steer * DeterministicMath.sign(r.side) > 0.3) return;
        let c = forestLineTableEase((i + o) / o);
        (this.shiftAcross(forestLineRail, -DeterministicMath.sign(r.side) * DeterministicMath.min(DeterministicMath.abs(r.side), FOREST_LINE_FUNNEL_PULL * c * this.speed * e)),
          (this.travelHeading -= s * (1 - DeterministicMath.exp(-3 * c * e))));
        return;
      }
    }
    funnelInAir(e) {
      for (let forestLineRail of FOREST_LINE_RAILS) {
        if (this.z < forestLineRail.z - 24 || this.z > forestLineRail.z + forestLineRail.length + 20) continue;
        let n = forestLineRailFrame(forestLineRail, this.x, this.z),
          r = n.t * forestLineRail.length;
        if (forestLineRail.feature === `sphere`) continue;
        let i = forestLineRail.entry === `pop` && r >= -forestLineRailPopGap(forestLineRail) && r <= 3;
        if ((n.t < -0.02 && !i) || n.t > 1 || DeterministicMath.abs(n.side) > 1) continue;
        let o = this.y - forestLineRailTop(forestLineRail, forestLineClamp(n.t, 0, 1));
        if (
          !(!i && (this.vy >= 0 || o < -0.2 || o > -this.vy * 0.45)) &&
          !(DeterministicMath.abs(forestLineHeadingDelta(this.travelHeading, forestLineRailHeading(forestLineRail))) > FOREST_LINE_AIR_ANGLE)
        ) {
          this.shiftAcross(forestLineRail, -DeterministicMath.sign(n.side) * DeterministicMath.min(DeterministicMath.abs(n.side), FOREST_LINE_AIR_RATE * e));
          return;
        }
      }
    }
    popOffKicker(e, t, n) {
      for (let forestLineRail of FOREST_LINE_RAILS) {
        if (
          this.z < forestLineRail.z - (forestLineRail.entryRun ?? 20) - 4 ||
          this.z > forestLineRail.z + forestLineRail.length + 20 ||
          forestLineRail.entry !== `pop` ||
          forestLineRail.popLaunch === `manual` ||
          this.speed < 5
        )
          continue;
        let r = forestLineRailFrame(forestLineRail, this.x, this.z),
          i = forestLineRailPopGap(forestLineRail);
        if (
          forestLineRailFrame(forestLineRail, e, t).t * forestLineRail.length >= -i ||
          r.t * forestLineRail.length < -i ||
          flRailPopFrame(forestLineRail).height * forestLineTableEase((3.2 - DeterministicMath.abs(r.side)) / 1.6) < 0.4
        )
          continue;
        let o = forestLineRailHeading(forestLineRail),
          s = forestLineRailPoint(forestLineRail, -i / forestLineRail.length),
          c = {
            x: s.x + DeterministicMath.cos(o) * r.side,
            z: s.z - DeterministicMath.sin(o) * r.side,
          },
          hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
          u = hypot * DeterministicMath.max(0.2, DeterministicMath.cos(forestLineHeadingDelta(this.travelHeading, o))),
          d = (forestLineRailTop(forestLineRail, 0.1) - forestLineRailTop(forestLineRail, 0)) / (0.1 * forestLineRail.length),
          f = forestLineTerrainHeight(c.x, c.z),
          p = DeterministicMath.max(0.3, -r.t * forestLineRail.length),
          m = forestLineRailTop(forestLineRail, 0) - d * p - f,
          h = p / DeterministicMath.max(u, 1),
          _ = DeterministicMath.max(DeterministicMath.sqrt(2 * FOREST_LINE_AIR_GRAVITY * (m + FOREST_LINE_POP_CLEAR)), (m - 0.1) / h + (FOREST_LINE_AIR_GRAVITY * h) / 2),
          v = forestLineRail.popLaunch === `ballistic`,
          y = ((forestLineRail.popAngle ?? 24) * DeterministicMath.PI) / 180,
          b = v ? this.speed * DeterministicMath.cos(y) : hypot,
          x = v ? this.speed * DeterministicMath.sin(y) : _ + d * u;
        ((this.y = f), this.takeoff(x, b, `jump`, leanPoseB(x / b, this.spin, this.edge, new Quaternion(), 0)), (this.charge = 0));
        return;
      }
    }
    slide(e, t) {
      let rail = this.rail;
      ((this.grind = !0), (this.railTime += e));
      let r = forestLineClamp(this.railT, 0, 1),
        i = DeterministicMath.max(0, r - 0.02),
        o = DeterministicMath.min(1, r + 0.02),
        s = (forestLineRailTop(rail, o) - forestLineRailTop(rail, i)) / ((o - i) * rail.length);
      ((this.speed = DeterministicMath.max(9, this.speed - ((FOREST_LINE_RAIL_PULL * s) / DeterministicMath.hypot(1, s)) * e)),
        (this.railT += (this.speed * e) / rail.length));
      let c = forestLineClamp(this.railT, 0, 1),
        l = forestLineRailPoint(rail, c);
      ((this.x = l.x), (this.z = l.z), (this.y = forestLineRailTop(rail, c)));
      let heading = railHeadingAt(rail, c);
      ((this.travelHeading = this.heading = heading),
        (this.velocityX = this.speed * DeterministicMath.sin(heading)),
        (this.velocityZ = this.speed * DeterministicMath.cos(heading)),
        (this.turnRate = 0),
        (this.lateral = 0),
        (this.skid = 0));
      let d = DeterministicMath.abs(t.steer) > 0.06 ? forestLineClamp(t.steer, -1, 1) : 0,
        railSteer = DeterministicMath.sign(d);
      (railSteer &&
        railSteer !== this.railSteer &&
        this.railPresses < 2 &&
        (this.railPresses++,
        (this.railTarget = (this.railTarget ?? DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2)) + (railSteer * DeterministicMath.PI) / 2)),
        (this.railSteer = railSteer));
      let p;
      if (this.railTarget !== null) {
        let t = this.railTarget - this.railSpin;
        ((p = DeterministicMath.sign(t) * DeterministicMath.min(DeterministicMath.abs(t), FOREST_LINE_RAIL_SPIN_RATE * e)),
          (this.railSpinVelocity = p / e),
          DeterministicMath.abs(t - p) < 1e-6 && ((this.railTarget = null), (this.railSpinVelocity = 0)));
      } else ((this.railSpinVelocity = forestLineDamp(this.railSpinVelocity, 0, 1.65, e)), (p = this.railSpinVelocity * e));
      if (
        ((this.railSpin += p),
        (this.railSpinTravel += DeterministicMath.abs(p)),
        this.railTarget === null && DeterministicMath.abs(this.railSpinVelocity) < 0.45)
      ) {
        let t = DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2);
        this.railSpin = forestLineDamp(this.railSpin, t, 4.8, e);
      }
      let m = DeterministicMath.floor((this.railSpinTravel + 0.12) / (DeterministicMath.PI / 2));
      (m > this.railSwaps && (this.railSwaps = DeterministicMath.min(m, 2)),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)),
        (this.scoreFactors = {
          turns: 0,
          grabs: 0,
          grabMultiplier: 1,
          lineMultiplier: lineMultiplier(this.chainLinks + 1),
          offAxis: !1,
          switchStance: !1,
        }),
        t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
        !t.jump && this.jumpHeld
          ? this.dismount(4.6 + this.charge * 3.4, !0, t)
          : this.railT >= (rail.feature === `sphere` ? 0.5 : 1) && this.dismount(0.5, !1, t));
    }
    dismount(e, t, n) {
      let rail = this.rail,
        railSpin = this.railSpin,
        railSpinVelocity = this.railSpinVelocity,
        s = forestLineClamp(this.railT, 0, 1),
        c = 0.02,
        l = (forestLineRailTop(rail, DeterministicMath.min(1, s + c)) - forestLineRailTop(rail, DeterministicMath.max(0, s - c))) / ((DeterministicMath.min(1, s + c) - DeterministicMath.max(0, s - c)) * rail.length);
      ((this.barSave = {
        r: rail,
        railTime: this.railTime,
        railSwaps: this.railSwaps,
        railSpinTravel: this.railSpinTravel,
        railPresses: this.railPresses,
        railHops: this.railHops,
        railHopPoints: this.railHopPoints,
        rails: this.barPoints(),
      }),
        this.pushRailLink(),
        (this.rail = null),
        (this.grind = !1));
      let u = leanPoseB(l, railSpin, 0, new Quaternion());
      (this.takeoff(this.speed * l + e, this.speed, `rail`, u),
        (this.airGrid = DeterministicMath.abs(DeterministicMath.round(railSpin / (DeterministicMath.PI / 2))) % 2 ? RAIL_SPIN_STEPS : SPIN_STEPS),
        this.airRotation.reset(0, railSpin, u),
        (this.spinVelocity = railSpinVelocity),
        (this.charge = 0),
        t || ((this.event = `dismount`), (this.railPitchHeld = Number(n.forward) | (Number(n.brake) << 1))));
    }
    faceplant() {
      (faceplant(this.airOrientation), this.beginCrash(this.landingImpact), (this.notice = `FACEPLANT`));
    }
    beginCrash(landingImpact, t = !1, n) {
      if (this.crashTime > 0) return;
      ((this.equipmentDetached = !1),
        (this.lastScoreFactors = null),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.recoveryPushTime = 0),
        (this.crashSeverity = forestLineClamp(
          n
            ? (landingImpact / 42) * 0.8 + (DeterministicMath.max(0, this.y - forestLineTerrainHeight(this.x, this.z)) / 45) * 0.2
            : (this.speed / 43) * 0.35 + (landingImpact / 42) * 0.45 + (this.maxAir / 45) * 0.2,
          0.12,
          1,
        )));
      let r = n ? n === `fall` : !t && landingImpact < 16 && this.maxAir < 5.5 && this.speed < 27;
      ((this.crashDuration = r ? 0.8 + this.crashSeverity * 0.4 : 1.35 + this.crashSeverity * 1.35),
        (this.crashTime = this.crashDuration),
        (this.recovery = 0),
        this.ragdoll.start(
          this.x,
          this.y,
          this.z,
          this.heading,
          this.spin + (this.switchStance ? DeterministicMath.PI : 0),
          this.flip,
          this.velocityX,
          this.velocityZ,
          landingImpact,
          this.flipVelocity,
          this.spinVelocity,
          this.airOrientation,
          this.switchStance ? DeterministicMath.PI : 0,
          t,
          r,
        ),
        this.crashes++,
        (this.airborne = !1),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.event = `crash`),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = this.trickScore),
        (this.notice = t ? `LANDED FLAT` : `BAIL`),
        (this.noticeTime = this.crashDuration),
        (this.trick = ``),
        (this.trickScore = 0),
        this.clearChain());
    }
    updateCrash(e) {
      ((this.ragdoll.collisions = this.collisions),
        (this.crashTime = DeterministicMath.max(0, this.crashTime - e)),
        (this.recovery = 1 - forestLineClamp(this.crashTime / (this.ragdoll.gentle ? 0.45 : 0.6), 0, 1)),
        this.ragdoll.update(e, this.crashTime < (this.ragdoll.gentle ? 0.55 : 0.75)),
        (this.equipmentDetached = this.crashTime > 0 && this.ragdoll.shedsEquipment));
      let t = this.ragdoll.nodes.Hips.p,
        n = forestLineClamp(t.z, -22, FOREST_LINE_COURSE_LENGTH),
        r = forestLineClamp(t.x, forestLineCenter(n) - 123, forestLineCenter(n) + 123);
      (this.ragdoll.translate(r - t.x, n - t.z),
        (this.x = r),
        (this.z = n),
        (this.y = forestLineTerrainHeight(r, n)),
        (this.velocityX = this.ragdoll.velocity.x),
        (this.velocityZ = this.ragdoll.velocity.z),
        (this.speed = DeterministicMath.min(_forestLineSimulationData.maxSpeed, DeterministicMath.hypot(this.velocityX, this.velocityZ))),
        this.speed > 1.5 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        this.crashTime === 0 &&
          ((this.speed = forestLineClamp(this.speed, 4, this.ragdoll.gentle ? 32 : 23)),
          (this.vy = 0),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.skid = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.spinVelocity = 0),
          (this.flipVelocity = 0),
          (this.spinWindup = 0),
          (this.flipWindup = 0),
          (this.spinTightness = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.switchStance = !1),
          (this.heading = this.travelHeading),
          (this.recovery = 0),
          (this.crouch = 0.5),
          (this.poling = 0),
          (this.charge = 0),
          (this.jumpHeld = !1),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.polePhase = 0),
          (this.recoveryPushTime = 6),
          (this.velocityX = DeterministicMath.sin(this.travelHeading) * this.speed),
          (this.velocityZ = DeterministicMath.cos(this.travelHeading) * this.speed),
          (this.notice = `BACK ON YOUR FEET`),
          (this.noticeTime = 2)));
    }
    update(e, t) {
      if (
        ((this.board = !!t.board),
        (this.event = ``),
        !this.airborne && !this.grind && (this.barSave = null),
        this.grind || (this.railSteer = DeterministicMath.abs(t.steer) > 0.06 ? DeterministicMath.sign(t.steer) : 0),
        this.crashTime <= 0 && (this.equipmentDetached = !1),
        this.paused)
      )
        return;
      if (
        ((this.liftClock += e),
        (this.noticeTime = DeterministicMath.max(0, this.noticeTime - e)),
        (this.landing = DeterministicMath.max(0, this.landing - e * 3.4)),
        (this.landingBoost = DeterministicMath.max(0, this.landingBoost - e)),
        (this.takeoffKick = DeterministicMath.max(0, this.takeoffKick - e * 4)),
        this.phase === `gondola`)
      ) {
        ((this.liftTime += e),
          this.placeOnTow(),
          forestLineCabinTravel(this.liftClock, this.cabinIndex).p >= 0.999999999 && this.arrive());
        return;
      }
      if (this.phase !== `skiing`) return;
      if (
        ((this.railPitchHeld &= Number(t.forward) | (Number(t.brake) << 1)), (this.elapsed += e), this.crashTime > 0)
      ) {
        (this.butter.reset(), this.updateCrash(e));
        return;
      }
      this.recoveryPushTime = this.speed >= 18 ? 0 : DeterministicMath.max(0, this.recoveryPushTime - e);
      let airborne = this.airborne;
      ((this.landingSpin = forestLineDamp(this.landingSpin, 0, 5, e)), (this.landingFlip = forestLineDamp(this.landingFlip, 0, 5, e)));
      let step = this.butter.step(
        this,
        t,
        e,
        !this.airborne && (t.butter || this.butter.active) ? forestLineSnowGrade(this.x, this.z, this.travelHeading) : 0,
      );
      this.butter.ready && !this.rail && this.rideOutButter();
      let i = !step && t.brake && !this.airborne && !this.rail;
      ((this.forwardHeld = !step && t.forward && !this.airborne && !this.rail && !i ? this.forwardHeld + e : 0),
        (this.tucking =
          !step &&
          t.forward &&
          !this.airborne &&
          !this.rail &&
          !i &&
          (this.switchStance || this.forwardHeld >= 1.25 || this.speed >= 18)),
        (this.crouch = forestLineDamp(this.crouch, !this.airborne && (this.tucking || t.jump) ? 1 : 0, 9, e)),
        DeterministicMath.abs(t.steer) > 0.15 && (this.skidSide = DeterministicMath.sign(t.steer)),
        (this.skid = forestLineDamp(this.skid, i ? this.skidSide * forestLineClamp(this.speed / 9, 0, 1) : 0, 7, e)));
      let o = !step && DeterministicMath.abs(t.steer) > 0.05 ? forestLineClamp(t.steer, -1, 1) : 0;
      ((this.carveTransfer *= DeterministicMath.exp(-6 * e)),
        !this.airborne &&
          !i &&
          this.previousSteer * o < 0 &&
          (this.carveTransfer = DeterministicMath.abs(this.edge) * forestLineClamp(this.speed / 18, 0, 1)),
        (this.previousSteer = this.airborne || (!o && DeterministicMath.abs(this.edge) < 0.1) ? 0 : o || this.previousSteer));
      let s = forestLineClamp(13 / DeterministicMath.max(this.speed, 1), 0.45, 1),
        l = o ? (11 + this.carveTransfer * 11) * s : 9,
        u = forestLineTableEase((1 - this.landing) / 0.68);
      this.edge = forestLineDamp(this.edge, !this.airborne && !this.rail ? o * u : 0, l, e);
      let d = !step && t.forward && !this.switchStance && !this.tucking && !this.airborne && !this.rail && !i && !t.jump;
      if (((this.poling = forestLineDamp(this.poling, +!!d, 12, e)), this.airborne))
        ((this.velocityX *= DeterministicMath.exp(-0.003 * e)),
          (this.velocityZ *= DeterministicMath.exp(-0.003 * e)),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          (this.turnRate = 0),
          (this.lateral = 0));
      else {
        (this.landingSettling &&
          !this.rail &&
          !step &&
          ((this.spinVelocity += (-100 * this.spin - 20 * this.spinVelocity) * e),
          (this.spin += this.spinVelocity * e)),
          step ||
            ((this.spinWindup = forestLineDamp(this.spinWindup, 0, 10, e)),
            (this.spinTightness = forestLineDamp(this.spinTightness, 0, 14, e))),
          (this.landingPrepare = this.butter.active ? -1 : 0));
        let t = forestLineLineDistance(this.x, this.z) > 24 && forestLineParkGrooming(this.x, this.z) < 0.5,
          n = this.edge * (0.8 + forestLineClamp(this.speed / 85, 0, 0.44)) * (1 + this.carveTransfer * 0.14) * (i ? 0.7 : 1);
        ((this.turnRate = this.rail ? 0 : n),
          (this.travelHeading += this.turnRate * e),
          step &&
            (this.travelHeading += butterTurn(forestLineSnowGrade(this.x, this.z, this.travelHeading + DeterministicMath.PI / 2), this.speed, 9.81 * 1.7) * e));
        let o = forestLineSnowGrade(this.x, this.z, this.travelHeading);
        if (_forestLineSimulationData.snowWalls && o < -1) {
          let e = {
              x: this.x + DeterministicMath.sin(this.travelHeading) * 0.5,
              y: this.y,
              z: this.z + DeterministicMath.cos(this.travelHeading) * 0.5,
            },
            t = pipeSnowWall(forestLineTerrainHeight, this, e);
          t && (o = t.grade);
        }
        let s = -o,
          c = (this.tucking ? 0.0024 : 0.0028) * (t ? 1.38 : 1),
          l = 9.81 * DeterministicMath.sin(DeterministicMath.atan(s)) * 1.7 - 0.13 - c * this.speed * this.speed - DeterministicMath.abs(this.edge) * 0.38;
        if ((this.rail || (this.speed = forestLineClamp(this.speed + (l - (i ? 17 : 0)) * e, 0, _forestLineSimulationData.maxSpeed)), d)) {
          let polePhase = this.polePhase;
          ((this.polePhase = (this.polePhase + e / 0.95) % 1),
            polePhase < 0.34 &&
              this.polePhase >= 0.34 &&
              ((this.speed = DeterministicMath.min(_forestLineSimulationData.maxSpeed, this.speed + 1.65 * forestLineClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0)));
        } else this.poling < 0.02 && (this.polePhase = 0);
        let u = this.skid * this.speed * 0.1,
          f = this.speed / DeterministicMath.hypot(1, o);
        ((this.velocityZ = f * DeterministicMath.cos(this.travelHeading) - u * DeterministicMath.sin(this.travelHeading)),
          (this.velocityX = f * DeterministicMath.sin(this.travelHeading) + u * DeterministicMath.cos(this.travelHeading)),
          (this.lateral = this.edge * this.speed * 0.35 + u));
      }
      this.topSpeed = DeterministicMath.max(this.topSpeed, this.speed * 3.6);
      let p = DeterministicMath.atan2(
        DeterministicMath.sin(this.travelHeading + this.skid * 0.72 - this.heading),
        DeterministicMath.cos(this.travelHeading + this.skid * 0.72 - this.heading),
      );
      this.heading += p * (1 - DeterministicMath.exp(-12 * e));
      let m = this.x,
        h = this.z;
      (this.collisionStart.set(this.x, this.y, this.z),
        (this.x += this.velocityX * e),
        (this.z += this.velocityZ * e),
        (this.z = DeterministicMath.max(-22, this.z)));
      let _ = forestLineCenter(this.z);
      if (DeterministicMath.abs(this.x - _) > 126) {
        let sign = DeterministicMath.sign(this.x - _);
        this.x = _ + sign * 126;
        let n = this.velocityX - forestLineCourseTangent(this.z) * this.velocityZ;
        sign * n > 0 && ((this.velocityX -= n), (this.speed *= DeterministicMath.exp(-e * 2.8)));
      }
      if ((!this.airborne && !this.rail && this.funnelToRail(e, t), !(!this.airborne && this.collideWithSnow()))) {
        if (!this.airborne && !this.rail)
          for (let forestLineRail of FOREST_LINE_RAILS) {
            if (this.z < forestLineRail.z - 24 || this.z > forestLineRail.z + forestLineRail.length + 20) continue;
            let t = forestLineRailFrame(forestLineRail, this.x, this.z);
            if (t.t >= 0 && t.t <= 1 && DeterministicMath.abs(t.side) < forestLineRail.width / 2 + 0.35 && this.y >= forestLineRailTop(forestLineRail, t.t) - 0.4) {
              this.mountRail(forestLineRail, t.t, this.heading + this.spin + (this.switchStance ? DeterministicMath.PI : 0), this.spinVelocity);
              break;
            }
          }
        if (this.rail) this.slide(e, t);
        else if (!this.airborne) {
          for (let forestLineJump of FOREST_LINE_JUMPS)
            if (h <= forestLineJump.z && this.z > forestLineJump.z && DeterministicMath.abs(this.x - forestLineCenter(this.z) - forestLineJump.offset) < forestLineJump.width / 2 + 1 && this.speed > 7) {
              let t = forestLineCenter(this.z) + forestLineJump.offset,
                n = DeterministicMath.max(t - forestLineJump.width / 2 + 0.6, DeterministicMath.min(t + forestLineJump.width / 2 - 0.6, this.x));
              if (this.y < forestLineTerrainHeight(n, forestLineJump.z - 0.01) - 1) continue;
              let r = forestLineRampLaunch(forestLineJump, this.speed, this.charge, this.travelHeading),
                i = forestLineRiderSurface(n, forestLineJump.z - 0.01, this.heading),
                o = leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope);
              ((this.y = forestLineTerrainHeight(this.x, forestLineJump.z - 0.01)),
                this.takeoff(r.vertical, r.horizontal, `jump`, o),
                (this.velocityX += forestLineJump.transfer * 0.22),
                (this.charge = 0));
              break;
            }
          if (
            (this.airborne || this.popOffKicker(m, h, t),
            this.airborne || this.leaveSnowEdge(t),
            !this.airborne &&
              ((this.y = forestLineTerrainHeight(this.x, this.z)),
              t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
              !t.jump && this.jumpHeld))
          ) {
            let e = forestLineGroundLaunch(this.x, this.z, this.velocityX, this.velocityZ, this.charge);
            (this.takeoff(e.vertical, DeterministicMath.hypot(e.velocityX, e.velocityZ), `ground`),
              (this.velocityX = e.velocityX),
              (this.velocityZ = e.velocityZ),
              (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
              (this.charge = 0));
          }
        }
        if (!(!this.airborne && this.collideWithPark())) {
          if (this.airborne) {
            let r = !airborne;
            if (
              (this.lipGrace > 0 &&
                ((this.lipGrace = DeterministicMath.max(0, this.lipGrace - e)),
                t.jump
                  ? (this.charge = DeterministicMath.min(1, this.charge + e * 1.7))
                  : ((this.vy += 3.6 + this.charge * 2.6), (this.lipGrace = 0)),
                this.lipGrace || (this.charge = 0)),
              r ||
                ((this.vy -= FOREST_LINE_AIR_GRAVITY * e),
                (this.y += this.vy * e),
                (this.airTime += e),
                (this.jumpDistance += DeterministicMath.hypot(this.velocityX, this.velocityZ) * e)),
              this.collideWithSnow())
            )
              return;
            if (!r) {
              let vector = kickerCrossing(forestLineTerrainHeight, FOREST_LINE_JUMPS, this.collisionStart, this);
              vector && ((this.x = vector.x), (this.y = vector.y), (this.z = vector.z));
            }
            let i = forestLineTerrainHeight(this.x, this.z),
              o = this.y <= i ? forestLineRiderSurface(this.x, this.z, 0) : null,
              s = o ? o.slope : forestLineTerrainHeight(this.x, this.z + 0.5) - forestLineTerrainHeight(this.x, this.z - 0.5),
              c = o ? o.crossSlope : forestLineTerrainHeight(this.x + 0.5, this.z) - forestLineTerrainHeight(this.x - 0.5, this.z),
              l = s * this.velocityZ + c * this.velocityX,
              u = l - this.vy,
              d = u > 0.1 ? DeterministicMath.max(0, this.y - i) / u : 1 / 0;
            this.landingPrepare = forestLineDamp(DeterministicMath.max(0, this.landingPrepare), 1 - forestLineTableEase((d - 0.1) / 0.45), 14, e);
            let f = DeterministicMath.abs(t.steer) > 0.06 ? forestLineClamp(t.steer, -1, 1) : 0,
              p = Number(t.forward && !(this.railPitchHeld & 1)) - Number(t.brake && !(this.railPitchHeld & 2));
            this.airRotation.controlPitch(p, this.switchStance && !t.board, this.flipVelocity, this.rollVelocity);
            let m = DeterministicMath.abs(t.airRoll ?? 0) > 0.06 ? forestLineClamp(t.airRoll ?? 0, -1, 1) : 0;
            ((this.spinTightness = forestLineDamp(this.spinTightness, DeterministicMath.abs(f), f ? 12 : 10, e)),
              (this.airGrab = forestLineDamp(this.airGrab, +!!t.grab, 12, e)));
            let h = forestLineLerp(FOREST_LINE_SPIN_RATE, forestLineLerp(FOREST_LINE_SPIN_TURN_RATE, FOREST_LINE_GRAB_SPIN_RATE, this.airGrab), this.spinTightness),
              g = f * h,
              _ = p * h;
            ((this.spinReversal = f * this.spinVelocity < 0 ? 0.12 : DeterministicMath.max(0, this.spinReversal - e)),
              (!p || DeterministicMath.sign(p) !== this.flipReversal) && (this.flipReversal = 0),
              p * this.flipVelocity < -0.12 && (this.flipReversal = DeterministicMath.sign(p)),
              DeterministicMath.abs(_ - this.flipVelocity) < h * 0.05 && (this.flipReversal = 0),
              (this.spinVelocity = forestLineDampSpin(
                this.spinVelocity,
                g,
                e,
                this.spinReversal > 0 || this.flipReversal !== 0,
                this.flipReversal ? 3.2 : 28,
              )),
              (this.flipVelocity = forestLineDampSpin(this.flipVelocity, _, e, this.flipReversal !== 0, 3.2)),
              (this.rollVelocity = forestLineDampSpin(this.rollVelocity, m * h, e, m * this.rollVelocity < 0, 5)),
              this.flipReversal &&
                (this.spinVelocity =
                  DeterministicMath.sign(this.spinVelocity) * DeterministicMath.min(DeterministicMath.abs(this.spinVelocity), DeterministicMath.abs(this.flipVelocity))));
            let v = this.flipReversal ? forestLineClamp(this.spinVelocity / h, -1, 1) : f;
            this.spinWindup = forestLineDamp(this.spinWindup, v, f ? 17 : 8, e);
            let y = this.flipReversal ? forestLineClamp(this.flipVelocity / h, -1, 1) : p;
            ((this.flipWindup = forestLineDamp(this.flipWindup, y, p ? 24 : 9, e)),
              (this.flipTightness = forestLineDamp(this.flipTightness, DeterministicMath.abs(y), p ? 14 : 10, e)),
              !p && DeterministicMath.abs(this.flipVelocity) < 0.015 && (this.flipVelocity = 0),
              !f && DeterministicMath.abs(this.spinVelocity) < 0.015 && (this.spinVelocity = 0),
              (this.spin += this.spinVelocity * e),
              (this.flip += this.flipVelocity * e),
              !m && DeterministicMath.abs(this.rollVelocity) < 0.015 && (this.rollVelocity = 0),
              t.cork && this.airTime <= 0.25 && (this.corkSet = !0));
            let b = !!t.cork && this.corkSet;
            this.airRotation.update(this.flipVelocity, this.spinVelocity, e, b, this.rollVelocity, !!t.over && b);
            let x = !!(f || p || m || t.grab),
              S = c * DeterministicMath.sin(this.heading) + s * DeterministicMath.cos(this.heading),
              C =
                !x &&
                FOREST_LINE_RAILS.some((forestLineRail) => {
                  for (let item of [0, 0.25, 0.5, 0.75]) {
                    let n = forestLineRailFrame(forestLineRail, this.x + this.velocityX * item, this.z + this.velocityZ * item);
                    if (n.t >= 0 && n.t <= 1 && DeterministicMath.abs(n.side) < forestLineRail.width / 2 + 0.7 && this.y >= forestLineRailTop(forestLineRail, n.t) - 0.1)
                      return !0;
                  }
                  return !1;
                }),
              w = DeterministicMath.abs(this.flipVelocity) < 0.1 && DeterministicMath.abs(this.rollVelocity) < 0.1 ? this.spinVelocity / FL_SPIN_DAMPING : 0,
              T =
                this.airRotation.upright > 0.64 &&
                DeterministicMath.abs(this.airRotation.flipAngle) < 0.5 &&
                this.airRotation.inversions === 0 &&
                !this.airRotation.corked &&
                !p &&
                !m &&
                !t.cork &&
                DeterministicMath.abs(this.flipVelocity) < 0.1 &&
                DeterministicMath.abs(this.rollVelocity) < 0.1 &&
                !C,
              ee = t.grab && T,
              te = !!(f || p || m),
              update = this.landingAssist.update(
                e,
                this.airOrientation,
                this.airRotation.landingYaw,
                C ? 0 : S,
                d,
                this.airRotation.speed,
                te || (t.grab && !ee) || (this.airTime < 0.22 && this.vy > 0),
                C,
                C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                w,
                ee,
              );
            if (
              (this.airRotation.correct(update),
              T && (DeterministicMath.abs(this.spinVelocity) > 0.5 || f) && update.x === 0 && update.y === 0 && update.z === 0)
            ) {
              let t = Number.isFinite(d) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - d) / 1.2)) : 0;
              this.airRotation.correct(
                this.airLevel.update(
                  e,
                  this.airOrientation,
                  this.airRotation.landingYaw,
                  this.airTime,
                  C ? 0 : S,
                  C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                  t,
                ),
              );
            }
            (t.grab && (this.grabTime += e),
              this.grabLedger.update(e, t.grab, t.grabStyle ?? 0, !!t.board),
              (this.maxAir = DeterministicMath.max(this.maxAir, this.y - forestLineTerrainHeight(this.x, this.z))),
              this.judgeAir(),
              r || this.funnelInAir(e));
            let ne = !r && this.landOnRail(this.vy >= 0),
              re = !ne && !r && this.tapBall();
            if (!ne && !re && this.collideWithPark()) return;
            if (!ne && !r && this.y <= i) {
              ((this.landingImpact = DeterministicMath.max(0, l - this.vy) / DeterministicMath.hypot(1, c, s)),
                (this.y = i),
                (this.airborne = !1),
                (this.landing = 1),
                (this.lastJumpDistance = this.jumpDistance));
              let landingYaw = this.airRotation.landingYaw,
                t = DeterministicMath.abs(DeterministicMath.sin(landingYaw));
              this.landingNormal
                .set(
                  -c * DeterministicMath.cos(this.heading) + s * DeterministicMath.sin(this.heading),
                  1,
                  -c * DeterministicMath.sin(this.heading) - s * DeterministicMath.cos(this.heading),
                )
                .normalize();
              let n = this.landingUp.set(0, 1, 0).applyQuaternion(this.airOrientation).dot(this.landingNormal),
                acos = DeterministicMath.acos(forestLineClamp(n, -1, 1)),
                o =
                  !this.butter.catchLanding(this, this.airOrientation, this.landingNormal) &&
                  n < 0.25 &&
                  (n < 0 || this.landingImpact > 3 || this.airTime > 0.3),
                u = this.landingImpact > 33 && this.airTime > 0.35,
                d = o || u ? null : this.butter.landingFor(this),
                f = !o && !u && d !== `faceplant`,
                p = !1;
              if (f) {
                (this.judgeAir(!0), (this.lastScoreFactors = this.scoreFactors));
                let n = DeterministicMath.round((landingYaw + w) / DeterministicMath.PI);
                DeterministicMath.abs(n) % 2 == 1 &&
                  ((this.switchStance = !this.switchStance),
                  this.airOrientation.multiply(this.stanceTurn.set(0, 1, 0, 0)));
                let i = t >= 0.3 || landingAlignment(this.airOrientation, this.landingNormal),
                  o = !i && this.airTime > 0.65,
                  s = o && this.speed > 3 && this.velocityZ > 0.5 && l < -0.15,
                  c = DeterministicMath.max(0, (this.speed * this.speed + this.vy * l) / (DeterministicMath.hypot(this.speed, l) || 1));
                ((this.speed = forestLineClamp(c * (o ? 1 : 0.975 - t * 0.065 - forestLineClamp(acos, 0, 1) * 0.045) + (s ? 2.6 : 0), 0, _forestLineSimulationData.maxSpeed)),
                  (this.landingBoost = s ? 2.2 : 0),
                  this.pushAirLink());
                let u = lineMultiplier(this.chainLinks),
                  landing = i ? sketchyFactor(t) : 1;
                landing < 1 &&
                  this.lastScoreFactors &&
                  (this.lastScoreFactors = {
                    ...this.lastScoreFactors,
                    landing: landing,
                  });
                let m = DeterministicMath.round(DeterministicMath.round(this.chainTricks * u) * landing) + this.chainButter,
                  h = DeterministicMath.round(this.chainGrabs * u * landing),
                  g = DeterministicMath.round(this.chainRails * u * landing),
                  _ = o && this.chainLinks > 0 ? 450 + DeterministicMath.round((m - this.chainButter + h + g) * STOMP_LINE_SHARE) : 0;
                ((this.lastScore = m + h + g + _),
                  (this.score += this.lastScore),
                  (this.runScore.tricks += m),
                  (this.runScore.grabs += h),
                  (this.runScore.rails += g),
                  (this.runScore.landings += _));
                for (let chainRepeatKey of this.chainRepeatKeys) this.trickTally.set(chainRepeatKey, (this.trickTally.get(chainRepeatKey) ?? 0) + 1);
                let v = this.chain.join(` → `);
                (this.landedJumps++,
                  (this.cleanLandings += Number(o)),
                  (this.totalAirTime += this.airTime),
                  this.lastScore > this.bestCombo &&
                    ((this.bestCombo = this.lastScore), (this.bestTrick = v || `STRAIGHT AIR`)),
                  (this.landingSpin = forestLineHeadingDelta(landingYaw, n * DeterministicMath.PI)),
                  (this.landingFlip = acos * (DeterministicMath.sign(this.landingUp.z) || 1)),
                  (p = d === `press` && this.butter.pressLanding(this, this.landingImpact)),
                  (this.spin = this.landingSpin),
                  (this.spinVelocity = p ? this.butter.velocity : forestLineClamp(this.spinVelocity, -3, 3)),
                  (this.landingSettling = !p),
                  (this.notice =
                    this.lastScore > 0 ? (v ? `${i ? `SAVED IT` : `STOMPED`}. ${v}` : o ? `CLEAN LANDING` : ``) : ``),
                  (this.noticeTime = this.notice ? 3 : 0),
                  (this.event = `land`),
                  this.clearChain());
              } else d === `faceplant` ? this.faceplant() : this.beginCrash(this.landingImpact, u && !o);
              ((this.vy = 0),
                (this.flip = 0),
                (this.trick = ``),
                (this.rollVelocity = 0),
                (this.flipVelocity = 0),
                (this.flipTightness = 0),
                (this.spinTightness = 0),
                (this.landingPrepare = 1),
                p && this.butter.pose(this));
            }
          }
          if (!this.airborne && !airborne && this.landingSettling && !this.grind && this.crashTime <= 0) {
            leanPoseB(
              forestLineSnowGrade(this.x, this.z, this.heading),
              this.spin,
              this.edge,
              this.groundTarget,
              forestLineSnowGrade(this.x, this.z, this.heading + DeterministicMath.PI / 2),
            );
            let t = quaternionAngle(this.airOrientation, this.groundTarget);
            (rotateTowards(this.airOrientation, this.groundTarget, DeterministicMath.min(8 * e, t * (1 - DeterministicMath.exp(-18 * e)))),
              t < 0.035 &&
                DeterministicMath.abs(this.spin) < 0.002 &&
                DeterministicMath.abs(this.spinVelocity) < 0.02 &&
                ((this.landingSettling = !1), (this.spin = 0), (this.spinVelocity = 0)));
          }
          ((this.jumpHeld = t.jump),
            this.z >= FOREST_LINE_FINISH_Z &&
              this.crashTime <= 0 &&
              ((this.z = FOREST_LINE_FINISH_Z), (this.phase = `finished`), (this.speed = 0), this.runs++));
        }
      }
    }
  },
  NORD_STANCE_UP = new Vector3(0, 1, 0),
  clampNordRagdoll = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  NordryggenRagdoll = class {
    get shedsEquipment() {
      return !this.gentle && this.age >= (this.bracing ? 0.13 : 0.025);
    }
    constructor(ground) {
      ((this.collisions = null),
        (this.nodes = {}),
        (this.links = []),
        (this.velocity = new Vector3()),
        (this.rest = {}),
        (this.origin = new Vector3()),
        (this.before = new Vector3()),
        (this.q = new Quaternion()),
        (this.target = new Quaternion()),
        (this.stance = new Quaternion()),
        (this.normal = new Vector3()),
        (this.along = new Vector3()),
        (this.right = new Vector3()),
        (this.forward = new Vector3()),
        (this.basis = new Matrix4()),
        (this.delta = new Vector3()),
        (this.inverse = new Quaternion()),
        (this.offsets = []),
        (this.collisionStart = new Vector3()),
        (this.bends = {}),
        (this.identity = new Quaternion()),
        (this.bend = new Quaternion()),
        (this.slideHeading = 0),
        (this.yawCarry = 0),
        (this.slideOnBack = !1),
        (this.contacts = 0),
        (this.age = 0),
        (this.bracing = !1),
        (this.impact = 0),
        (this.gentle = !1),
        (this.ground = ground));
      let t = (e, t, n, r, i, a = 1) => {
        ((this.rest[e] = new Vector3(t, n, r)),
          (this.nodes[e] = {
            p: new Vector3(),
            old: new Vector3(),
            frame: new Vector3(),
            radius: i,
            mass: a,
          }),
          this.offsets.push(new Vector3()));
      };
      (t(`Hips`, 0, 0.99, 0, 0.19, 7),
        t(`Chest`, 0, 1.43, 0, 0.21, 8),
        t(`Neck`, 0, 1.65, 0, 0.1, 2),
        t(`Head`, 0, 1.83, 0, 0.16, 3));
      for (let item of [`L`, `R`]) {
        let n = item === `L` ? -1 : 1;
        (t(`Leg_${item}`, n * 0.14, 0.99, 0, 0.14, 3),
          t(`Knee_${item}`, n * 0.14, 0.54, 0.045, 0.13, 2),
          t(`Foot_${item}`, n * 0.14, 0.14, 0, 0.11, 2),
          t(`Arm_${item}`, n * 0.245, 1.49, 0, 0.14, 2),
          t(`Elbow_${item}`, n * 0.44, 1.245, -0.012, 0.1),
          t(`Hand_${item}`, n * 0.47, 0.94, 0.09, 0.08));
        for (let [t, n] of [
          [`Leg_${item}`, `Knee_${item}`],
          [`Knee_${item}`, `Foot_${item}`],
          [`Arm_${item}`, `Elbow_${item}`],
          [`Elbow_${item}`, `Hand_${item}`],
        ])
          this.bends[n] = {
            parent: t,
            rest: this.rest[n].clone().sub(this.rest[t]),
            from: new Quaternion(),
          };
      }
      let list = [`Hips`, `Chest`, `Leg_L`, `Leg_R`, `Arm_L`, `Arm_R`, `Neck`, `Head`];
      for (let j = 0; j < list.length; j++)
        for (let t = j + 1; t < list.length; t++)
          this.links.push({
            a: list[j],
            b: list[t],
            length: this.rest[list[j]].distanceTo(this.rest[list[t]]),
            minimum: !1,
          });
      for (let [b, item] of Object.entries(this.bends))
        this.links.push({
          a: item.parent,
          b: b,
          length: item.rest.length(),
          minimum: !1,
        });
    }
    start(e, t, n, r, i, c, l, u, impact, f, p, m, g = 0, _ = !1, gentle = !1) {
      ((this.age = 0),
        (this.bracing = _),
        (this.impact = impact),
        (this.gentle = gentle),
        (this.contacts = 0),
        m
          ? quaternionFromEuler(this.q, 0, r, 0)
              .multiply(m)
              .multiply(quaternionFromAxisAngle(this.stance, NORD_STANCE_UP, g))
          : quaternionFromEuler(this.q, c, r + i, 0, `YXZ`),
        (this.slideHeading = DeterministicMath.hypot(l, u) > 0.5 ? DeterministicMath.atan2(l, u) : r),
        this.forward.set(0, 0, 1).applyQuaternion(this.q),
        (this.slideOnBack =
          new Vector3(0, 1, 0).applyQuaternion(this.q).y > 0.25
            ? this.forward.x * DeterministicMath.sin(this.slideHeading) + this.forward.z * DeterministicMath.cos(this.slideHeading) < 0
            : DeterministicMath.cos(g) < 0),
        (this.yawCarry = clampNordRagdoll(p * 0.025, -0.18, 0.18)));
      for (let item of Object.values(this.bends)) item.from.identity();
      (this.origin.set(e, t + 0.99, n),
        this.velocity.set(l * 0.94, -clampNordRagdoll(impact * (gentle ? 0.18 : 0.3), 0.4, 15), u * 0.94),
        this.pose(),
        this.support());
      for (let item of Object.values(this.nodes))
        (item.old.copy(item.p).addScaledVector(this.velocity, -1 / 120), item.frame.copy(item.p));
    }
    seed(e) {
      if (!(!e.Hips || !e.Chest || !e.Leg_L || !e.Leg_R)) {
        (this.origin.copy(e.Hips),
          this.right.subVectors(e.Leg_R, e.Leg_L).normalize(),
          this.along.subVectors(e.Chest, e.Hips).normalize(),
          this.forward.crossVectors(this.right, this.along).normalize(),
          this.along.crossVectors(this.forward, this.right).normalize(),
          this.q.setFromRotationMatrix(this.basis.makeBasis(this.right, this.along, this.forward)),
          this.inverse.copy(this.q).invert());
        for (let [item, n] of Object.entries(this.bends))
          !e[item] ||
            !e[n.parent] ||
            (this.delta.subVectors(e[item], e[n.parent]).normalize().applyQuaternion(this.inverse),
            n.from.setFromUnitVectors(n.rest.clone().normalize(), this.delta));
        (this.pose(), this.support());
        for (let item of Object.values(this.nodes))
          (item.old.copy(item.p).addScaledVector(this.velocity, -1 / 120), item.frame.copy(item.p));
      }
    }
    pose() {
      let e = 1 - DeterministicMath.exp(-this.age * 9);
      for (let [item, n] of Object.entries(this.nodes)) {
        let i = this.bends[item];
        i
          ? (quaternionSlerp(this.bend.copy(i.from), this.identity, e),
            n.p.copy(i.rest).applyQuaternion(this.bend).applyQuaternion(this.q).add(this.nodes[i.parent].p))
          : n.p.copy(this.rest[item]).sub(this.rest.Hips).applyQuaternion(this.q).add(this.origin);
      }
    }
    support() {
      let e = 0;
      for (let item of Object.values(this.nodes)) e = DeterministicMath.max(e, this.ground(item.p.x, item.p.z) + item.radius - item.p.y);
      if (e <= 0) return !1;
      this.origin.y += e;
      for (let item of Object.values(this.nodes)) item.p.y += e;
      return (this.contacts++, !0);
    }
    update(dt, t) {
      if (dt <= 0) return;
      for (let item of Object.values(this.nodes)) item.frame.copy(item.p);
      let n = DeterministicMath.max(1, DeterministicMath.ceil(dt * 120)),
        i = dt / n;
      this.contacts = 0;
      for (let j = 0; j < n; j++) {
        ((this.age += i), this.before.copy(this.origin));
        for (let item of Object.values(this.nodes)) item.old.copy(item.p);
        let { x: e, z: n } = this.origin;
        this.normal
          .set(
            this.ground(e - 0.3, n) - this.ground(e + 0.3, n),
            0.6,
            this.ground(e, n - 0.3) - this.ground(e, n + 0.3),
          )
          .normalize();
        let o = this.slideHeading + this.yawCarry * DeterministicMath.exp(-this.age * 3);
        if (
          (this.along
            .set(DeterministicMath.sin(o), 0, DeterministicMath.cos(o))
            .addScaledVector(this.normal, -(this.normal.x * DeterministicMath.sin(o) + this.normal.z * DeterministicMath.cos(o)))
            .normalize(),
          this.forward.copy(this.normal).multiplyScalar(this.slideOnBack ? 1 : -1),
          this.right.crossVectors(this.along, this.forward).normalize(),
          this.target.setFromRotationMatrix(this.basis.makeBasis(this.right, this.along, this.forward)),
          quaternionSlerp(this.q, this.target, 1 - DeterministicMath.exp(-(this.gentle ? 10 : this.bracing ? 8 : 7) * i)),
          (this.velocity.y -= 17.5 * i),
          this.velocity.multiplyScalar(DeterministicMath.exp(-(t ? (this.gentle ? 0.25 : 0.5) : 0.18) * i)),
          this.origin.addScaledVector(this.velocity, i),
          this.pose(),
          this.collisions)
        ) {
          let e = 0;
          for (let item of Object.values(this.nodes)) this.offsets[e++].subVectors(item.p, this.origin);
          (this.collisionStart.copy(this.before),
            this.collisions.move(this.collisionStart, this.origin, this.velocity, this.offsets, 0.21).touched &&
              (this.contacts++, this.pose()));
        }
        if (this.support()) {
          let e = this.velocity.dot(this.normal);
          e < 0 && this.velocity.addScaledVector(this.normal, -e);
          let t = this.velocity.length();
          this.velocity.multiplyScalar(DeterministicMath.max(0, 1 - (2.4 * i) / DeterministicMath.max(t, 0.001)));
        }
      }
    }
    sample(e, t, n) {
      let r = this.nodes[e];
      return n.copy(r.frame).lerp(r.p, clampNordRagdoll(t, 0, 1));
    }
    translate(e, t) {
      ((this.origin.x += e), (this.origin.z += t));
      for (let item of Object.values(this.nodes)) for (let r of [item.p, item.old, item.frame]) ((r.x += e), (r.z += t));
    }
  },
  NORD_LENGTH = 3960,
  NORD_STEEPS = [
    [245, 75, 0.3],
    [470, 110, 0.3],
    [905, 75, 0.28],
    [1220, 130, 0.42],
    [1500, 100, 0.34],
    [2110, 95, 0.4],
    [2335, 120, 0.34],
    [2920, 130, 0.34],
    [3440, 155, 0.267],
    [3755, 100, 0.3],
  ],
  NORD_BASE_GRADE = 0.145,
  NORD_TOTAL_DROP = NORD_BASE_GRADE * NORD_LENGTH + NORD_STEEPS.reduce((total, [, t, n]) => total + t * n, 0);
function nordProfile(e) {
  let t = DeterministicMath.max(0, DeterministicMath.min(NORD_LENGTH, e)),
    n = NORD_BASE_GRADE * t,
    r = NORD_BASE_GRADE;
  for (let [nordSteep, i, o] of NORD_STEEPS) {
    let s = DeterministicMath.max(0, DeterministicMath.min(1, (t - nordSteep + i) / (2 * i)));
    ((n += o * i * (s - DeterministicMath.sin(s * DeterministicMath.PI * 2) / (DeterministicMath.PI * 2))), (r += o * 0.5 * (1 - DeterministicMath.cos(s * DeterministicMath.PI * 2))));
  }
  return {
    height: 940 - (n * 830) / NORD_TOTAL_DROP,
    slope: (-r * 830) / NORD_TOTAL_DROP,
  };
}
var NORD_PROFILE_STEP = 4,
  NORD_PROFILE = Array.from(
    {
      length: NORD_LENGTH / NORD_PROFILE_STEP + 1,
    },
    (e, t) => nordProfile(t * NORD_PROFILE_STEP),
  );
function nordBaseHeight(e) {
  let t = DeterministicMath.max(0, DeterministicMath.min(NORD_LENGTH, e)) / NORD_PROFILE_STEP,
    n = DeterministicMath.min(NORD_PROFILE.length - 2, DeterministicMath.floor(t)),
    r = t - n,
    i = NORD_PROFILE[n],
    o = NORD_PROFILE[n + 1],
    s = r * r,
    c = s * r;
  return (
    (2 * c - 3 * s + 1) * i.height +
    (c - 2 * s + r) * i.slope * NORD_PROFILE_STEP +
    (-2 * c + 3 * s) * o.height +
    (c - s) * o.slope * NORD_PROFILE_STEP
  );
}
var NORD_SIDE_HILLS = [
  [-185, 300, 92, 100, 240],
  [205, 830, 65, 115, 290],
  [-200, 1300, 112, 115, 300],
  [188, 1830, 79, 100, 260],
  [-210, 2410, 100, 125, 320],
  [195, 2980, 90, 105, 300],
  [-190, 3460, 76, 110, 230],
];
function nordSideHills(e, t) {
  if (DeterministicMath.abs(e) <= 82 || DeterministicMath.abs(e) > 650 || t < -450 || t > 4310) return 0;
  let n = DeterministicMath.max(0, DeterministicMath.min(1, (DeterministicMath.abs(e) - 82) / 80)),
    r = n * n * (3 - 2 * n),
    i = 0;
  for (let [nordSideHill, r, o, s, c] of NORD_SIDE_HILLS) {
    let l = (t - r) / c;
    if (DeterministicMath.abs(l) > 2.5) continue;
    let u = (e - nordSideHill - DeterministicMath.sin(l * 1.8) * 22) / s;
    i += o * DeterministicMath.exp(-u * u * 0.85 - l * l * 1.5);
  }
  return i * r;
}
var nordryggenCourse = __export({
    AIR_ANGLE: () => NORDRYGGEN_AIR_ANGLE,
    AIR_GRAVITY: () => NORDRYGGEN_AIR_GRAVITY,
    AIR_RATE: () => NORDRYGGEN_AIR_RATE,
    AIR_REACH: () => 1,
    AIR_WINDOW: () => NORDRYGGEN_AIR_WINDOW,
    BRANCHES: () => NORDRYGGEN_BRANCHES,
    COURSE_LENGTH: () => NORDRYGGEN_COURSE_LENGTH,
    COURSE_WIDTH: () => 260,
    FINISH_HALF_WIDTH: () => 22,
    FINISH_Z: () => NORDRYGGEN_FINISH_Z,
    FLAT_SLAM: () => 33,
    FLIP_RATE: () => NORDRYGGEN_FLIP_RATE,
    FORWARD_TUCK_SPEED: () => 18,
    FORWARD_TUCK_TIME: () => NORDRYGGEN_FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => NORDRYGGEN_FUNNEL_ANGLE,
    FUNNEL_PULL: () => NORDRYGGEN_FUNNEL_PULL,
    FUNNEL_REACH: () => NORDRYGGEN_FUNNEL_REACH,
    GRAB_SPIN_RATE: () => NORDRYGGEN_GRAB_SPIN_RATE,
    JIB_SECTIONS: () => NORDRYGGEN_JIB_SECTIONS,
    JUMPS: () => NORDRYGGEN_JUMPS,
    LIFT_DURATION: () => NORDRYGGEN_LIFT_DURATION,
    LIFT_SPEED: () => 6,
    LIFT_TOWER_SPACING: () => 190,
    LIP_REACH: () => 1,
    PARK_ENTRY_Z: () => 61,
    POP_CATCH: () => NORDRYGGEN_POP_CATCH,
    POP_CLEAR: () => NORDRYGGEN_POP_CLEAR,
    POP_CLIMB: () => NORDRYGGEN_POP_CLIMB,
    POP_GAP: () => NORDRYGGEN_POP_GAP,
    POP_KICK: () => 24,
    POP_STEP: () => NORDRYGGEN_POP_STEP,
    RAILS: () => NORDRYGGEN_RAILS,
    RAIL_HOPS: () => 2,
    RAIL_LIP: () => NORDRYGGEN_RAIL_LIP,
    RAIL_PULL: () => NORDRYGGEN_RAIL_PULL,
    RAIL_SPIN_RATE: () => NORDRYGGEN_RAIL_SPIN_RATE,
    RAIL_SWAPS: () => 2,
    ROLLERS: () => NORDRYGGEN_ROLLERS,
    SNOW_FORMS: () => NORDRYGGEN_SNOW_FORMS,
    SPIN_RATE: () => NORDRYGGEN_SPIN_RATE,
    SPIN_TURN_RATE: () => NORDRYGGEN_SPIN_TURN_RATE,
    SkiSimulation: () => NordryggenSimulation,
    UP_RUN: () => 3,
    UP_START: () => NORDRYGGEN_UP_START,
    ZONES: () => NORDRYGGEN_ZONES,
    baseHeight: () => nordryggenBaseHeight,
    branchOffset: () => nordryggenBranchOffset,
    cabinTravel: () => nordryggenCabinTravel,
    center: () => nordryggenCenter,
    clamp: () => nordryggenClamp,
    climbsOut: () => nordryggenClimbsOut,
    courseTangent: () => nordryggenCourseTangent,
    damp: () => nordryggenDamp,
    groundHeight: () => nordryggenGroundHeight,
    groundPop: () => nordryggenGroundPop,
    jibGrooming: () => nordryggenJibGrooming,
    jibLips: () => nordryggenJibLips,
    jibSectionCenter: () => nordryggenJibSectionCenter,
    jumpCenter: () => nordryggenJumpCenter,
    jumpStyle: () => nordryggenJumpStyle,
    lerp: () => nordryggenLerp,
    liftX: () => nordryggenLiftX,
    lineDistance: () => nordryggenLineDistance,
    mountainHeight: () => nordryggenMountainHeight,
    parkGrooming: () => nordryggenParkGrooming,
    popClimb: () => popClimb,
    popLine: () => nordryggenPopLine,
    railCrest: () => nordryggenRailCrest,
    railFrame: () => nordryggenRailFrame,
    railHeading: () => nordryggenRailHeading,
    railPoint: () => nordryggenRailPoint,
    railTop: () => nordryggenRailTop,
    rampHeight: () => nordryggenRampHeight,
    rampLaunch: () => nordryggenRampLaunch,
    riderSurface: () => nordryggenRiderSurface,
    sculptedSnow: () => nordryggenSculptedSnow,
    snowGrade: () => nordryggenSnowGrade,
    terrainHeight: () => nordryggenTerrainHeight,
    zoneAt: () => nordryggenZoneAt,
  }),
  NORDRYGGEN_COURSE_LENGTH = NORD_LENGTH,
  NORDRYGGEN_FINISH_Z = NORDRYGGEN_COURSE_LENGTH - 32,
  NORDRYGGEN_LIFT_DURATION = NORDRYGGEN_COURSE_LENGTH / 6,
  nordryggenClamp = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  nordryggenLerp = (e, t, n) => e + (t - e) * n,
  nordryggenDamp = (e, t, n, r) => nordryggenLerp(e, t, 1 - DeterministicMath.exp(-n * r)),
  nordryggenLandingEase = (e) => {
    let t = nordryggenClamp(e, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  },
  nordryggenTableEase = (e) => {
    let t = nordryggenClamp(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  _nordCenterAt = NaN,
  _nordCenterValue = 0,
  nordryggenCenter = (e) => (Object.is(e, _nordCenterAt) ? _nordCenterValue : ((_nordCenterAt = e), (_nordCenterValue = DeterministicMath.sin(e * 0.0021) * 120 + DeterministicMath.sin(e * 0.005) * 48))),
  nordryggenCourseTangent = (e) => nordryggenCenter(e + 0.5) - nordryggenCenter(e - 0.5),
  nordryggenBaseHeight = nordBaseHeight,
  NORD_ENTRY_X = nordryggenCenter(61),
  NORD_ENTRY_HEADING = DeterministicMath.atan(nordryggenCourseTangent(61)),
  NORD_ENTRY_COS = DeterministicMath.cos(NORD_ENTRY_HEADING),
  NORD_ENTRY_SIN = DeterministicMath.sin(NORD_ENTRY_HEADING),
  NORD_ENTRY_HEIGHT = nordryggenBaseHeight(53),
  NORDRYGGEN_BRANCHES = [
    {
      start: 410,
      end: 1240,
      offset: -54,
      name: `JIB GARDEN`,
    },
    {
      start: 1370,
      end: 2340,
      offset: 57,
      name: `SIDEQUEST`,
    },
    {
      start: 2490,
      end: 3440,
      offset: -56,
      name: `SNAKE RUN`,
    },
  ],
  _nordBranchAt = NORDRYGGEN_BRANCHES.map(() => NaN),
  _nordBranchValue = NORDRYGGEN_BRANCHES.map(() => 0);
function nordryggenBranchOffset(e, t) {
  if (Object.is(e, _nordBranchAt[t])) return _nordBranchValue[t];
  let n = NORDRYGGEN_BRANCHES[t],
    r = nordryggenClamp((e - n.start) / (n.end - n.start), 0, 1);
  return ((_nordBranchAt[t] = e), (_nordBranchValue[t] = n.offset * DeterministicMath.pow(DeterministicMath.sin(r * DeterministicMath.PI), 2)));
}
var nordryggenLineDistance = (e, t) => DeterministicMath.min(DeterministicMath.abs(e - nordryggenCenter(t)), ...NORDRYGGEN_BRANCHES.map((nordryggenBranche, index) => DeterministicMath.abs(e - nordryggenCenter(t) - nordryggenBranchOffset(t, index)))),
  nordJump = (e, height, n, r = {}) => ({
    z: e,
    height: height,
    name: n,
    offset: 0,
    width: 20,
    lipAngle: 22,
    lipLength: 2.5,
    landingRise: -1.5,
    run: 24,
    table: 28,
    landing: 72,
    kind: `kicker`,
    kick: `flow`,
    transfer: 0,
    main: !0,
    ...r,
  }),
  NORDRYGGEN_JUMPS = [
    nordJump(320, 5.2, `FIRST FLIGHT`, {
      width: 19,
      lipAngle: 24,
      run: 24,
      table: 25,
      landing: 68,
    }),
    nordJump(620, 5.6, `THE DOUBLE`, {
      offset: -5,
      lipAngle: 23,
      run: 27,
      table: 26,
      landing: 78,
    }),
    nordJump(1020, 6, `SKYLINE`, {
      offset: 5,
      lipAngle: 24,
      run: 28,
      table: 28,
      landing: 80,
    }),
    nordJump(1410, 10, `BIG AIR`, {
      width: 23,
      kick: `high`,
      lipAngle: 36,
      lipLength: 4,
      landingRise: -2,
      run: 36,
      table: 34,
      landing: 130,
    }),
    nordJump(1820, 6.5, `HIGH ROAD`, {
      offset: -5,
      kind: `step-up`,
      lipAngle: 27,
      landingRise: 1.5,
      table: 24,
      landing: 72,
    }),
    nordJump(2240, 11, `MOON BOOTER`, {
      width: 24,
      kick: `high`,
      lipAngle: 37,
      lipLength: 4.5,
      landingRise: -1,
      run: 39,
      table: 37,
      landing: 128,
    }),
    nordJump(2670, 7, `THE STEP-UP`, {
      kind: `step-up`,
      lipAngle: 29,
      landingRise: 2,
      run: 28,
      table: 25,
      landing: 78,
    }),
    nordJump(3110, 6, `AFTER HOURS`, {
      offset: 4,
      width: 21,
      lipAngle: 23,
      run: 30,
      table: 28,
      landing: 82,
    }),
    nordJump(3660, 10.5, `LAST LIGHT`, {
      width: 24,
      kick: `high`,
      lipAngle: 35,
      lipLength: 4,
      landingRise: -2.5,
      run: 37,
      table: 37,
      landing: 116,
    }),
    nordJump(730, 3.2, `PLAYGROUND`, {
      offset: nordryggenBranchOffset(730, 0),
      width: 12,
      lipAngle: 19,
      run: 16,
      table: 16,
      landing: 42,
      main: !1,
    }),
    nordJump(970, 3.8, `LEFT HIP`, {
      offset: nordryggenBranchOffset(970, 0),
      width: 13,
      lipAngle: 21,
      run: 18,
      kind: `hip`,
      transfer: 7,
      table: 19,
      landing: 62,
      main: !1,
    }),
    nordJump(1680, 4.2, `SIDE HIT`, {
      offset: nordryggenBranchOffset(1680, 1),
      width: 14,
      lipAngle: 21,
      run: 19,
      kind: `hip`,
      transfer: -7,
      table: 21,
      landing: 68,
      main: !1,
    }),
    nordJump(2090, 4.6, `TRANSFER`, {
      offset: nordryggenBranchOffset(2090, 1),
      width: 14,
      lipAngle: 22,
      run: 20,
      kind: `hip`,
      transfer: -9,
      table: 22,
      landing: 70,
      main: !1,
    }),
    nordJump(2880, 3.8, `SNAKE HIP`, {
      offset: nordryggenBranchOffset(2880, 2),
      width: 14,
      lipAngle: 21,
      run: 18,
      kind: `hip`,
      transfer: 8,
      table: 20,
      landing: 48,
      main: !1,
    }),
    nordJump(3290, 5, `REJOIN`, {
      offset: nordryggenBranchOffset(3290, 2),
      width: 15,
      lipAngle: 26,
      run: 22,
      kind: `step-up`,
      landingRise: 0.8,
      table: 21,
      landing: 58,
      main: !1,
    }),
  ],
  nordryggenJumpStyle = (e) => (e.kick === `high` ? `HIGH KICK` : e.kind === `step-up` ? `STEP UP` : e.kind === `hip` ? `HIP` : `FLOW`),
  _nordryggenJumpCenterMap = new Map();
function nordryggenJumpCenter(nordryggenJump, t) {
  let get = _nordryggenJumpCenterMap.get(nordryggenJump);
  (!get || !Object.is(get.z, nordryggenJump.z)) &&
    _nordryggenJumpCenterMap.set(
      nordryggenJump,
      (get = {
        z: nordryggenJump.z,
        x: nordryggenCenter(nordryggenJump.z),
        tangent: nordryggenCourseTangent(nordryggenJump.z),
      }),
    );
  let r = DeterministicMath.max(0, t - nordryggenJump.z),
    i = get.x + get.tangent * r;
  return nordryggenLerp(nordryggenCenter(t), i, nordryggenTableEase(r / nordryggenJump.table)) + nordryggenJump.offset + nordryggenJump.transfer * nordryggenClamp(r / 65, 0, 1);
}
function nordryggenRampLaunch(nordryggenJump, speed, charge, travelHeading = 0) {
  let i = DeterministicMath.atan(DeterministicMath.tan((nordryggenJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.max(0.2, DeterministicMath.cos(travelHeading)));
  return {
    horizontal: speed * DeterministicMath.cos(i),
    vertical: speed * DeterministicMath.sin(i) + 1.2 + nordryggenClamp(charge, 0, 1) * 2.2,
  };
}
function nordryggenGroundPop(e, t, velocityX, velocityZ, i) {
  let { slope, crossSlope } = nordryggenRiderSurface(e, t, 0),
    c = (3.6 + nordryggenClamp(i, 0, 1) * 2.6) / DeterministicMath.hypot(crossSlope, 1, slope);
  return popClimb(e, t, crossSlope * velocityX + slope * velocityZ, DeterministicMath.hypot(velocityX, velocityZ)) + c;
}
var NORDRYGGEN_POP_CLIMB = DeterministicMath.tan((12 * DeterministicMath.PI) / 180);
function nordJumpAt(e, t) {
  for (let jump of NORDRYGGEN_JUMPS)
    if (t >= jump.z - jump.run && t <= jump.z) {
      let r = DeterministicMath.abs(e - nordryggenJumpCenter(jump, t));
      if (r <= jump.width / 2 + 1)
        return {
          jump: jump,
          face: r <= jump.width / 2,
        };
    }
  return null;
}
function nordRailAt(e, t) {
  for (let nordryggenRail of NORDRYGGEN_RAILS) {
    let r = nordryggenRailFrame(nordryggenRail, e, t),
      i = r.t * nordryggenRail.length;
    if (i >= -8.5 && i <= 0 && DeterministicMath.abs(r.side) < 1.6) return !0;
  }
  return !1;
}
function popClimb(e, t, n, r) {
  if (n <= r * NORDRYGGEN_POP_CLIMB) return n;
  let i = nordJumpAt(e, t);
  if (i?.face || nordRailAt(e, t)) return n;
  if (!i) return r * NORDRYGGEN_POP_CLIMB;
  let o = nordryggenCourseTangent(t),
    s = nordryggenRiderSurface(nordryggenJumpCenter(i.jump, t), t, 0);
  return DeterministicMath.min(n, r * DeterministicMath.max(NORDRYGGEN_POP_CLIMB, (s.crossSlope * o + s.slope) / DeterministicMath.hypot(o, 1)));
}
function nordryggenSnowGrade(e, t, travelHeading) {
  let r = DeterministicMath.sin(travelHeading) * 0.5,
    i = DeterministicMath.cos(travelHeading) * 0.5;
  return nordryggenTerrainHeight(e + r, t + i) - nordryggenTerrainHeight(e - r, t - i);
}
function nordryggenRiderSurface(e, t, heading, r = !1) {
  let i = nordryggenTerrainHeight(e + 0.5, t) - nordryggenTerrainHeight(e - 0.5, t),
    o = nordryggenTerrainHeight(e, t + 0.5) - nordryggenTerrainHeight(e, t - 0.5),
    lip = 0;
  for (let nordryggenJump of NORDRYGGEN_JUMPS)
    if (t <= nordryggenJump.z && t > nordryggenJump.z - nordryggenJump.lipLength - 3 && DeterministicMath.abs(e - nordryggenJumpCenter(nordryggenJump, t)) < nordryggenJump.width / 2) {
      ((lip = nordryggenTableEase((t - nordryggenJump.z + nordryggenJump.lipLength + 3) / 3)),
        t >= nordryggenJump.z - nordryggenJump.lipLength + 0.5 && (o = DeterministicMath.tan((nordryggenJump.lipAngle * DeterministicMath.PI) / 180)));
      break;
    }
  if (r)
    for (let nordryggenRail of NORDRYGGEN_RAILS) {
      let r = nordryggenRailFrame(nordryggenRail, e, t);
      if (r.t >= 0 && r.t <= 1 && DeterministicMath.abs(r.side) < 0.8) {
        let e = DeterministicMath.max(0, r.t - 0.01),
          t = DeterministicMath.min(1, r.t + 0.01),
          s = nordryggenRailHeading(nordryggenRail),
          c = (nordryggenRailTop(nordryggenRail, t) - nordryggenRailTop(nordryggenRail, e)) / ((t - e) * nordryggenRail.length);
        ((i = DeterministicMath.sin(s) * c), (o = DeterministicMath.cos(s) * c));
        break;
      }
    }
  return {
    slope: i * DeterministicMath.sin(heading) + o * DeterministicMath.cos(heading),
    crossSlope: i * DeterministicMath.cos(heading) - o * DeterministicMath.sin(heading),
    lip: lip,
  };
}
var nordRail = (e, offset, n, r, i = {}) => ({
    z: e,
    offset: offset,
    length: n,
    name: r,
    width: 0.2,
    build: `box`,
    profile: `flat`,
    angle: 0,
    height: 1.7,
    entry: `ride`,
    ...i,
  }),
  NORDRYGGEN_JIB_SECTIONS = [
    {
      name: `THE YARD`,
      start: 90,
      end: 145,
      halfWidth: 41,
    },
    {
      name: `WALL LINE`,
      start: 168,
      end: 235,
      halfWidth: 39,
    },
    {
      name: `FOREST LAB`,
      start: 832,
      end: 902,
      halfWidth: 31,
      branch: 0,
    },
    {
      name: `TRANSFER DECK`,
      start: 1924,
      end: 1984,
      halfWidth: 31,
      branch: 1,
    },
    {
      name: `NIGHT SHIFT`,
      start: 2950,
      end: 3010,
      halfWidth: 31,
      branch: 2,
    },
  ],
  nordryggenJibSectionCenter = (nordryggenJibSection, t) => nordryggenCenter(t) + (nordryggenJibSection.branch === void 0 ? 0 : nordryggenBranchOffset(t, nordryggenJibSection.branch)),
  NORDRYGGEN_RAILS = [
    nordRail(99, -33, 17, `RAINBOW`, {
      build: `tube`,
      profile: `rainbow`,
      width: 0.148,
      angle: -7,
    }),
    nordRail(101, -17, 21, `TWIN BAR`, {
      build: `twin`,
      width: 0.212,
      height: 1.8,
      angle: -3,
      entry: `pop`,
    }),
    nordRail(98, 9, 23, `DOWN-FLAT-DOWN`, {
      profile: `down-flat-down`,
      width: 0.2,
      angle: 3,
    }),
    nordRail(103, 27, 17, `CANNON`, {
      build: `tube`,
      profile: `cannon`,
      width: 0.148,
      angle: 7,
    }),
    nordRail(174, -31, 24, `DOWN MAILBOX`, {
      profile: `down`,
      width: 0.2,
      height: 1.9,
      angle: -6,
    }),
    nordRail(176, -15, 22, `FLAT-DOWN`, {
      build: `tube`,
      profile: `down`,
      width: 0.148,
      angle: -2,
    }),
    nordRail(173, 8, 27, `UP-FLAT-DOWN`, {
      profile: `kink`,
      width: 0.2,
      angle: 2,
    }),
    nordRail(180, 29, 20, `STREET BAR`, {
      width: 0.2,
      angle: 6,
      entry: `pop`,
    }),
    nordRail(460, 23, 20, `FLAT BAR`, {
      width: 0.2,
    }),
    nordRail(853, nordryggenBranchOffset(853, 0) - 24, 19, `FOREST TUBE`, {
      build: `tube`,
      width: 0.148,
      angle: -5,
      entry: `pop`,
    }),
    nordRail(850, nordryggenBranchOffset(850, 0) - 8, 25, `FOREST KINK`, {
      profile: `kink`,
      angle: -2,
    }),
    nordRail(856, nordryggenBranchOffset(856, 0) + 10, 22, `FOREST FLAT`, {
      width: 0.2,
      angle: 2,
      entry: `pop`,
    }),
    nordRail(851, nordryggenBranchOffset(851, 0) + 25, 18, `FOREST CANNON`, {
      build: `tube`,
      profile: `cannon`,
      width: 0.148,
      angle: 6,
    }),
    nordRail(1220, 24, 26, `FLAT BAR`, {}),
    nordRail(1570, -25, 24, `TUBE`, {
      build: `tube`,
      width: 0.148,
    }),
    nordRail(1938, nordryggenBranchOffset(1938, 1) - 24, 18, `TRANSFER TUBE`, {
      build: `tube`,
      width: 0.148,
      angle: -5,
    }),
    nordRail(1941, nordryggenBranchOffset(1941, 1) - 8, 24, `TRANSFER KINK`, {
      profile: `down-flat-down`,
      angle: -2,
    }),
    nordRail(1937, nordryggenBranchOffset(1937, 1) + 10, 23, `TRANSFER FLAT`, {
      width: 0.2,
      angle: 2,
      entry: `pop`,
    }),
    nordRail(1943, nordryggenBranchOffset(1943, 1) + 25, 18, `TRANSFER RAINBOW`, {
      build: `tube`,
      profile: `rainbow`,
      width: 0.148,
      angle: 6,
    }),
    nordRail(2430, 25, 29, `TUBE`, {
      build: `tube`,
      width: 0.148,
    }),
    nordRail(2964, nordryggenBranchOffset(2964, 2) - 24, 18, `NIGHT TUBE`, {
      build: `tube`,
      width: 0.148,
      angle: -5,
    }),
    nordRail(2968, nordryggenBranchOffset(2968, 2) - 8, 25, `NIGHT KINK`, {
      profile: `kink`,
      angle: -2,
    }),
    nordRail(2965, nordryggenBranchOffset(2965, 2) + 10, 22, `NIGHT FLAT`, {
      width: 0.2,
      angle: 2,
    }),
    nordRail(2970, nordryggenBranchOffset(2970, 2) + 25, 17, `NIGHT CANNON`, {
      build: `tube`,
      profile: `cannon`,
      width: 0.148,
      angle: 6,
    }),
    nordRail(3500, -23, 30, `FLAT BAR`, {
      width: 0.2,
    }),
  ],
  _nordryggenRailFrameOfWeakMap = new WeakMap();
function nordryggenRailFrameOf(nordryggenRail) {
  let get = _nordryggenRailFrameOfWeakMap.get(nordryggenRail);
  if (!get) {
    let n = DeterministicMath.atan(nordryggenCourseTangent(nordryggenRail.z)) + (nordryggenRail.angle * DeterministicMath.PI) / 180;
    ((get = {
      h: n,
      sin: DeterministicMath.sin(n),
      cos: DeterministicMath.cos(n),
      c: nordryggenCenter(nordryggenRail.z),
    }),
      _nordryggenRailFrameOfWeakMap.set(nordryggenRail, get));
  }
  return get;
}
var nordryggenRailHeading = (nordryggenRail) => nordryggenRailFrameOf(nordryggenRail).h;
function nordryggenRailPoint(rail, t) {
  let nordryggenRailFrame = nordryggenRailFrameOf(rail);
  return {
    x: nordryggenRailFrame.c + rail.offset + nordryggenRailFrame.sin * rail.length * t,
    z: rail.z + nordryggenRailFrame.cos * rail.length * t,
  };
}
function nordryggenRailFrame(nordryggenRail, t, n) {
  let nordryggenRailFrame = nordryggenRailFrameOf(nordryggenRail),
    i = t - nordryggenRailFrame.c - nordryggenRail.offset,
    a = n - nordryggenRail.z;
  return {
    t: (i * nordryggenRailFrame.sin + a * nordryggenRailFrame.cos) / nordryggenRail.length,
    side: i * nordryggenRailFrame.cos - a * nordryggenRailFrame.sin,
  };
}
var NORDRYGGEN_RAIL_PROFILES = {
    flat: () => 0,
    kink: (e) => (e < 0.3 ? 0.65 * nordryggenTableEase(e / 0.3) : e < 0.62 ? 0.65 : 0.65 * (1 - nordryggenTableEase((e - 0.62) / 0.38))),
    down: (e) => 0.35 - 0.6 * e,
    "down-flat-down": (e) => (e < 0.28 ? 0.36 * (1 - nordryggenTableEase(e / 0.28)) : e < 0.64 ? 0 : -0.25 * nordryggenTableEase((e - 0.64) / 0.36)),
    rainbow: (e) => 1.5 * DeterministicMath.sin(DeterministicMath.PI * e),
    cannon: (e) => 1.9 * DeterministicMath.pow(nordryggenTableEase((e - 0.55) / 0.45), 1.3),
  },
  NORDRYGGEN_UP_START = 0.5,
  nordryggenClimbsOut = (nordryggenRail) => nordryggenRail.entry === `ride` && nordryggenRail.profile !== `rainbow`,
  nordryggenRailClimb = (nordryggenRail, i) => (nordryggenClimbsOut(nordryggenRail) ? -NORDRYGGEN_UP_START * (1 - nordryggenTableEase((i * nordryggenRail.length) / 3)) : 0);
function nordryggenRailTop(nordryggenRail, t) {
  let n = nordryggenRailPoint(nordryggenRail, 0),
    r = nordryggenRailPoint(nordryggenRail, 1),
    i = nordryggenClamp(t, 0, 1);
  return nordryggenLerp(nordryggenGroundHeight(n.x, n.z), nordryggenGroundHeight(r.x, r.z), i) + nordryggenRail.height + NORDRYGGEN_RAIL_PROFILES[nordryggenRail.profile](i) + nordryggenRailClimb(nordryggenRail, i);
}
var NORDRYGGEN_RAIL_LIP = 8.5,
  NORDRYGGEN_POP_GAP = 2.5,
  NORDRYGGEN_POP_STEP = 0.8,
  NORDRYGGEN_POP_CLEAR = 0.35,
  NORDRYGGEN_POP_CATCH = 0.45,
  nordryggenPopLine = (nordryggenRail) => nordryggenRailTop(nordryggenRail, 0) - ((nordryggenRailTop(nordryggenRail, 0.1) - nordryggenRailTop(nordryggenRail, 0)) / (0.1 * nordryggenRail.length)) * NORDRYGGEN_POP_GAP,
  NORDRYGGEN_AIR_GRAVITY = 17.5,
  nordryggenRailCrest = (e) => (e.entry === `pop` ? -NORDRYGGEN_POP_GAP : 0),
  NORD_RAIL_POP_CACHE = new WeakMap();
function nordRailPopFrame(nordryggenRail) {
  let get = NORD_RAIL_POP_CACHE.get(nordryggenRail);
  if (!get) {
    let n = nordryggenRailPoint(nordryggenRail, -NORDRYGGEN_POP_GAP / nordryggenRail.length),
      height = nordryggenPopLine(nordryggenRail) - NORDRYGGEN_POP_STEP - nordryggenGroundHeight(n.x, n.z);
    ((get = {
      height: height,
      power: (DeterministicMath.tan((24 * DeterministicMath.PI) / 180) * (NORDRYGGEN_RAIL_LIP - NORDRYGGEN_POP_GAP)) / height,
    }),
      NORD_RAIL_POP_CACHE.set(nordryggenRail, get));
  }
  return get;
}
function nordryggenJibLips(e, t) {
  let n = 0;
  for (let nordryggenRail of NORDRYGGEN_RAILS) {
    let i = nordryggenRailFrame(nordryggenRail, e, t),
      o = i.t * nordryggenRail.length;
    if (o < -8.5 || o > nordryggenRail.length + 14 || DeterministicMath.abs(i.side) > 4.2) continue;
    let s = nordryggenRail.height + NORDRYGGEN_RAIL_PROFILES[nordryggenRail.profile](0) + nordryggenRailClimb(nordryggenRail, 0),
      c = nordryggenTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6),
      l;
    if (nordryggenRail.entry === `pop`) {
      let e = nordRailPopFrame(nordryggenRail);
      l = o <= -2.5 ? e.height * DeterministicMath.pow((o + NORDRYGGEN_RAIL_LIP) / (NORDRYGGEN_RAIL_LIP - NORDRYGGEN_POP_GAP), e.power) : e.height * (1 - nordryggenTableEase((o + NORDRYGGEN_POP_GAP) / 1.4));
    } else l = s * (o <= 0 ? nordryggenTableEase(1 + o / NORDRYGGEN_RAIL_LIP) : 1 - nordryggenTableEase(o / 3));
    let u = o - nordryggenRail.length,
      d = nordryggenTableEase((u + 0.5) / 3) * (1 - nordryggenTableEase((u - 2) / 12)) * DeterministicMath.min(0.42, DeterministicMath.max(0, nordryggenRail.height + NORDRYGGEN_RAIL_PROFILES[nordryggenRail.profile](1) - 0.3)),
      f = nordryggenTableEase((o - 2) / 5) * (1 - nordryggenTableEase((o - nordryggenRail.length + 3) / 5)) * DeterministicMath.exp(-DeterministicMath.pow((DeterministicMath.abs(i.side) - 2.6) / 0.9, 2)) * 0.22;
    n = DeterministicMath.max(n, (l + d) * c + f);
  }
  return n;
}
function nordryggenJibGrooming(e, t) {
  let n = 0;
  for (let nordryggenJibSection of NORDRYGGEN_JIB_SECTIONS) {
    let i = nordryggenTableEase((t - nordryggenJibSection.start + 16) / 14) * (1 - nordryggenTableEase((t - nordryggenJibSection.end - 4) / 16));
    n = DeterministicMath.max(n, i * (1 - nordryggenTableEase((DeterministicMath.abs(e - nordryggenJibSectionCenter(nordryggenJibSection, t)) - nordryggenJibSection.halfWidth) / 10)));
  }
  return n;
}
var NORDRYGGEN_ROLLERS = [480, 540, 1510, 1570, 2540, 2600, 3400, 3455],
  nordryggenBlendMound = (e, t) => {
    let n = DeterministicMath.min(0.8, e, t);
    return DeterministicMath.max(e, t) + (n > 0 ? DeterministicMath.pow(DeterministicMath.max(0, 1 - DeterministicMath.abs(e - t) / n), 2) * n * 0.25 : 0);
  };
function nordryggenRampHeight(e, t) {
  let n = 0;
  for (let nordryggenJump of NORDRYGGEN_JUMPS) {
    let i = t - nordryggenJump.z,
      o = nordryggenJump.main ? 64 : 42;
    if (i < -nordryggenJump.run - o || i > nordryggenJump.table + nordryggenJump.landing) continue;
    let s = DeterministicMath.abs(e - nordryggenJumpCenter(nordryggenJump, t)),
      c = i > 0 ? (nordryggenJump.kick === `high` ? 13 : 8) * nordryggenTableEase(i / nordryggenJump.table) : 0,
      l = nordryggenTableEase((nordryggenJump.width / 2 + c + 9 - s) / 9);
    if (i < -nordryggenJump.run) {
      let e = (i + nordryggenJump.run + o) / o;
      n = nordryggenBlendMound(n, DeterministicMath.pow(DeterministicMath.sin(e * DeterministicMath.PI), 2) * (nordryggenJump.main ? 2.5 : 1.5) * l);
    } else if (i <= 0) {
      let e = nordryggenJump.z - nordryggenJump.lipLength,
        tan = DeterministicMath.tan((nordryggenJump.lipAngle * DeterministicMath.PI) / 180),
        s = nordryggenJump.height - tan * nordryggenJump.lipLength + nordryggenBaseHeight(nordryggenJump.z) - nordryggenBaseHeight(e),
        c = ((tan - (nordryggenBaseHeight(e + 0.5) - nordryggenBaseHeight(e - 0.5))) * (nordryggenJump.run - nordryggenJump.lipLength)) / s,
        u =
          i >= -nordryggenJump.lipLength
            ? nordryggenJump.height + tan * i + nordryggenBaseHeight(nordryggenJump.z) - nordryggenBaseHeight(t)
            : DeterministicMath.pow((i + nordryggenJump.run) / (nordryggenJump.run - nordryggenJump.lipLength), DeterministicMath.max(1.5, c)) * s;
      n = nordryggenBlendMound(n, u * l);
    } else {
      let e = nordryggenTableEase(i / nordryggenJump.table),
        t = 1 - nordryggenLandingEase((i - nordryggenJump.table) / nordryggenJump.landing),
        o = nordryggenBaseHeight(nordryggenJump.z) + nordryggenJump.height + nordryggenJump.landingRise - nordryggenBaseHeight(nordryggenJump.z + nordryggenJump.table),
        s = e * t * o,
        c = nordryggenJump.height * (1 - nordryggenTableEase(i / 7)),
        u = DeterministicMath.max(0, 1 - DeterministicMath.abs(c - s) / 0.8);
      n = nordryggenBlendMound(n, (DeterministicMath.max(c, s) + u * u * 0.2) * l);
    }
  }
  return n;
}
var NORDRYGGEN_SNOW_FORMS = [
  {
    z: 390,
    offset: 69,
    height: 7,
    radiusX: 23,
    radiusZ: 68,
  },
  {
    z: 790,
    offset: 38,
    height: 5,
    radiusX: 14,
    radiusZ: 80,
  },
  {
    z: 1160,
    offset: -81,
    height: 10,
    radiusX: 26,
    radiusZ: 95,
  },
  {
    z: 1530,
    offset: -68,
    height: 8,
    radiusX: 24,
    radiusZ: 95,
  },
  {
    z: 1940,
    offset: -64,
    height: 11,
    radiusX: 25,
    radiusZ: 125,
  },
  {
    z: 2530,
    offset: 63,
    height: 9,
    radiusX: 26,
    radiusZ: 115,
  },
  {
    z: 2960,
    offset: 68,
    height: 12,
    radiusX: 30,
    radiusZ: 115,
  },
  {
    z: 3410,
    offset: -84,
    height: 10,
    radiusX: 28,
    radiusZ: 115,
  },
  {
    z: 3890,
    offset: 69,
    height: 8,
    radiusX: 24,
    radiusZ: 95,
  },
];
function nordryggenSculptedSnow(e, t) {
  let n = e - nordryggenCenter(t),
    r = 0;
  for (let nordryggenSnowForm of NORDRYGGEN_SNOW_FORMS) {
    let i = (t - nordryggenSnowForm.z) / nordryggenSnowForm.radiusZ;
    if (DeterministicMath.abs(i) > 2.8) continue;
    let o = (n - nordryggenSnowForm.offset) / nordryggenSnowForm.radiusX;
    r += nordryggenSnowForm.height * DeterministicMath.exp(-o * o * 1.5 - i * i * 1.8);
  }
  return r;
}
function nordryggenParkGrooming(e, t) {
  let n = 0;
  for (let nordryggenJump of NORDRYGGEN_JUMPS) {
    let i = t - nordryggenJump.z;
    if (i < -nordryggenJump.run - 12 || i > nordryggenJump.table + nordryggenJump.landing + 15) continue;
    let o = DeterministicMath.abs(e - nordryggenJumpCenter(nordryggenJump, t)),
      s = i > 0 ? (nordryggenJump.kick === `high` ? 13 : 8) * nordryggenTableEase(i / nordryggenJump.table) : 0;
    n = DeterministicMath.max(
      n,
      nordryggenTableEase((i + nordryggenJump.run + 12) / 16) * (1 - nordryggenTableEase((i - nordryggenJump.table - nordryggenJump.landing + 8) / 23)) * (1 - nordryggenTableEase((o - nordryggenJump.width / 2 - s - 2) / 12)),
    );
  }
  return DeterministicMath.max(n, nordryggenJibGrooming(e, t));
}
function nordryggenGroundHeight(e, t) {
  let n = e - nordryggenCenter(t),
    r = nordryggenLineDistance(e, t),
    i = nordryggenTableEase((r - 18) / 26),
    o = (DeterministicMath.sin(e * 0.081 + t * 0.029) * 0.9 + DeterministicMath.sin(t * 0.082 - e * 0.049) * 0.6) * i,
    s = DeterministicMath.pow(DeterministicMath.max(0, DeterministicMath.abs(n) - 76), 1.37) * 0.018,
    c = 0;
  for (let nordryggenRoller of NORDRYGGEN_ROLLERS) {
    let n = (t - nordryggenRoller) / 23;
    DeterministicMath.abs(n) < 1 && (c += (1 + DeterministicMath.cos(n * DeterministicMath.PI)) * 1.1 * nordryggenTableEase((25 - r) / 10));
  }
  let l = DeterministicMath.sin(t * 0.006) * n * 0.022 * nordryggenTableEase((DeterministicMath.abs(n) - 12) / 25),
    u = i * (1.35 * DeterministicMath.sin(t * 0.014 + n * 0.036) + 0.55 * DeterministicMath.sin(t * 0.027 - n * 0.041)),
    d = nordryggenParkGrooming(e, t),
    f = i * (1.3 * DeterministicMath.sin(t * 0.021 + n * 0.05) + 0.6 * DeterministicMath.sin(t * 0.041 - n * 0.07)),
    p = nordryggenBaseHeight(t) + s + nordSideHills(n, t) + (o * 0.55 + u + f + c + l + nordryggenSculptedSnow(e, t) * 1.12) * (1 - d * 0.97) + nordryggenRampHeight(e, t);
  if (DeterministicMath.abs(t) < 32 && DeterministicMath.abs(e - (nordryggenCenter(0) - 12)) < 26) {
    let n = (1 - nordryggenTableEase((DeterministicMath.abs(t) - 14) / 18)) * (1 - nordryggenTableEase((DeterministicMath.abs(e - (nordryggenCenter(0) - 12)) - 13) / 13));
    return nordryggenLerp(p, nordryggenBaseHeight(0), n);
  }
  if (DeterministicMath.abs(t - 61) < 30 && DeterministicMath.abs(e - NORD_ENTRY_X) < 32) {
    let n = e - NORD_ENTRY_X,
      r = t - 61,
      i = n * NORD_ENTRY_COS - r * NORD_ENTRY_SIN,
      o = n * NORD_ENTRY_SIN + r * NORD_ENTRY_COS;
    return nordryggenLerp(p, NORD_ENTRY_HEIGHT, (1 - nordryggenTableEase((DeterministicMath.abs(i) - 15) / 9)) * (1 - nordryggenTableEase((DeterministicMath.abs(o) - 4) / 16)));
  }
  return p;
}
function nordryggenTerrainHeight(e, t) {
  return nordryggenGroundHeight(e, t) + nordryggenJibLips(e, t);
}
function nordryggenMountainHeight(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.abs(e - nordryggenCenter(t)) - 115),
    r = DeterministicMath.sin(t * 0.006 + e * 0.003) * 0.4 + DeterministicMath.cos(t * 0.012 - e * 0.008) * 0.21 + DeterministicMath.sin(t * 0.021 + e * 0.013) * 0.12;
  return nordryggenBaseHeight(t) - 2 + nordSideHills(e - nordryggenCenter(t), t) + DeterministicMath.pow(n, 0.84) * (0.64 + r * 0.88) + DeterministicMath.max(0, -t - 100) * 0.54;
}
function nordryggenLiftX(e, t = 0) {
  return nordryggenCenter(e) - 9 - 79 * nordryggenTableEase(DeterministicMath.min(e, NORDRYGGEN_COURSE_LENGTH - e) / 150) + t;
}
function nordryggenCabinTravel(liftClock, cabinIndex = 0, n = 24) {
  let r = (((liftClock / NORDRYGGEN_LIFT_DURATION + (cabinIndex / n) * 2) % 2) + 2) % 2,
    i = (DeterministicMath.PI * 3) / 2,
    o = r * NORDRYGGEN_COURSE_LENGTH;
  if (DeterministicMath.abs(o - NORDRYGGEN_COURSE_LENGTH) < i) {
    let e = (o - NORDRYGGEN_COURSE_LENGTH + i) / 3;
    return {
      up: r < 1,
      z: -3 * DeterministicMath.sin(e),
      lane: -3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let s = o > 2 * NORDRYGGEN_COURSE_LENGTH - i ? o - 2 * NORDRYGGEN_COURSE_LENGTH : o;
  if (DeterministicMath.abs(s) < i) {
    let e = (s + i) / 3;
    return {
      up: r < 1,
      z: NORDRYGGEN_COURSE_LENGTH + 3 * DeterministicMath.sin(e),
      lane: 3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let c = (r < 1 ? 1 - r : r - 1) * NORDRYGGEN_COURSE_LENGTH,
    l = (e) => i * (1 - nordryggenTableEase((e - i) / (50 - i))),
    u = c - l(c) + l(NORDRYGGEN_COURSE_LENGTH - c);
  return {
    up: r < 1,
    z: u,
    lane: r < 1 ? -3 : 3,
    p: r,
  };
}
var NORDRYGGEN_ZONES = [
  [0, `RAIL YARD`],
  [300, `SUMMIT PLAYGROUND`],
  [530, `JIB GARDEN / SKYLINE`],
  [1260, `BIG AIR / SIDEQUEST`],
  [2380, `SNAKE RUN`],
  [3470, `LAST LIGHT`],
];
function nordryggenZoneAt(e) {
  let t = NORDRYGGEN_ZONES[0][1];
  for (let [nordryggenZone, r] of NORDRYGGEN_ZONES) e >= nordryggenZone && (t = r);
  return t;
}
var NORDRYGGEN_SPIN_RATE = 6.3,
  NORDRYGGEN_RAIL_SPIN_RATE = 4.2,
  NORDRYGGEN_RAIL_PULL = NORDRYGGEN_AIR_GRAVITY * 0.5,
  NORDRYGGEN_FLIP_RATE = NORDRYGGEN_SPIN_RATE,
  NORDRYGGEN_SPIN_TURN_RATE = NORDRYGGEN_SPIN_RATE * 1.08,
  NORDRYGGEN_GRAB_SPIN_RATE = NORDRYGGEN_SPIN_TURN_RATE * 1.4,
  NORD_SPIN_DAMPING = 6.5,
  nordryggenDampSpin = (e, t, n, r, i = 28) => nordryggenDamp(e, t, t ? (r ? i : 10) : NORD_SPIN_DAMPING, n),
  NORDRYGGEN_FORWARD_TUCK_TIME = 1.25,
  NORDRYGGEN_FUNNEL_REACH = 1.5,
  NORDRYGGEN_FUNNEL_ANGLE = (25 * DeterministicMath.PI) / 180,
  NORDRYGGEN_FUNNEL_PULL = 1 / 12,
  NORDRYGGEN_AIR_ANGLE = (35 * DeterministicMath.PI) / 180,
  NORDRYGGEN_AIR_RATE = 0.7,
  NORDRYGGEN_AIR_WINDOW = 0.45,
  nordryggenHeadingDelta = (travelHeading, t) => DeterministicMath.atan2(DeterministicMath.sin(travelHeading - t), DeterministicMath.cos(travelHeading - t)),
  NordryggenSimulation = class e {
    constructor() {
      ((this.equipmentDetached = !1),
        (this.collisions = null),
        (this.collisionStart = new Vector3()),
        (this.collisionEnd = new Vector3()),
        (this.collisionVelocity = new Vector3()),
        (this.collisionOffsets = [new Vector3(0, 0.28, 0), new Vector3(0, 0.85, 0), new Vector3(0, 1.47, 0)]),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.switchStance = !1),
        (this.x = nordryggenCenter(90)),
        (this.z = 90),
        (this.y = nordryggenTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.carveTransfer = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.airTime = 0),
        (this.maxAir = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.grabLedger = new GrabLedger()),
        (this.scoreFactors = null),
        (this.lastScoreFactors = null),
        (this.spin = 0),
        (this.flip = 0),
        (this.grabTime = 0),
        (this.trickScore = 0),
        (this.score = 0),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.butter = new Butter()),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.trick = ``),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.elapsed = 0),
        (this.liftTime = 0),
        (this.liftClock = 0),
        (this.runs = 0),
        (this.crashes = 0),
        (this.cabinIndex = 0),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.previousSteer = 0),
        (this.corkSet = !1),
        (this.rollVelocity = 0),
        (this.airRotation = new AirRotation()),
        (this.airOrientation = this.airRotation.orientation),
        (this.landingAssist = new YawAssistB()),
        (this.airLevel = new LevelAssistB()),
        (this.groundTarget = new Quaternion()),
        (this.landingUp = new Vector3()),
        (this.landingNormal = new Vector3()),
        (this.stanceTurn = new Quaternion()),
        (this.landingSettling = !1),
        (this.ragdoll = new NordryggenRagdoll(nordryggenTerrainHeight)),
        (this.crashDuration = 0),
        (this.crashSeverity = 0),
        (this.recovery = 0),
        (this.landingSpin = 0),
        (this.landingFlip = 0),
        (this.crashTime = 0),
        (this.landing = 0),
        (this.landingImpact = 0),
        (this.landingBoost = 0),
        (this.crouch = 0),
        (this.grind = !1),
        (this.jumpHeld = !1),
        (this.charge = 0),
        (this.topSpeed = 0),
        (this.skid = 0),
        (this.skidSide = 1),
        (this.polePhase = 0),
        (this.poling = 0),
        (this.takeoffKick = 0),
        (this.jumpDistance = 0),
        (this.lastJumpDistance = 0),
        (this.recoveryPushTime = 0),
        (this.event = ``),
        (this.rail = null),
        (this.railT = 0),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.barSave = null),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railTarget = null),
        (this.railSteer = 0),
        (this.railPresses = 0),
        (this.chain = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.airRepeatKey = ``),
        (this.chainRepeatKeys = []),
        (this.trickTally = new Map()),
        (this.repeat = 0),
        (this.lost = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.board = !1),
        (this.airSource = `jump`),
        (this.airGrid = SPIN_STEPS));
    }
    collideWithPark() {
      if (!this.collisions || this.rail || this.crashTime > 0) return !1;
      (this.collisionEnd.set(this.x, this.y, this.z),
        this.collisionVelocity.set(this.velocityX, this.airborne ? this.vy : 0, this.velocityZ));
      let e = this.collisionVelocity.length(),
        t = this.airborne
          ? -1
          : NORDRYGGEN_RAILS.findIndex((nordryggenRail) => {
              let t = nordryggenRailFrame(nordryggenRail, this.x, this.z),
                n = nordryggenRailHeading(nordryggenRail);
              return (
                nordryggenRail.entry === `ride` &&
                t.t >= -0.7 / nordryggenRail.length &&
                t.t < 0 &&
                DeterministicMath.abs(t.side) < nordryggenRail.width / 2 + 0.1 &&
                this.y >= nordryggenRailTop(nordryggenRail, 0) - 0.65 &&
                this.velocityX * DeterministicMath.sin(n) + this.velocityZ * DeterministicMath.cos(n) > 0
              );
            }),
        move = this.collisions.move(
          this.collisionStart,
          this.collisionEnd,
          this.collisionVelocity,
          this.collisionOffsets,
          0.27,
          t >= 0 ? `rail-${t}` : ``,
        );
      if (!move.touched) return !1;
      ((this.x = this.collisionEnd.x),
        (this.y = this.collisionEnd.y),
        (this.z = this.collisionEnd.z),
        (this.velocityX = this.collisionVelocity.x),
        (this.velocityZ = this.collisionVelocity.z),
        this.airborne && (this.vy = this.collisionVelocity.y));
      let r = impactKind(move.impact, e);
      if (r === `fall` || r === `crash`)
        return ((this.landingImpact = move.impact), this.beginCrash(move.impact, !1, r), (this.notice = `BAIL`), !0);
      if (
        ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
        this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        r === `balance` && !this.airborne)
      ) {
        let e = move.normal.x * DeterministicMath.cos(this.heading) - move.normal.z * DeterministicMath.sin(this.heading),
          t = move.normal.x * DeterministicMath.sin(this.heading) + move.normal.z * DeterministicMath.cos(this.heading);
        ((this.landingSpin = nordryggenClamp((e * move.impact) / 16, -0.8, 0.8)),
          (this.landingFlip = nordryggenClamp((-t * move.impact) / 20, -0.6, 0.6)));
      }
      return !1;
    }
    get trickEvent() {
      let event = this.event;
      if (!event || event === `arrive`) return null;
      let t = (event === `land` && !this.rail) || event === `butter`;
      return {
        t: this.elapsed,
        kind: event,
        text: event === `crash` || t ? this.notice : this.chain.length ? this.trick : ``,
        score: event === `crash` ? this.lost : t ? this.lastScore : 0,
        impact: this.landingImpact,
      };
    }
    toLobby() {
      (this.butter.reset(),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.crashTime = 0),
        (this.recovery = 0),
        (this.airborne = !1),
        (this.rail = null),
        (this.grind = !1),
        (this.x = nordryggenCenter(90)),
        (this.z = 90),
        (this.y = nordryggenTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.vy = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.skid = 0),
        (this.crouch = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.spinVelocity = 0),
        (this.flipVelocity = 0),
        (this.spinWindup = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.landingPrepare = 0),
        (this.trick = ``),
        (this.trickScore = 0),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.liftTime = 0),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.switchStance = !1),
        this.clearChain());
    }
    boardLift(liftClock) {
      if (
        (this.butter.reset(),
        !(this.phase !== `intro` && this.phase !== `finished`) &&
          ((this.phase = `gondola`),
          (this.liftTime = 0),
          (this.speed = 0),
          (this.paused = !1),
          (this.liftClock = liftClock ?? 0),
          (this.cabinIndex = 0),
          liftClock !== void 0))
      ) {
        let t = 1 / 0;
        for (let cabinIndex = 0; cabinIndex < 24; cabinIndex++) {
          let r = nordryggenCabinTravel(liftClock, cabinIndex);
          r.up && r.p < t && ((t = r.p), (this.cabinIndex = cabinIndex));
        }
      }
    }
    arrive() {
      (Object.assign(this, new e(), {
        liftClock: this.liftClock,
        liftTime: this.liftTime,
        cabinIndex: this.cabinIndex,
        runs: this.runs,
        collisions: this.collisions,
      }),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `skiing`),
        (this.x = nordryggenLiftX(0, -3)),
        (this.z = 0),
        (this.y = nordryggenTerrainHeight(this.x, 0)),
        (this.speed = 3),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = DeterministicMath.atan(nordryggenCourseTangent(0))),
        (this.travelHeading = this.heading),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.elapsed = 0),
        (this.score = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.crashes = 0),
        (this.crashTime = 0),
        (this.landingImpact = 0),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.switchStance = !1),
        (this.trick = ``),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.topSpeed = 0),
        (this.spin = 0),
        (this.flip = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.skid = 0),
        (this.poling = 0),
        (this.polePhase = 0),
        (this.lastJumpDistance = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.spinReversal = this.flipReversal = 0),
        (this.rail = null),
        (this.grind = !1),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        this.clearChain(),
        this.trickTally.clear(),
        (this.lost = 0),
        (this.notice = `FIND YOUR LINE`),
        (this.noticeTime = 3),
        (this.event = `arrive`));
    }
    fastTravel() {
      if (this.phase !== `gondola` || this.paused) return;
      let e = (1 - nordryggenCabinTravel(this.liftClock, this.cabinIndex).p) * NORDRYGGEN_LIFT_DURATION;
      ((this.liftClock += e), (this.liftTime += e), this.arrive());
    }
    recover() {
      (this.butter.reset(!0),
        (this.lastScoreFactors = null),
        this.phase === `skiing` &&
          ((this.landingSettling = !1),
          this.landingAssist.reset(),
          (this.recoveryPushTime = 0),
          (this.x = nordryggenCenter(this.z)),
          (this.y = nordryggenTerrainHeight(this.x, this.z)),
          (this.vy = 0),
          (this.lateral = 0),
          (this.speed = 5),
          (this.airborne = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.crashTime = 0),
          (this.skid = 0),
          (this.travelHeading = DeterministicMath.atan(nordryggenCourseTangent(this.z))),
          (this.heading = this.travelHeading),
          (this.edge = 0),
          (this.turnRate = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.flipVelocity = 0),
          (this.flipWindup = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.spinVelocity = 0),
          (this.spinWindup = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 0),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.recovery = 0),
          (this.landingSpin = 0),
          (this.landingFlip = 0),
          (this.carveTransfer = 0),
          (this.previousSteer = 0),
          (this.spinReversal = this.flipReversal = 0),
          (this.rail = null),
          (this.grind = !1),
          (this.railSpin = 0),
          (this.railSpinVelocity = 0),
          (this.railSpinTravel = 0),
          this.clearChain(),
          (this.notice = `BACK ON TRACK`),
          (this.noticeTime = 2)));
    }
    rideOutButter() {
      let e = nordryggenRiderSurface(this.x, this.z, this.heading);
      (this.butter.release(this, leanPoseB(e.slope, this.spin, this.edge, this.airOrientation, e.crossSlope)),
        (this.flipTightness = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.spinWindup = 0));
      let repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length,
        lastScore = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat));
      ((this.butter.entryPoints = 0),
        !(lastScore <= 0) &&
          ((this.lastScore = lastScore),
          (this.score += lastScore),
          (this.runScore.tricks += lastScore),
          this.trickTally.set(`BUTTER`, (this.trickTally.get(`BUTTER`) ?? 0) + 1),
          lastScore > this.bestCombo && ((this.bestCombo = lastScore), (this.bestTrick = this.butter.entry)),
          (this.notice = `STOMPED. ${this.butter.entry}`),
          (this.noticeTime = 3),
          (this.event = `butter`)));
    }
    takeoff(e, speed = this.speed, airSource = `jump`, r) {
      let i = nordryggenRiderSurface(this.x, this.z, this.heading, this.grind),
        o = this.landingSettling
          ? this.airOrientation.clone()
          : (r ?? leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope)),
        launch = this.butter.launch(this, o);
      ((this.speed = speed),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.airborne = !0),
        (this.vy = e + launch.pop),
        (this.airTime = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.corkSet = !1),
        this.airRotation.reset(0, 0, o),
        (this.rollVelocity = 0),
        this.landingAssist.reset(),
        (this.landingSettling = !1),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.spinVelocity = launch.spin),
        (this.flipVelocity = launch.flip),
        (this.velocityZ = this.speed * DeterministicMath.cos(this.travelHeading)),
        (this.velocityX = this.speed * DeterministicMath.sin(this.travelHeading)),
        (this.grabTime = 0),
        this.grabLedger.reset(),
        (this.scoreFactors = null),
        (this.maxAir = 0),
        (this.jumpDistance = 0),
        (this.trickScore = this.projectChain(0, 0, 0, 0)),
        (this.trick = this.chainText(``)),
        (this.event = `jump`),
        (this.takeoffKick = 1),
        (this.airSource = airSource),
        (this.airGrid = SPIN_STEPS),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = 0));
    }
    mountRail(rail, t, n, spinVelocity = 0) {
      (this.butter.reset(), (this.landingSettling = !1), this.landingAssist.reset());
      let i = nordryggenRailHeading(rail),
        o = DeterministicMath.atan2(DeterministicMath.sin(this.travelHeading - i), DeterministicMath.cos(this.travelHeading - i)),
        railSpin = DeterministicMath.atan2(DeterministicMath.sin(n - i), DeterministicMath.cos(n - i));
      ((this.spin = 0),
        (this.spinTightness = 0),
        (this.rail = rail),
        (this.railT = nordryggenClamp(t, 0, 1)),
        (this.grind = !0),
        (this.airborne = !1),
        (this.vy = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railSpinVelocity = spinVelocity),
        (this.railTarget = null),
        (this.railPresses = 0),
        (this.railSpin = railSpin),
        (this.railSpinTravel = 0),
        (this.switchStance = !1),
        (this.skid = 0),
        (this.charge = 0),
        (this.speed = DeterministicMath.max(9, this.speed * DeterministicMath.max(0.35, DeterministicMath.cos(o)))),
        (this.travelHeading = this.heading = i),
        (this.velocityX = this.speed * DeterministicMath.sin(i)),
        (this.velocityZ = this.speed * DeterministicMath.cos(i)));
      let c = nordryggenRailPoint(rail, this.railT);
      ((this.x = c.x), (this.z = c.z), (this.y = nordryggenRailTop(rail, this.railT)));
    }
    chainText(e) {
      return [...this.chain, e].filter(Boolean).join(` → `);
    }
    railName() {
      return [this.railSwaps ? `RAIL ${this.railSwaps * 90}` : `RAIL SLIDE`, ...this.railHops].join(` + `);
    }
    barPoints() {
      return railPoints(this.railTime, this.railSwaps) + this.railHopPoints;
    }
    hopValue(railHops) {
      let rotations = this.airRotation.judge.result(!1, !0, QUARTER_STEPS).rotations;
      if (rotations < 90 || railHops.length >= 2) return null;
      let n = `HOP ${rotations}`,
        repeat = (this.trickTally.get(n) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === n).length;
      return {
        name: n,
        points: DeterministicMath.round((rotations / 90) * 450 * repeatFactor(repeat)),
      };
    }
    projectChain(e, t, n, r, i = 0) {
      let o = lineMultiplier(this.chainLinks + r);
      return (
        this.chainButter +
        i +
        DeterministicMath.round((this.chainTricks + e) * o) +
        DeterministicMath.round((this.chainGrabs + t) * o) +
        DeterministicMath.round((this.chainRails + n) * o)
      );
    }
    pushAirLink() {
      ((this.chainButter += this.butterPoints),
        this.butterPoints > 0 && this.chainRepeatKeys.push(`BUTTER`),
        (this.butter.entryPoints = 0),
        (this.chainTricks += DeterministicMath.round(this.airPoints * repeatFactor(this.repeat))),
        (this.chainGrabs += this.grabPoints),
        this.airName && this.chain.push(this.airName),
        this.airIsLink && this.airRepeatKey && this.chainRepeatKeys.push(this.airRepeatKey),
        this.airIsLink && this.chainLinks++,
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    pushRailLink() {
      ((this.chainRails += this.barPoints()), this.chain.push(this.railName()), this.chainLinks++);
    }
    clearChain() {
      ((this.scoreFactors = null),
        (this.chain = []),
        (this.chainRepeatKeys = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    judgeAir(e = !1, t = !1) {
      if (!e && this.barSave && nordryggenRailFrame(this.barSave.r, this.x, this.z).t <= 1) {
        let hopValue = this.hopValue(this.barSave.railHops),
          t = this.chain.length - 1;
        ((this.trick = [...this.chain.slice(0, t), [this.chain[t], ...(hopValue ? [hopValue.name] : [])].join(` + `)].join(` → `)),
          (this.trickScore = this.projectChain(0, 0, hopValue?.points ?? 0, 0)));
        return;
      }
      let n =
          t || (this.velocityZ > 0.5 && (this.airSource !== `ground` || (this.airTime >= 1.05 && this.maxAir >= 1.3))),
        result = this.airRotation.judge.result(this.switchStance, e, t ? QUARTER_STEPS : this.airGrid, this.board),
        i = t ? `ON` : this.airSource === `rail` ? `OFF` : ``,
        o = result.name && i ? `${result.name} ${i}` : result.name,
        namesOn = this.grabLedger.namesOn(this.board),
        repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length;
      ((this.butterPoints = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat))),
        (this.airName = [this.butterPoints > 0 ? this.butter.entry : ``, ...(n ? [o, ...namesOn] : [])]
          .filter(Boolean)
          .join(` + `)));
      let l = rotationJudge({
        airTime: this.airTime,
        maxAir: this.maxAir,
        ...result,
        switchStance: this.switchStance,
      });
      ((this.airRepeatKey = n ? (result.type && i ? `${result.type} ${i}` : result.type) || `STRAIGHT AIR` : ``),
        (this.repeat = this.airRepeatKey
          ? (this.trickTally.get(this.airRepeatKey) ?? 0) +
            this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === this.airRepeatKey).length
          : 0),
        (this.airPoints = n ? l.total : 0),
        (this.grabPoints = n
          ? grabPoints(this.grabLedger.time, namesOn.length, l.rotation, repeatFactor(this.repeat), this.grabLedger.longest)
          : 0),
        (this.airIsLink = n && (this.airTime >= 0.5 || o !== `` || namesOn.length > 0)),
        (this.scoreFactors = n
          ? {
              turns: l.turns,
              grabs: namesOn.length,
              grabMultiplier: grabMultiplier(namesOn.length, this.grabLedger.longest),
              lineMultiplier: lineMultiplier(this.chainLinks + +!!this.airIsLink),
              offAxis: result.offAxis,
              switchStance: this.switchStance,
              flips: l.flips,
            }
          : null),
        (this.trickScore = this.projectChain(
          DeterministicMath.round(this.airPoints * repeatFactor(this.repeat)),
          this.grabPoints,
          0,
          +!!this.airIsLink,
          this.butterPoints,
        )),
        (this.trick = this.trickScore > 0 ? this.chainText(this.airName) : ``));
    }
    landOnRail(e = !1) {
      let t = DeterministicMath.abs(this.flipVelocity) > 0.1;
      for (let nordryggenRail of NORDRYGGEN_RAILS) {
        let r = nordryggenRailFrame(nordryggenRail, this.x, this.z),
          i = r.t * nordryggenRail.length,
          o = nordryggenRail.entry === `pop`;
        if (i < (o ? -0.45 : 0) || r.t > 1 || DeterministicMath.abs(r.side) > nordryggenRail.width / 2 + 0.5) continue;
        let s = nordryggenRailTop(nordryggenRail, r.t);
        if (
          e
            ? !o || i > 3 || t || this.y > s + 0.1 || this.y < s - 0.35
            : this.y > s + 0.05 || this.y < s - (o && i < 3 ? 0.35 : 0.75)
        )
          continue;
        if (this.airRotation.upright < 0.45)
          return ((this.landingImpact = DeterministicMath.max(2, -this.vy)), this.beginCrash(this.landingImpact), !0);
        let c = this.heading + this.airRotation.landingYaw + (this.switchStance ? DeterministicMath.PI : 0);
        return this.barSave?.r === nordryggenRail
          ? (this.resumeBar(nordryggenRail, r.t, c), !0)
          : (this.judgeAir(!0, !0),
            this.pushAirLink(),
            this.landedJumps++,
            (this.totalAirTime += this.airTime),
            (this.lastJumpDistance = this.jumpDistance),
            (this.landingImpact = 0),
            (this.landing = 0.6),
            this.mountRail(nordryggenRail, r.t, c, this.spinVelocity),
            (this.event = `land`),
            (this.spin = 0),
            (this.flip = 0),
            (this.rollVelocity = 0),
            (this.trick = this.chainText(this.railName())),
            (this.trickScore = this.projectChain(0, 0, 0, 0)),
            (this.flipVelocity = 0),
            (this.flipTightness = 0),
            (this.spinVelocity = 0),
            (this.spinTightness = 0),
            (this.landingPrepare = 1),
            !0);
      }
      return !1;
    }
    resumeBar(nordryggenRail, t, n) {
      let barSave = this.barSave;
      ((this.barSave = null), this.chain.pop(), this.chainLinks--, (this.chainRails -= barSave.rails));
      let i = this.hopValue(barSave.railHops),
        airTime = this.airTime;
      (this.mountRail(nordryggenRail, t, n, this.spinVelocity),
        (this.railTime = barSave.railTime + airTime),
        (this.railPresses = barSave.railPresses),
        (this.railSpinTravel = barSave.railSpinTravel),
        (this.railSwaps = barSave.railSwaps),
        (this.railHops = i ? [...barSave.railHops, i.name] : barSave.railHops),
        (this.railHopPoints = barSave.railHopPoints + (i?.points ?? 0)),
        i && this.chainRepeatKeys.push(i.name),
        (this.landing = 0.3),
        (this.landingImpact = 0),
        (this.event = ``),
        (this.spin = 0),
        (this.flip = 0),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipTightness = 0),
        (this.spinVelocity = 0),
        (this.spinTightness = 0),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)));
    }
    shiftAcross(nordryggenRail, t) {
      let n = nordryggenRailHeading(nordryggenRail);
      ((this.x += DeterministicMath.cos(n) * t), (this.z -= DeterministicMath.sin(n) * t));
    }
    funnelToRail(e, t) {
      for (let nordryggenRail of NORDRYGGEN_RAILS) {
        if (nordryggenRail.entry !== `ride`) continue;
        let r = nordryggenRailFrame(nordryggenRail, this.x, this.z),
          i = r.t * nordryggenRail.length;
        if (i < -8.5 || i >= 0 || DeterministicMath.abs(r.side) > 1.5) continue;
        let o = nordryggenHeadingDelta(this.travelHeading, nordryggenRailHeading(nordryggenRail));
        if (DeterministicMath.abs(o) > NORDRYGGEN_FUNNEL_ANGLE || this.speed < 4 || t.steer * DeterministicMath.sign(r.side) > 0.3) return;
        let s = nordryggenTableEase((i + NORDRYGGEN_RAIL_LIP) / NORDRYGGEN_RAIL_LIP);
        (this.shiftAcross(nordryggenRail, -DeterministicMath.sign(r.side) * DeterministicMath.min(DeterministicMath.abs(r.side), NORDRYGGEN_FUNNEL_PULL * s * this.speed * e)),
          (this.travelHeading -= o * (1 - DeterministicMath.exp(-3 * s * e))));
        return;
      }
    }
    funnelInAir(e) {
      for (let nordryggenRail of NORDRYGGEN_RAILS) {
        let n = nordryggenRailFrame(nordryggenRail, this.x, this.z),
          r = n.t * nordryggenRail.length,
          i = nordryggenRail.entry === `pop` && r >= -2.5 && r <= 3;
        if ((n.t < -0.02 && !i) || n.t > 1 || DeterministicMath.abs(n.side) > 1) continue;
        let o = this.y - nordryggenRailTop(nordryggenRail, nordryggenClamp(n.t, 0, 1));
        if (
          !(!i && (this.vy >= 0 || o < -0.2 || o > -this.vy * 0.45)) &&
          !(DeterministicMath.abs(nordryggenHeadingDelta(this.travelHeading, nordryggenRailHeading(nordryggenRail))) > NORDRYGGEN_AIR_ANGLE)
        ) {
          this.shiftAcross(nordryggenRail, -DeterministicMath.sign(n.side) * DeterministicMath.min(DeterministicMath.abs(n.side), NORDRYGGEN_AIR_RATE * e));
          return;
        }
      }
    }
    popOffKicker(e, t) {
      for (let nordryggenRail of NORDRYGGEN_RAILS) {
        if (nordryggenRail.entry !== `pop` || this.speed < 5) continue;
        let r = nordryggenRailFrame(nordryggenRail, this.x, this.z);
        if (
          nordryggenRailFrame(nordryggenRail, e, t).t * nordryggenRail.length >= -2.5 ||
          r.t * nordryggenRail.length < -2.5 ||
          nordRailPopFrame(nordryggenRail).height * nordryggenTableEase((3.2 - DeterministicMath.abs(r.side)) / 1.6) < 0.4
        )
          continue;
        let i = nordryggenRailHeading(nordryggenRail),
          o = nordryggenRailPoint(nordryggenRail, -NORDRYGGEN_POP_GAP / nordryggenRail.length),
          s = {
            x: o.x + DeterministicMath.cos(i) * r.side,
            z: o.z - DeterministicMath.sin(i) * r.side,
          },
          c = nordryggenClamp(r.side, -1.6, 1.6),
          l = {
            x: o.x + DeterministicMath.cos(i) * c,
            z: o.z - DeterministicMath.sin(i) * c,
          },
          hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
          d = hypot * DeterministicMath.max(0.2, DeterministicMath.cos(nordryggenHeadingDelta(this.travelHeading, i))),
          f = (nordryggenRailTop(nordryggenRail, 0.1) - nordryggenRailTop(nordryggenRail, 0)) / (0.1 * nordryggenRail.length),
          p = nordryggenTerrainHeight(s.x, s.z),
          m = DeterministicMath.max(0.3, -r.t * nordryggenRail.length),
          h = nordryggenRailTop(nordryggenRail, 0) - f * m - nordryggenTerrainHeight(l.x, l.z),
          _ = m / DeterministicMath.max(d, 1),
          v = DeterministicMath.max(DeterministicMath.sqrt(2 * NORDRYGGEN_AIR_GRAVITY * (h + NORDRYGGEN_POP_CLEAR)), (h - 0.1) / _ + (NORDRYGGEN_AIR_GRAVITY * _) / 2) + f * d;
        ((this.y = p), this.takeoff(v, hypot, `jump`, leanPoseB(v / hypot, this.spin, this.edge, new Quaternion(), 0)), (this.charge = 0));
        return;
      }
    }
    slide(e, t) {
      let rail = this.rail,
        heading = nordryggenRailHeading(rail);
      ((this.grind = !0), (this.railTime += e));
      let i = nordryggenClamp(this.railT, 0, 1),
        o = DeterministicMath.max(0, i - 0.02),
        s = DeterministicMath.min(1, i + 0.02),
        c = (nordryggenRailTop(rail, s) - nordryggenRailTop(rail, o)) / ((s - o) * rail.length);
      ((this.speed = DeterministicMath.max(9, this.speed - ((NORDRYGGEN_RAIL_PULL * c) / DeterministicMath.hypot(1, c)) * e)),
        (this.railT += (this.speed * e) / rail.length));
      let l = nordryggenClamp(this.railT, 0, 1),
        u = nordryggenRailPoint(rail, l);
      ((this.x = u.x),
        (this.z = u.z),
        (this.y = nordryggenRailTop(rail, l)),
        (this.travelHeading = this.heading = heading),
        (this.velocityX = this.speed * DeterministicMath.sin(heading)),
        (this.velocityZ = this.speed * DeterministicMath.cos(heading)),
        (this.turnRate = 0),
        (this.lateral = 0),
        (this.skid = 0));
      let d = DeterministicMath.abs(t.steer) > 0.06 ? nordryggenClamp(t.steer, -1, 1) : 0,
        railSteer = DeterministicMath.sign(d);
      (railSteer &&
        railSteer !== this.railSteer &&
        this.railPresses < 2 &&
        (this.railPresses++,
        (this.railTarget = (this.railTarget ?? DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2)) + (railSteer * DeterministicMath.PI) / 2)),
        (this.railSteer = railSteer));
      let p;
      if (this.railTarget !== null) {
        let t = this.railTarget - this.railSpin;
        ((p = DeterministicMath.sign(t) * DeterministicMath.min(DeterministicMath.abs(t), NORDRYGGEN_RAIL_SPIN_RATE * e)),
          (this.railSpinVelocity = p / e),
          DeterministicMath.abs(t - p) < 1e-6 && ((this.railTarget = null), (this.railSpinVelocity = 0)));
      } else ((this.railSpinVelocity = nordryggenDamp(this.railSpinVelocity, 0, 1.65, e)), (p = this.railSpinVelocity * e));
      if (
        ((this.railSpin += p),
        (this.railSpinTravel += DeterministicMath.abs(p)),
        this.railTarget === null && DeterministicMath.abs(this.railSpinVelocity) < 0.45)
      ) {
        let t = DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2);
        this.railSpin = nordryggenDamp(this.railSpin, t, 4.8, e);
      }
      let m = DeterministicMath.floor((this.railSpinTravel + 0.12) / (DeterministicMath.PI / 2));
      (m > this.railSwaps && (this.railSwaps = DeterministicMath.min(m, 2)),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)),
        (this.scoreFactors = {
          turns: 0,
          grabs: 0,
          grabMultiplier: 1,
          lineMultiplier: lineMultiplier(this.chainLinks + 1),
          offAxis: !1,
          switchStance: !1,
        }),
        t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
        !t.jump && this.jumpHeld
          ? this.dismount(4.6 + this.charge * 3.4, !0, t)
          : this.railT >= 1 && this.dismount(0.5, !1, t));
    }
    dismount(e, t, n) {
      let rail = this.rail,
        railSpin = this.railSpin,
        railSpinVelocity = this.railSpinVelocity,
        s = nordryggenClamp(this.railT, 0, 1),
        c = 0.02,
        l = (nordryggenRailTop(rail, DeterministicMath.min(1, s + c)) - nordryggenRailTop(rail, DeterministicMath.max(0, s - c))) / ((DeterministicMath.min(1, s + c) - DeterministicMath.max(0, s - c)) * rail.length);
      ((this.barSave = {
        r: rail,
        railTime: this.railTime,
        railSwaps: this.railSwaps,
        railSpinTravel: this.railSpinTravel,
        railPresses: this.railPresses,
        railHops: this.railHops,
        railHopPoints: this.railHopPoints,
        rails: this.barPoints(),
      }),
        this.pushRailLink(),
        (this.rail = null),
        (this.grind = !1));
      let u = leanPoseB(l, railSpin, 0, new Quaternion());
      (this.takeoff(this.speed * l + e, this.speed, `rail`, u),
        (this.airGrid = DeterministicMath.abs(DeterministicMath.round(railSpin / (DeterministicMath.PI / 2))) % 2 ? RAIL_SPIN_STEPS : SPIN_STEPS),
        this.airRotation.reset(0, railSpin, u),
        (this.spinVelocity = railSpinVelocity),
        (this.charge = 0),
        t || (this.event = `dismount`));
    }
    faceplant() {
      (faceplant(this.airOrientation), this.beginCrash(this.landingImpact), (this.notice = `FACEPLANT`));
    }
    beginCrash(landingImpact, t = !1, n) {
      if (this.crashTime > 0) return;
      ((this.equipmentDetached = !1),
        (this.lastScoreFactors = null),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.recoveryPushTime = 0),
        (this.crashSeverity = nordryggenClamp(
          n
            ? (landingImpact / 42) * 0.8 + (DeterministicMath.max(0, this.y - nordryggenTerrainHeight(this.x, this.z)) / 45) * 0.2
            : (this.speed / 43) * 0.35 + (landingImpact / 42) * 0.45 + (this.maxAir / 45) * 0.2,
          0.12,
          1,
        )));
      let r = n ? n === `fall` : !t && landingImpact < 16 && this.maxAir < 5.5 && this.speed < 27;
      ((this.crashDuration = r ? 0.8 + this.crashSeverity * 0.4 : 1.35 + this.crashSeverity * 1.35),
        (this.crashTime = this.crashDuration),
        (this.recovery = 0),
        this.ragdoll.start(
          this.x,
          this.y,
          this.z,
          this.heading,
          this.spin + (this.switchStance ? DeterministicMath.PI : 0),
          this.flip,
          this.velocityX,
          this.velocityZ,
          landingImpact,
          this.flipVelocity,
          this.spinVelocity,
          this.airOrientation,
          this.switchStance ? DeterministicMath.PI : 0,
          t,
          r,
        ),
        this.crashes++,
        (this.airborne = !1),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.event = `crash`),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = this.trickScore),
        (this.notice = t ? `LANDED FLAT` : `BAIL`),
        (this.noticeTime = this.crashDuration),
        (this.trick = ``),
        (this.trickScore = 0),
        this.clearChain());
    }
    updateCrash(e) {
      ((this.ragdoll.collisions = this.collisions),
        (this.crashTime = DeterministicMath.max(0, this.crashTime - e)),
        (this.recovery = 1 - nordryggenClamp(this.crashTime / (this.ragdoll.gentle ? 0.45 : 0.6), 0, 1)),
        this.ragdoll.update(e, this.crashTime < (this.ragdoll.gentle ? 0.55 : 0.75)),
        (this.equipmentDetached = this.crashTime > 0 && this.ragdoll.shedsEquipment));
      let t = this.ragdoll.nodes.Hips.p,
        n = nordryggenClamp(t.z, -22, NORDRYGGEN_COURSE_LENGTH),
        r = nordryggenClamp(t.x, nordryggenCenter(n) - 123, nordryggenCenter(n) + 123);
      (this.ragdoll.translate(r - t.x, n - t.z),
        (this.x = r),
        (this.z = n),
        (this.y = nordryggenTerrainHeight(r, n)),
        (this.velocityX = this.ragdoll.velocity.x),
        (this.velocityZ = this.ragdoll.velocity.z),
        (this.speed = DeterministicMath.min(43, DeterministicMath.hypot(this.velocityX, this.velocityZ))),
        this.speed > 1.5 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        this.crashTime === 0 &&
          ((this.speed = nordryggenClamp(this.speed, 4, this.ragdoll.gentle ? 32 : 23)),
          (this.vy = 0),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.skid = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.spinVelocity = 0),
          (this.flipVelocity = 0),
          (this.spinWindup = 0),
          (this.flipWindup = 0),
          (this.spinTightness = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.switchStance = !1),
          (this.heading = this.travelHeading),
          (this.recovery = 0),
          (this.crouch = 0.5),
          (this.poling = 0),
          (this.charge = 0),
          (this.jumpHeld = !1),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.polePhase = 0),
          (this.recoveryPushTime = 6),
          (this.velocityX = DeterministicMath.sin(this.travelHeading) * this.speed),
          (this.velocityZ = DeterministicMath.cos(this.travelHeading) * this.speed),
          (this.notice = `BACK ON YOUR FEET`),
          (this.noticeTime = 2)));
    }
    update(e, t) {
      if (
        ((this.board = !!t.board),
        (this.event = ``),
        !this.airborne && !this.grind && (this.barSave = null),
        this.grind || (this.railSteer = DeterministicMath.abs(t.steer) > 0.06 ? DeterministicMath.sign(t.steer) : 0),
        this.crashTime <= 0 && (this.equipmentDetached = !1),
        this.paused)
      )
        return;
      if (
        ((this.liftClock += e),
        (this.noticeTime = DeterministicMath.max(0, this.noticeTime - e)),
        (this.landing = DeterministicMath.max(0, this.landing - e * 3.4)),
        (this.landingBoost = DeterministicMath.max(0, this.landingBoost - e)),
        (this.takeoffKick = DeterministicMath.max(0, this.takeoffKick - e * 4)),
        this.phase === `gondola`)
      ) {
        ((this.liftTime += e), nordryggenCabinTravel(this.liftClock, this.cabinIndex).p >= 0.999999999 && this.arrive());
        return;
      }
      if (this.phase !== `skiing`) return;
      if (((this.elapsed += e), this.crashTime > 0)) {
        (this.butter.reset(), this.updateCrash(e));
        return;
      }
      this.recoveryPushTime = this.speed >= 18 ? 0 : DeterministicMath.max(0, this.recoveryPushTime - e);
      let airborne = this.airborne;
      ((this.landingSpin = nordryggenDamp(this.landingSpin, 0, 5, e)), (this.landingFlip = nordryggenDamp(this.landingFlip, 0, 5, e)));
      let step = this.butter.step(
        this,
        t,
        e,
        !this.airborne && (t.butter || this.butter.active) ? nordryggenSnowGrade(this.x, this.z, this.travelHeading) : 0,
      );
      this.butter.ready && !this.rail && this.rideOutButter();
      let i = !step && t.brake && !this.airborne && !this.rail;
      ((this.forwardHeld = !step && t.forward && !this.airborne && !this.rail && !i ? this.forwardHeld + e : 0),
        (this.tucking =
          !step &&
          t.forward &&
          !this.airborne &&
          !this.rail &&
          !i &&
          (this.switchStance || this.forwardHeld >= 1.25 || this.speed >= 18)),
        (this.crouch = nordryggenDamp(this.crouch, !this.airborne && (this.tucking || t.jump) ? 1 : 0, 9, e)),
        DeterministicMath.abs(t.steer) > 0.15 && (this.skidSide = DeterministicMath.sign(t.steer)),
        (this.skid = nordryggenDamp(this.skid, i ? this.skidSide * nordryggenClamp(this.speed / 9, 0, 1) : 0, 7, e)));
      let o = !step && DeterministicMath.abs(t.steer) > 0.05 ? nordryggenClamp(t.steer, -1, 1) : 0;
      ((this.carveTransfer *= DeterministicMath.exp(-6 * e)),
        !this.airborne &&
          !i &&
          this.previousSteer * o < 0 &&
          (this.carveTransfer = DeterministicMath.abs(this.edge) * nordryggenClamp(this.speed / 18, 0, 1)),
        (this.previousSteer = this.airborne || (!o && DeterministicMath.abs(this.edge) < 0.1) ? 0 : o || this.previousSteer));
      let s = nordryggenClamp(13 / DeterministicMath.max(this.speed, 1), 0.45, 1),
        l = o ? (11 + this.carveTransfer * 11) * s : 9,
        u = nordryggenTableEase((1 - this.landing) / 0.68);
      this.edge = nordryggenDamp(this.edge, !this.airborne && !this.rail ? o * u : 0, l, e);
      let d = !step && t.forward && !this.switchStance && !this.tucking && !this.airborne && !this.rail && !i && !t.jump;
      if (((this.poling = nordryggenDamp(this.poling, +!!d, 12, e)), this.airborne))
        ((this.velocityX *= DeterministicMath.exp(-0.003 * e)),
          (this.velocityZ *= DeterministicMath.exp(-0.003 * e)),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          (this.turnRate = 0),
          (this.lateral = 0));
      else {
        (this.landingSettling &&
          !this.rail &&
          !step &&
          ((this.spinVelocity += (-100 * this.spin - 20 * this.spinVelocity) * e),
          (this.spin += this.spinVelocity * e)),
          step ||
            ((this.spinWindup = nordryggenDamp(this.spinWindup, 0, 10, e)),
            (this.spinTightness = nordryggenDamp(this.spinTightness, 0, 14, e))),
          (this.landingPrepare = this.butter.active ? -1 : 0));
        let t = nordryggenLineDistance(this.x, this.z) > 24 && nordryggenParkGrooming(this.x, this.z) < 0.5,
          n = this.edge * (0.8 + nordryggenClamp(this.speed / 85, 0, 0.44)) * (1 + this.carveTransfer * 0.14) * (i ? 0.7 : 1);
        ((this.turnRate = this.rail ? 0 : n),
          (this.travelHeading += this.turnRate * e),
          step &&
            (this.travelHeading += butterTurn(nordryggenSnowGrade(this.x, this.z, this.travelHeading + DeterministicMath.PI / 2), this.speed, 9.81 * 1.7) * e));
        let o = nordryggenSnowGrade(this.x, this.z, this.travelHeading),
          s = -o,
          c = (this.tucking ? 0.0024 : 0.0028) * (t ? 1.38 : 1),
          l = 9.81 * DeterministicMath.sin(DeterministicMath.atan(s)) * 1.7 - 0.13 - c * this.speed * this.speed - DeterministicMath.abs(this.edge) * 0.38;
        if ((this.rail || (this.speed = nordryggenClamp(this.speed + (l - (i ? 17 : 0)) * e, 0, 43)), d)) {
          let polePhase = this.polePhase;
          ((this.polePhase = (this.polePhase + e / 0.95) % 1),
            polePhase < 0.34 &&
              this.polePhase >= 0.34 &&
              ((this.speed = DeterministicMath.min(43, this.speed + 1.65 * nordryggenClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0)));
        } else this.poling < 0.02 && (this.polePhase = 0);
        let u = this.skid * this.speed * 0.1,
          f = this.speed / DeterministicMath.hypot(1, o);
        ((this.velocityZ = f * DeterministicMath.cos(this.travelHeading) - u * DeterministicMath.sin(this.travelHeading)),
          (this.velocityX = f * DeterministicMath.sin(this.travelHeading) + u * DeterministicMath.cos(this.travelHeading)),
          (this.lateral = this.edge * this.speed * 0.35 + u));
      }
      this.topSpeed = DeterministicMath.max(this.topSpeed, this.speed * 3.6);
      let p = DeterministicMath.atan2(
        DeterministicMath.sin(this.travelHeading + this.skid * 0.72 - this.heading),
        DeterministicMath.cos(this.travelHeading + this.skid * 0.72 - this.heading),
      );
      this.heading += p * (1 - DeterministicMath.exp(-12 * e));
      let m = this.x,
        h = this.z;
      (this.collisionStart.set(this.x, this.y, this.z),
        (this.x += this.velocityX * e),
        (this.z += this.velocityZ * e),
        (this.z = DeterministicMath.max(-22, this.z)));
      let _ = nordryggenCenter(this.z);
      if (DeterministicMath.abs(this.x - _) > 126) {
        let sign = DeterministicMath.sign(this.x - _);
        this.x = _ + sign * 126;
        let n = this.velocityX - nordryggenCourseTangent(this.z) * this.velocityZ;
        sign * n > 0 && ((this.velocityX -= n), (this.speed *= DeterministicMath.exp(-e * 2.8)));
      }
      if ((!this.airborne && !this.rail && this.funnelToRail(e, t), !this.airborne && !this.rail))
        for (let nordryggenRail of NORDRYGGEN_RAILS) {
          let t = nordryggenRailFrame(nordryggenRail, this.x, this.z);
          if (t.t >= 0 && t.t <= 1 && DeterministicMath.abs(t.side) < nordryggenRail.width / 2 + 0.35 && this.y >= nordryggenRailTop(nordryggenRail, t.t) - 0.4) {
            this.mountRail(nordryggenRail, t.t, this.heading + this.spin + (this.switchStance ? DeterministicMath.PI : 0), this.spinVelocity);
            break;
          }
        }
      if (this.rail) this.slide(e, t);
      else if (!this.airborne) {
        for (let nordryggenJump of NORDRYGGEN_JUMPS)
          if (h <= nordryggenJump.z && this.z > nordryggenJump.z && DeterministicMath.abs(this.x - nordryggenCenter(this.z) - nordryggenJump.offset) < nordryggenJump.width / 2 + 1 && this.speed > 7) {
            let t = nordryggenCenter(this.z) + nordryggenJump.offset;
            if (this.y < nordryggenTerrainHeight(DeterministicMath.max(t - nordryggenJump.width / 2 + 0.6, DeterministicMath.min(t + nordryggenJump.width / 2 - 0.6, this.x)), nordryggenJump.z - 0.01) - 1)
              continue;
            let n = nordryggenRampLaunch(nordryggenJump, this.speed, this.charge, this.travelHeading),
              r = nordryggenRiderSurface(this.x, nordryggenJump.z - 0.01, this.heading),
              i = leanPoseB(r.slope, this.spin, this.edge, new Quaternion(), r.crossSlope);
            ((this.y = nordryggenTerrainHeight(this.x, nordryggenJump.z - 0.01)),
              this.takeoff(n.vertical, n.horizontal, `jump`, i),
              (this.velocityX += nordryggenJump.transfer * 0.22),
              (this.charge = 0));
            break;
          }
        (this.airborne || this.popOffKicker(m, h),
          this.airborne ||
            ((this.y = nordryggenTerrainHeight(this.x, this.z)),
            t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
            !t.jump &&
              this.jumpHeld &&
              (this.takeoff(nordryggenGroundPop(this.x, this.z, this.velocityX, this.velocityZ, this.charge), this.speed, `ground`),
              (this.charge = 0))));
      }
      if (!(!this.airborne && this.collideWithPark())) {
        if (this.airborne) {
          let r = !airborne;
          if (!r) {
            ((this.vy -= NORDRYGGEN_AIR_GRAVITY * e),
              (this.y += this.vy * e),
              (this.airTime += e),
              (this.jumpDistance += DeterministicMath.hypot(this.velocityX, this.velocityZ) * e));
            let vector = kickerCrossing(nordryggenTerrainHeight, NORDRYGGEN_JUMPS, this.collisionStart, this);
            vector && ((this.x = vector.x), (this.y = vector.y), (this.z = vector.z));
          }
          let i = nordryggenTerrainHeight(this.x, this.z),
            o = this.y <= i ? nordryggenRiderSurface(this.x, this.z, 0) : null,
            s = o ? o.slope : nordryggenTerrainHeight(this.x, this.z + 0.5) - nordryggenTerrainHeight(this.x, this.z - 0.5),
            c = o ? o.crossSlope : nordryggenTerrainHeight(this.x + 0.5, this.z) - nordryggenTerrainHeight(this.x - 0.5, this.z),
            l = s * this.velocityZ + c * this.velocityX,
            u = l - this.vy,
            d = u > 0.1 ? DeterministicMath.max(0, this.y - i) / u : 1 / 0;
          this.landingPrepare = nordryggenDamp(DeterministicMath.max(0, this.landingPrepare), 1 - nordryggenTableEase((d - 0.1) / 0.45), 14, e);
          let f = DeterministicMath.abs(t.steer) > 0.06 ? nordryggenClamp(t.steer, -1, 1) : 0,
            p = Number(t.forward) - Number(t.brake);
          this.airRotation.controlPitch(p, this.switchStance && !t.board, this.flipVelocity, this.rollVelocity);
          let m = DeterministicMath.abs(t.airRoll ?? 0) > 0.06 ? nordryggenClamp(t.airRoll ?? 0, -1, 1) : 0;
          ((this.spinTightness = nordryggenDamp(this.spinTightness, DeterministicMath.abs(f), f ? 12 : 10, e)),
            (this.airGrab = nordryggenDamp(this.airGrab, +!!t.grab, 12, e)));
          let h = nordryggenLerp(NORDRYGGEN_SPIN_RATE, nordryggenLerp(NORDRYGGEN_SPIN_TURN_RATE, NORDRYGGEN_GRAB_SPIN_RATE, this.airGrab), this.spinTightness),
            g = f * h,
            _ = p * h;
          ((this.spinReversal = f * this.spinVelocity < 0 ? 0.12 : DeterministicMath.max(0, this.spinReversal - e)),
            (!p || DeterministicMath.sign(p) !== this.flipReversal) && (this.flipReversal = 0),
            p * this.flipVelocity < -0.12 && (this.flipReversal = DeterministicMath.sign(p)),
            DeterministicMath.abs(_ - this.flipVelocity) < h * 0.05 && (this.flipReversal = 0),
            (this.spinVelocity = nordryggenDampSpin(
              this.spinVelocity,
              g,
              e,
              this.spinReversal > 0 || this.flipReversal !== 0,
              this.flipReversal ? 3.2 : 28,
            )),
            (this.flipVelocity = nordryggenDampSpin(this.flipVelocity, _, e, this.flipReversal !== 0, 3.2)),
            (this.rollVelocity = nordryggenDampSpin(this.rollVelocity, m * h, e, m * this.rollVelocity < 0, 5)),
            this.flipReversal &&
              (this.spinVelocity =
                DeterministicMath.sign(this.spinVelocity) * DeterministicMath.min(DeterministicMath.abs(this.spinVelocity), DeterministicMath.abs(this.flipVelocity))));
          let v = this.flipReversal ? nordryggenClamp(this.spinVelocity / h, -1, 1) : f;
          this.spinWindup = nordryggenDamp(this.spinWindup, v, f ? 17 : 8, e);
          let y = this.flipReversal ? nordryggenClamp(this.flipVelocity / h, -1, 1) : p;
          ((this.flipWindup = nordryggenDamp(this.flipWindup, y, p ? 24 : 9, e)),
            (this.flipTightness = nordryggenDamp(this.flipTightness, DeterministicMath.abs(y), p ? 14 : 10, e)),
            !p && DeterministicMath.abs(this.flipVelocity) < 0.015 && (this.flipVelocity = 0),
            !f && DeterministicMath.abs(this.spinVelocity) < 0.015 && (this.spinVelocity = 0),
            (this.spin += this.spinVelocity * e),
            (this.flip += this.flipVelocity * e),
            !m && DeterministicMath.abs(this.rollVelocity) < 0.015 && (this.rollVelocity = 0),
            t.cork && this.airTime <= 0.25 && (this.corkSet = !0));
          let b = !!t.cork && this.corkSet;
          this.airRotation.update(this.flipVelocity, this.spinVelocity, e, b, this.rollVelocity, !!t.over && b);
          let x = !!(f || p || m || t.grab),
            S = c * DeterministicMath.sin(this.heading) + s * DeterministicMath.cos(this.heading),
            C =
              !x &&
              NORDRYGGEN_RAILS.some((nordryggenRail) => {
                for (let item of [0, 0.25, 0.5, 0.75]) {
                  let n = nordryggenRailFrame(nordryggenRail, this.x + this.velocityX * item, this.z + this.velocityZ * item);
                  if (n.t >= 0 && n.t <= 1 && DeterministicMath.abs(n.side) < nordryggenRail.width / 2 + 0.7 && this.y >= nordryggenRailTop(nordryggenRail, n.t) - 0.1)
                    return !0;
                }
                return !1;
              }),
            w = DeterministicMath.abs(this.flipVelocity) < 0.1 && DeterministicMath.abs(this.rollVelocity) < 0.1 ? this.spinVelocity / NORD_SPIN_DAMPING : 0,
            T =
              this.airRotation.upright > 0.64 &&
              DeterministicMath.abs(this.airRotation.flipAngle) < 0.5 &&
              this.airRotation.inversions === 0 &&
              !this.airRotation.corked &&
              !p &&
              !m &&
              !t.cork &&
              DeterministicMath.abs(this.flipVelocity) < 0.1 &&
              DeterministicMath.abs(this.rollVelocity) < 0.1 &&
              !C,
            ee = t.grab && T,
            te = !!(f || p || m),
            update = this.landingAssist.update(
              e,
              this.airOrientation,
              this.airRotation.landingYaw,
              C ? 0 : S,
              d,
              this.airRotation.speed,
              te || (t.grab && !ee) || (this.airTime < 0.22 && this.vy > 0),
              C,
              C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
              w,
              ee,
            );
          if (
            (this.airRotation.correct(update),
            T && (DeterministicMath.abs(this.spinVelocity) > 0.5 || f) && update.x === 0 && update.y === 0 && update.z === 0)
          ) {
            let t = Number.isFinite(d) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - d) / 1.2)) : 0;
            this.airRotation.correct(
              this.airLevel.update(
                e,
                this.airOrientation,
                this.airRotation.landingYaw,
                this.airTime,
                C ? 0 : S,
                C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                t,
              ),
            );
          }
          (t.grab && (this.grabTime += e),
            this.grabLedger.update(e, t.grab, t.grabStyle ?? 0, !!t.board),
            (this.maxAir = DeterministicMath.max(this.maxAir, this.y - nordryggenTerrainHeight(this.x, this.z))),
            this.judgeAir(),
            r || this.funnelInAir(e));
          let ne = !r && this.landOnRail(this.vy >= 0);
          if (!ne && this.collideWithPark()) return;
          if (!ne && !r && this.y <= i) {
            ((this.landingImpact = DeterministicMath.max(0, l - this.vy) / DeterministicMath.hypot(1, c, s)),
              (this.y = i),
              (this.airborne = !1),
              (this.landing = 1),
              (this.lastJumpDistance = this.jumpDistance));
            let landingYaw = this.airRotation.landingYaw,
              t = DeterministicMath.abs(DeterministicMath.sin(landingYaw));
            this.landingNormal
              .set(
                -c * DeterministicMath.cos(this.heading) + s * DeterministicMath.sin(this.heading),
                1,
                -c * DeterministicMath.sin(this.heading) - s * DeterministicMath.cos(this.heading),
              )
              .normalize();
            let n = this.landingUp.set(0, 1, 0).applyQuaternion(this.airOrientation).dot(this.landingNormal),
              acos = DeterministicMath.acos(nordryggenClamp(n, -1, 1)),
              o =
                !this.butter.catchLanding(this, this.airOrientation, this.landingNormal) &&
                n < 0.25 &&
                (n < 0 || this.landingImpact > 3 || this.airTime > 0.3),
              u = this.landingImpact > 33 && this.airTime > 0.35,
              d = o || u ? null : this.butter.landingFor(this),
              f = !o && !u && d !== `faceplant`,
              p = !1;
            if (f) {
              (this.judgeAir(!0), (this.lastScoreFactors = this.scoreFactors));
              let n = DeterministicMath.round((landingYaw + w) / DeterministicMath.PI);
              DeterministicMath.abs(n) % 2 == 1 &&
                ((this.switchStance = !this.switchStance),
                this.airOrientation.multiply(this.stanceTurn.set(0, 1, 0, 0)));
              let i = t >= 0.3 || landingAlignment(this.airOrientation, this.landingNormal),
                o = !i && this.airTime > 0.65,
                s = o && this.speed > 3 && this.velocityZ > 0.5 && l < -0.15;
              ((this.speed = nordryggenClamp(this.speed * (o ? 1 : 0.975 - t * 0.065 - nordryggenClamp(acos, 0, 1) * 0.045) + (s ? 2.6 : 0), 0, 43)),
                (this.landingBoost = s ? 2.2 : 0),
                this.pushAirLink());
              let c = lineMultiplier(this.chainLinks),
                landing = i ? sketchyFactor(t) : 1;
              landing < 1 &&
                this.lastScoreFactors &&
                (this.lastScoreFactors = {
                  ...this.lastScoreFactors,
                  landing: landing,
                });
              let f = DeterministicMath.round(DeterministicMath.round(this.chainTricks * c) * landing) + this.chainButter,
                m = DeterministicMath.round(this.chainGrabs * c * landing),
                h = DeterministicMath.round(this.chainRails * c * landing),
                g = o && this.chainLinks > 0 ? 450 + DeterministicMath.round((f - this.chainButter + m + h) * STOMP_LINE_SHARE) : 0;
              ((this.lastScore = f + m + h + g),
                (this.score += this.lastScore),
                (this.runScore.tricks += f),
                (this.runScore.grabs += m),
                (this.runScore.rails += h),
                (this.runScore.landings += g));
              for (let chainRepeatKey of this.chainRepeatKeys) this.trickTally.set(chainRepeatKey, (this.trickTally.get(chainRepeatKey) ?? 0) + 1);
              let _ = this.chain.join(` → `);
              (this.landedJumps++,
                (this.cleanLandings += Number(o)),
                (this.totalAirTime += this.airTime),
                this.lastScore > this.bestCombo &&
                  ((this.bestCombo = this.lastScore), (this.bestTrick = _ || `STRAIGHT AIR`)),
                (this.landingSpin = nordryggenHeadingDelta(landingYaw, n * DeterministicMath.PI)),
                (this.landingFlip = acos * (DeterministicMath.sign(this.landingUp.z) || 1)),
                (p = d === `press` && this.butter.pressLanding(this, this.landingImpact)),
                (this.spin = this.landingSpin),
                (this.spinVelocity = p ? this.butter.velocity : nordryggenClamp(this.spinVelocity, -3, 3)),
                (this.landingSettling = !p),
                (this.notice =
                  this.lastScore > 0 ? (_ ? `${i ? `SAVED IT` : `STOMPED`}. ${_}` : o ? `CLEAN LANDING` : ``) : ``),
                (this.noticeTime = this.notice ? 3 : 0),
                (this.event = `land`),
                this.clearChain());
            } else d === `faceplant` ? this.faceplant() : this.beginCrash(this.landingImpact, u && !o);
            ((this.vy = 0),
              (this.flip = 0),
              (this.trick = ``),
              (this.rollVelocity = 0),
              (this.flipVelocity = 0),
              (this.flipTightness = 0),
              (this.spinTightness = 0),
              (this.landingPrepare = 1),
              p && this.butter.pose(this));
          }
        }
        if (!this.airborne && !airborne && this.landingSettling && !this.grind && this.crashTime <= 0) {
          leanPoseB(
            nordryggenSnowGrade(this.x, this.z, this.heading),
            this.spin,
            this.edge,
            this.groundTarget,
            nordryggenSnowGrade(this.x, this.z, this.heading + DeterministicMath.PI / 2),
          );
          let t = quaternionAngle(this.airOrientation, this.groundTarget);
          (rotateTowards(this.airOrientation, this.groundTarget, DeterministicMath.min(8 * e, t * (1 - DeterministicMath.exp(-18 * e)))),
            t < 0.035 &&
              DeterministicMath.abs(this.spin) < 0.002 &&
              DeterministicMath.abs(this.spinVelocity) < 0.02 &&
              ((this.landingSettling = !1), (this.spin = 0), (this.spinVelocity = 0)));
        }
        ((this.jumpHeld = t.jump),
          this.z >= NORDRYGGEN_FINISH_Z &&
            this.crashTime <= 0 &&
            ((this.z = NORDRYGGEN_FINISH_Z), (this.phase = `finished`), (this.speed = 0), this.runs++));
      }
    }
  },
  SHIRA_LAUNCH_LOOKAHEAD = 0.3,
  SHIRA_LAUNCH_STEP = 1 / 30,
  SHIRA_LAUNCH_MIN_GRADE = 0.2,
  SHIRA_LAUNCH_DIP = 0.02,
  SHIRA_LAUNCH_MAX_GRADE = 0.4;
function shiraNaturalLaunch(shirakumoTerrainHeight, collisionStart, travelHeading, speed, i) {
  if (speed < 6) return null;
  let a = Math.sin(travelHeading),
    o = Math.cos(travelHeading),
    s = shirakumoTerrainHeight(collisionStart.x, collisionStart.z),
    c = Math.max(0.5, speed / 30),
    grade = Math.min(SHIRA_LAUNCH_MAX_GRADE, (s - shirakumoTerrainHeight(collisionStart.x - a * c, collisionStart.z - o * c)) / c),
    climb = speed * grade,
    d = 0;
  for (let n = SHIRA_LAUNCH_STEP; n <= SHIRA_LAUNCH_LOOKAHEAD + 1e-9; n += SHIRA_LAUNCH_STEP) {
    let c = s + climb * n - (i * n * n) / 2 - shirakumoTerrainHeight(collisionStart.x + a * speed * n, collisionStart.z + o * speed * n);
    if (c < -SHIRA_LAUNCH_DIP) return null;
    d = Math.max(d, c);
  }
  return d >= SHIRA_LAUNCH_MIN_GRADE
    ? {
        grade: grade,
        climb: climb,
      }
    : null;
}
var clampShira = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  shiraSmoothstep = (e) => {
    let t = clampShira(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  shiraHash = (i, t) => {
    let n = DeterministicMath.imul(i, 2654435761) ^ DeterministicMath.imul(t + 1663821227, 2246822519);
    return (
      (n = DeterministicMath.imul(n ^ (n >>> 15), 739982445)),
      (n = DeterministicMath.imul(n ^ (n >>> 12), 695872825)),
      (n ^= n >>> 15),
      (n >>> 0) / 4294967296
    );
  },
  SHIRA_EDGE_MARGIN = 9,
  SHIRA_SHOULDER_TAPER = 3,
  SHIRA_ACROSS_LIMIT = 0.28,
  SHIRA_BANK_INNER = 0.9,
  SHIRA_BANK_OUTER = 1,
  SHIRA_SOFT_RANGE = 6,
  SHIRA_BANK_MARGIN = 0.3,
  SHIRA_RIPPLE = [0.5, 0.1],
  shiraRipple = (e, t, n) => (SHIRA_RIPPLE[0] + SHIRA_RIPPLE[1] * DeterministicMath.sin(e * 0.02 + t * 1.7)) * shiraSmoothstep(n / 4) * (1 - shiraSmoothstep((n - 6) / 8)),
  SHIRA_LINE_START = 40,
  SHIRA_LINE_END = 3150,
  SHIRA_LINE_X = -162,
  SHIRA_LINE_SLOPE = 0.42,
  SHIRA_TURN_RANGE = [0.2, 0.55],
  SHIRA_TURN_GAIN = 0.55,
  SHIRA_MAX_TURN = 1.33,
  SHIRA_WIDTHS = [104, 98, 108, 100, 106, 96, 104, 100, 98, 102, 96, 100, 98],
  SHIRA_TURN_RADIUS = 46,
  SHIRA_MAX_HEADING = 1.22,
  SHIRA_TREE_GAP = 14,
  SHIRA_SWING = 26,
  SHIRA_MAX_OFFSET = 250,
  SHIRA_END_FADE = 45,
  softMin = (height, t, n) => {
    if (n <= 0) return DeterministicMath.min(height, t);
    let r = DeterministicMath.max(n - DeterministicMath.abs(height - t), 0) / n;
    return DeterministicMath.min(height, t) - (r * r * n) / 4;
  },
  softExcess = (e) => (e < SHIRA_SOFT_RANGE ? (e * e) / (2 * SHIRA_SOFT_RANGE) : e - SHIRA_SOFT_RANGE / 2),
  PowderLine = class {
    constructor(from, t, half, main) {
      ((this.from = from),
        (this.to = t),
        (this.half = half),
        (this.main = main),
        (this.steps = DeterministicMath.round(t - from) + 1),
        (this.off = new Float64Array(this.steps)),
        (this.slope = new Float64Array(this.steps)),
        (this.bend = new Float64Array(this.steps)),
        (this.groomed = new Float64Array(this.steps)),
        (this.across = new Float64Array(this.steps)),
        (this.halfWidth = new Float64Array(this.steps).fill(half)));
    }
    sample(e, t) {
      let n = clampShira(t - this.from, 0, this.steps - 1),
        r = DeterministicMath.min(this.steps - 2, DeterministicMath.floor(n)),
        i = n - r;
      return e[r] + (e[r + 1] - e[r]) * i;
    }
    line(e) {
      return {
        off: this.sample(this.off, e),
        slope: this.sample(this.slope, e),
        bend: this.sample(this.bend, e),
      };
    }
    frame(e, t) {
      let n = clampShira(t, this.from, this.to);
      for (let j = 0; j < 6; j++) {
        let line = this.line(n),
          i = (line.off - e) * line.slope + (n - t);
        n = clampShira(n - clampShira(i / (line.slope * line.slope + 1), -12, 12), this.from, this.to);
      }
      let line = this.line(n),
        i = DeterministicMath.hypot(1, line.slope);
      return {
        zf: n,
        d: (e - line.off - line.slope * (t - n)) / i,
        slope: line.slope,
      };
    }
    presence(e) {
      return this.main
        ? shiraSmoothstep((e - this.from) / 40) * (1 - shiraSmoothstep((e - 3050) / 70))
        : +(e >= this.from - 1 && e <= this.to + 1);
    }
    near(e, t, n) {
      return t > this.from - 10 && t < this.to + 10 && DeterministicMath.abs(e - this.line(t).off) < (this.half + n) * 1.9 + 4;
    }
    halfAt(e) {
      return this.sample(this.halfWidth, e);
    }
    benchAt(e, t) {
      return this.sample(this.groomed, e) + clampShira(this.sample(this.across, e), -SHIRA_ACROSS_LIMIT, SHIRA_ACROSS_LIMIT) * t;
    }
    fill(list, t) {
      let n = 0;
      for (let j = 0; j < this.steps; j++) {
        let r = this.from + j;
        for (; n < list.length - 2 && list[n + 1][0] < r; ) n++;
        let [i, o] = list[n],
          [s, c] = list[n + 1],
          l = clampShira((r - i) / DeterministicMath.max(1e-6, s - i), 0, 1);
        this.off[j] = o + (c - o) * l;
      }
      let from = Float64Array.from(this.off),
        steps = this.steps;
      for (let j = 0; j < steps; j++) {
        let n = 0,
          o = 0;
        for (let s = -t; s <= t; s++) {
          let c = t + 1 - DeterministicMath.abs(s);
          ((n += from[clampShira(j + s, 0, steps - 1)] * c), (o += c));
        }
        this.off[j] = n / o;
      }
      for (let j = 0; j < steps; j++)
        this.slope[j] = (this.off[DeterministicMath.min(steps - 1, j + 1)] - this.off[DeterministicMath.max(0, j - 1)]) / (j > 0 && j < steps - 1 ? 2 : 1);
      for (let j = 0; j < steps; j++)
        this.bend[j] = (this.slope[DeterministicMath.min(steps - 1, j + 1)] - this.slope[DeterministicMath.max(0, j - 1)]) / (j > 0 && j < steps - 1 ? 2 : 1);
    }
  },
  SHIRA_LINES = [],
  _shiraGround = () => 0;
function buildShiraLines(shiraBowlHeight, t = []) {
  SHIRA_LINES.length = 0;
  let n = [],
    r = SHIRA_LINE_X,
    i = SHIRA_LINE_START,
    atan = DeterministicMath.atan(SHIRA_LINE_SLOPE),
    s = 1,
    c = 0;
  for (n.push([i, r]); i < SHIRA_LINE_END; ) {
    let l = (shiraBowlHeight(r + 8, i) - shiraBowlHeight(r - 8, i)) / 16,
      u = (shiraBowlHeight(r, i + 8) - shiraBowlHeight(r, i - 8)) / 16,
      hypot = DeterministicMath.hypot(l, u),
      f = DeterministicMath.atan2(-l, -u),
      p = clampShira(SHIRA_TURN_GAIN * hypot, SHIRA_TURN_RANGE[0], SHIRA_TURN_RANGE[1]),
      m = hypot <= p ? f : f + s * DeterministicMath.min(SHIRA_MAX_TURN, DeterministicMath.acos(p / hypot)),
      h = shiraSmoothstep((i - 2900) / 120);
    (h > 0 && (m = m * (1 - h) + DeterministicMath.atan2(-r, DeterministicMath.max(20, SHIRA_LINE_END - i)) * h), (m = clampShira(m, -SHIRA_MAX_HEADING, SHIRA_MAX_HEADING)));
    let g = DeterministicMath.atan2(DeterministicMath.sin(m - atan), DeterministicMath.cos(m - atan));
    ((atan += clampShira(g, -1 / SHIRA_TURN_RADIUS, 1 / SHIRA_TURN_RADIUS)), (atan = clampShira(atan, -SHIRA_MAX_HEADING, SHIRA_MAX_HEADING)));
    let _ = DeterministicMath.atan2(DeterministicMath.sin(atan - f), DeterministicMath.cos(atan - f));
    (DeterministicMath.abs(_) > SHIRA_MAX_TURN && hypot > 0.1 && (atan = f + DeterministicMath.sign(_) * SHIRA_MAX_TURN), (r += DeterministicMath.sin(atan)), (i += DeterministicMath.cos(atan)), n.push([i, r]));
    let v = SHIRA_WIDTHS[c % SHIRA_WIDTHS.length];
    for (let item of t)
      DeterministicMath.abs(item.z - i) < 90 && DeterministicMath.sign(item.off) === s && (v = DeterministicMath.min(v, DeterministicMath.abs(item.off) - item.radius - 12 - SHIRA_TREE_GAP - 12));
    h < 0.5 && (s * r > v + 12 || (s * r > v - 25 && hypot < 0.5)) && ((s = -s), c++);
  }
  let powderLine = new PowderLine(SHIRA_LINE_START, SHIRA_LINE_END, 12, !0);
  (powderLine.fill(n, 6), SHIRA_LINES.push(powderLine));
  let list = [];
  for (let j = 1; j < powderLine.steps; j++)
    powderLine.slope[j - 1] * powderLine.slope[j] < 0 &&
      powderLine.from + j > 150 &&
      powderLine.from + j < 2900 &&
      list.push({
        z: powderLine.from + j,
        off: powderLine.off[j],
      });
  for (let j = 0; j + 2 < list.length; j++) {
    let n = list[j],
      r = list[j + 2],
      i = DeterministicMath.sign(n.off);
    if (i !== DeterministicMath.sign(r.off) || shiraHash(j, 31) > 0.55 || SHIRA_LINES.some((shiraLine) => !shiraLine.main && shiraLine.to > n.z - 40)) continue;
    let o = [];
    for (let e = n.z; e <= r.z; e += 2) {
      let t = (e - n.z) / (r.z - n.z);
      o.push([e, n.off + (r.off - n.off) * t + i * (SHIRA_SWING * DeterministicMath.sin(DeterministicMath.PI * t) + 6 * DeterministicMath.sin(DeterministicMath.PI * 3 * t) * DeterministicMath.sin(DeterministicMath.PI * t))]);
    }
    if (
      o.some(
        ([e, n]) => DeterministicMath.abs(n) + SHIRA_EDGE_MARGIN > SHIRA_MAX_OFFSET || t.some((item) => DeterministicMath.abs(item.z - e) < 30 && DeterministicMath.abs(item.off - n) < item.radius + SHIRA_EDGE_MARGIN + SHIRA_TREE_GAP),
      )
    )
      continue;
    let powderLine = new PowderLine(n.z, r.z, SHIRA_EDGE_MARGIN, !1);
    (powderLine.fill(o, 4), SHIRA_LINES.push(powderLine));
  }
}
function shiraLineHeight(e, t, shiraGround) {
  let r = SHIRA_LINES[0],
    i = lineHeightAt(r, e, t, shiraGround);
  if (i.on) return i.height;
  for (let j = 1; j < SHIRA_LINES.length; j++) {
    let r = SHIRA_LINES[j];
    if (!r.near(e, t, 0) || r.presence(t) <= 0) continue;
    let frame = r.frame(e, t);
    if (DeterministicMath.abs(frame.d) >= r.halfAt(frame.zf)) continue;
    let s = 1 - shiraSmoothstep(i.e / 12);
    return r.benchAt(frame.zf, frame.d) + (i.height - r.benchAt(frame.zf, frame.d)) * s;
  }
  let height = i.height,
    s = shiraSmoothstep(i.e / 12);
  for (let j = 1; j < SHIRA_LINES.length; j++) height += (lineHeightAt(SHIRA_LINES[j], e, t, height).height - height) * s;
  return height;
}
function lineHeightAt(e, t, n, height) {
  if (!e.near(t, n, 34))
    return {
      on: !1,
      height: height,
      e: 1 / 0,
    };
  let i = e.presence(n);
  if (i <= 0)
    return {
      on: !1,
      height: height,
      e: 1 / 0,
    };
  let frame = e.frame(t, n),
    half = e.halfAt(frame.zf),
    c = DeterministicMath.abs(frame.d) - half;
  if (c <= 0)
    return {
      on: !0,
      height: height + (e.benchAt(frame.zf, frame.d) - height) * i,
      e: 0,
    };
  if (c > 34)
    return {
      on: !1,
      height: height,
      e: c,
    };
  let bench = e.benchAt(frame.zf, DeterministicMath.sign(frame.d) * half),
    u = DeterministicMath.min(6, c * 0.6),
    d = DeterministicMath.abs(e.sample(e.across, frame.zf)) + SHIRA_BANK_MARGIN,
    f = bench + DeterministicMath.max(SHIRA_BANK_INNER, d) * softExcess(c),
    p = bench - DeterministicMath.max(SHIRA_BANK_OUTER, d) * softExcess(c);
  return {
    on: !1,
    height: height + (-softMin(-softMin(height, f, u), -p, u) + shiraRipple(frame.zf, DeterministicMath.sign(frame.d), c) - height) * i * (1 - shiraSmoothstep((c - 34 + 8) / 8)),
    e: c,
  };
}
function shiraGroomAt(e, t) {
  let n = 99,
    groom = 0;
  for (let i of SHIRA_LINES) {
    if (!i.near(e, t, 2)) continue;
    let frame = i.frame(e, t),
      s = i.presence(t) * (1 - shiraSmoothstep((DeterministicMath.abs(frame.d) - i.halfAt(frame.zf) + 0.5) / 1.5));
    (s > groom || (groom === 0 && DeterministicMath.abs(frame.d) < DeterministicMath.abs(n))) && ((groom = DeterministicMath.max(groom, s)), (n = frame.d));
  }
  return {
    d: n,
    groom: groom,
  };
}
var shiraGroom = (e, t) => shiraGroomAt(e, t).groom;
function shiraLineDistance(e, t) {
  let n = 1e9;
  for (let shiraLine of SHIRA_LINES) {
    if (!shiraLine.near(e, t, 20)) continue;
    let i = shiraLine.frame(e, t);
    n = DeterministicMath.min(n, DeterministicMath.abs(i.d) - shiraLine.halfAt(i.zf));
  }
  return n;
}
function shiraOnLine(offset, item, n = 0) {
  for (let shiraLine of SHIRA_LINES) {
    if (!shiraLine.near(offset, item, n)) continue;
    let i = shiraLine.frame(offset, item);
    if (DeterministicMath.abs(i.d) < shiraLine.halfAt(i.zf) + n) return !0;
  }
  return !1;
}
var SHIRA_STEEPS = [],
  SHIRA_STEEPS_BY_SECTION = new Map(),
  SHIRA_STEEP_LOOK = 10;
function indexShiraSteeps(e) {
  ((_shiraGround = e), (SHIRA_STEEPS.length = 0), SHIRA_STEEPS_BY_SECTION.clear());
  for (let shiraLine of SHIRA_LINES) {
    let steps = shiraLine.steps,
      float64Array = new Float64Array(steps);
    for (let i = 0; i < steps; i++) {
      let n = shiraLine.from + i,
        line = shiraLine.line(n),
        hypot = DeterministicMath.hypot(1, line.slope),
        c = 1 / hypot,
        l = -line.slope / hypot;
      ((float64Array[i] = e(line.off, n)), (shiraLine.across[i] = (e(line.off + c * 6, n + l * 6) - e(line.off - c * 6, n - l * 6)) / 12));
    }
    let i = shiraLine.main ? 30 : 16;
    for (let k = 0; k < steps; k++) {
      let o = 0,
        s = 0;
      for (let t = -i; t <= i; t++) {
        let c = clampShira(k + t, 0, steps - 1),
          l = 1 - DeterministicMath.abs(t) / (i + 1);
        ((o += float64Array[c] * l), (s += l));
      }
      shiraLine.groomed[k] = o / s;
    }
    if (!shiraLine.main) {
      let e = SHIRA_LINES[0];
      for (let k = 0; k < steps; k++) {
        let i = DeterministicMath.max(1 - shiraSmoothstep(k / SHIRA_END_FADE), shiraSmoothstep((k - steps + 1 + SHIRA_END_FADE) / SHIRA_END_FADE));
        if (i <= 0) continue;
        let frame = e.frame(shiraLine.off[k], shiraLine.from + k);
        shiraLine.groomed[k] += (e.benchAt(frame.zf, frame.d) - shiraLine.groomed[k]) * i;
      }
    }
    for (let k = 1; k < steps; k++) shiraLine.groomed[k] = DeterministicMath.min(shiraLine.groomed[k], shiraLine.groomed[k - 1] - 0.05 * DeterministicMath.hypot(1, shiraLine.slope[k]));
    let from = Float64Array.from(shiraLine.across);
    for (let k = 0; k < steps; k++) {
      let r = 0;
      for (let i = -8; i <= 8; i++) r += shiraLine.across[clampShira(k + i, 0, steps - 1)];
      from[k] = r / 17;
    }
    shiraLine.across.set(from);
    for (let k = 0; k < steps; k++) shiraLine.halfWidth[k] = shiraLine.half - SHIRA_SHOULDER_TAPER * shiraSmoothstep((DeterministicMath.abs(shiraLine.across[k]) - 0.45) / 0.3);
    shiraLine.main && markLineSteeps(shiraLine, e);
  }
  for (let shiraSteep of SHIRA_STEEPS)
    for (let t = DeterministicMath.floor(shiraSteep.reach.z0 / 200); t <= DeterministicMath.floor(shiraSteep.reach.z1 / 200); t++) {
      let n = SHIRA_STEEPS_BY_SECTION.get(t) ?? [];
      (n.push(shiraSteep), SHIRA_STEEPS_BY_SECTION.set(t, n));
    }
}
function markLineSteeps(shiraLine, t) {
  let n = (n) => {
      let line = shiraLine.line(n),
        i = DeterministicMath.sign(shiraLine.sample(shiraLine.across, n)) || 1,
        hypot = DeterministicMath.hypot(1, line.slope),
        half = shiraLine.halfAt(n),
        c = i * (half + 2);
      return {
        side: i,
        height: t(line.off + c / hypot, n - (line.slope * c) / hypot) - shiraLine.benchAt(n, i * half),
        slope: line.slope,
      };
    },
    r = NaN,
    i = 0;
  for (let t = shiraLine.from + 60; t <= DeterministicMath.min(shiraLine.to, 3040); t += 1) {
    let o = n(t),
      s =
        o.height >= 3.2 &&
        o.height <= 11 &&
        DeterministicMath.abs(o.slope) >= 0.7 &&
        DeterministicMath.abs(shiraLine.line(t - SHIRA_STEEP_LOOK).slope) >= 0.6 &&
        DeterministicMath.abs(shiraLine.line(t + SHIRA_STEEP_LOOK).slope) >= 0.6;
    if ((s && Number.isNaN(r) && (r = t), (!s || t === 3040) && !Number.isNaN(r))) {
      for (let o = r; t - o >= 26; ) {
        let r = DeterministicMath.min(t - o, 30 + 50 * shiraHash(++i, 1)),
          s = 30 + 40 * shiraHash(i, 2);
        (shiraHash(i, 3) < 0.8 && addRollers(shiraLine, o, o + r, n), (o += r + s));
      }
      r = NaN;
    }
  }
}
function addRollers(piste, t, n, r) {
  let i = 0,
    side = 0;
  for (let e = t; e <= n; e += 2) {
    let t = r(e);
    ((i = DeterministicMath.max(i, t.height)), (side += t.side));
  }
  side = DeterministicMath.sign(side) || 1;
  let face = clampShira(0.14 * i, 0.7, 1.4),
    tops = [],
    l = 1 / 0,
    u = -1 / 0,
    d = 1 / 0,
    f = -1 / 0;
  for (let r = t - SHIRA_STEEP_LOOK; r <= n + SHIRA_STEEP_LOOK; r += 1) {
    let line = piste.line(r),
      hypot = DeterministicMath.hypot(1, line.slope);
    for (let i of [-1, face, 34]) {
      let p = side * (piste.halfAt(r) + i),
        off = line.off + p / hypot,
        h = r - (line.slope * p) / hypot;
      ((l = DeterministicMath.min(l, off)),
        (u = DeterministicMath.max(u, off)),
        (d = DeterministicMath.min(d, h)),
        (f = DeterministicMath.max(f, h)),
        i === face &&
          tops.push({
            off: off,
            z: h,
            per: DeterministicMath.min(2.4, hypot / DeterministicMath.max(0.5, DeterministicMath.abs(line.slope))),
          }));
    }
  }
  (tops.sort((a, b) => a.off - b.off),
    SHIRA_STEEPS.push({
      piste: piste,
      z0: t,
      z1: n,
      side: side,
      face: face,
      height: i,
      phase: 6.283 * shiraHash(DeterministicMath.round(t), 7),
      phase2: 6.283 * shiraHash(DeterministicMath.round(n), 8),
      reach: {
        off0: l - 1,
        off1: u + 1,
        z0: d - 2,
        z1: f + 2,
      },
      tops: tops,
    }));
}
function lineTopAt(e, off) {
  let tops = e.tops;
  if (off <= tops[0].off) return tops[0];
  if (off >= tops[tops.length - 1].off) return tops[tops.length - 1];
  let r = 0,
    i = tops.length - 1;
  for (; r + 1 < i; ) {
    let e = (r + i) >> 1;
    tops[e].off <= off ? (r = e) : (i = e);
  }
  let o = (off - tops[r].off) / DeterministicMath.max(1e-6, tops[i].off - tops[r].off);
  return {
    off: off,
    z: tops[r].z + (tops[i].z - tops[r].z) * o,
    per: tops[r].per + (tops[i].per - tops[r].per) * o,
  };
}
var wobbleEase = (e) => shiraSmoothstep(e - (0.7 * DeterministicMath.sin(e * 6 * DeterministicMath.PI)) / (6 * DeterministicMath.PI));
function cliffHeight(item, t, n, r) {
  if (t < item.reach.off0 || t > item.reach.off1 || n < item.reach.z0 || n > item.reach.z1) return 0;
  let piste = item.piste,
    frame = piste.frame(t, n);
  if (DeterministicMath.sign(frame.d) !== item.side) return 0;
  let half = piste.halfAt(frame.zf),
    c = DeterministicMath.abs(frame.d) - half;
  if (c <= 0 || c > 34) return 0;
  let l = shiraSmoothstep((frame.zf - item.z0 + SHIRA_STEEP_LOOK) / SHIRA_STEEP_LOOK) * (1 - shiraSmoothstep((frame.zf - item.z1) / SHIRA_STEEP_LOOK));
  if (l <= 0) return 0;
  let shiraGround = _shiraGround(t, n),
    bench = piste.benchAt(frame.zf, item.side * half);
  if (shiraGround <= bench) return 0;
  let f =
      item.face *
      clampShira(
        1 + 0.45 * DeterministicMath.sin(frame.zf * 0.23 + item.phase) * DeterministicMath.sin(frame.zf * 0.087 + item.phase2) + 0.2 * DeterministicMath.sin(frame.zf * 0.71 + item.phase2),
        0.55,
        1.7,
      ),
    p = bench + (shiraGround - bench) * (c >= f ? 1 : wobbleEase(c / f)),
    m = r ?? shiraLineHeight(t, n, shiraGround);
  return DeterministicMath.max(0, p - m) * l;
}
function shiraCliffs(e, t, n) {
  let get = SHIRA_STEEPS_BY_SECTION.get(DeterministicMath.floor(t / 200));
  if (!get) return 0;
  let i = 0;
  for (let item of get) i = DeterministicMath.max(i, cliffHeight(item, e, t, n));
  return i;
}
var cliffsNear = (e) => SHIRA_STEEPS_BY_SECTION.get(DeterministicMath.floor(e / 200)) ?? [];
function onCliff(offset, t) {
  for (let item of cliffsNear(t)) {
    if (offset < item.reach.off0 - 4 || offset > item.reach.off1 + 4 || t < item.reach.z0 - 4 || t > item.reach.z1 + 4) continue;
    let frame = item.piste.frame(offset, t),
      i = DeterministicMath.abs(frame.d) - item.piste.halfAt(frame.zf);
    if (DeterministicMath.sign(frame.d) === item.side && i > -2 && i < 22 && frame.zf > item.z0 - 6 && frame.zf < item.z1 + 6) return !0;
  }
  return !1;
}
var clampShiraTerrain = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  shiraTerrainSmoothstep = (e) => {
    let t = clampShiraTerrain(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  shiraTerrainHash = (e, t) => {
    let n = DeterministicMath.imul(e, 2654435761) ^ DeterministicMath.imul(t + 1663821227, 2246822519);
    return (
      (n = DeterministicMath.imul(n ^ (n >>> 15), 739982445)),
      (n = DeterministicMath.imul(n ^ (n >>> 12), 695872825)),
      (n ^= n >>> 15),
      (n >>> 0) / 4294967296
    );
  },
  SHIRA_STEEP_GRADE = 0.36,
  SHIRA_STEP_GRADES = [0.36, 0.52],
  SHIRA_BASE_GRADE = 0.36,
  SHIRA_STEEP_EDGE = 32,
  SHIRA_STEPS = [
    [260, 60],
    [700, 70],
    [1130, 60],
    [1560, 75],
    [1990, 65],
    [2400, 70],
    [2780, 60],
    [3060, 30],
  ],
  shiraStep = ([e, drop], n) => {
    let i = {
      z: e,
      drop: drop,
      amp: 4 + 6 * shiraTerrainHash(n, 1),
      wave: 220 + 200 * shiraTerrainHash(n, 2),
      phase: 6.283 * shiraTerrainHash(n, 3),
      amp2: 1 + 1.5 * shiraTerrainHash(n, 4),
      wave2: 70 + 60 * shiraTerrainHash(n, 5),
      phase2: 6.283 * shiraTerrainHash(n, 6),
      steepWave: 70 + 70 * shiraTerrainHash(n, 7),
      steepPhase: 6.283 * shiraTerrainHash(n, 8),
      from: 0,
      to: 0,
    };
    return ((i.from = e - i.amp - i.amp2 - 1), (i.to = e + i.amp + i.amp2 + stepLength(i, SHIRA_STEP_GRADES[0]) + 1), i);
  },
  stepLength = (i, t) => (1.5 * i.drop) / t,
  SHIRA_STEP_DATA = SHIRA_STEPS.map(shiraStep),
  SHIRA_STEPS_DROP = SHIRA_STEP_DATA.reduce((total, item) => total + item.drop, 0),
  stepStartZ = (item, t) => item.z + item.amp * DeterministicMath.sin((t * 6.283) / item.wave + item.phase) + item.amp2 * DeterministicMath.sin((t * 6.283) / item.wave2 + item.phase2),
  stepGrade = (i, t) =>
    SHIRA_BASE_GRADE +
    (SHIRA_STEP_GRADES[0] + (SHIRA_STEP_GRADES[1] - SHIRA_STEP_GRADES[0]) * (0.5 + 0.5 * DeterministicMath.sin((t * 6.283) / i.steepWave + i.steepPhase)) - SHIRA_BASE_GRADE) *
      shiraTerrainSmoothstep((DeterministicMath.abs(t) - SHIRA_STEEP_EDGE) / 20);
function stepDrop(i, t, n) {
  return n <= i.from ? 0 : n >= i.to ? i.drop : i.drop * shiraTerrainSmoothstep((n - stepStartZ(i, t)) / stepLength(i, stepGrade(i, t)));
}
var SHIRA_STEP_CELL = 25,
  SHIRA_STEP_CELLS = [];
for (let j = 0; j * SHIRA_STEP_CELL < 3400; j++) {
  let t = j * SHIRA_STEP_CELL,
    n = t + SHIRA_STEP_CELL;
  SHIRA_STEP_CELLS.push({
    above: SHIRA_STEP_DATA.filter((item) => item.to <= t).reduce((total, item) => total + item.drop, 0),
    near: SHIRA_STEP_DATA.filter((item) => item.to > t && item.from < n),
  });
}
function shiraStepsDrop(e, t) {
  if (t <= 0) return 0;
  let n = SHIRA_STEP_CELLS[DeterministicMath.min(SHIRA_STEP_CELLS.length - 1, DeterministicMath.floor(t / SHIRA_STEP_CELL))],
    above = n.above;
  for (let i of n.near) above += stepDrop(i, e, t);
  return above;
}
var SHIRA_PILLOWS = [],
  pillowHash = (i, t) => {
    let n = DeterministicMath.imul(i, 2146121005) ^ DeterministicMath.imul(t + 1013904242, 2221713035);
    return (
      (n = DeterministicMath.imul(n ^ (n >>> 16), 739982445)),
      (n = DeterministicMath.imul(n ^ (n >>> 13), 695872825)),
      (n ^= n >>> 16),
      (n >>> 0) / 4294967296
    );
  };
function buildShiraPillows(e) {
  ((SHIRA_PILLOWS.length = 0),
    SHIRA_STEP_DATA.forEach((item, index) => {
      for (let j = 0; j < 8; j++) {
        let i = index * 16 + j,
          a = (index % 2 ? -1 : 1) * (j < 4 ? 1 : -1) * (40 + 50 * pillowHash(i, 2)),
          o = {
            name: `EDGE ${index + 1}`,
            z: stepStartZ(item, a) - 2 - 3 * pillowHash(i, 3),
            offset: a,
            shaped: !0,
            halfWidth: 6 + 3 * pillowHash(i, 4),
            rise: 2.4 + 1.2 * pillowHash(i, 5),
            run: 14 + 6 * pillowHash(i, 6),
            drop: 1.1,
            arc: 0.5 + 0.5 * pillowHash(i, 8),
          },
          s = !0;
        for (let item of [-o.run, -o.run / 2, 0, 10, 22])
          for (let n of [-1, 0, 1]) e(a + n * o.halfWidth, o.z + item) || (s = !1);
        if (s) {
          SHIRA_PILLOWS.push(o);
          break;
        }
      }
    }));
}
var clampPillow = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  pillowSmoothstep = (e) => {
    let t = clampPillow(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  pillowHash2 = (e, t) => {
    let n = DeterministicMath.imul(e, 2654435761) ^ DeterministicMath.imul(t + 1663821227, 2246822519);
    return (
      (n = DeterministicMath.imul(n ^ (n >>> 15), 739982445)),
      (n = DeterministicMath.imul(n ^ (n >>> 12), 695872825)),
      (n ^= n >>> 15),
      (n >>> 0) / 4294967296
    );
  },
  SHIRA_DROPS = [],
  SHIRA_DROPS_BY_SECTION = new Map(),
  _shiraDropGround = () => 0,
  DROP_SNOW_SHARE = 0.15,
  DROP_FACE_SHARE = 0.04,
  dropFaceDepth = (item) => DeterministicMath.max(0.5, DROP_FACE_SHARE * item.height),
  dropLip = (item) => DeterministicMath.max(0.6, 0.08 * item.height),
  SHIRA_DROP_MAX_OFFSET = 262,
  DROP_TILT_MAX = 0.15,
  DROP_SOFT_RANGE = 6,
  DROP_APPROACH = 16,
  DROP_CLUSTER_GAP = 3.5,
  dropCenterX = (item, t) => item.off + item.skew * (item.z - t),
  dropTopZ = (item) => item.z - item.length,
  dropTopHeight = (item, t, i) => item.top - item.grade * (i - dropTopZ(item)) + item.tilt * (t - dropCenterX(item, i)),
  dropSoft = (e) => (e <= 0 ? 0 : e < DROP_SOFT_RANGE ? (e * e) / (2 * DROP_SOFT_RANGE) : e - DROP_SOFT_RANGE / 2),
  dropHalfWidth = (item, t) => item.half * (item.taper + (1 - item.taper) * pillowSmoothstep((t / item.length) * 1.25)),
  dropFace = (item, t, n, a) => {
    let i = dropHalfWidth(item, DeterministicMath.max(0, a)),
      o = DeterministicMath.abs(t - dropCenterX(item, n));
    if (o >= i) return 0;
    if (item.soft) {
      let t = DeterministicMath.min(0.85 * i, DROP_SOFT_DEPTH[0] + DROP_SOFT_DEPTH[1] * item.height);
      return 1 - pillowSmoothstep((o - (i - t)) / t);
    }
    let s = DeterministicMath.min(0.75 * i, 4 + item.height),
      c = (o - (i - s)) / s;
    return 1 - 0.55 * pillowSmoothstep(c / 0.78) - 0.45 * pillowSmoothstep((c - 0.72) / 0.22);
  },
  dropProfile = (item, t) => {
    let n = clampPillow((t - item.off) / item.half, -1, 1);
    return (
      item.z -
      item.bow * DeterministicMath.min(0.8 * item.half, 0.6 * item.length) * DeterministicMath.abs(n) ** item.lobe +
      item.slant * n * item.half +
      0.6 * DeterministicMath.sin(n * 3.1 + item.phase) +
      0.3 * DeterministicMath.sin(n * 7.3 + item.phase2)
    );
  },
  dropRoughness = (item) => clampPillow(0.04 * item.height, 0.3, 1.2),
  dropAcross = (item, t) => {
    let n = clampPillow(t - item.off, -item.half, item.half),
      r = (2 * DeterministicMath.PI) / clampPillow(0.2 * item.half, 8.4, 18);
    return dropProfile(item, t) + dropRoughness(item) * (0.65 * DeterministicMath.sin(n * r + item.phase * 1.7) + 0.35 * DeterministicMath.sin(n * r * 2 + item.phase2 * 2.3));
  },
  DROP_GROUND_CACHE = new Map(),
  dropGroundRelief = (item, t) => {
    let get = DROP_GROUND_CACHE.get(item);
    get || DROP_GROUND_CACHE.set(item, (get = new Map()));
    let r = get.get(t);
    if (r === void 0) {
      let i = dropAcross(item, t);
      ((r = dropSoft(dropTopHeight(item, t, i) - _shiraDropGround(t, i)) * 0.9), get.size > 4096 && get.clear(), get.set(t, r));
    }
    return r;
  },
  dropLipCurve = (item, t) => {
    let n = clampPillow((t - item.off) / item.half, -1, 1);
    return DeterministicMath.max(
      0.5,
      DROP_SNOW_SHARE *
        dropGroundRelief(item, t) *
        (1 + 0.45 * DeterministicMath.sin(n * 5.3 + item.phase) * DeterministicMath.sin(n * 2.1 + item.phase2) + 0.25 * DeterministicMath.sin(n * 13 + item.phase * 3)),
    );
  },
  dropWobble = (e) => pillowSmoothstep(e - (0.7 * DeterministicMath.sin(e * 6 * DeterministicMath.PI)) / (6 * DeterministicMath.PI));
function settleDrop(item) {
  let t = dropTopZ(item),
    n = item.z - item.length / 2,
    r = 0.4 * item.half;
  ((item.top = _shiraDropGround(dropCenterX(item, t), t)),
    (item.tilt = item.soft ? 0 : clampPillow((_shiraDropGround(dropCenterX(item, n) + r, n) - _shiraDropGround(dropCenterX(item, n) - r, n)) / (2 * r), -DROP_TILT_MAX, DROP_TILT_MAX)),
    (item.height = dropGroundRelief(item, item.off)));
}
function dropReach(item) {
  let t = DeterministicMath.abs(item.skew) * item.length,
    n = item.half * DeterministicMath.max(1, item.taper),
    r = -1 / 0;
  for (let t = -1; t <= 1; t += 1 / 32) {
    let n = item.off + t * item.half;
    r = DeterministicMath.max(r, dropAcross(item, n) + dropLipCurve(item, n));
  }
  return {
    off0: item.off - n - t - 1,
    off1: item.off + n + t + 1,
    z0: dropTopZ(item) - DROP_APPROACH - 1,
    z1: r + 0.3 + dropLip(item) + 0.8,
  };
}
var reachOf = (e) => e.reach;
function buildShiraDrops(e, t = () => !0) {
  ((SHIRA_DROPS.length = 0), SHIRA_DROPS_BY_SECTION.clear(), DROP_GROUND_CACHE.clear(), (_shiraDropGround = e));
  let n = (t, item) => (e(t, item - 2) - e(t, item + 2)) / 4,
    r = (e) =>
      SHIRA_DROPS.every(
        (shiraDrop) =>
          e.reach.off1 + 8 < shiraDrop.reach.off0 ||
          shiraDrop.reach.off1 + 8 < e.reach.off0 ||
          e.reach.z1 + 2 * e.height + 12 < shiraDrop.reach.z0 ||
          shiraDrop.reach.z1 + 2 * shiraDrop.height + 12 < e.reach.z0,
      ),
    i = 0;
  for (let j = 520; j < 2900; j += 26)
    for (let s = -4; s <= 4; s++) {
      let c = ++i;
      if (pillowHash2(c, 1) > 0.7) continue;
      let l = j + (pillowHash2(c, 2) - 0.5) * 20,
        off = s * 52 + (pillowHash2(c, 3) - 0.5) * 30;
      if (
        DeterministicMath.abs(off) > SHIRA_DROP_MAX_OFFSET - 30 ||
        !t(off, l) ||
        !t(off, l + 30) ||
        !t(off, l + 50) ||
        SHIRA_DROPS.some(
          (shiraDrop) =>
            off > shiraDrop.reach.off0 - 20 && off < shiraDrop.reach.off1 + 20 && l > shiraDrop.reach.z0 - 30 && l < shiraDrop.reach.z1 + 2 * shiraDrop.height + 20,
        )
      )
        continue;
      let d = (e(off + 6, l) - e(off - 6, l)) / 12,
        f = (e(off, l + 6) - e(off, l - 6)) / 12;
      if (f > -0.25 || f < -1.1) continue;
      let p = 4 + 5 * pillowHash2(c, 4),
        m = {
          off: off,
          z: l,
          half: (12 + 2.4 * p) * (0.85 + 0.35 * pillowHash2(c, 5)),
          length: 0,
          height: 0,
          grade: 0.06 + 0.06 * pillowHash2(c, 6),
          taper: 0.85 + 0.3 * pillowHash2(c, 7),
          skew: (pillowHash2(c, 8) - 0.5) * 0.1,
          bow: 0.1 + 0.25 * pillowHash2(c, 9),
          lobe: 1.8 + 1.2 * pillowHash2(c, 10),
          slant: clampPillow(-d / f, -0.8, 0.8) + (pillowHash2(c, 11) - 0.5) * 0.1,
          phase: 6.283 * pillowHash2(c, 12),
          phase2: 6.283 * pillowHash2(c, 13),
          top: 0,
          tilt: 0,
          cluster: SHIRA_DROPS.length,
          tier: 0,
          reach: {
            off0: 0,
            off1: 0,
            z0: 0,
            z1: 0,
          },
          soft: !0,
        };
      for (let i = 6; i < 48 && ((m.z = l + i), (m.length = i), DROP_GROUND_CACHE.delete(m), settleDrop(m), !(m.height >= p)); i += 3);
      if (
        m.height < 3.5 ||
        m.height > 10 ||
        DeterministicMath.abs(m.off) + m.half * DeterministicMath.max(1, m.taper) + DeterministicMath.abs(m.skew) * m.length > SHIRA_DROP_MAX_OFFSET ||
        ((m.reach = dropReach(m)), !r(m))
      )
        continue;
      let h = dropAcross(m, m.off),
        g = !0;
      for (let e = dropTopZ(m) - DROP_APPROACH; g && e <= h + 2 * m.height + 12; e += 6)
        for (let n = -1.15; g && n <= 1.15; n += 0.23) g = t(dropCenterX(m, e) + n * m.half * DeterministicMath.max(1, m.taper), e);
      if (
        !g ||
        [-0.5, 0, 0.5].some((item) => {
          let t = m.off + item * m.half,
            r = dropAcross(m, t);
          return [r + m.height * 0.6 + 3, r + m.height * 1.4 + 7].some((item) => {
            let r = n(t, item);
            return r < 0.25 || r > 1.4;
          });
        })
      )
        continue;
      let _ = !1;
      for (let item of [0.5, 0.95]) {
        let t = dropTopZ(m) + item * (h - dropTopZ(m)),
          n = NaN;
        for (let off0 = m.reach.off0; !_ && off0 <= m.reach.off1; off0 += 0.75) {
          if (t > dropAcross(m, off0) - 1) {
            n = NaN;
            continue;
          }
          let r = dropHeight(m, off0, t);
          (DeterministicMath.abs(r - n) > 0.75 && (_ = !0), (n = r));
        }
      }
      _ || SHIRA_DROPS.push(m);
    }
  for (let shiraDrop of SHIRA_DROPS)
    for (let t = DeterministicMath.floor((shiraDrop.reach.z0 - 3) / 200); t <= DeterministicMath.floor((shiraDrop.reach.z1 + shiraDrop.height * 3 + 20) / 200); t++) {
      let n = SHIRA_DROPS_BY_SECTION.get(t) ?? [];
      (n.push(shiraDrop), SHIRA_DROPS_BY_SECTION.set(t, n));
    }
}
var DROP_SOFT_DEPTH = [5, 1.6],
  NO_DROPS = [],
  dropsNear = (e) => SHIRA_DROPS_BY_SECTION.get(DeterministicMath.floor(e / 200)) ?? NO_DROPS;
function dropHeight(item, t, n, r) {
  let i = dropTopZ(item),
    a = n - i;
  if (a < -DROP_APPROACH || t < item.reach.off0 || t > item.reach.off1 || n > item.reach.z1) return 0;
  let o = dropAcross(item, t),
    s = n - o;
  if (s <= 0) {
    let i = dropFace(item, t, n, a);
    if (!i) return 0;
    let o = a >= 0 ? 1 : pillowSmoothstep(1 + a / DROP_APPROACH);
    return dropSoft(dropTopHeight(item, t, n) - (r ?? _shiraDropGround(t, n))) * i * o * (1 - 0.1 * pillowSmoothstep(1 + s / dropFaceDepth(item)));
  }
  let c = dropLipCurve(item, t);
  if (s > c) return 0;
  let l = dropFace(item, t, n, o - i);
  return l ? dropGroundRelief(item, t) * l * (1 - dropWobble(s / c)) : 0;
}
function shiraDropsHeight(e, t, n) {
  let r = 0,
    i = 0,
    a = null,
    o = null;
  for (let item of dropsNear(t)) {
    let c = dropHeight(item, e, t, n);
    c <= 0 || (c > r ? ((i = r), (o = a), (r = c), (a = item)) : c > i && ((i = c), (o = item)));
  }
  return r + (a && o && a.cluster === o.cluster ? clusterBlend(r, i) : 0);
}
var clusterBlend = (e, i) => {
  let n = DROP_CLUSTER_GAP - DeterministicMath.abs(e - i);
  return n > 0 ? ((n * n) / (4 * DROP_CLUSTER_GAP)) * pillowSmoothstep(DeterministicMath.min(e, i)) : 0;
};
function dropOverlap(e, t, n, r, i) {
  let o = dropHeight(e, n, r, i),
    s = 0;
  for (let item of t) item !== e && (s = DeterministicMath.max(s, dropHeight(item, n, r, i)));
  return {
    lift: o + (o > 0 && s > 0 ? clusterBlend(o, s) : 0),
    hidden: s > o + DROP_CLUSTER_GAP + 0.3,
  };
}
function onDrop(offset, t) {
  for (let item of dropsNear(t)) {
    if (offset < item.reach.off0 - 3 || offset > item.reach.off1 + 3) continue;
    let r = t - dropAcross(item, offset);
    if (item.soft) {
      if ((r > -8 && r < item.height * 2.2 + 12) || (r > -26 && r <= -8 && DeterministicMath.abs(offset - dropCenterX(item, t)) < item.half * 0.35)) return !0;
      continue;
    }
    if (r > -DeterministicMath.max(25, 0.45 * item.length) && r < item.height * 2.5 + 10) return !0;
    let i = t - dropTopZ(item);
    if (i <= 0 || r > 0) continue;
    let o = dropFace(item, offset, t, i);
    if (o > 0.02 && o < 0.9) return !0;
  }
  return !1;
}
var SHIRA_ROLLERS = [],
  rollerHash = (e, t) => {
    let n = DeterministicMath.imul(e, 2146121005) ^ DeterministicMath.imul(t + 1013904242, 2221713035);
    return (
      (n = DeterministicMath.imul(n ^ (n >>> 16), 739982445)),
      (n = DeterministicMath.imul(n ^ (n >>> 13), 695872825)),
      (n ^= n >>> 16),
      (n >>> 0) / 4294967296
    );
  },
  ROLLER_CLEAR = 4.5,
  ROLLER_FROM = 520,
  ROLLER_TO = 2900,
  ROLLER_AMPLITUDE = 3,
  ROLLER_WAVE = 110,
  ROLLER_STEP = 3,
  ROLLER_MIN_LENGTH = 90,
  ROLLER_MAX_LENGTH = 230,
  ROLLER_MAX_SLOPE = 0.16,
  ROLLER_MAX_HUMPS = 2,
  ROLLER_GAP = 45,
  ROLLER_LEVEL = 0.2;
function buildShiraRollers(e, t) {
  SHIRA_ROLLERS.length = 0;
  let n = SHIRA_LINES[0],
    list = [];
  for (let e = n.from + 2, sign = DeterministicMath.sign(n.line(n.from + 1).slope); e < n.to; e += 2) {
    let i = DeterministicMath.sign(n.line(e).slope);
    i && i !== sign && (list.push(e), (sign = i));
  }
  for (let i = 0; i + 1 < list.length; i++) {
    let o = list[i],
      s = list[i + 1];
    if (s < ROLLER_FROM || o > ROLLER_TO) continue;
    let c = null;
    for (let k = 0; k < 7 && !c; k++) {
      let l = 0.5 + (k % 2 ? 1 : -1) * DeterministicMath.ceil(k / 2) * 0.07,
        u = o + (s - o) * l;
      if (u < ROLLER_FROM || u > ROLLER_TO) continue;
      let line = n.line(u),
        hypot = DeterministicMath.hypot(1, line.slope),
        p = -DeterministicMath.sign(line.slope),
        m = n.halfAt(u) + 1,
        h = line.off + (p * m) / hypot,
        g = u - (p * line.slope * m) / hypot,
        _ = rollerHash(i, k) * DeterministicMath.PI * 2,
        points = [],
        y = !1;
      for (let l = 0; l <= ROLLER_MAX_LENGTH; l += ROLLER_STEP) {
        let item = g + l,
          off = h + ROLLER_AMPLITUDE * (DeterministicMath.sin((DeterministicMath.PI * 2 * l) / ROLLER_WAVE + _) - DeterministicMath.sin(_));
        if (
          (points.push({
            off: off,
            z: item,
          }),
          l > 24 && shiraOnLine(off, item, 1))
        ) {
          y = l >= ROLLER_MIN_LENGTH;
          break;
        }
        if (l > 12 && (!t(off, item) || !t(off - ROLLER_CLEAR, item) || !t(off + ROLLER_CLEAR, item))) break;
      }
      if (!y) continue;
      let b = DeterministicMath.round(21 / ROLLER_STEP),
        x = !0;
      for (let l = 0; l + b < points.length; l++)
        (e(points[l].off, points[l].z) - e(points[l + b].off, points[l + b].z)) / (b * ROLLER_STEP) < ROLLER_MAX_SLOPE && (x = !1);
      let S = SHIRA_ROLLERS.every(
        (shiraRoller) =>
          shiraRoller.z1 < points[0].z - 10 ||
          shiraRoller.z0 > points[points.length - 1].z + 10 ||
          points.every((item) => shiraRoller.points.every((point) => DeterministicMath.abs(point.z - item.z) > ROLLER_STEP || DeterministicMath.abs(point.off - item.off) > 40)),
      );
      x &&
        S &&
        (c = {
          points: points,
          phase: _,
        });
    }
    if (!c) continue;
    let { points, phase } = c,
      d = SHIRA_ROLLERS.length,
      f = {
        name: `TRAIL ${d + 1}`,
        points,
        half: ROLLER_CLEAR,
        z0: points[0].z,
        z1: points[points.length - 1].z,
      };
    SHIRA_ROLLERS.push(f);
    let p = points[0].z,
      m = f.z1 - p,
      h = 0,
      g = -1 / 0;
    for (let t = DeterministicMath.ceil((phase - DeterministicMath.PI / 2) / DeterministicMath.PI); h < ROLLER_MAX_HUMPS; t++) {
      let n = ((DeterministicMath.PI / 2 + t * DeterministicMath.PI - phase) / (DeterministicMath.PI * 2)) * ROLLER_WAVE;
      if (n > m * 0.82) break;
      if (!(n < m * 0.28 || n - g < ROLLER_GAP))
        for (let item of [0, -6, 6, -12, 12]) {
          let i = n + item,
            o = p + i,
            off = points[DeterministicMath.max(0, DeterministicMath.min(points.length - 1, DeterministicMath.round(i / ROLLER_STEP)))].off,
            c = d * 8 + t,
            u = {
              name: `${f.name} KICKER`,
              z: o,
              offset: off,
              shaped: !0,
              halfWidth: ROLLER_CLEAR - 0.5,
              rise: 2.1 + 0.7 * rollerHash(c, 5),
              run: 14 + 3 * rollerHash(c, 6),
              drop: 1.2,
              arc: 0.3,
            },
            m = (t) => (e(off, o + t - 2) - e(off, o + t + 2)) / 4;
          if (m(-6) < 0.25 || m(-6) > 0.9 || m(10) < 0.3 || m(18) < 0.3) continue;
          let _ = (t, n) =>
              DeterministicMath.max(
                DeterministicMath.abs((e(t - 3.4, n) + e(t + 3.4, n)) / 2 - e(t, n)),
                DeterministicMath.abs((e(t, n - 3.4) + e(t, n + 3.4)) / 2 - e(t, n)),
              ),
            v = !0;
          for (let item of [-u.run, -u.run / 2, -2, u.drop + 2])
            for (let t of [-1, 0, 1]) _(off + t * u.halfWidth, o + item) > ROLLER_LEVEL && (v = !1);
          if (v) {
            (SHIRA_PILLOWS.push(u), h++, (g = i));
            break;
          }
        }
    }
  }
}
function shiraRollerHeight(e, t, n = 0) {
  for (let shiraRoller of SHIRA_ROLLERS) {
    if (t < shiraRoller.z0 - shiraRoller.half - n || t > shiraRoller.z1 + shiraRoller.half + n) continue;
    let i = DeterministicMath.max(0, DeterministicMath.min(shiraRoller.points.length - 1, DeterministicMath.round((t - shiraRoller.z0) / ROLLER_STEP)));
    for (let o = DeterministicMath.max(0, i - 2); o <= DeterministicMath.min(shiraRoller.points.length - 1, i + 2); o++) {
      let i = shiraRoller.points[o];
      if ((i.off - e) ** 2 + (i.z - t) ** 2 < (shiraRoller.half + n) ** 2) return !0;
    }
  }
  return !1;
}
var nordryggenFlSmoothstep = (e) => {
    let t = DeterministicMath.max(0, DeterministicMath.min(1, e));
    return t * t * (3 - 2 * t);
  },
  SHIRA_GULLIES = [],
  gullyCenter = (item, t) => item.offset + item.bend * nordryggenFlSmoothstep((t - item.z + item.uphill) / (item.uphill + item.downhill)),
  gullyHash = (i, t) => {
    let n = DeterministicMath.imul(i, 668265261) ^ DeterministicMath.imul(t + 374761393, 2654435761);
    return (
      (n = DeterministicMath.imul(n ^ (n >>> 15), 739982445)),
      (n = DeterministicMath.imul(n ^ (n >>> 12), 695872825)),
      (n ^= n >>> 15),
      (n >>> 0) / 4294967296
    );
  },
  SHIRA_KNOLLS = SHIRA_STEP_DATA.flatMap((item, index) =>
    [index % 2 ? 1 : -1, ...(gullyHash(index, 1) < 0.55 ? [index % 2 ? -1 : 1] : [])].flatMap((n, r) => {
      let i = index * 4 + r,
        o = n * (70 + 90 * gullyHash(i, 2)),
        s = (1.5 * item.drop) / stepGrade(item, o),
        c = stepStartZ(item, o) + s * (0.1 + 0.35 * gullyHash(i, 5)),
        l = 3 + DeterministicMath.floor(gullyHash(i, 3) * 3);
      return Array.from(
        {
          length: l,
        },
        (e, t) => ({
          z: c + t * (8 + 5 * gullyHash(i, 50 + t)),
          offset: o + (gullyHash(i, 10 + t) - 0.5) * 12,
          rx: 4 + 3 * gullyHash(i, 20 + t),
          rz: 4 + 2.5 * gullyHash(i, 30 + t),
          height: 1.5 + 1.5 * gullyHash(i, 40 + t),
        }),
      );
    }),
  );
function bySection(sHIRA_KNOLLS, t) {
  let map = new Map();
  for (let item of sHIRA_KNOLLS) {
    let [e, i] = t(item);
    for (let t = DeterministicMath.floor(e / 200); t <= DeterministicMath.floor(i / 200); t++) {
      let e = map.get(t) ?? [];
      (e.push(item), map.set(t, e));
    }
  }
  return map;
}
var GULLIES_BY_SECTION = bySection(SHIRA_GULLIES, (e) => [e.z - e.uphill, e.z + e.downhill * 1.4]),
  KNOLLS_BY_SECTION = bySection(SHIRA_KNOLLS, (e) => [e.z - e.rz, e.z + e.rz]),
  KNOLLS_NEAR_BY_SECTION = bySection(SHIRA_KNOLLS, (e) => [e.z - e.rz - 4, e.z + e.rz + 28]),
  NO_FEATURES = [];
function dropKnolls(e) {
  for (let t = SHIRA_KNOLLS.length - 1; t >= 0; t--) e(SHIRA_KNOLLS[t]) && SHIRA_KNOLLS.splice(t, 1);
  ((KNOLLS_BY_SECTION = bySection(SHIRA_KNOLLS, (e) => [e.z - e.rz, e.z + e.rz])), (KNOLLS_NEAR_BY_SECTION = bySection(SHIRA_KNOLLS, (e) => [e.z - e.rz - 4, e.z + e.rz + 28])));
}
function shiraGullyDepth(e, t) {
  let n = 0;
  for (let item of GULLIES_BY_SECTION.get(DeterministicMath.floor(t / 200)) ?? NO_FEATURES) {
    let i = t - item.z,
      o = i / (i < 0 ? item.uphill : item.downhill * 1.4),
      s = (e - gullyCenter(item, t)) / (item.width * 0.7);
    DeterministicMath.abs(o) < 1 && DeterministicMath.abs(s) < 1 && (n += 0.4 * item.height * (1 - o * o) ** 2 * (1 - s ** 4) ** 2);
  }
  for (let item of KNOLLS_BY_SECTION.get(DeterministicMath.floor(t / 200)) ?? NO_FEATURES) {
    let i = (e - item.offset) / item.rx,
      a = (t - item.z) / item.rz,
      o = i * i + a * a;
    o < 1 && (n += item.height * (1 - o) ** 2);
  }
  return n;
}
function nearKnoll(e, t) {
  return (KNOLLS_NEAR_BY_SECTION.get(DeterministicMath.floor(t / 200)) ?? NO_FEATURES).some(
    (item) => t > item.z - item.rz - 4 && t < item.z + item.rz + 28 && DeterministicMath.abs(e - item.offset) < item.rx + 5,
  );
}
var clampShiraBase = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  shiraBaseSmoothstep = (e) => {
    let t = clampShiraBase(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  _shirakumoSimulationData = {
    snowWalls: !0,
  },
  SHIRAKUMO_COURSE_LENGTH = 3200,
  SHIRAKUMO_FINISH_Z = 3185,
  SHIRA_TOP_STATION_Z = 3255,
  SHIRA_TOWERS = [140, 800, 2200],
  SHIRA_CABLE_X = -184.34,
  shiraCableX = (e) => SHIRA_CABLE_X + (e - -10) * 0.42,
  SHIRAKUMO_LIFT_SPEED = (SHIRA_TOP_STATION_Z - -24) / 278,
  shirakumoCenter = (e) => 28 * DeterministicMath.sin(e * 0.0023) - 18 * DeterministicMath.sin(e * 0.0051),
  shirakumoCourseTangent = (e) => (shirakumoCenter(e + 1) - shirakumoCenter(e - 1)) / 2,
  SHIRA_STEEP_FROM = 40,
  SHIRA_STEEP_TO = 100,
  SHIRA_RUNOUT_FROM = 3150,
  SHIRA_LENGTH = SHIRAKUMO_COURSE_LENGTH;
function shiraGradeDrop(e) {
  if (e <= SHIRA_STEEP_FROM) return 0;
  let t = SHIRA_STEEP_TO - SHIRA_STEEP_FROM;
  if (e <= SHIRA_STEEP_TO) return (SHIRA_STEEP_GRADE * (e - SHIRA_STEEP_FROM) ** 2) / (2 * t);
  let n = (SHIRA_STEEP_GRADE * t) / 2;
  if (e <= SHIRA_RUNOUT_FROM) return n + SHIRA_STEEP_GRADE * (e - SHIRA_STEEP_TO);
  let r = SHIRA_LENGTH - SHIRA_RUNOUT_FROM,
    i = DeterministicMath.min(e, SHIRA_LENGTH) - SHIRA_RUNOUT_FROM;
  return n + SHIRA_STEEP_GRADE * (SHIRA_RUNOUT_FROM - SHIRA_STEEP_TO) + SHIRA_STEEP_GRADE * (i - (i * i) / (2 * r));
}
var SHIRA_TOP_HEIGHT = 177.3 + shiraGradeDrop(SHIRA_LENGTH) + SHIRA_STEPS_DROP;
function shirakumoBaseHeight(e) {
  if (e <= 40) return SHIRA_TOP_HEIGHT;
  let t = SHIRA_STEPS_DROP * clampShiraBase((e - 100) / 2900, 0, 1);
  return SHIRA_TOP_HEIGHT - shiraGradeDrop(e) - t - 0.04 * DeterministicMath.max(0, e - SHIRAKUMO_COURSE_LENGTH - 90);
}
function shiraBowlHeight(e, t) {
  if (t <= 40) return SHIRA_TOP_HEIGHT;
  let n = shiraBaseSmoothstep((DeterministicMath.abs(e) - 175) / 55),
    r = SHIRA_STEPS_DROP * clampShiraBase((t - 100) / 2900, 0, 1);
  return SHIRA_TOP_HEIGHT - shiraGradeDrop(t) - (shiraStepsDrop(e, t) * (1 - n) + r * n) - 0.04 * DeterministicMath.max(0, t - SHIRAKUMO_COURSE_LENGTH - 90);
}
var SHIRAKUMO_BRANCHES = [
    {
      start: 570,
      end: 1250,
      offset: -70,
      name: `WHITE SADDLE`,
    },
    {
      start: 1460,
      end: 2110,
      offset: 62,
      name: `SILVER SHOULDER`,
    },
    {
      start: 2130,
      end: 2990,
      offset: -85,
      name: `CEDAR GLADES`,
    },
    {
      start: 170,
      end: 1440,
      offset: -176,
      name: `WEST FACE`,
      entry: 340,
      width: 32,
      depth: 8,
    },
    {
      start: 210,
      end: 1410,
      offset: 162,
      name: `EAST BOWL`,
      entry: 350,
      width: 34,
      depth: 8,
    },
    {
      start: 1330,
      end: 2250,
      offset: -170,
      name: `RAVEN GULLY`,
      entry: 255,
      width: 30,
      depth: 9,
    },
    {
      start: 1340,
      end: 2270,
      offset: 172,
      name: `SKYLINE PILLOWS`,
      entry: 265,
      width: 32,
      depth: 8,
    },
    {
      start: 2110,
      end: 3050,
      offset: -166,
      name: `BIRCH HOLLOW`,
      entry: 235,
      width: 30,
      depth: 7,
    },
    {
      start: 2110,
      end: 3050,
      offset: 160,
      name: `EAST CEDARS`,
      entry: 245,
      width: 30,
      depth: 7,
    },
  ],
  shirakumoBranchOffset = (e, j) => {
    let n = SHIRAKUMO_BRANCHES[j];
    return (
      n.offset *
      (n.entry
        ? shiraBaseSmoothstep((e - n.start) / n.entry) * (1 - shiraBaseSmoothstep((e - n.end + n.entry) / n.entry))
        : DeterministicMath.sin(DeterministicMath.PI * clampShiraBase((e - n.start) / (n.end - n.start), 0, 1)))
    );
  };
function shirakumoLineDistance(e, t) {
  let n = DeterministicMath.abs(e - shirakumoCenter(t));
  for (let j = 0; j < SHIRAKUMO_BRANCHES.length; j++) n = DeterministicMath.min(n, DeterministicMath.abs(e - shirakumoCenter(t) - shirakumoBranchOffset(t, j)));
  return n;
}
var shirakumoMountainShoulder = (e, t) => DeterministicMath.pow(DeterministicMath.max(0, DeterministicMath.abs(e) - 168), 1.25) * 0.09 * (1 + 0.25 * DeterministicMath.sin(t * 0.003)),
  windLipZ = (shiraPillow, t) =>
    shiraPillow.z +
    DeterministicMath.sin(((t - shiraPillow.offset) / shiraPillow.halfWidth) * DeterministicMath.PI * 0.72) * shiraPillow.arc +
    (DeterministicMath.cos(((t - shiraPillow.offset) / shiraPillow.halfWidth) * DeterministicMath.PI) - 1) * shiraPillow.arc * 0.24,
  windLipEdge = (item, t) => 1 - shiraBaseSmoothstep((DeterministicMath.abs(t - item.offset) - item.halfWidth * 0.6) / (item.halfWidth * 0.4));
function bySectionB(sHIRA_PILLOWS, t) {
  let map = new Map();
  for (let item of sHIRA_PILLOWS) {
    let [e, i] = t(item);
    for (let t = DeterministicMath.floor(e / 200); t <= DeterministicMath.floor(i / 200); t++) {
      let e = map.get(t) ?? [];
      (e.push(item), map.set(t, e));
    }
  }
  return map;
}
var WIND_LIPS_BY_SECTION = new Map(),
  NO_WIND_LIPS = [],
  SHIRA_FINISH_BOWLS = [
    {
      z: 3055,
      off: -190,
      rx: 78,
      rz: 85,
      h: 8,
    },
    {
      z: 3110,
      off: 228,
      rx: 90,
      rz: 110,
      h: 11,
    },
    {
      z: 3205,
      off: -238,
      rx: 68,
      rz: 95,
      h: 9,
    },
    {
      z: 3270,
      off: 145,
      rx: 85,
      rz: 100,
      h: 7,
    },
    {
      z: 3320,
      off: -165,
      rx: 90,
      rz: 85,
      h: 6,
    },
  ];
function shiraFinishBowls(e, t) {
  if (t < 2950 || t > 3420) return 0;
  let n = 0;
  for (let shiraFinishBowl of SHIRA_FINISH_BOWLS) {
    let i = (e - shirakumoCenter(t) - shiraFinishBowl.off) / shiraFinishBowl.rx,
      o = (t - shiraFinishBowl.z) / shiraFinishBowl.rz;
    DeterministicMath.abs(i) < 1 && DeterministicMath.abs(o) < 1 && (n += shiraFinishBowl.h * (1 - i * i) ** 2 * (1 - o * o) ** 2);
  }
  return n;
}
function windLipHeight(item, t, n) {
  if (n < item.z - item.run - item.arc * 1.5 || n > item.z + item.drop + item.arc * 1.5 || DeterministicMath.abs(t - item.offset) >= item.halfWidth) return 0;
  let r = windLipZ(item, t),
    i = clampShiraBase((n - r + item.run) / item.run, 0, 1);
  return item.rise * i * i * (1 - shiraBaseSmoothstep((n - r) / item.drop)) * windLipEdge(item, t);
}
function shiraWindLips(e, t) {
  let n = 0;
  for (let item of WIND_LIPS_BY_SECTION.get(DeterministicMath.floor(t / 200)) ?? NO_WIND_LIPS) n = DeterministicMath.max(n, windLipHeight(item, e, t));
  return n;
}
var TOWER_PAD = {
    across: 3.9,
    along: 4.4,
    depth: 1.44,
  },
  TOWER_PAD_SINK = 0.3,
  TOWER_PAD_LIFT = -0.25,
  TOWER_PAD_MARGIN = 1.4,
  TOWER_PAD_SLOPE = 1.1,
  TOWER_PAD_REACH = 24,
  _towerPads = null;
function towerPads() {
  return (_towerPads ??= SHIRA_TOWERS.map((shiraTower) => {
    let t = shiraCableLine(shiraTower),
      n = 1 / 0;
    for (let item of [-TOWER_PAD.across, 0, TOWER_PAD.across]) for (let i of [-TOWER_PAD.along, 0, TOWER_PAD.along]) n = DeterministicMath.min(n, shiraLineGround(t + item, shiraTower + i));
    let bottom = n - TOWER_PAD_SINK,
      i = bottom + TOWER_PAD.depth;
    return {
      x: t,
      z: shiraTower,
      bottom: bottom,
      top: i,
      level: i - TOWER_PAD_LIFT,
    };
  }));
}
function towerPadHeight(e, t, n) {
  let r = 0;
  for (let i of towerPads()) {
    let o = e - i.x,
      s = t - i.z;
    if (DeterministicMath.abs(o) > TOWER_PAD_REACH || DeterministicMath.abs(s) > TOWER_PAD_REACH) continue;
    let c = DeterministicMath.max(0, DeterministicMath.abs(o) - TOWER_PAD.across - TOWER_PAD_MARGIN),
      l = DeterministicMath.max(0, DeterministicMath.abs(s) - TOWER_PAD.along - TOWER_PAD_MARGIN),
      hypot = DeterministicMath.hypot(c, l),
      d = hypot < 1 ? (hypot * hypot) / 2 : hypot - 0.5,
      f = i.level - TOWER_PAD_SLOPE * d;
    r = DeterministicMath.max(r, f - (n ?? shiraLineGround(e, t)));
  }
  return r;
}
var shiraFeatureHeight = (e, t, n) => DeterministicMath.max(shiraDropsHeight(e, t, n), shiraWindLips(e, t), shiraCliffs(e, t, n), towerPadHeight(shirakumoCenter(t) + e, t, n));
function shiraSurfaceHeight(e, t) {
  return shiraLineGround(e, t) + shiraFeatureHeight(e - shirakumoCenter(t), t);
}
function shiraLineGround(e, t) {
  return shiraLineHeight(e - shirakumoCenter(t), t, shiraLineBlend(e, t));
}
function shiraLineBlend(e, t) {
  let n = e - shirakumoCenter(t),
    r = shiraBaseSmoothstep((t - 70) / 75),
    i = 1 - shiraBaseSmoothstep((t - 3090) / 80),
    o = shirakumoMountainShoulder(n, t),
    s = shiraGullyDepth(n, t),
    c = (DeterministicMath.sin(e * 0.044 + t * 0.033) * 0.28 + DeterministicMath.sin(e * 0.077 - t * 0.021) * 0.18) * shiraBaseSmoothstep((shiraLineDistance(n, t) - 2) / 12),
    l = shiraBowlHeight(n, t) + (s + c) * r * i + o * r + shiraFinishBowls(e, t);
  for (let item of [-24, SHIRA_TOP_STATION_Z]) {
    let r = shiraCableLine(item),
      i = 1 - shiraBaseSmoothstep((DeterministicMath.max(DeterministicMath.abs(e - r) / 68, DeterministicMath.abs(t - item) / 68) - 0.55) / 0.45);
    l += (shirakumoBaseHeight(item) - l) * i;
  }
  let u = 6 * (1 - shiraBaseSmoothstep(t / 20));
  return ((l += u * (1 - shiraBaseSmoothstep((DeterministicMath.abs(e - shiraCableLine(-24)) - 45) / 35))), l);
}
function shiraSmoothedHeight(e, t) {
  let n = shiraSurfaceHeight(e, t),
    r = 1 / DeterministicMath.hypot(1, 0.034),
    i = 0.034 * r;
  for (let item of [-24, SHIRA_TOP_STATION_Z]) {
    if (DeterministicMath.abs(t - item) > 20) continue;
    let s = e - shiraCableLine(item),
      c = t - item,
      l = s * r - c * i,
      u = s * i + c * r;
    DeterministicMath.abs(l + 5) <= 20.8 && DeterministicMath.abs(u) <= 18.8 && (n = DeterministicMath.max(n, shiraSurfaceHeight(shiraCableLine(item), item) + 0.22));
  }
  return n;
}
var powderDepth = (e, t) =>
    e < 0
      ? 0
      : (0.07 + (0.8 + 0.1 * shiraBaseSmoothstep((e - 1750) / 650)) * shiraBaseSmoothstep((e - 40) / 80)) *
        (t === void 0 ? 1 : 1 - 0.85 * shiraGroom(t - shirakumoCenter(e), e)),
  powderSink = (speed, t, powderLanding = 0, r) => {
    let i = powderDepth(t, r);
    return DeterministicMath.min(0.98, i * (0.9 - 0.16 * shiraBaseSmoothstep(speed / 36)) + 0.26 * powderLanding * DeterministicMath.min(1, i / 0.7));
  },
  SHIRAKUMO_JUMPS = [],
  SHIRAKUMO_RAILS = [],
  SHIRAKUMO_JIB_SECTIONS = [],
  SHIRAKUMO_JIB_PLATFORMS = [],
  SHIRAKUMO_ROLLERS = [],
  SHIRAKUMO_PARK_BANKS = [],
  SHIRAKUMO_SNOW_FORMS = [],
  shirakumoJibSectionCenter = (shirakumoJibSection, t) => shirakumoCenter(t),
  SHIRAKUMO_ZONES = [
    [0, `SHIRAKUMO SUMMIT`],
    [100, `WHITE ROOM`],
    [700, `WHITE SADDLES`],
    [1250, `SILVER RIDGE`],
    [1900, `SNOW GHOSTS`],
    [2400, `CEDAR PILLOWS`],
    [2950, `BASECAMP · FINISH AHEAD`],
    [3145, `SHIRAKUMO FINISH`],
  ],
  shiraCableLine = (item, t = 0) => -190 + item * 0.034 + t;
function shiraCabinPosition(liftClock, cabinIndex = 0) {
  let n = ((liftClock % (288 * 2)) + 288 * 2) % (288 * 2),
    r = n < 288,
    i = n % 288,
    a = clampShiraBase((i - 10) / 278, 0, 1),
    o = cabinIndex === 0 ? r : !r,
    s = cabinIndex === 0 ? (r ? 1 - a : a) : r ? a : 1 - a;
  return {
    up: o,
    z: -24 + s * (SHIRA_TOP_STATION_Z - -24),
    lane: cabinIndex === 0 ? -6 : 6,
    p: o ? 1 - s : 1 + s,
    stopped: i < 10,
  };
}
function shiraCabinLift(liftClock, cabinIndex = 0) {
  let n = shiraCabinPosition(liftClock, cabinIndex);
  if (!n.up) return 0;
  let r = ((liftClock % 288) + 288) % 288;
  return DeterministicMath.max(0, 10 - r) + (1 - n.p) * 278;
}
(buildShiraLines(
  shiraBowlHeight,
  SHIRA_TOWERS.map((shiraTower) => ({
    off: shiraCableLine(shiraTower) - shirakumoCenter(shiraTower),
    z: shiraTower,
    radius: 6,
  })),
),
  dropKnolls((e) => shiraOnLine(e.offset, e.z, e.rx + 14) || shiraOnLine(e.offset, e.z - e.rz, e.rx + 14) || shiraOnLine(e.offset, e.z + e.rz, e.rx + 14)),
  indexShiraSteeps((e, t) => shiraLineBlend(shirakumoCenter(t) + e, t)),
  dropKnolls((e) =>
    SHIRA_STEEPS.some(
      (shiraSteep) =>
        e.offset + e.rx + 4 > shiraSteep.reach.off0 &&
        e.offset - e.rx - 4 < shiraSteep.reach.off1 &&
        e.z + e.rz + 4 > shiraSteep.reach.z0 &&
        e.z - e.rz - 4 < shiraSteep.reach.z1,
    ),
  ),
  buildShiraDrops(
    (e, t) => shiraLineGround(shirakumoCenter(t) + e, t) - shiraGullyDepth(e, t),
    (offset, item) => !shiraOnLine(offset, item, 14) && DeterministicMath.abs(shirakumoCenter(item) + offset - shiraCableLine(item)) > 24,
  ),
  dropKnolls(
    (e) =>
      SHIRA_DROPS.some(
        (shiraDrop) =>
          e.offset + e.rx + 4 > shiraDrop.reach.off0 &&
          e.offset - e.rx - 4 < shiraDrop.reach.off1 &&
          e.z + e.rz + 4 > shiraDrop.reach.z0 &&
          e.z - e.rz - 4 < shiraDrop.reach.z1,
      ) || onDrop(e.offset, e.z),
  ),
  buildShiraPillows(
    (offset, item) =>
      !SHIRA_KNOLLS.some((shiraKnoll) => ((offset - shiraKnoll.offset) / (shiraKnoll.rx + 6)) ** 2 + ((item - shiraKnoll.z) / (shiraKnoll.rz + 6)) ** 2 < 1) &&
      DeterministicMath.abs(shirakumoCenter(item) + offset - shiraCableLine(item)) > 22 &&
      !shiraOnLine(offset, item, 22) &&
      !onDrop(offset, item) &&
      !SHIRA_DROPS.some((shiraDrop) => offset > shiraDrop.reach.off0 - 6 && offset < shiraDrop.reach.off1 + 6 && item > shiraDrop.reach.z0 - 6 && item < shiraDrop.reach.z1 + 6),
  ),
  buildShiraRollers(
    (e, t) => shiraLineGround(shirakumoCenter(t) + e, t),
    (offset, item) =>
      DeterministicMath.abs(offset) < 240 &&
      DeterministicMath.abs(shirakumoCenter(item) + offset - shiraCableLine(item)) > 26 &&
      !onDrop(offset, item) &&
      !onCliff(offset, item) &&
      !SHIRA_DROPS.some((shiraDrop) => offset > shiraDrop.reach.off0 - 4 && offset < shiraDrop.reach.off1 + 4 && item > shiraDrop.reach.z0 - 4 && item < shiraDrop.reach.z1 + 4) &&
      !SHIRA_STEEPS.some((shiraSteep) => offset > shiraSteep.reach.off0 - 4 && offset < shiraSteep.reach.off1 + 4 && item > shiraSteep.reach.z0 - 4 && item < shiraSteep.reach.z1 + 4) &&
      !SHIRA_KNOLLS.some((shiraKnoll) => ((offset - shiraKnoll.offset) / (shiraKnoll.rx + 6)) ** 2 + ((item - shiraKnoll.z) / (shiraKnoll.rz + 6)) ** 2 < 1) &&
      !SHIRA_PILLOWS.some((shiraPillow) => item > shiraPillow.z - shiraPillow.run - 10 && item < shiraPillow.z + 30 && DeterministicMath.abs(offset - shiraPillow.offset) < shiraPillow.halfWidth + 10),
  ),
  (WIND_LIPS_BY_SECTION = bySectionB(SHIRA_PILLOWS, (e) => [e.z - e.run - e.arc * 1.5, e.z + e.drop + e.arc * 1.5])),
  (_towerPads = null));
var shirakumoCourse = __export({
    AIR_ANGLE: () => SHIRAKUMO_AIR_ANGLE,
    AIR_GRAVITY: () => SHIRAKUMO_AIR_GRAVITY,
    AIR_RATE: () => SHIRAKUMO_AIR_RATE,
    AIR_REACH: () => 1,
    AIR_WINDOW: () => SHIRAKUMO_AIR_WINDOW,
    BRANCHES: () => SHIRAKUMO_BRANCHES,
    COURSE_LENGTH: () => SHIRAKUMO_COURSE_LENGTH,
    COURSE_WIDTH: () => 520,
    FINISH_HALF_WIDTH: () => 256,
    FINISH_Z: () => SHIRAKUMO_FINISH_Z,
    FLAT_SLAM: () => SHIRAKUMO_FLAT_SLAM,
    FLIP_RATE: () => SHIRAKUMO_FLIP_RATE,
    FORWARD_TUCK_SPEED: () => 18,
    FORWARD_TUCK_TIME: () => SHIRAKUMO_FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => SHIRAKUMO_FUNNEL_ANGLE,
    FUNNEL_PULL: () => SHIRAKUMO_FUNNEL_PULL,
    FUNNEL_REACH: () => SHIRAKUMO_FUNNEL_REACH,
    GRAB_SPIN_RATE: () => SHIRAKUMO_GRAB_SPIN_RATE,
    JIB_PLATFORMS: () => SHIRAKUMO_JIB_PLATFORMS,
    JIB_SECTIONS: () => SHIRAKUMO_JIB_SECTIONS,
    JUMPS: () => SHIRAKUMO_JUMPS,
    KICKER_BACK: () => SHIRAKUMO_KICKER_BACK,
    LIFT_DURATION: () => 278,
    LIFT_SPEED: () => SHIRAKUMO_LIFT_SPEED,
    LIFT_TOWER_SPACING: () => 800,
    PARK_BANKS: () => SHIRAKUMO_PARK_BANKS,
    PARK_ENTRY_Z: () => 40,
    POP_CATCH: () => SHIRAKUMO_POP_CATCH,
    POP_CLEAR: () => SHIRAKUMO_POP_CLEAR,
    POP_GAP: () => SHIRAKUMO_POP_GAP,
    POP_KICK: () => 24,
    POP_STEP: () => SHIRAKUMO_POP_STEP,
    POWDER_MAX_SPEED: () => 43,
    RAILS: () => SHIRAKUMO_RAILS,
    RAIL_LIP: () => SHIRAKUMO_RAIL_LIP,
    RAIL_SPIN_RATE: () => SHIRAKUMO_RAIL_SPIN_RATE,
    ROLLERS: () => SHIRAKUMO_ROLLERS,
    SNOW_FORMS: () => SHIRAKUMO_SNOW_FORMS,
    SPIN_RATE: () => SHIRAKUMO_SPIN_RATE,
    SPIN_TURN_RATE: () => SHIRAKUMO_SPIN_TURN_RATE,
    SkiSimulation: () => ShirakumoSimulation,
    UP_RUN: () => 3,
    UP_START: () => SHIRAKUMO_UP_START,
    ZONES: () => SHIRAKUMO_ZONES,
    baseHeight: () => shirakumoBaseHeight,
    branchOffset: () => shirakumoBranchOffset,
    cabinTravel: () => shirakumoCabinTravel,
    center: () => shirakumoCenter,
    clamp: () => shirakumoClamp,
    climbsOut: () => shirakumoClimbsOut,
    courseTangent: () => shirakumoCourseTangent,
    damp: () => shirakumoDamp,
    groundHeight: () => shirakumoGroundHeight,
    groundLaunch: () => shirakumoGroundLaunch,
    groundPop: () => shirakumoGroundPop,
    jibGrooming: () => shirakumoJibGrooming,
    jibLips: () => shirakumoJibLips,
    jibSectionCenter: () => shirakumoJibSectionCenter,
    jibTerraces: () => shirakumoJibTerraces,
    jumpCenter: () => shirakumoJumpCenter,
    jumpStyle: () => shirakumoJumpStyle,
    lerp: () => shirakumoLerp,
    liftX: () => shirakumoLiftX,
    lineDistance: () => shirakumoLineDistance,
    mountainHeight: () => shirakumoMountainHeight,
    mountainShoulder: () => shirakumoMountainShoulder,
    parkBanks: () => shirakumoParkBanks,
    parkGrooming: () => shirakumoParkGrooming,
    popLine: () => shirakumoPopLine,
    railCrest: () => shirakumoRailCrest,
    railFrame: () => shirakumoRailFrame,
    railHeading: () => shirakumoRailHeading,
    railLipRun: () => shirakumoRailLipRun,
    railPoint: () => shirakumoRailPoint,
    railPopGap: () => shirakumoRailPopGap,
    railTop: () => shirakumoRailTop,
    rampHeight: () => shirakumoRampHeight,
    rampLaunch: () => shirakumoRampLaunch,
    riderSurface: () => shirakumoRiderSurface,
    sculptedSnow: () => shirakumoSculptedSnow,
    snowGrade: () => shirakumoSnowGrade,
    snowSurface: () => shirakumoSnowSurface,
    terrainHeight: () => shirakumoTerrainHeight,
    zoneAt: () => shirakumoZoneAt,
  }),
  shirakumoClamp = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  shirakumoLerp = (e, t, n) => e + (t - e) * n,
  shirakumoDamp = (e, t, n, r) => shirakumoLerp(e, t, 1 - DeterministicMath.exp(-n * r)),
  shirakumoLandingEase = (e) => {
    let t = shirakumoClamp(e, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  },
  shirakumoTableEase = (e) => {
    let t = shirakumoClamp(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  shirakumoJumpStyle = (e) => (e.kick === `high` ? `HIGH KICK` : e.kind === `step-up` ? `STEP UP` : e.kind === `hip` ? `HIP` : `FLOW`),
  _shirakumoJumpCenterMap = new Map();
function shirakumoJumpCenter(shirakumoJump, t) {
  let get = _shirakumoJumpCenterMap.get(shirakumoJump);
  (!get || !Object.is(get.z, shirakumoJump.z)) &&
    _shirakumoJumpCenterMap.set(
      shirakumoJump,
      (get = {
        z: shirakumoJump.z,
        x: shirakumoCenter(shirakumoJump.z),
        tangent: shirakumoCourseTangent(shirakumoJump.z),
      }),
    );
  let r = DeterministicMath.max(0, t - shirakumoJump.z),
    i = get.x + get.tangent * r;
  return shirakumoLerp(shirakumoCenter(t), i, shirakumoTableEase(r / shirakumoJump.table)) + shirakumoJump.offset + shirakumoJump.transfer * shirakumoClamp(r / 65, 0, 1);
}
function shirakumoRampLaunch(shirakumoJump, speed, charge, travelHeading = 0) {
  let i = DeterministicMath.atan(DeterministicMath.tan((shirakumoJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.max(0.2, DeterministicMath.cos(travelHeading))),
    o = 1.2 + shirakumoClamp(charge, 0, 1) * 2.2;
  return {
    horizontal: speed * DeterministicMath.cos(i) - o * DeterministicMath.sin(i),
    vertical: speed * DeterministicMath.sin(i) + o * DeterministicMath.cos(i),
  };
}
var MAX_LAUNCH_SLOPE = DeterministicMath.tan((12 * DeterministicMath.PI) / 180);
function onPillow(e, t) {
  let n = e - shirakumoCenter(t);
  for (let shiraPillow of SHIRA_PILLOWS) {
    if (DeterministicMath.abs(n - shiraPillow.offset) >= shiraPillow.halfWidth * 0.6) continue;
    let r = windLipZ(shiraPillow, n);
    if (t >= r - shiraPillow.run && t <= r) return !0;
  }
  return SHIRAKUMO_JUMPS.some((shirakumoJump) => t >= shirakumoJump.z - shirakumoJump.run && t <= shirakumoJump.z && DeterministicMath.abs(e - shirakumoJumpCenter(shirakumoJump, t)) < shirakumoJump.width / 2);
}
function limitLaunch(e, t, n, r) {
  return n > r * MAX_LAUNCH_SLOPE && !onPillow(e, t) ? r * MAX_LAUNCH_SLOPE : n;
}
function shirakumoGroundLaunch(e, t, velocityX, velocityZ, i) {
  let { slope, crossSlope } = shirakumoRiderSurface(e, t, 0),
    c =
      (SHIRAKUMO_JUMPS.some((shirakumoJump) => t >= shirakumoJump.z - shirakumoJump.run && t <= shirakumoJump.z && DeterministicMath.abs(e - shirakumoJumpCenter(shirakumoJump, t)) < shirakumoJump.width / 2)
        ? 1.2 + shirakumoClamp(i, 0, 1) * 2.2
        : 3.6 + shirakumoClamp(i, 0, 1) * 2.6) / DeterministicMath.hypot(crossSlope, 1, slope);
  return {
    velocityX: velocityX - crossSlope * c,
    velocityZ: velocityZ - slope * c,
    vertical: limitLaunch(e, t, crossSlope * velocityX + slope * velocityZ, DeterministicMath.hypot(velocityX, velocityZ)) + c,
  };
}
var shirakumoGroundPop = (e, t, velocityX, velocityZ, i) => shirakumoGroundLaunch(e, t, velocityX, velocityZ, i).vertical;
function shirakumoKickerSideHeight(shirakumoJump, t, n) {
  let r = shirakumoJumpCenter(shirakumoJump, n),
    i = DeterministicMath.max(0.6, shirakumoJump.width / 2 - 0.05),
    o = DeterministicMath.max(r - i, DeterministicMath.min(r + i - 1, t - 0.5));
  return shirakumoTerrainHeight(o + 1, n) - shirakumoTerrainHeight(o, n);
}
function shirakumoSnowGrade(e, t, travelHeading) {
  for (let shirakumoJump of SHIRAKUMO_JUMPS)
    if (t <= shirakumoJump.z && t >= shirakumoJump.z - shirakumoJump.lipLength + 0.5 && DeterministicMath.abs(e - shirakumoJumpCenter(shirakumoJump, t)) < shirakumoJump.width / 2)
      return shirakumoKickerSideHeight(shirakumoJump, e, t) * DeterministicMath.sin(travelHeading) + DeterministicMath.tan((shirakumoJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.cos(travelHeading);
  let r = DeterministicMath.sin(travelHeading) * 0.5,
    i = DeterministicMath.cos(travelHeading) * 0.5;
  return shirakumoTerrainHeight(e + r, t + i) - shirakumoTerrainHeight(e - r, t - i);
}
function shirakumoRiderSurface(e, t, heading, r = !1) {
  let i = shirakumoTerrainHeight(e + 0.5, t) - shirakumoTerrainHeight(e - 0.5, t),
    o = shirakumoTerrainHeight(e, t + 0.5) - shirakumoTerrainHeight(e, t - 0.5),
    lip = 0;
  for (let shirakumoJump of SHIRAKUMO_JUMPS)
    if (t <= shirakumoJump.z && t > shirakumoJump.z - shirakumoJump.lipLength - 3 && DeterministicMath.abs(e - shirakumoJumpCenter(shirakumoJump, t)) < shirakumoJump.width / 2) {
      ((lip = shirakumoTableEase((t - shirakumoJump.z + shirakumoJump.lipLength + 3) / 3)),
        (i = shirakumoKickerSideHeight(shirakumoJump, e, t)),
        t >= shirakumoJump.z - shirakumoJump.lipLength + 0.5 && (o = DeterministicMath.tan((shirakumoJump.lipAngle * DeterministicMath.PI) / 180)));
      break;
    }
  if (r)
    for (let shirakumoRail of SHIRAKUMO_RAILS) {
      let r = shirakumoRailFrame(shirakumoRail, e, t);
      if (r.t >= 0 && r.t <= 1 && DeterministicMath.abs(r.side) < 0.8) {
        let e = DeterministicMath.max(0, r.t - 0.01),
          t = DeterministicMath.min(1, r.t + 0.01),
          s = shirakumoRailHeading(shirakumoRail),
          c = (shirakumoRailTop(shirakumoRail, t) - shirakumoRailTop(shirakumoRail, e)) / ((t - e) * shirakumoRail.length);
        ((i = DeterministicMath.sin(s) * c), (o = DeterministicMath.cos(s) * c));
        break;
      }
    }
  return {
    slope: i * DeterministicMath.sin(heading) + o * DeterministicMath.cos(heading),
    crossSlope: i * DeterministicMath.cos(heading) - o * DeterministicMath.sin(heading),
    lip: lip,
  };
}
var _shirakumoRailFrameOfWeakMap = new WeakMap();
function shirakumoRailFrameOf(shirakumoRail) {
  let get = _shirakumoRailFrameOfWeakMap.get(shirakumoRail);
  if (!get) {
    let n = DeterministicMath.atan(shirakumoCourseTangent(shirakumoRail.z)) + (shirakumoRail.angle * DeterministicMath.PI) / 180;
    ((get = {
      h: n,
      sin: DeterministicMath.sin(n),
      cos: DeterministicMath.cos(n),
      c: shirakumoCenter(shirakumoRail.z),
    }),
      _shirakumoRailFrameOfWeakMap.set(shirakumoRail, get));
  }
  return get;
}
var shirakumoRailHeading = (shirakumoRail) => shirakumoRailFrameOf(shirakumoRail).h;
function shirakumoRailPoint(shirakumoRail, t) {
  let shirakumoRailFrame = shirakumoRailFrameOf(shirakumoRail);
  return {
    x: shirakumoRailFrame.c + shirakumoRail.offset + shirakumoRailFrame.sin * shirakumoRail.length * t,
    z: shirakumoRail.z + shirakumoRailFrame.cos * shirakumoRail.length * t,
  };
}
function shirakumoRailFrame(shirakumoRail, t, n) {
  let shirakumoRailFrame = shirakumoRailFrameOf(shirakumoRail),
    i = t - shirakumoRailFrame.c - shirakumoRail.offset,
    a = n - shirakumoRail.z;
  return {
    t: (i * shirakumoRailFrame.sin + a * shirakumoRailFrame.cos) / shirakumoRail.length,
    side: i * shirakumoRailFrame.cos - a * shirakumoRailFrame.sin,
  };
}
var SHIRAKUMO_RAIL_PROFILES = {
    flat: () => 0,
    kink: (e) => (e < 0.3 ? 0.65 * shirakumoTableEase(e / 0.3) : e < 0.62 ? 0.65 : 0.65 * (1 - shirakumoTableEase((e - 0.62) / 0.38))),
    down: (e) => 0.35 - 0.6 * e,
    "down-flat-down": (e) => (e < 0.28 ? 0.36 * (1 - shirakumoTableEase(e / 0.28)) : e < 0.64 ? 0 : -0.25 * shirakumoTableEase((e - 0.64) / 0.36)),
    rainbow: (e) => 1.5 * DeterministicMath.sin(DeterministicMath.PI * e),
    cannon: (e) => 1.9 * DeterministicMath.pow(shirakumoTableEase((e - 0.55) / 0.45), 1.3),
  },
  SHIRAKUMO_UP_START = 0.5,
  shirakumoClimbsOut = (shirakumoRail) => shirakumoRail.entry === `ride` && shirakumoRail.profile !== `rainbow`,
  shirakumoRailClimb = (shirakumoRail, i) => (shirakumoClimbsOut(shirakumoRail) ? -SHIRAKUMO_UP_START * (1 - shirakumoTableEase((i * shirakumoRail.length) / 3)) : 0);
function shirakumoRailTop(shirakumoRail, t) {
  let n = shirakumoRailPoint(shirakumoRail, 0),
    r = shirakumoRailPoint(shirakumoRail, 1),
    i = shirakumoClamp(t, 0, 1);
  return shirakumoLerp(shirakumoGroundHeight(n.x, n.z), shirakumoGroundHeight(r.x, r.z), i) + shirakumoRail.height + SHIRAKUMO_RAIL_PROFILES[shirakumoRail.profile](i) + shirakumoRailClimb(shirakumoRail, i);
}
var SHIRAKUMO_RAIL_LIP = 8.5,
  shirakumoRailLipRun = (shirakumoRail) => shirakumoRail.entryRun ?? 8.5,
  SHIRAKUMO_POP_GAP = 2.5,
  SHIRAKUMO_POP_STEP = 0.8,
  SHIRAKUMO_POP_CLEAR = 0.35,
  SHIRAKUMO_POP_CATCH = 0.45,
  shirakumoRailPopGap = (shirakumoRail) => shirakumoRail.entryGap ?? 2.5,
  shirakumoPopLine = (shirakumoRail) => shirakumoRailTop(shirakumoRail, 0) - ((shirakumoRailTop(shirakumoRail, 0.1) - shirakumoRailTop(shirakumoRail, 0)) / (0.1 * shirakumoRail.length)) * shirakumoRailPopGap(shirakumoRail),
  SHIRAKUMO_AIR_GRAVITY = 17.5,
  shirakumoRailCrest = (shirakumoRail) => (shirakumoRail.entry === `pop` ? -shirakumoRailPopGap(shirakumoRail) : 0),
  _shirakumoRailPopFrameWeakMap = new WeakMap();
function shirakumoRailPopFrame(shirakumoRail) {
  let get = _shirakumoRailPopFrameWeakMap.get(shirakumoRail);
  if (!get) {
    let n = shirakumoRailPopGap(shirakumoRail),
      r = shirakumoRailPoint(shirakumoRail, -n / shirakumoRail.length),
      i = shirakumoRail.entryHeight ?? shirakumoPopLine(shirakumoRail) - (shirakumoRail.popStep ?? 0.8) - shirakumoGroundHeight(r.x, r.z),
      o = shirakumoRailHeading(shirakumoRail),
      s = DeterministicMath.sin(o) * 0.5,
      c = DeterministicMath.cos(o) * 0.5,
      l = shirakumoRail.popLaunch === `ballistic` ? shirakumoGroundHeight(r.x + s, r.z + c) - shirakumoGroundHeight(r.x - s, r.z - c) : 0;
    ((get = {
      height: i,
      power: ((DeterministicMath.tan(((shirakumoRail.popAngle ?? 24) * DeterministicMath.PI) / 180) - l) * (shirakumoRailLipRun(shirakumoRail) - n)) / i,
    }),
      _shirakumoRailPopFrameWeakMap.set(shirakumoRail, get));
  }
  return get;
}
function shirakumoJibLips(e, t) {
  let n = 0;
  for (let shirakumoRail of SHIRAKUMO_RAILS) {
    let i = shirakumoRailFrame(shirakumoRail, e, t),
      o = i.t * shirakumoRail.length;
    if (shirakumoRail.entry === `transfer` && o < 0) continue;
    let s = shirakumoRailLipRun(shirakumoRail);
    if (o < -s || o > shirakumoRail.length + 14 || DeterministicMath.abs(i.side) > 4.2) continue;
    let c = shirakumoRail.height + SHIRAKUMO_RAIL_PROFILES[shirakumoRail.profile](0) + shirakumoRailClimb(shirakumoRail, 0),
      l = shirakumoTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6),
      u;
    if (shirakumoRail.entry === `pop`) {
      let n = shirakumoRailPopFrame(shirakumoRail),
        i = shirakumoRailPopGap(shirakumoRail);
      if (shirakumoRail.popLaunch === `manual` && o <= -i) {
        let c = shirakumoRailPoint(shirakumoRail, -i / shirakumoRail.length),
          l = shirakumoGroundHeight(c.x, c.z) + n.height;
        u = DeterministicMath.max(0, l - shirakumoGroundHeight(e, t)) * shirakumoTableEase((o + s) / (s - i - 1.5));
      } else if (shirakumoRail.popLaunch === `ballistic` && o <= -i) {
        let e = (o + s) / (s - i);
        u = n.height * (shirakumoTableEase(e) + (e * e * e - e * e) * n.power);
      } else u = o <= -i ? n.height * DeterministicMath.pow((o + s) / (s - i), n.power) : n.height * (1 - shirakumoTableEase((o + i) / 1.4));
    } else u = shirakumoRail.entry === `transfer` ? 0 : c * (o <= 0 ? shirakumoTableEase(1 + o / s) : 1 - shirakumoTableEase(o / 3));
    let d = o - shirakumoRail.length,
      f =
        (shirakumoRail.exitLanding === !1 ? 0 : 1) *
        shirakumoTableEase((d + 0.5) / 3) *
        (1 - shirakumoTableEase((d - 2) / 12)) *
        DeterministicMath.min(0.42, DeterministicMath.max(0, shirakumoRail.height + SHIRAKUMO_RAIL_PROFILES[shirakumoRail.profile](1) - 0.3)),
      p =
        shirakumoTableEase((o - 2) / 5) *
        (1 - shirakumoTableEase((o - shirakumoRail.length + (shirakumoRail.exitLanding === !1 ? 5 : 3)) / 5)) *
        DeterministicMath.exp(-DeterministicMath.pow((DeterministicMath.abs(i.side) - 2.6) / 0.9, 2)) *
        0.22;
    n = DeterministicMath.max(n, (u + f) * l + p);
  }
  return n;
}
function shirakumoJibGrooming(e, t) {
  let n = 0;
  for (let shirakumoJibSection of SHIRAKUMO_JIB_SECTIONS) {
    let i = shirakumoTableEase((t - shirakumoJibSection.start + 16) / 14) * (1 - shirakumoTableEase((t - shirakumoJibSection.end - 4) / 16));
    n = DeterministicMath.max(n, i * (1 - shirakumoTableEase((DeterministicMath.abs(e - shirakumoJibSectionCenter(shirakumoJibSection, t)) - shirakumoJibSection.halfWidth) / 10)));
  }
  return n;
}
var shirakumoBlendMound = (e, t) => {
    let n = DeterministicMath.min(0.8, e, t);
    return DeterministicMath.max(e, t) + (n > 0 ? DeterministicMath.pow(DeterministicMath.max(0, 1 - DeterministicMath.abs(e - t) / n), 2) * n * 0.25 : 0);
  },
  SHIRAKUMO_KICKER_BACK = 0.65,
  _shirakumoMoundHeightWeakMap = new WeakMap();
function shirakumoMoundHeight(shirakumoJump, t, n) {
  let r = n - shirakumoJump.z,
    mound = shirakumoJump.mound;
  if (r < -shirakumoJump.run) return 0;
  let get = _shirakumoMoundHeightWeakMap.get(shirakumoJump);
  if (!get) {
    let t = shirakumoJump.z - shirakumoJump.run;
    ((get = kickerShape(shirakumoJump.run, shirakumoJump.lipLength, shirakumoJump.lipAngle, shirakumoBaseHeight(t + 0.5) - shirakumoBaseHeight(t - 0.5))), _shirakumoMoundHeightWeakMap.set(shirakumoJump, get));
  }
  let s, c;
  if (r <= 0) ((s = DeterministicMath.max(0, shirakumoBaseHeight(shirakumoJump.z - shirakumoJump.run) + get.at(r + shirakumoJump.run) - shirakumoBaseHeight(n))), (c = (s * mound.height) / shirakumoJump.height));
  else {
    let t = shirakumoClamp((r - shirakumoJump.table) / shirakumoJump.landing, 0, 1),
      a = t * t * t * (35 + t * (-105 + t * (126 + t * (-70 + 15 * t)))),
      o = shirakumoLerp(shirakumoLandingEase(t), a, mound.landingBias ?? 0);
    ((c = (mound.height + (mound.levelLanding ? shirakumoBaseHeight(shirakumoJump.z) - shirakumoBaseHeight(n) : 0)) * (1 - o)),
      (s = c + (shirakumoJump.height - mound.height) * (1 - shirakumoTableEase(r / SHIRAKUMO_KICKER_BACK))));
  }
  let l = DeterministicMath.abs(t - shirakumoJumpCenter(shirakumoJump, n)),
    u = shirakumoJump.width / 2,
    d = 1 - shirakumoClamp((l - u) / 0.55, 0, 1),
    f = 1 - shirakumoClamp((l - u - (mound.shoulder ?? 3)) / (mound.wall ?? 4), 0, 1);
  return (c + (s - c) * d) * f;
}
function shirakumoRampHeight(e, t) {
  let n = 0;
  for (let shirakumoJump of SHIRAKUMO_JUMPS) {
    let i = t - shirakumoJump.z,
      o = shirakumoJump.approach ?? (shirakumoJump.main ? 64 : 42);
    if (i < -shirakumoJump.run - o || i > shirakumoJump.table + shirakumoJump.landing) continue;
    if (shirakumoJump.mound) {
      n = shirakumoBlendMound(n, shirakumoMoundHeight(shirakumoJump, e, t));
      continue;
    }
    let s = DeterministicMath.abs(e - shirakumoJumpCenter(shirakumoJump, t)),
      c = i > 0 ? (shirakumoJump.kick === `high` ? 13 : 8) * shirakumoTableEase(i / shirakumoJump.table) : 0,
      l = shirakumoJump.foundation ?? (shirakumoJump.main ? 2 : 0.9),
      u = shirakumoLerp(9, 2.4, shirakumoTableEase((i + shirakumoJump.run) / (shirakumoJump.run * 0.7))),
      d = shirakumoTableEase((shirakumoJump.width / 2 + c + (i > 0.65 ? 9 : u) - s) / (i > 0.65 ? 9 : u)),
      f = l * shirakumoTableEase((i + shirakumoJump.run + o) / o) * (1 - shirakumoTableEase((i - 2) / (shirakumoJump.table * 0.55))) * shirakumoTableEase((shirakumoJump.width / 2 + 12 - s) / 7);
    if (i < -shirakumoJump.run) n = shirakumoBlendMound(n, f);
    else if (i <= 0) {
      let e = shirakumoJump.z - shirakumoJump.lipLength,
        tan = DeterministicMath.tan((shirakumoJump.lipAngle * DeterministicMath.PI) / 180),
        s = shirakumoJump.height - tan * shirakumoJump.lipLength + shirakumoBaseHeight(shirakumoJump.z) - shirakumoBaseHeight(e),
        c = ((tan - (shirakumoBaseHeight(e + 0.5) - shirakumoBaseHeight(e - 0.5))) * (shirakumoJump.run - shirakumoJump.lipLength)) / (s - l),
        u =
          i >= -shirakumoJump.lipLength
            ? shirakumoJump.height + tan * i + shirakumoBaseHeight(shirakumoJump.z) - shirakumoBaseHeight(t)
            : l + DeterministicMath.pow((i + shirakumoJump.run) / (shirakumoJump.run - shirakumoJump.lipLength), DeterministicMath.max(1.5, c)) * (s - l);
      ((f = DeterministicMath.max(f, u * d)), (n = shirakumoBlendMound(n, f)));
    } else {
      let e = shirakumoTableEase(i / shirakumoJump.table),
        t = 1 - shirakumoLandingEase((i - shirakumoJump.table) / shirakumoJump.landing),
        o = shirakumoBaseHeight(shirakumoJump.z) + shirakumoJump.height + shirakumoJump.landingRise - shirakumoBaseHeight(shirakumoJump.z + shirakumoJump.table),
        s = e * t * o,
        c = shirakumoJump.height * (1 - shirakumoTableEase(i / SHIRAKUMO_KICKER_BACK)),
        l = DeterministicMath.max(0, 1 - DeterministicMath.abs(c - s) / 0.8);
      n = shirakumoBlendMound(n, DeterministicMath.max(f, (DeterministicMath.max(c, s) + l * l * 0.2) * d));
    }
  }
  return n;
}
function shirakumoSculptedSnow(e, t) {
  let n = e - shirakumoCenter(t),
    r = 0;
  for (let shirakumoSnowForm of SHIRAKUMO_SNOW_FORMS) {
    let i = (t - shirakumoSnowForm.z) / shirakumoSnowForm.radiusZ;
    if (DeterministicMath.abs(i) > 2.8) continue;
    let o = (n - shirakumoSnowForm.offset) / shirakumoSnowForm.radiusX;
    r += shirakumoSnowForm.height * DeterministicMath.exp(-o * o * 1.5 - i * i * 1.8);
  }
  return r;
}
function shirakumoJibTerraces(e, t) {
  let n = 0;
  for (let shirakumoJibPlatform of SHIRAKUMO_JIB_PLATFORMS) {
    let i = DeterministicMath.abs(e - shirakumoCenter(t) - shirakumoJibPlatform.offset);
    if (i > shirakumoJibPlatform.halfWidth + shirakumoJibPlatform.cut || t < shirakumoJibPlatform.start - shirakumoJibPlatform.approach || t > shirakumoJibPlatform.end + shirakumoJibPlatform.exit) continue;
    let o = shirakumoTableEase((t - shirakumoJibPlatform.start + shirakumoJibPlatform.approach) / shirakumoJibPlatform.approach) * (1 - shirakumoTableEase((t - shirakumoJibPlatform.end) / shirakumoJibPlatform.exit)),
      s =
        (shirakumoJibPlatform.height +
          (shirakumoJibPlatform.level === void 0 ? 0 : shirakumoBaseHeight(shirakumoJibPlatform.level) - shirakumoBaseHeight(t)) +
          (shirakumoJibPlatform.stepRise ?? 0) * shirakumoTableEase((t - shirakumoJibPlatform.start - 13) / 20) -
          (shirakumoJibPlatform.descent ? shirakumoJibPlatform.descent.drop * shirakumoClamp((t - shirakumoJibPlatform.descent.start) / (shirakumoJibPlatform.descent.end - shirakumoJibPlatform.descent.start), 0, 1) : 0)) *
        o;
    if (shirakumoJibPlatform.downhillApproach && t < shirakumoJibPlatform.start) {
      let e = shirakumoJibPlatform.start - shirakumoJibPlatform.approach,
        n = shirakumoClamp((t - e) / shirakumoJibPlatform.approach, 0, 1),
        i = shirakumoBaseHeight(e),
        o = shirakumoBaseHeight(shirakumoJibPlatform.level ?? shirakumoJibPlatform.start) + shirakumoJibPlatform.height,
        c = DeterministicMath.min(0, (o - i) / shirakumoJibPlatform.approach),
        l = shirakumoClamp(shirakumoBaseHeight(e + 0.5) - shirakumoBaseHeight(e - 0.5), c * 3, 0),
        u = shirakumoJibPlatform.level === void 0 ? shirakumoClamp(shirakumoBaseHeight(shirakumoJibPlatform.start + 0.5) - shirakumoBaseHeight(shirakumoJibPlatform.start - 0.5), c * 3, 0) : 0,
        d = n * n,
        f = d * n,
        p =
          (2 * f - 3 * d + 1) * i + (f - 2 * d + n) * shirakumoJibPlatform.approach * l + (-2 * f + 3 * d) * o + (f - d) * shirakumoJibPlatform.approach * u;
      s = DeterministicMath.max(0, p - shirakumoBaseHeight(t));
    }
    n = DeterministicMath.max(n, s * (1 - shirakumoClamp((i - shirakumoJibPlatform.halfWidth) / shirakumoJibPlatform.cut, 0, 1)));
  }
  for (let shirakumoJibSection of SHIRAKUMO_JIB_SECTIONS) {
    if (shirakumoJibSection.branch === void 0 || t < shirakumoJibSection.start - 50 || t > shirakumoJibSection.end + 16) continue;
    let i = 1 - shirakumoTableEase((DeterministicMath.abs(e - shirakumoJibSectionCenter(shirakumoJibSection, t)) - shirakumoJibSection.halfWidth - 2) / 7);
    if (!i) continue;
    let o = shirakumoTableEase((t - shirakumoJibSection.start + 50) / 34) * (1 - shirakumoTableEase((t - shirakumoJibSection.end + 4) / 20)),
      s = shirakumoBaseHeight(shirakumoJibSection.start - 16) + 1.2 - (t - shirakumoJibSection.start + 16) * 0.075;
    n = DeterministicMath.max(n, shirakumoClamp(s - shirakumoBaseHeight(t), 0, 3.5) * o * i);
  }
  return n;
}
function shirakumoParkBanks(e, t) {
  let n = 0;
  for (let shirakumoParkBank of SHIRAKUMO_PARK_BANKS) {
    let i = DeterministicMath.abs(t - shirakumoParkBank.z) / shirakumoParkBank.radiusZ;
    if (i >= 1) continue;
    let o = DeterministicMath.abs(e - shirakumoCenter(t) - shirakumoParkBank.offset) / shirakumoParkBank.radiusX;
    o < 1 && (n = DeterministicMath.max(n, shirakumoParkBank.height * (1 - shirakumoTableEase(i)) * (1 - shirakumoTableEase(o))));
  }
  return n;
}
function shirakumoParkGrooming(e, t) {
  let n = 0;
  for (let shirakumoJump of SHIRAKUMO_JUMPS) {
    let i = t - shirakumoJump.z,
      o = shirakumoJump.mound ? 20 : 12;
    if (i < -shirakumoJump.run - o || i > shirakumoJump.table + shirakumoJump.landing + 15) continue;
    let s = DeterministicMath.abs(e - shirakumoJumpCenter(shirakumoJump, t)),
      c = i > 0 ? (shirakumoJump.kick === `high` ? 13 : 8) * shirakumoTableEase(i / shirakumoJump.table) : 0;
    n = DeterministicMath.max(
      n,
      shirakumoTableEase((i + shirakumoJump.run + o) / 16) * (1 - shirakumoTableEase((i - shirakumoJump.table - shirakumoJump.landing + 8) / 23)) * (1 - shirakumoTableEase((s - shirakumoJump.width / 2 - c - 2) / 12)),
    );
  }
  return DeterministicMath.max(n, shirakumoJibGrooming(e, t));
}
function shirakumoGroundHeight(e, t) {
  return shiraSurfaceHeight(e, t);
}
function shirakumoTerrainHeight(e, t) {
  return shiraSmoothedHeight(e, t);
}
function shirakumoSnowSurface(e, t) {
  return shiraSurfaceHeight(e, t);
}
function shirakumoMountainHeight(e, t) {
  return shiraSurfaceHeight(e, t);
}
var shirakumoLiftX = shiraCableLine,
  shirakumoCabinTravel = shiraCabinPosition;
function shirakumoZoneAt(e) {
  let t = SHIRAKUMO_ZONES[0][1];
  for (let [shirakumoZone, r] of SHIRAKUMO_ZONES) e >= shirakumoZone && (t = r);
  return t;
}
var SHIRAKUMO_FLAT_SLAM = 1 / 0,
  SHIRAKUMO_SPIN_RATE = 6.3,
  SHIRAKUMO_RAIL_SPIN_RATE = 4.2,
  SHIRAKUMO_FLIP_RATE = SHIRAKUMO_SPIN_RATE,
  SHIRAKUMO_SPIN_TURN_RATE = SHIRAKUMO_SPIN_RATE * 1.08,
  SHIRAKUMO_GRAB_SPIN_RATE = SHIRAKUMO_SPIN_TURN_RATE * 1.4,
  SHIRA_SPIN_DAMPING = 6.5,
  shirakumoDampSpin = (e, t, n, r, i = 28) => shirakumoDamp(e, t, t ? (r ? i : 10) : SHIRA_SPIN_DAMPING, n),
  SHIRAKUMO_FORWARD_TUCK_TIME = 1.25,
  SHIRAKUMO_FUNNEL_REACH = 1.5,
  SHIRAKUMO_FUNNEL_ANGLE = (25 * DeterministicMath.PI) / 180,
  SHIRAKUMO_FUNNEL_PULL = 1 / 12,
  SHIRAKUMO_AIR_ANGLE = (35 * DeterministicMath.PI) / 180,
  SHIRAKUMO_AIR_RATE = 0.7,
  SHIRAKUMO_AIR_WINDOW = 0.45,
  shirakumoHeadingDelta = (travelHeading, t) => DeterministicMath.atan2(DeterministicMath.sin(travelHeading - t), DeterministicMath.cos(travelHeading - t)),
  ShirakumoSimulation = class e {
    constructor() {
      ((this.equipmentDetached = !1),
        (this.collisions = null),
        (this.collisionStart = new Vector3()),
        (this.collisionEnd = new Vector3()),
        (this.collisionVelocity = new Vector3()),
        (this.collisionOffsets = [new Vector3(0, 0.28, 0), new Vector3(0, 0.85, 0), new Vector3(0, 1.47, 0)]),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.switchStance = !1),
        (this.x = shirakumoCenter(90)),
        (this.z = 90),
        (this.y = shirakumoTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.carveTransfer = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.airTime = 0),
        (this.maxAir = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.grabLedger = new GrabLedger()),
        (this.scoreFactors = null),
        (this.lastScoreFactors = null),
        (this.spin = 0),
        (this.flip = 0),
        (this.grabTime = 0),
        (this.trickScore = 0),
        (this.score = 0),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.butter = new Butter()),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.trick = ``),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.elapsed = 0),
        (this.liftTime = 0),
        (this.liftClock = 0),
        (this.runs = 0),
        (this.crashes = 0),
        (this.cabinIndex = 0),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.previousSteer = 0),
        (this.corkSet = !1),
        (this.railPitchHeld = 0),
        (this.rollVelocity = 0),
        (this.airRotation = new AirRotation()),
        (this.airOrientation = this.airRotation.orientation),
        (this.landingAssist = new YawAssistB()),
        (this.airLevel = new LevelAssistB()),
        (this.groundTarget = new Quaternion()),
        (this.landingUp = new Vector3()),
        (this.landingNormal = new Vector3()),
        (this.stanceTurn = new Quaternion()),
        (this.landingSettling = !1),
        (this.ragdoll = new Ragdoll(shirakumoTerrainHeight, _shirakumoSimulationData.snowWalls)),
        (this.crashDuration = 0),
        (this.crashSeverity = 0),
        (this.recovery = 0),
        (this.landingSpin = 0),
        (this.landingFlip = 0),
        (this.powderLanding = 0),
        (this.powderLandingAge = 1 / 0),
        (this.powderLandingImpact = 0),
        (this.crashTime = 0),
        (this.landing = 0),
        (this.landingImpact = 0),
        (this.landingBoost = 0),
        (this.crouch = 0),
        (this.grind = !1),
        (this.jumpHeld = !1),
        (this.charge = 0),
        (this.topSpeed = 0),
        (this.skid = 0),
        (this.skidSide = 1),
        (this.polePhase = 0),
        (this.poling = 0),
        (this.takeoffKick = 0),
        (this.jumpDistance = 0),
        (this.lastJumpDistance = 0),
        (this.recoveryPushTime = 0),
        (this.event = ``),
        (this.rail = null),
        (this.railT = 0),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.chain = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.airRepeatKey = ``),
        (this.chainRepeatKeys = []),
        (this.trickTally = new Map()),
        (this.repeat = 0),
        (this.lost = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.board = !1),
        (this.airSource = `jump`));
    }
    collideWithSnow() {
      if (!_shirakumoSimulationData.snowWalls || this.rail || this.crashTime > 0) return !1;
      let e = snowWallContact(shirakumoTerrainHeight, this.collisionStart, this) ?? (this.airborne && this.vy < 0 ? snowWallContact(shirakumoTerrainHeight, this, this) : null);
      if (!e) return !1;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
        landingImpact = DeterministicMath.max(0, -this.velocityX * e.nx - this.velocityZ * e.nz);
      ((this.x = e.x),
        (this.z = e.z),
        this.airborne || (this.y = shirakumoTerrainHeight(this.x, this.z)),
        (this.velocityX += e.nx * landingImpact),
        (this.velocityZ += e.nz * landingImpact));
      let r = impactKind(landingImpact, hypot);
      return r === `fall` || r === `crash`
        ? ((this.landingImpact = landingImpact), this.beginCrash(landingImpact, !1, r), !0)
        : ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          r === `balance` &&
            ((this.landingSpin = shirakumoClamp(((e.nx * DeterministicMath.cos(this.heading) - e.nz * DeterministicMath.sin(this.heading)) * landingImpact) / 16, -0.8, 0.8)),
            (this.landingFlip = shirakumoClamp((-(e.nx * DeterministicMath.sin(this.heading) + e.nz * DeterministicMath.cos(this.heading)) * landingImpact) / 20, -0.6, 0.6))),
          !1);
    }
    leaveSnowEdge(e) {
      if (!_shirakumoSimulationData.snowWalls) return;
      let t = pipeSnowWall(shirakumoTerrainHeight, this.collisionStart, this);
      if (!t) return;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ);
      this.y = this.collisionStart.y;
      let r = DeterministicMath.cos(this.heading),
        i = DeterministicMath.sin(this.heading),
        o = leanPoseB(t.dx * i + t.dz * r, this.spin, this.edge, new Quaternion(), t.dx * r - t.dz * i),
        s = hypot > 1e-6 ? (t.dx * this.velocityX + t.dz * this.velocityZ) / hypot : 0;
      (this.takeoff(shirakumoClamp(s, -1.6, 0.4) * hypot, hypot, `ground`, o),
        (this.takeoffKick = 0),
        (this.railPitchHeld = Number(e.forward) | (Number(e.brake) << 1)),
        (this.charge = 0));
    }
    leaveSnowCrest(e, t) {
      if (this.z <= 40 || t.brake) return;
      let n = this.x - shirakumoCenter(this.z);
      if (
        SHIRA_PILLOWS.some(
          (shiraPillow) =>
            DeterministicMath.abs(n - shiraPillow.offset) < shiraPillow.halfWidth + 6 &&
            this.z > shiraPillow.z - shiraPillow.run - shiraPillow.arc - 6 &&
            this.z < shiraPillow.z + shiraPillow.arc + shiraPillow.drop * 2 + 6,
        )
      )
        return;
      let r = shiraNaturalLaunch(shirakumoTerrainHeight, this.collisionStart, this.travelHeading, this.speed, SHIRAKUMO_AIR_GRAVITY);
      if (!r) return;
      let i = shirakumoRiderSurface(this.collisionStart.x, this.collisionStart.z, this.heading),
        o = leanPoseB(r.grade, this.spin, this.edge, new Quaternion(), i.crossSlope);
      ((this.y = DeterministicMath.max(this.collisionStart.y + r.climb * e, shirakumoTerrainHeight(this.x, this.z))),
        this.takeoff(r.climb, this.speed, `ground`, o),
        (this.takeoffKick = 0),
        (this.railPitchHeld = Number(t.forward) | (Number(t.brake) << 1)),
        (this.charge = 0));
    }
    collideWithPark() {
      if (!this.collisions || this.rail || this.crashTime > 0) return !1;
      (this.collisionEnd.set(this.x, this.y, this.z),
        this.collisionVelocity.set(this.velocityX, this.airborne ? this.vy : 0, this.velocityZ));
      let e = this.collisionVelocity.length(),
        t = this.airborne
          ? -1
          : SHIRAKUMO_RAILS.findIndex((shirakumoRail) => {
              let t = shirakumoRailFrame(shirakumoRail, this.x, this.z),
                n = shirakumoRailHeading(shirakumoRail);
              return (
                shirakumoRail.entry === `ride` &&
                t.t >= -0.7 / shirakumoRail.length &&
                t.t < 0 &&
                DeterministicMath.abs(t.side) < shirakumoRail.width / 2 + 0.1 &&
                this.y >= shirakumoRailTop(shirakumoRail, 0) - 0.65 &&
                this.velocityX * DeterministicMath.sin(n) + this.velocityZ * DeterministicMath.cos(n) > 0
              );
            }),
        move = this.collisions.move(
          this.collisionStart,
          this.collisionEnd,
          this.collisionVelocity,
          this.collisionOffsets,
          0.27,
          t >= 0 ? `rail-${t}` : ``,
        );
      if (!move.touched) return !1;
      ((this.x = this.collisionEnd.x),
        (this.y = this.collisionEnd.y),
        (this.z = this.collisionEnd.z),
        (this.velocityX = this.collisionVelocity.x),
        (this.velocityZ = this.collisionVelocity.z),
        this.airborne && (this.vy = this.collisionVelocity.y));
      let r = impactKind(move.impact, e);
      if (r === `fall` || r === `crash`)
        return ((this.landingImpact = move.impact), this.beginCrash(move.impact, !1, r), (this.notice = `BAIL`), !0);
      if (
        ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
        this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        r === `balance` && !this.airborne)
      ) {
        let e = move.normal.x * DeterministicMath.cos(this.heading) - move.normal.z * DeterministicMath.sin(this.heading),
          t = move.normal.x * DeterministicMath.sin(this.heading) + move.normal.z * DeterministicMath.cos(this.heading);
        ((this.landingSpin = shirakumoClamp((e * move.impact) / 16, -0.8, 0.8)),
          (this.landingFlip = shirakumoClamp((-t * move.impact) / 20, -0.6, 0.6)));
      }
      return !1;
    }
    get powderCompression() {
      return this.airborne || this.rail || this.crashTime > 0 ? 0 : powderSink(this.speed, this.z, this.powderLanding, this.x);
    }
    get trickEvent() {
      let event = this.event;
      if (!event || event === `arrive`) return null;
      let t = (event === `land` && !this.rail) || event === `butter`;
      return {
        t: this.elapsed,
        kind: event,
        text: event === `crash` || t ? this.notice : this.chain.length ? this.trick : ``,
        score: event === `crash` ? this.lost : t ? this.lastScore : 0,
        impact: this.landingImpact,
      };
    }
    toLobby() {
      (this.butter.reset(),
        (this.railPitchHeld = 0),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.powderLanding = 0),
        (this.powderLandingAge = 1 / 0),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.crashTime = 0),
        (this.recovery = 0),
        (this.airborne = !1),
        (this.rail = null),
        (this.grind = !1),
        (this.x = shirakumoCenter(90)),
        (this.z = 90),
        (this.y = shirakumoTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.vy = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.skid = 0),
        (this.crouch = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.spinVelocity = 0),
        (this.flipVelocity = 0),
        (this.spinWindup = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.landingPrepare = 0),
        (this.trick = ``),
        (this.trickScore = 0),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.liftTime = 0),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.switchStance = !1),
        this.clearChain());
    }
    boardLift(e) {
      if (
        (this.butter.reset(),
        !(this.phase !== `intro` && this.phase !== `finished`) &&
          ((this.phase = `gondola`),
          (this.liftTime = 0),
          (this.speed = 0),
          (this.paused = !1),
          (this.liftClock = e ?? 0),
          (this.cabinIndex = 0),
          e !== void 0))
      ) {
        let t = 1 / 0;
        for (let cabinIndex = 0; cabinIndex < 2; cabinIndex++) {
          let r = shirakumoCabinTravel(e, cabinIndex);
          r.up && r.p < t && ((t = r.p), (this.cabinIndex = cabinIndex));
        }
      }
    }
    arrive() {
      (Object.assign(this, new e(), {
        liftClock: this.liftClock,
        liftTime: this.liftTime,
        cabinIndex: this.cabinIndex,
        runs: this.runs,
        collisions: this.collisions,
      }),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `skiing`),
        (this.x = SHIRA_CABLE_X),
        (this.z = -10),
        (this.y = shirakumoTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = DeterministicMath.atan(0.42)),
        (this.travelHeading = this.heading),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.elapsed = 0),
        (this.score = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.crashes = 0),
        (this.crashTime = 0),
        (this.landingImpact = 0),
        (this.landing = 0),
        (this.powderLanding = 0),
        (this.powderLandingAge = 1 / 0),
        (this.landingBoost = 0),
        (this.switchStance = !1),
        (this.trick = ``),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.topSpeed = 0),
        (this.spin = 0),
        (this.flip = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.skid = 0),
        (this.poling = 0),
        (this.polePhase = 0),
        (this.lastJumpDistance = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.spinReversal = this.flipReversal = 0),
        (this.rail = null),
        (this.grind = !1),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        this.clearChain(),
        this.trickTally.clear(),
        (this.lost = 0),
        (this.notice = `FIND YOUR LINE`),
        (this.noticeTime = 3),
        (this.event = `arrive`));
    }
    fastTravel() {
      if (this.phase !== `gondola` || this.paused) return;
      let e = shiraCabinLift(this.liftClock, this.cabinIndex);
      ((this.liftClock += e), (this.liftTime += e), this.arrive());
    }
    recover() {
      (this.butter.reset(!0),
        (this.lastScoreFactors = null),
        this.phase === `skiing` &&
          ((this.railPitchHeld = 0),
          (this.landingSettling = !1),
          this.landingAssist.reset(),
          (this.recoveryPushTime = 0),
          (this.x = shirakumoCenter(this.z)),
          (this.y = shirakumoTerrainHeight(this.x, this.z)),
          (this.vy = 0),
          (this.lateral = 0),
          (this.powderLanding = 0),
          (this.powderLandingAge = 1 / 0),
          (this.speed = 5),
          (this.airborne = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.crashTime = 0),
          (this.skid = 0),
          (this.travelHeading = DeterministicMath.atan(shirakumoCourseTangent(this.z))),
          (this.heading = this.travelHeading),
          (this.edge = 0),
          (this.turnRate = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.flipVelocity = 0),
          (this.flipWindup = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.spinVelocity = 0),
          (this.spinWindup = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 0),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.recovery = 0),
          (this.landingSpin = 0),
          (this.landingFlip = 0),
          (this.carveTransfer = 0),
          (this.previousSteer = 0),
          (this.spinReversal = this.flipReversal = 0),
          (this.rail = null),
          (this.grind = !1),
          (this.railSpin = 0),
          (this.railSpinVelocity = 0),
          (this.railSpinTravel = 0),
          this.clearChain(),
          (this.notice = `BACK ON TRACK`),
          (this.noticeTime = 2)));
    }
    rideOutButter() {
      let e = shirakumoRiderSurface(this.x, this.z, this.heading);
      (this.butter.release(this, leanPoseB(e.slope, this.spin, this.edge, this.airOrientation, e.crossSlope)),
        (this.flipTightness = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.spinWindup = 0));
      let repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length,
        lastScore = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat));
      ((this.butter.entryPoints = 0),
        !(lastScore <= 0) &&
          ((this.lastScore = lastScore),
          (this.score += lastScore),
          (this.runScore.tricks += lastScore),
          this.trickTally.set(`BUTTER`, (this.trickTally.get(`BUTTER`) ?? 0) + 1),
          lastScore > this.bestCombo && ((this.bestCombo = lastScore), (this.bestTrick = this.butter.entry)),
          (this.notice = `STOMPED. ${this.butter.entry}`),
          (this.noticeTime = 3),
          (this.event = `butter`)));
    }
    takeoff(vertical, speed = this.speed, airSource = `jump`, r) {
      this.railPitchHeld = 0;
      let i = shirakumoRiderSurface(this.x, this.z, this.heading, this.grind),
        o = this.landingSettling
          ? this.airOrientation.clone()
          : (r ?? leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope)),
        launch = this.butter.launch(this, o);
      ((this.speed = speed),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.airborne = !0),
        (this.vy = vertical + launch.pop),
        (this.airTime = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.corkSet = !1),
        this.airRotation.reset(0, 0, o),
        (this.rollVelocity = 0),
        this.landingAssist.reset(),
        (this.landingSettling = !1),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.spinVelocity = launch.spin),
        (this.flipVelocity = launch.flip),
        (this.velocityZ = this.speed * DeterministicMath.cos(this.travelHeading)),
        (this.velocityX = this.speed * DeterministicMath.sin(this.travelHeading)),
        (this.grabTime = 0),
        this.grabLedger.reset(),
        (this.scoreFactors = null),
        (this.maxAir = 0),
        (this.jumpDistance = 0),
        (this.trickScore = this.projectChain(0, 0, 0, 0)),
        (this.trick = this.chainText(``)),
        (this.event = `jump`),
        (this.takeoffKick = 1),
        (this.airSource = airSource),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = 0));
    }
    mountRail(rail, t, n, spinVelocity = 0) {
      (this.butter.reset(), (this.landingSettling = !1), this.landingAssist.reset());
      let i = shirakumoRailHeading(rail),
        o = DeterministicMath.atan2(DeterministicMath.sin(this.travelHeading - i), DeterministicMath.cos(this.travelHeading - i)),
        railSpin = DeterministicMath.atan2(DeterministicMath.sin(n - i), DeterministicMath.cos(n - i));
      ((this.spin = 0),
        (this.spinTightness = 0),
        (this.rail = rail),
        (this.railT = shirakumoClamp(t, 0, 1)),
        (this.grind = !0),
        (this.airborne = !1),
        (this.vy = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.railSpinVelocity = spinVelocity),
        (this.railSpin = railSpin),
        (this.railSpinTravel = DeterministicMath.abs(railSpin)),
        (this.switchStance = !1),
        (this.skid = 0),
        (this.charge = 0),
        (this.speed = DeterministicMath.max(9, this.speed * DeterministicMath.max(0.35, DeterministicMath.cos(o)))),
        (this.travelHeading = this.heading = i),
        (this.velocityX = this.speed * DeterministicMath.sin(i)),
        (this.velocityZ = this.speed * DeterministicMath.cos(i)));
      let c = shirakumoRailPoint(rail, this.railT);
      ((this.x = c.x), (this.z = c.z), (this.y = shirakumoRailTop(rail, this.railT)));
    }
    chainText(e) {
      return [...this.chain, e].filter(Boolean).join(` → `);
    }
    railName() {
      return this.railSwaps ? `RAIL ${this.railSwaps * 90}` : `RAIL SLIDE`;
    }
    projectChain(e, t, n, r, i = 0) {
      let o = lineMultiplier(this.chainLinks + r);
      return (
        this.chainButter +
        i +
        DeterministicMath.round((this.chainTricks + e) * o) +
        DeterministicMath.round((this.chainGrabs + t) * o) +
        DeterministicMath.round((this.chainRails + n) * o)
      );
    }
    pushAirLink() {
      ((this.chainButter += this.butterPoints),
        this.butterPoints > 0 && this.chainRepeatKeys.push(`BUTTER`),
        (this.butter.entryPoints = 0),
        (this.chainTricks += DeterministicMath.round(this.airPoints * repeatFactor(this.repeat))),
        (this.chainGrabs += this.grabPoints),
        this.airName && this.chain.push(this.airName),
        this.airIsLink && this.airRepeatKey && this.chainRepeatKeys.push(this.airRepeatKey),
        this.airIsLink && this.chainLinks++,
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    pushRailLink() {
      ((this.chainRails += railPoints(this.railTime, this.railSwaps)), this.chain.push(this.railName()), this.chainLinks++);
    }
    clearChain() {
      ((this.scoreFactors = null),
        (this.chain = []),
        (this.chainRepeatKeys = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    judgeAir(e = !1, t = !1) {
      let n =
          t || (this.velocityZ > 0.5 && (this.airSource !== `ground` || (this.airTime >= 1.05 && this.maxAir >= 1.3))),
        result = this.airRotation.judge.result(this.switchStance, e, void 0, this.board),
        i = this.grabLedger.namesOn(this.board),
        repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length;
      ((this.butterPoints = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat))),
        (this.airName = [this.butterPoints > 0 ? this.butter.entry : ``, ...(n ? [result.name, ...i] : [])]
          .filter(Boolean)
          .join(` + `)));
      let s = rotationJudge({
        airTime: this.airTime,
        maxAir: this.maxAir,
        ...result,
        switchStance: this.switchStance,
      });
      ((this.airRepeatKey = n ? result.type || `STRAIGHT AIR` : ``),
        (this.repeat = this.airRepeatKey
          ? (this.trickTally.get(this.airRepeatKey) ?? 0) +
            this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === this.airRepeatKey).length
          : 0),
        (this.airPoints = n ? s.total : 0),
        (this.grabPoints = n
          ? grabPoints(this.grabLedger.time, i.length, s.rotation, repeatFactor(this.repeat), this.grabLedger.longest)
          : 0),
        (this.airIsLink = n && (this.airTime >= 0.5 || result.name !== `` || i.length > 0)),
        (this.scoreFactors = n
          ? {
              turns: s.turns,
              grabs: i.length,
              grabMultiplier: grabMultiplier(i.length, this.grabLedger.longest),
              lineMultiplier: lineMultiplier(this.chainLinks + +!!this.airIsLink),
              offAxis: result.offAxis,
              switchStance: this.switchStance,
              flips: s.flips,
            }
          : null),
        (this.trickScore = this.projectChain(
          DeterministicMath.round(this.airPoints * repeatFactor(this.repeat)),
          this.grabPoints,
          0,
          +!!this.airIsLink,
          this.butterPoints,
        )),
        (this.trick = this.trickScore > 0 ? this.chainText(this.airName) : ``));
    }
    landOnRail(e = !1) {
      for (let shirakumoRail of SHIRAKUMO_RAILS) {
        let n = shirakumoRailFrame(shirakumoRail, this.x, this.z),
          r = n.t * shirakumoRail.length,
          i = shirakumoRail.entry === `pop`;
        if (r < (i ? -0.45 : 0) || n.t > 1 || DeterministicMath.abs(n.side) > shirakumoRail.width / 2 + 0.5) continue;
        let o = shirakumoRailTop(shirakumoRail, n.t);
        if (
          (e && (shirakumoRail.popLaunch === `ballistic` || shirakumoRail.popLaunch === `manual`)) ||
          (e
            ? !i || r > 3 || this.y > o + 0.1 || this.y < o - 0.35
            : this.y > o + 0.05 || this.y < o - (i && r < 3 ? 0.35 : 0.75))
        )
          continue;
        if (this.airRotation.upright < 0.45)
          return ((this.landingImpact = DeterministicMath.max(2, -this.vy)), this.beginCrash(this.landingImpact), !0);
        let s = this.heading + this.airRotation.landingYaw + (this.switchStance ? DeterministicMath.PI : 0);
        return (
          this.judgeAir(!0, !0),
          this.pushAirLink(),
          this.landedJumps++,
          (this.totalAirTime += this.airTime),
          (this.lastJumpDistance = this.jumpDistance),
          (this.landingImpact = 0),
          (this.landing = 0.6),
          this.mountRail(shirakumoRail, n.t, s, this.spinVelocity),
          (this.event = `land`),
          (this.spin = 0),
          (this.flip = 0),
          (this.rollVelocity = 0),
          (this.trick = this.chainText(this.railName())),
          (this.trickScore = this.projectChain(0, 0, 0, 0)),
          (this.flipVelocity = 0),
          (this.flipTightness = 0),
          (this.spinVelocity = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 1),
          !0
        );
      }
      return !1;
    }
    shiftAcross(shirakumoRail, t) {
      let n = shirakumoRailHeading(shirakumoRail);
      ((this.x += DeterministicMath.cos(n) * t), (this.z -= DeterministicMath.sin(n) * t));
    }
    funnelToRail(e, t) {
      for (let shirakumoRail of SHIRAKUMO_RAILS) {
        if (shirakumoRail.entry !== `ride`) continue;
        let r = shirakumoRailFrame(shirakumoRail, this.x, this.z),
          i = r.t * shirakumoRail.length,
          o = shirakumoRailLipRun(shirakumoRail);
        if (i < -o || i >= 0 || DeterministicMath.abs(r.side) > 1.5) continue;
        let s = shirakumoHeadingDelta(this.travelHeading, shirakumoRailHeading(shirakumoRail));
        if (DeterministicMath.abs(s) > SHIRAKUMO_FUNNEL_ANGLE || this.speed < 4 || t.steer * DeterministicMath.sign(r.side) > 0.3) return;
        let c = shirakumoTableEase((i + o) / o);
        (this.shiftAcross(shirakumoRail, -DeterministicMath.sign(r.side) * DeterministicMath.min(DeterministicMath.abs(r.side), SHIRAKUMO_FUNNEL_PULL * c * this.speed * e)),
          (this.travelHeading -= s * (1 - DeterministicMath.exp(-3 * c * e))));
        return;
      }
    }
    funnelInAir(e) {
      for (let shirakumoRail of SHIRAKUMO_RAILS) {
        let n = shirakumoRailFrame(shirakumoRail, this.x, this.z),
          r = n.t * shirakumoRail.length,
          i = shirakumoRail.entry === `pop` && r >= -shirakumoRailPopGap(shirakumoRail) && r <= 3;
        if ((n.t < -0.02 && !i) || n.t > 1 || DeterministicMath.abs(n.side) > 1) continue;
        let o = this.y - shirakumoRailTop(shirakumoRail, shirakumoClamp(n.t, 0, 1));
        if (
          !(!i && (this.vy >= 0 || o < -0.2 || o > -this.vy * 0.45)) &&
          !(DeterministicMath.abs(shirakumoHeadingDelta(this.travelHeading, shirakumoRailHeading(shirakumoRail))) > SHIRAKUMO_AIR_ANGLE)
        ) {
          this.shiftAcross(shirakumoRail, -DeterministicMath.sign(n.side) * DeterministicMath.min(DeterministicMath.abs(n.side), SHIRAKUMO_AIR_RATE * e));
          return;
        }
      }
    }
    popOffKicker(e, t, n) {
      for (let shirakumoRail of SHIRAKUMO_RAILS) {
        if (shirakumoRail.entry !== `pop` || shirakumoRail.popLaunch === `manual` || this.speed < 5) continue;
        let i = shirakumoRailFrame(shirakumoRail, this.x, this.z),
          o = shirakumoRailPopGap(shirakumoRail);
        if (
          shirakumoRailFrame(shirakumoRail, e, t).t * shirakumoRail.length >= -o ||
          i.t * shirakumoRail.length < -o ||
          shirakumoRailPopFrame(shirakumoRail).height * shirakumoTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6) < 0.4
        )
          continue;
        let s = shirakumoRailHeading(shirakumoRail),
          c = shirakumoRailPoint(shirakumoRail, -o / shirakumoRail.length),
          l = {
            x: c.x + DeterministicMath.cos(s) * i.side,
            z: c.z - DeterministicMath.sin(s) * i.side,
          },
          hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
          d = hypot * DeterministicMath.max(0.2, DeterministicMath.cos(shirakumoHeadingDelta(this.travelHeading, s))),
          f = (shirakumoRailTop(shirakumoRail, 0.1) - shirakumoRailTop(shirakumoRail, 0)) / (0.1 * shirakumoRail.length),
          p = shirakumoTerrainHeight(l.x, l.z),
          m = DeterministicMath.max(0.3, -i.t * shirakumoRail.length),
          h = shirakumoRailTop(shirakumoRail, 0) - f * m - p,
          _ = m / DeterministicMath.max(d, 1),
          v = DeterministicMath.max(DeterministicMath.sqrt(2 * SHIRAKUMO_AIR_GRAVITY * (h + SHIRAKUMO_POP_CLEAR)), (h - 0.1) / _ + (SHIRAKUMO_AIR_GRAVITY * _) / 2),
          y = shirakumoRail.popLaunch === `ballistic`,
          b = ((shirakumoRail.popAngle ?? 24) * DeterministicMath.PI) / 180,
          x = y ? this.speed * DeterministicMath.cos(b) : hypot,
          vertical = y ? this.speed * DeterministicMath.sin(b) : v + f * d;
        ((this.y = p),
          this.takeoff(vertical, x, `jump`, leanPoseB(vertical / x, this.spin, this.edge, new Quaternion(), 0)),
          (this.railPitchHeld = Number(n.forward) | (Number(n.brake) << 1)),
          (this.charge = 0));
        return;
      }
    }
    slide(e, t) {
      let rail = this.rail,
        heading = shirakumoRailHeading(rail);
      ((this.grind = !0),
        (this.railTime += e),
        (this.speed = DeterministicMath.max(9, this.speed - e * (0.9 + this.speed * 0.02))),
        (this.railT += (this.speed * e) / rail.length));
      let i = shirakumoClamp(this.railT, 0, 1),
        o = shirakumoRailPoint(rail, i);
      ((this.x = o.x),
        (this.z = o.z),
        (this.y = shirakumoRailTop(rail, i)),
        (this.travelHeading = this.heading = heading),
        (this.velocityX = this.speed * DeterministicMath.sin(heading)),
        (this.velocityZ = this.speed * DeterministicMath.cos(heading)),
        (this.turnRate = 0),
        (this.lateral = 0),
        (this.skid = 0));
      let s = DeterministicMath.abs(t.steer) > 0.06 ? shirakumoClamp(t.steer, -1, 1) : 0;
      s
        ? (this.railSpinVelocity = shirakumoDamp(
            this.railSpinVelocity,
            s * SHIRAKUMO_RAIL_SPIN_RATE,
            !this.railSpinVelocity || DeterministicMath.sign(this.railSpinVelocity) === s ? 10 : 7,
            e,
          ))
        : (this.railSpinVelocity = shirakumoDamp(this.railSpinVelocity, 0, 1.65, e));
      let c = this.railSpinVelocity * e;
      if (((this.railSpin += c), (this.railSpinTravel += DeterministicMath.abs(c)), !s && DeterministicMath.abs(this.railSpinVelocity) < 0.45)) {
        let t = DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2);
        this.railSpin = shirakumoDamp(this.railSpin, t, 4.8, e);
      }
      let railSwaps = DeterministicMath.floor((this.railSpinTravel + 0.12) / (DeterministicMath.PI / 2));
      (railSwaps > this.railSwaps && (this.railSwaps = railSwaps),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, railPoints(this.railTime, this.railSwaps), 1)),
        (this.scoreFactors = {
          turns: 0,
          grabs: 0,
          grabMultiplier: 1,
          lineMultiplier: lineMultiplier(this.chainLinks + 1),
          offAxis: !1,
          switchStance: !1,
        }),
        t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
        !t.jump && this.jumpHeld
          ? this.dismount(4.6 + this.charge * 3.4, !0, t)
          : this.railT >= 1 && this.dismount(0.5, !1, t));
    }
    dismount(e, t, n) {
      let rail = this.rail,
        railSpin = this.railSpin,
        railSpinVelocity = this.railSpinVelocity,
        s = shirakumoClamp(this.railT, 0, 1),
        c = 0.02,
        l = (shirakumoRailTop(rail, DeterministicMath.min(1, s + c)) - shirakumoRailTop(rail, DeterministicMath.max(0, s - c))) / ((DeterministicMath.min(1, s + c) - DeterministicMath.max(0, s - c)) * rail.length);
      (this.pushRailLink(), (this.rail = null), (this.grind = !1));
      let u = leanPoseB(l, railSpin, 0, new Quaternion());
      (this.takeoff(this.speed * l + e, this.speed, `rail`, u),
        this.airRotation.reset(0, railSpin, u),
        (this.spinVelocity = railSpinVelocity),
        (this.charge = 0),
        t || ((this.event = `dismount`), (this.railPitchHeld = Number(n.forward) | (Number(n.brake) << 1))));
    }
    faceplant() {
      (faceplant(this.airOrientation), this.beginCrash(this.landingImpact), (this.notice = `FACEPLANT`));
    }
    beginCrash(landingImpact, t = !1, n) {
      if (this.crashTime > 0) return;
      ((this.equipmentDetached = !1),
        (this.lastScoreFactors = null),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.recoveryPushTime = 0),
        (this.crashSeverity = shirakumoClamp(
          n
            ? (landingImpact / 42) * 0.8 + (DeterministicMath.max(0, this.y - shirakumoTerrainHeight(this.x, this.z)) / 45) * 0.2
            : (this.speed / 43) * 0.35 + (landingImpact / 42) * 0.45 + (this.maxAir / 45) * 0.2,
          0.12,
          1,
        )));
      let r = n ? n === `fall` : !t && landingImpact < 16 && this.maxAir < 5.5 && this.speed < 27;
      ((this.crashDuration = r ? 0.8 + this.crashSeverity * 0.4 : 1.35 + this.crashSeverity * 1.35),
        (this.crashTime = this.crashDuration),
        (this.recovery = 0),
        this.ragdoll.start(
          this.x,
          this.y,
          this.z,
          this.heading,
          this.spin + (this.switchStance ? DeterministicMath.PI : 0),
          this.flip,
          this.velocityX,
          this.velocityZ,
          landingImpact,
          this.flipVelocity,
          this.spinVelocity,
          this.airOrientation,
          this.switchStance ? DeterministicMath.PI : 0,
          t,
          r,
        ),
        this.crashes++,
        (this.airborne = !1),
        (this.landing = 0),
        (this.powderLanding = 0),
        (this.powderLandingAge = 1 / 0),
        (this.landingBoost = 0),
        (this.event = `crash`),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = this.trickScore),
        (this.notice = t ? `LANDED FLAT` : `BAIL`),
        (this.noticeTime = this.crashDuration),
        (this.trick = ``),
        (this.trickScore = 0),
        this.clearChain());
    }
    updateCrash(e) {
      ((this.ragdoll.collisions = this.collisions),
        (this.crashTime = DeterministicMath.max(0, this.crashTime - e)),
        (this.recovery = 1 - shirakumoClamp(this.crashTime / (this.ragdoll.gentle ? 0.45 : 0.6), 0, 1)),
        this.ragdoll.update(e, this.crashTime < (this.ragdoll.gentle ? 0.55 : 0.75)),
        (this.equipmentDetached = this.crashTime > 0 && this.ragdoll.shedsEquipment));
      let t = this.ragdoll.nodes.Hips.p,
        n = shirakumoClamp(t.z, -22, SHIRAKUMO_COURSE_LENGTH),
        r = shirakumoClamp(t.x, shirakumoCenter(n) - 520 / 2 + 4, shirakumoCenter(n) + 520 / 2 - 4);
      (this.ragdoll.translate(r - t.x, n - t.z),
        (this.x = r),
        (this.z = n),
        (this.y = shirakumoTerrainHeight(r, n)),
        (this.velocityX = this.ragdoll.velocity.x),
        (this.velocityZ = this.ragdoll.velocity.z),
        (this.speed = DeterministicMath.min(43, DeterministicMath.hypot(this.velocityX, this.velocityZ))),
        this.speed > 1.5 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        this.crashTime === 0 &&
          ((this.speed = shirakumoClamp(this.speed, 4, this.ragdoll.gentle ? 32 : 23)),
          (this.vy = 0),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.skid = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.spinVelocity = 0),
          (this.flipVelocity = 0),
          (this.spinWindup = 0),
          (this.flipWindup = 0),
          (this.spinTightness = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.switchStance = !1),
          (this.heading = this.travelHeading),
          (this.recovery = 0),
          (this.crouch = 0.5),
          (this.poling = 0),
          (this.charge = 0),
          (this.jumpHeld = !1),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.polePhase = 0),
          (this.recoveryPushTime = 6),
          (this.velocityX = DeterministicMath.sin(this.travelHeading) * this.speed),
          (this.velocityZ = DeterministicMath.cos(this.travelHeading) * this.speed),
          (this.notice = `BACK ON YOUR FEET`),
          (this.noticeTime = 2)));
    }
    finishRun() {
      return this.phase !== `skiing` || this.z < 3185
        ? !1
        : ((this.z = SHIRAKUMO_FINISH_Z),
          (this.phase = `finished`),
          (this.speed = 0),
          (this.velocityX = this.velocityZ = this.vy = 0),
          this.runs++,
          !0);
    }
    update(e, t) {
      if (
        ((this.board = !!t.board), (this.event = ``), this.crashTime <= 0 && (this.equipmentDetached = !1), this.paused)
      )
        return;
      if (
        ((this.powderLandingAge += e),
        (this.powderLanding = powderLanding(this.powderLandingImpact, this.powderLandingAge)),
        (this.liftClock += e),
        (this.noticeTime = DeterministicMath.max(0, this.noticeTime - e)),
        (this.landing = DeterministicMath.max(0, this.landing - e * 3.4)),
        (this.landingBoost = DeterministicMath.max(0, this.landingBoost - e)),
        (this.takeoffKick = DeterministicMath.max(0, this.takeoffKick - e * 4)),
        this.phase === `gondola`)
      ) {
        ((this.liftTime += e), shirakumoCabinTravel(this.liftClock, this.cabinIndex).p >= 0.999999999 && this.arrive());
        return;
      }
      if (
        this.phase !== `skiing` ||
        ((this.railPitchHeld &= Number(t.forward) | (Number(t.brake) << 1)), (this.elapsed += e), this.finishRun())
      )
        return;
      if (this.crashTime > 0) {
        (this.updateCrash(e), this.finishRun());
        return;
      }
      this.recoveryPushTime = this.speed >= 18 ? 0 : DeterministicMath.max(0, this.recoveryPushTime - e);
      let airborne = this.airborne;
      ((this.landingSpin = shirakumoDamp(this.landingSpin, 0, 5, e)), (this.landingFlip = shirakumoDamp(this.landingFlip, 0, 5, e)));
      let step = this.butter.step(
        this,
        t,
        e,
        !this.airborne && (t.butter || this.butter.active) ? shirakumoSnowGrade(this.x, this.z, this.travelHeading) : 0,
      );
      this.butter.ready && !this.rail && this.rideOutButter();
      let i = !step && t.brake && !this.airborne && !this.rail;
      ((this.forwardHeld = !step && t.forward && !this.airborne && !this.rail && !i ? this.forwardHeld + e : 0),
        (this.tucking =
          !step &&
          this.z > 40 &&
          t.forward &&
          !this.airborne &&
          !this.rail &&
          !i &&
          (this.switchStance || this.forwardHeld >= 1.25 || this.speed >= 18)),
        (this.crouch = shirakumoDamp(this.crouch, !this.airborne && (this.tucking || t.jump) ? 1 : 0, 9, e)),
        DeterministicMath.abs(t.steer) > 0.15 && (this.skidSide = DeterministicMath.sign(t.steer)),
        (this.skid = shirakumoDamp(this.skid, i ? this.skidSide * shirakumoClamp(this.speed / 9, 0, 1) : 0, 7, e)));
      let o = !step && DeterministicMath.abs(t.steer) > 0.05 ? shirakumoClamp(t.steer, -1, 1) : 0;
      ((this.carveTransfer *= DeterministicMath.exp(-6 * e)),
        !this.airborne &&
          !i &&
          this.previousSteer * o < 0 &&
          (this.carveTransfer = DeterministicMath.abs(this.edge) * shirakumoClamp(this.speed / 18, 0, 1)),
        (this.previousSteer = this.airborne || (!o && DeterministicMath.abs(this.edge) < 0.1) ? 0 : o || this.previousSteer));
      let s = o ? 11 + this.carveTransfer * 11 : 9,
        l = shirakumoTableEase((1 - this.landing) / 0.68);
      this.edge = shirakumoDamp(this.edge, !this.airborne && !this.rail ? o * l : 0, s, e);
      let u = !step && t.forward && !this.switchStance && !this.tucking && !this.airborne && !this.rail && !i && !t.jump;
      if (((this.poling = shirakumoDamp(this.poling, +!!u, 12, e)), this.airborne))
        ((this.velocityX *= DeterministicMath.exp(-0.003 * e)),
          (this.velocityZ *= DeterministicMath.exp(-0.003 * e)),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          (this.turnRate = 0),
          (this.lateral = 0));
      else {
        (this.landingSettling &&
          !this.rail &&
          !step &&
          ((this.spinVelocity += (-100 * this.spin - 20 * this.spinVelocity) * e),
          (this.spin += this.spinVelocity * e)),
          step ||
            ((this.spinWindup = shirakumoDamp(this.spinWindup, 0, 10, e)),
            (this.spinTightness = shirakumoDamp(this.spinTightness, 0, 14, e))),
          (this.landingPrepare = this.butter.active ? -1 : 0));
        let t = this.edge * (0.8 + shirakumoClamp(this.speed / 85, 0, 0.44)) * (1 + this.carveTransfer * 0.14) * (i ? 0.7 : 1);
        if (
          ((this.turnRate = this.rail ? 0 : t),
          (this.travelHeading += this.turnRate * e),
          step &&
            (this.travelHeading += butterTurn(shirakumoSnowGrade(this.x, this.z, this.travelHeading + DeterministicMath.PI / 2), this.speed, 9.81 * 1.7) * e),
          !this.rail && !step && this.speed < 1.2 && this.z > 40)
        ) {
          let t = shirakumoTerrainHeight(this.x + 0.5, this.z) - shirakumoTerrainHeight(this.x - 0.5, this.z),
            n = shirakumoTerrainHeight(this.x, this.z + 0.5) - shirakumoTerrainHeight(this.x, this.z - 0.5),
            hypot = DeterministicMath.hypot(t, n);
          if (hypot > 0.12) {
            let i = shirakumoHeadingDelta(DeterministicMath.atan2(-t, -n), this.travelHeading),
              s = ((1.2 - this.speed) / 1.2) * DeterministicMath.min(2.4, hypot * 4) * (o ? 0.35 : 1);
            this.travelHeading += shirakumoClamp(i, -s * e, s * e);
          }
        }
        let n = shirakumoSnowGrade(this.x, this.z, this.travelHeading);
        if (_shirakumoSimulationData.snowWalls && n < -1) {
          let e = {
              x: this.x + DeterministicMath.sin(this.travelHeading) * 0.5,
              y: this.y,
              z: this.z + DeterministicMath.cos(this.travelHeading) * 0.5,
            },
            t = pipeSnowWall(shirakumoTerrainHeight, this, e);
          t && (n = t.grade);
        }
        let s = -n,
          c = shiraGroom(this.x - shirakumoCenter(this.z), this.z),
          l = shirakumoLerp(this.tucking ? 0.004 : 0.0049, this.tucking ? 0.0024 : 0.0028, c),
          d =
            9.81 * DeterministicMath.sin(DeterministicMath.atan(s)) * shirakumoLerp(1.1, 1.7, c) -
            shirakumoLerp(0.8, 0.13, c) -
            l * this.speed * this.speed -
            DeterministicMath.abs(this.edge) * shirakumoLerp(1.05, 0.38, c);
        if ((this.rail || (this.speed = shirakumoClamp(this.speed + (d - (i ? 17 : 0)) * e, 0, 43)), u)) {
          let polePhase = this.polePhase;
          ((this.polePhase = (this.polePhase + e / 0.95) % 1),
            polePhase < 0.34 &&
              this.polePhase >= 0.34 &&
              ((this.speed = DeterministicMath.min(43, this.speed + 1.65 * shirakumoClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0)));
        } else this.poling < 0.02 && (this.polePhase = 0);
        let f = this.skid * this.speed * 0.1,
          p = this.speed / DeterministicMath.hypot(1, n);
        ((this.velocityZ = p * DeterministicMath.cos(this.travelHeading) - f * DeterministicMath.sin(this.travelHeading)),
          (this.velocityX = p * DeterministicMath.sin(this.travelHeading) + f * DeterministicMath.cos(this.travelHeading)),
          (this.lateral = this.edge * this.speed * 0.35 + f));
      }
      this.topSpeed = DeterministicMath.max(this.topSpeed, this.speed * 3.6);
      let d = DeterministicMath.atan2(
        DeterministicMath.sin(this.travelHeading + this.skid * 0.72 - this.heading),
        DeterministicMath.cos(this.travelHeading + this.skid * 0.72 - this.heading),
      );
      this.heading += d * (1 - DeterministicMath.exp(-12 * e));
      let m = this.x,
        h = this.z;
      (this.collisionStart.set(this.x, this.y, this.z),
        (this.x += this.velocityX * e),
        (this.z += this.velocityZ * e),
        (this.z = DeterministicMath.max(-22, this.z)));
      let _ = shirakumoCenter(this.z);
      if (DeterministicMath.abs(this.x - _) > 256) {
        let sign = DeterministicMath.sign(this.x - _);
        this.x = _ + sign * 256;
        let n = this.velocityX - shirakumoCourseTangent(this.z) * this.velocityZ;
        sign * n > 0 && ((this.velocityX -= n), (this.speed *= DeterministicMath.exp(-e * 2.8)));
      }
      if (
        !this.finishRun() &&
        (!this.airborne && !this.rail && this.funnelToRail(e, t), !(!this.airborne && this.collideWithSnow()))
      ) {
        if (!this.airborne && !this.rail)
          for (let shirakumoRail of SHIRAKUMO_RAILS) {
            let t = shirakumoRailFrame(shirakumoRail, this.x, this.z);
            if (t.t >= 0 && t.t <= 1 && DeterministicMath.abs(t.side) < shirakumoRail.width / 2 + 0.35 && this.y >= shirakumoRailTop(shirakumoRail, t.t) - 0.4) {
              this.mountRail(shirakumoRail, t.t, this.heading + this.spin + (this.switchStance ? DeterministicMath.PI : 0), this.spinVelocity);
              break;
            }
          }
        if (this.rail) this.slide(e, t);
        else if (!this.airborne) {
          for (let shirakumoJump of SHIRAKUMO_JUMPS)
            if (h <= shirakumoJump.z && this.z > shirakumoJump.z && DeterministicMath.abs(this.x - shirakumoCenter(this.z) - shirakumoJump.offset) < shirakumoJump.width / 2 + 1 && this.speed > 7) {
              let t = shirakumoCenter(this.z) + shirakumoJump.offset,
                n = DeterministicMath.max(t - shirakumoJump.width / 2 + 0.6, DeterministicMath.min(t + shirakumoJump.width / 2 - 0.6, this.x));
              if (this.y < shirakumoTerrainHeight(n, shirakumoJump.z - 0.01) - 1) continue;
              let r = shirakumoRampLaunch(shirakumoJump, this.speed, this.charge, this.travelHeading),
                i = shirakumoRiderSurface(n, shirakumoJump.z - 0.01, this.heading),
                o = leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope);
              ((this.y = shirakumoTerrainHeight(this.x, shirakumoJump.z - 0.01)),
                this.takeoff(r.vertical, r.horizontal, `jump`, o),
                (this.velocityX += shirakumoJump.transfer * 0.22),
                (this.charge = 0));
              break;
            }
          if (
            (this.airborne || this.popOffKicker(m, h, t),
            this.airborne || this.leaveSnowEdge(t),
            this.airborne || this.leaveSnowCrest(e, t),
            !this.airborne &&
              ((this.y = shirakumoTerrainHeight(this.x, this.z)),
              t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
              !t.jump && this.jumpHeld))
          ) {
            let e = shirakumoGroundLaunch(this.x, this.z, this.velocityX, this.velocityZ, this.charge);
            (this.takeoff(e.vertical, DeterministicMath.hypot(e.velocityX, e.velocityZ), `ground`),
              (this.velocityX = e.velocityX),
              (this.velocityZ = e.velocityZ),
              (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
              (this.charge = 0),
              SHIRAKUMO_RAILS.some((shirakumoRail) => {
                if (shirakumoRail.entry !== `pop` || !shirakumoRail.popLaunch) return !1;
                let t = shirakumoRailFrame(shirakumoRail, this.x, this.z),
                  n = t.t * shirakumoRail.length;
                return n >= -shirakumoRailLipRun(shirakumoRail) && n <= 0 && DeterministicMath.abs(t.side) < 3.2;
              }) && (this.railPitchHeld = Number(t.forward) | (Number(t.brake) << 1)));
          }
        }
        if (!(!this.airborne && this.collideWithPark())) {
          if (this.airborne) {
            let r = !airborne;
            if (
              (r ||
                ((this.vy -= SHIRAKUMO_AIR_GRAVITY * e),
                (this.y += this.vy * e),
                (this.airTime += e),
                (this.jumpDistance += DeterministicMath.hypot(this.velocityX, this.velocityZ) * e)),
              this.collideWithSnow())
            )
              return;
            let i = shirakumoTerrainHeight(this.x, this.z),
              o = shirakumoTerrainHeight(this.x, this.z + 0.5) - shirakumoTerrainHeight(this.x, this.z - 0.5),
              s = shirakumoTerrainHeight(this.x + 0.5, this.z) - shirakumoTerrainHeight(this.x - 0.5, this.z),
              c = o * this.velocityZ + s * this.velocityX,
              l = c - this.vy,
              u = l > 0.1 ? DeterministicMath.max(0, this.y - i) / l : 1 / 0;
            this.landingPrepare = shirakumoDamp(DeterministicMath.max(0, this.landingPrepare), 1 - shirakumoTableEase((u - 0.1) / 0.45), 14, e);
            let d = DeterministicMath.abs(t.steer) > 0.06 ? shirakumoClamp(t.steer, -1, 1) : 0,
              f = Number(t.forward && !(this.railPitchHeld & 1)) - Number(t.brake && !(this.railPitchHeld & 2));
            this.airRotation.controlPitch(f, this.switchStance && !t.board, this.flipVelocity, this.rollVelocity);
            let m = DeterministicMath.abs(t.airRoll ?? 0) > 0.06 ? shirakumoClamp(t.airRoll ?? 0, -1, 1) : 0;
            ((this.spinTightness = shirakumoDamp(this.spinTightness, DeterministicMath.abs(d), d ? 12 : 10, e)),
              (this.airGrab = shirakumoDamp(this.airGrab, +!!t.grab, 12, e)));
            let h = shirakumoLerp(SHIRAKUMO_SPIN_RATE, shirakumoLerp(SHIRAKUMO_SPIN_TURN_RATE, SHIRAKUMO_GRAB_SPIN_RATE, this.airGrab), this.spinTightness),
              g = d * h,
              _ = f * h;
            ((this.spinReversal = d * this.spinVelocity < 0 ? 0.12 : DeterministicMath.max(0, this.spinReversal - e)),
              (!f || DeterministicMath.sign(f) !== this.flipReversal) && (this.flipReversal = 0),
              f * this.flipVelocity < -0.12 && (this.flipReversal = DeterministicMath.sign(f)),
              DeterministicMath.abs(_ - this.flipVelocity) < h * 0.05 && (this.flipReversal = 0),
              (this.spinVelocity = shirakumoDampSpin(
                this.spinVelocity,
                g,
                e,
                this.spinReversal > 0 || this.flipReversal !== 0,
                this.flipReversal ? 3.2 : 28,
              )),
              (this.flipVelocity = shirakumoDampSpin(this.flipVelocity, _, e, this.flipReversal !== 0, 3.2)),
              (this.rollVelocity = shirakumoDampSpin(this.rollVelocity, m * h, e, m * this.rollVelocity < 0, 5)),
              this.flipReversal &&
                (this.spinVelocity =
                  DeterministicMath.sign(this.spinVelocity) * DeterministicMath.min(DeterministicMath.abs(this.spinVelocity), DeterministicMath.abs(this.flipVelocity))));
            let v = this.flipReversal ? shirakumoClamp(this.spinVelocity / h, -1, 1) : d;
            this.spinWindup = shirakumoDamp(this.spinWindup, v, d ? 17 : 8, e);
            let y = this.flipReversal ? shirakumoClamp(this.flipVelocity / h, -1, 1) : f;
            ((this.flipWindup = shirakumoDamp(this.flipWindup, y, f ? 24 : 9, e)),
              (this.flipTightness = shirakumoDamp(this.flipTightness, DeterministicMath.abs(y), f ? 14 : 10, e)),
              !f && DeterministicMath.abs(this.flipVelocity) < 0.015 && (this.flipVelocity = 0),
              !d && DeterministicMath.abs(this.spinVelocity) < 0.015 && (this.spinVelocity = 0),
              (this.spin += this.spinVelocity * e),
              (this.flip += this.flipVelocity * e),
              !m && DeterministicMath.abs(this.rollVelocity) < 0.015 && (this.rollVelocity = 0),
              t.cork && this.airTime <= 0.25 && (this.corkSet = !0));
            let b = !!t.cork && this.corkSet;
            this.airRotation.update(this.flipVelocity, this.spinVelocity, e, b, this.rollVelocity, !!t.over && b);
            let x = !!(d || f || m || t.grab),
              S = s * DeterministicMath.sin(this.heading) + o * DeterministicMath.cos(this.heading),
              C =
                !x &&
                SHIRAKUMO_RAILS.some((shirakumoRail) => {
                  for (let item of [0, 0.25, 0.5, 0.75]) {
                    let n = shirakumoRailFrame(shirakumoRail, this.x + this.velocityX * item, this.z + this.velocityZ * item);
                    if (n.t >= 0 && n.t <= 1 && DeterministicMath.abs(n.side) < shirakumoRail.width / 2 + 0.7 && this.y >= shirakumoRailTop(shirakumoRail, n.t) - 0.1)
                      return !0;
                  }
                  return !1;
                }),
              w = DeterministicMath.abs(this.flipVelocity) < 0.1 && DeterministicMath.abs(this.rollVelocity) < 0.1 ? this.spinVelocity / SHIRA_SPIN_DAMPING : 0,
              T =
                this.airRotation.upright > 0.64 &&
                DeterministicMath.abs(this.airRotation.flipAngle) < 0.5 &&
                this.airRotation.inversions === 0 &&
                !this.airRotation.corked &&
                !f &&
                !m &&
                !t.cork &&
                DeterministicMath.abs(this.flipVelocity) < 0.1 &&
                DeterministicMath.abs(this.rollVelocity) < 0.1 &&
                !C,
              ee = t.grab && T,
              te = !!(d || f || m),
              update = this.landingAssist.update(
                e,
                this.airOrientation,
                this.airRotation.landingYaw,
                C ? 0 : S,
                u,
                this.airRotation.speed,
                te || (t.grab && !ee) || (this.airTime < 0.22 && this.vy > 0),
                C,
                C ? 0 : s * DeterministicMath.cos(this.heading) - o * DeterministicMath.sin(this.heading),
                w,
                ee,
              );
            if (
              (this.airRotation.correct(update),
              T && (DeterministicMath.abs(this.spinVelocity) > 0.5 || d) && update.x === 0 && update.y === 0 && update.z === 0)
            ) {
              let t = Number.isFinite(u) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - u) / 1.2)) : 0;
              this.airRotation.correct(
                this.airLevel.update(
                  e,
                  this.airOrientation,
                  this.airRotation.landingYaw,
                  this.airTime,
                  C ? 0 : S,
                  C ? 0 : s * DeterministicMath.cos(this.heading) - o * DeterministicMath.sin(this.heading),
                  t,
                ),
              );
            }
            (t.grab && (this.grabTime += e),
              this.grabLedger.update(e, t.grab, t.grabStyle ?? 0, !!t.board),
              (this.maxAir = DeterministicMath.max(this.maxAir, this.y - shirakumoTerrainHeight(this.x, this.z))),
              this.judgeAir(),
              r || this.funnelInAir(e));
            let ne = !r && this.landOnRail(this.vy >= 0);
            if (!ne && this.collideWithPark()) return;
            if (!ne && !r && this.y <= i && this.vy < 0) {
              ((this.landingImpact = DeterministicMath.max(0, c - this.vy) / DeterministicMath.hypot(1, s, o)),
                (this.y = i),
                (this.airborne = !1),
                (this.landing = 1),
                (this.lastJumpDistance = this.jumpDistance));
              let landingYaw = this.airRotation.landingYaw,
                t = DeterministicMath.abs(DeterministicMath.sin(landingYaw));
              this.landingNormal
                .set(
                  -s * DeterministicMath.cos(this.heading) + o * DeterministicMath.sin(this.heading),
                  1,
                  -s * DeterministicMath.sin(this.heading) - o * DeterministicMath.cos(this.heading),
                )
                .normalize();
              let n = this.landingUp.set(0, 1, 0).applyQuaternion(this.airOrientation).dot(this.landingNormal),
                acos = DeterministicMath.acos(shirakumoClamp(n, -1, 1)),
                l =
                  !this.butter.catchLanding(this, this.airOrientation, this.landingNormal) &&
                  n < 0.25 &&
                  (n < 0 || this.landingImpact > 3 || this.airTime > 0.3),
                u = l ? null : this.butter.landingFor(this),
                d = !l && u !== `faceplant`,
                f = !1;
              if (d) {
                ((this.powderLandingImpact = this.landingImpact),
                  (this.powderLandingAge = 0),
                  (this.powderLanding = powderLanding(this.landingImpact, 0)),
                  this.judgeAir(!0),
                  (this.lastScoreFactors = this.scoreFactors));
                let n = DeterministicMath.round((landingYaw + w) / DeterministicMath.PI);
                DeterministicMath.abs(n) % 2 == 1 &&
                  ((this.switchStance = !this.switchStance),
                  this.airOrientation.multiply(this.stanceTurn.set(0, 1, 0, 0)));
                let i = t >= 0.3 || landingAlignment(this.airOrientation, this.landingNormal),
                  o = !i && this.airTime > 0.65,
                  s = o && this.speed > 3 && this.velocityZ > 0.5 && c < -0.15,
                  l = DeterministicMath.max(0, (this.speed * this.speed + this.vy * c) / (DeterministicMath.hypot(this.speed, c) || 1));
                ((this.speed = shirakumoClamp(l * (o ? 1 : 0.975 - t * 0.065 - shirakumoClamp(acos, 0, 1) * 0.045) + (s ? 2.6 : 0), 0, 43)),
                  (this.landingBoost = s ? 2.2 : 0),
                  this.pushAirLink());
                let d = lineMultiplier(this.chainLinks),
                  landing = i ? sketchyFactor(t) : 1;
                landing < 1 &&
                  this.lastScoreFactors &&
                  (this.lastScoreFactors = {
                    ...this.lastScoreFactors,
                    landing: landing,
                  });
                let h = DeterministicMath.round(DeterministicMath.round(this.chainTricks * d) * landing) + this.chainButter,
                  g = DeterministicMath.round(this.chainGrabs * d * landing),
                  _ = DeterministicMath.round(this.chainRails * d * landing),
                  v = o && this.chainLinks > 0 ? 450 + DeterministicMath.round((h - this.chainButter + g + _) * STOMP_LINE_SHARE) : 0;
                ((this.lastScore = h + g + _ + v),
                  (this.score += this.lastScore),
                  (this.runScore.tricks += h),
                  (this.runScore.grabs += g),
                  (this.runScore.rails += _),
                  (this.runScore.landings += v));
                for (let chainRepeatKey of this.chainRepeatKeys) this.trickTally.set(chainRepeatKey, (this.trickTally.get(chainRepeatKey) ?? 0) + 1);
                let y = this.chain.join(` → `);
                (this.landedJumps++,
                  (this.cleanLandings += Number(o)),
                  (this.totalAirTime += this.airTime),
                  this.lastScore > this.bestCombo &&
                    ((this.bestCombo = this.lastScore), (this.bestTrick = y || `STRAIGHT AIR`)),
                  (this.landingSpin = shirakumoHeadingDelta(landingYaw, n * DeterministicMath.PI)),
                  (this.landingFlip = acos * (DeterministicMath.sign(this.landingUp.z) || 1)),
                  (f = u === `press` && this.butter.pressLanding(this, this.landingImpact)),
                  (this.spin = this.landingSpin),
                  (this.spinVelocity = f ? this.butter.velocity : shirakumoClamp(this.spinVelocity, -3, 3)),
                  (this.landingSettling = !f),
                  (this.notice =
                    this.lastScore > 0 ? (y ? `${i ? `SAVED IT` : `STOMPED`}. ${y}` : o ? `CLEAN LANDING` : ``) : ``),
                  (this.noticeTime = this.notice ? 3 : 0),
                  (this.event = `land`),
                  this.clearChain());
              } else u === `faceplant` ? this.faceplant() : this.beginCrash(this.landingImpact);
              ((this.vy = 0),
                (this.flip = 0),
                (this.trick = ``),
                (this.rollVelocity = 0),
                (this.flipVelocity = 0),
                (this.flipTightness = 0),
                (this.spinTightness = 0),
                (this.landingPrepare = 1),
                f && this.butter.pose(this));
            }
          }
          if (!this.airborne && !airborne && this.landingSettling && !this.grind && this.crashTime <= 0) {
            leanPoseB(
              shirakumoSnowGrade(this.x, this.z, this.heading),
              this.spin,
              this.edge,
              this.groundTarget,
              shirakumoSnowGrade(this.x, this.z, this.heading + DeterministicMath.PI / 2),
            );
            let t = quaternionAngle(this.airOrientation, this.groundTarget);
            (rotateTowards(this.airOrientation, this.groundTarget, DeterministicMath.min(8 * e, t * (1 - DeterministicMath.exp(-18 * e)))),
              t < 0.035 &&
                DeterministicMath.abs(this.spin) < 0.002 &&
                DeterministicMath.abs(this.spinVelocity) < 0.02 &&
                ((this.landingSettling = !1), (this.spin = 0), (this.spinVelocity = 0)));
          }
          ((this.jumpHeld = t.jump), this.finishRun());
        }
      }
    }
  },
  APEX_PROFILE_LENGTH = isNorthPole ? 2700 : 1600,
  APEX_GRADES = isNorthPole ? NORTH_POLE_GRADES : [
    [0, 0.1],
    [35, 0.24],
    [47, 0],
    [65, 0],
    [85, 0.34],
    [130, 0.34],
    [155, 0.07],
    [235, 0.07],
    [255, 0.42],
    [310, 0.42],
    [335, 0.06],
    [415, 0.06],
    [450, 0.42],
    [500, 0.44],
    [540, 0.44],
    [588, 0.28],
    [690, 0.276],
    [750, 0.44],
    [780, 0.44],
    [809, 0.27],
    [920, 0.262],
    [1190, 0.25],
    [1230, 0.26],
    [1250, 0.32],
    [1340, 0.22],
    [1494, 0.1],
    [1540, 0.065],
    [1580, 0.045],
    [1600, 0.025],
  ],
  APEX_TOP_HEIGHT = 984,
  APEX_ANCHOR_INDEX = APEX_GRADES.findIndex(([e]) => e === 155),
  APEX_PROFILE = [];
APEX_PROFILE[APEX_ANCHOR_INDEX] = 47.225;
for (let e = APEX_ANCHOR_INDEX - 1; e >= 0; e--) {
  let t = APEX_GRADES[e],
    n = APEX_GRADES[e + 1];
  APEX_PROFILE[e] = APEX_PROFILE[e + 1] - ((n[0] - t[0]) * (t[1] + n[1])) / 2;
}
for (let e = APEX_ANCHOR_INDEX + 1; e < APEX_GRADES.length; e++) {
  let t = APEX_GRADES[e - 1],
    n = APEX_GRADES[e];
  APEX_PROFILE[e] = APEX_PROFILE[e - 1] + ((n[0] - t[0]) * (t[1] + n[1])) / 2;
}
(APEX_TOP_HEIGHT - APEX_PROFILE[0], APEX_PROFILE[APEX_PROFILE.length - 1] - APEX_PROFILE[0]);
function apexBaseHeightAt(e) {
  let t = DeterministicMath.max(0, DeterministicMath.min(APEX_PROFILE_LENGTH, e)),
    n = 0;
  for (; n + 2 < APEX_GRADES.length && t > APEX_GRADES[n + 1][0]; ) n++;
  let r = APEX_GRADES[n],
    i = APEX_GRADES[n + 1],
    o = i[0] - r[0],
    s = (t - r[0]) / o;
  return APEX_TOP_HEIGHT - APEX_PROFILE[n] - o * (r[1] * s + (i[1] - r[1]) * (s * s * s - (s * s * s * s) / 2));
}
function apexMountainShoulder(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.min(1, (DeterministicMath.abs(e) - 100) / 120));
  if (!n) return 0;
  let r = (t - 760) / 830,
    i = (DeterministicMath.abs(e) - 195) / 120;
  return 28 * n * n * (3 - 2 * n) * DeterministicMath.exp(-i * i - r * r);
}
var _apexSimulationData = {
    snowWalls: !0,
  },
  APEX_RAIL_MODEL = `/models/flowline/rails-v2.glb`,
  APEX_COURSE_LENGTH = APEX_PROFILE_LENGTH,
  APEX_FINISH_Z = APEX_COURSE_LENGTH - 32,
  APEX_LIFT_DURATION = APEX_COURSE_LENGTH / 6,
  apexBaseHeight = apexBaseHeightAt,
  apexCenter = isNorthPole ? northPoleCenter : (e) => 7 * DeterministicMath.sin(e * 0.005) - 3 * DeterministicMath.sin(e * 0.01),
  apexCourseTangent = (e) => apexCenter(e + 0.5) - apexCenter(e - 0.5),
  APEX_BRANCHES = [],
  apexBranchOffset = (e, t) => 0,
  apexLineDistance = (e, t) => DeterministicMath.abs(e - apexCenter(t)),
  apexJump = (e, height, n, r = {}) => ({
    z: e,
    height: height,
    name: n,
    offset: 0,
    width: 18,
    lipAngle: 32,
    lipLength: 3,
    landingRise: -6,
    run: 42,
    table: 20,
    landing: 110,
    kind: `kicker`,
    kick: `high`,
    transfer: 0,
    main: !0,
    approach: 56,
    mound: {
      height: 10,
    },
    ...r,
  }),
  APEX_JUMPS = [
    apexJump(630, 16, `FIRST WALL`, {
      table: 8,
      landing: 140,
    }),
    apexJump(855, 18, `HIGH TIDE`, {
      width: 20,
      lipAngle: 34,
      run: 46,
      table: 12,
      landing: 145,
      mound: {
        height: 12,
      },
    }),
    apexJump(1075, 20, `STEEZ EIGHT`, {
      width: 22,
      lipAngle: 35,
      run: 50,
      table: 14,
      landing: 135,
      mound: {
        height: 14,
      },
    }),
    apexJump(1310, 13, `LAST LIGHT`, {
      width: 18,
      lipAngle: 30,
      run: 36,
      table: 14,
      landing: 170,
      approach: 40,
      mound: {
        height: 8,
      },
    }),
    apexJump(1310, 9, `SIDE HIP`, {
      offset: -34,
      width: 10,
      lipAngle: 27,
      run: 30,
      table: 16,
      landing: 112,
      kind: `hip`,
      transfer: 2,
      main: !1,
      approach: 38,
      mound: {
        height: 5,
      },
    }),
  ];
if (isRidgeline)
  APEX_JUMPS = [
    apexJump(620, 11, "WELCOME SIGN", {
      width: 24,
      lipAngle: 29,
      run: 38,
      table: 10,
      landing: 140,
      approach: 50,
      mound: { height: 8 },
    }),
    apexJump(640, 6, "BUS STOP STEP-UP", {
      offset: -34,
      kind: "step-up",
      width: 12,
      lipAngle: 27,
      landingRise: 1.5,
      run: 28,
      table: 24,
      landing: 72,
      main: false,
      approach: 36,
      mound: { height: 5 },
    }),
    apexJump(855, 15, "BLUEBIRD", { width: 22, lipAngle: 32, run: 44, table: 12, landing: 140, mound: { height: 11 } }),
    apexJump(855, 8, "GAS STATION HIP", {
      offset: -34,
      width: 10,
      lipAngle: 27,
      run: 30,
      table: 16,
      landing: 100,
      kind: "hip",
      transfer: 2,
      main: false,
      approach: 36,
      mound: { height: 5 },
    }),
    apexJump(1075, 20, "STEEZ TOWN", { width: 24, lipAngle: 35, run: 50, table: 14, landing: 135, mound: { height: 14 } }),
    apexJump(1075, 6, "ROOFTOP STEP-UP", {
      offset: 34,
      kind: "step-up",
      width: 12,
      lipAngle: 27,
      landingRise: 1.5,
      run: 28,
      table: 24,
      landing: 72,
      main: false,
      approach: 36,
      mound: { height: 5 },
    }),
    apexJump(1310, 13, "LAST CALL", {
      width: 20,
      lipAngle: 30,
      run: 36,
      table: 14,
      landing: 170,
      approach: 40,
      mound: { height: 8 },
    }),
  ];
if (isNorthPole)
  APEX_JUMPS = [
    apexJump(560, 22, "REINDEER RUN", { width: 24, lipAngle: 33, run: 54, table: 14, landing: 175, approach: 60, mound: { height: 14 } }),
    apexJump(1000, 24, "SLEIGH BELLS", { width: 24, lipAngle: 35, run: 58, table: 16, landing: 185, approach: 60, mound: { height: 16 } }),
    apexJump(1000, 8, "THE CHIMNEY", {
      offset: -38,
      kind: "step-up",
      width: 14,
      lipAngle: 30,
      landingRise: 2.5,
      run: 32,
      table: 26,
      landing: 80,
      main: false,
      approach: 40,
      mound: { height: 6 },
    }),
    apexJump(1440, 26, "NORTHERN LIGHTS", { width: 26, lipAngle: 36, run: 62, table: 16, landing: 195, approach: 64, mound: { height: 18 } }),
    apexJump(1440, 9, "PRESENT DROP", {
      offset: 38,
      width: 12,
      lipAngle: 28,
      run: 32,
      table: 16,
      landing: 110,
      kind: "hip",
      transfer: 2,
      main: false,
      approach: 40,
      mound: { height: 5 },
    }),
    apexJump(1900, 30, "MISTLETOE", { width: 28, lipAngle: 34, run: 56, table: 20, landing: 220, approach: 70, mound: { height: 20 } }),
    apexJump(2330, 22, "SANTA'S SEND", { width: 26, lipAngle: 33, run: 54, table: 14, landing: 180, approach: 60, mound: { height: 14 } }),
  ];
for (let apexJump of APEX_JUMPS) {
  let t = apexJump.z - apexJump.run,
    n = kickerShape(apexJump.run, apexJump.lipLength, apexJump.lipAngle, apexBaseHeight(t + 0.5) - apexBaseHeight(t - 0.5));
  ((apexJump.height = apexBaseHeight(t) + n.rise - apexBaseHeight(apexJump.z)),
    (apexJump.mound.landingBias = apexJump.z < 1e3 ? 0.35 : 0.8),
    (apexJump.mound.levelLanding = !0),
    (apexJump.mound.shoulder = apexJump.main ? 9 : 4),
    (apexJump.mound.wall = apexJump.main ? 7 : 5),
    (apexJump.mound.height = apexJump.height - (apexJump.main ? (apexJump.run >= 50 ? 7 : apexJump.run >= 46 ? 6.5 : apexJump.run >= 40 ? 6 : 5) : 3.5)));
}
var apexRail = (e, offset, n, r, i = {}) => ({
    z: e,
    offset: offset,
    length: n,
    name: r,
    width: 0.2,
    build: `box`,
    profile: `flat`,
    angle: 0,
    height: 2.65,
    entry: `pop`,
    popLaunch: `ballistic`,
    entryRun: 18,
    entryGap: 4,
    entryHeight: 1.7,
    popAngle: 3,
    ...i,
  }),
  APEX_JIB_SECTIONS = [
    {
      name: `01 / STREET LINK`,
      start: 166,
      end: 296,
      halfWidth: 34,
    },
    {
      name: `02 / SWITCH YARD`,
      start: 346,
      end: 496,
      halfWidth: 34,
    },
  ],
  apexJibSectionCenter = (apexJibSection, t) => apexCenter(t),
  APEX_RAIL_PAIRS = [
    [
      apexRail(178, 0, 20, `STREETBAR`, {
        exitLanding: !1,
      }),
      apexRail(202, 0, 34, `FLAT DOWN`, {
        build: `tube`,
        width: 0.148,
        profile: `down`,
        height: 0.95,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(178, -18, 21, `TWINBAR`, {
        build: `twin`,
        width: 0.212,
        exitLanding: !1,
      }),
      apexRail(203, -18, 34, `DFD`, {
        profile: `down-flat-down`,
        height: 0.94,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(178, 18, 20, `ROUND BAR`, {
        build: `tube`,
        width: 0.148,
        entry: `ride`,
        entryRun: 14,
        exitLanding: !1,
      }),
      apexRail(202, 18, 28, `RAINBOW`, {
        build: `tube`,
        profile: `rainbow`,
        width: 0.148,
        height: 1.05,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(358, 0, 32, `LONG PIPE`, {
        build: `tube`,
        width: 0.6,
        finish: `worn-tank`,
        paint: `#377dad`,
        exitLanding: !1,
      }),
      apexRail(392, 0, 48, `PIPE EXIT`, {
        build: `tube`,
        width: 0.6,
        finish: `worn-tank`,
        paint: `#377dad`,
        height: 1.05,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(358, -18, 27, `FLAT DECK`, {
        exitLanding: !1,
      }),
      apexRail(389, -18, 53, `BACKSIDE DOWN`, {
        build: `tube`,
        width: 0.148,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(358, 18, 22, `STAIR ENTRY`, {
        exitLanding: !1,
      }),
      apexRail(382, 18, 58, `STAIR DOWN`, {
        stairs: {
          width: 3.6,
          steps: 72,
          clearance: 2,
          railSide: `right`,
        },
        entry: `transfer`,
      }),
    ],
  ];
if (isRidgeline) {
  APEX_JIB_SECTIONS = [
    { name: `01 / MAIN STREET`, start: 166, end: 296, halfWidth: 34 },
    { name: `02 / TOWN SQUARE`, start: 346, end: 496, halfWidth: 34 },
  ];
  APEX_RAIL_PAIRS = [
    [
      apexRail(178, 0, 22, `CURB`, { exitLanding: !1 }),
      apexRail(204, 0, 30, `KINKED HANDRAIL`, {
        build: `tube`,
        width: 0.148,
        profile: `down-flat-down`,
        height: 0.95,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(178, -18, 21, `BIKE RACK`, { build: `twin`, width: 0.212, exitLanding: !1 }),
      apexRail(203, -18, 32, `RAINBOW ARCH`, {
        build: `tube`,
        profile: `rainbow`,
        width: 0.148,
        height: 1.05,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(178, 18, 20, `PARK BENCH`, { exitLanding: !1 }),
      apexRail(202, 18, 30, `STREET DOWN`, { build: `tube`, width: 0.148, profile: `down`, height: 0.95, entry: `transfer` }),
    ],
    [
      apexRail(358, 0, 24, `FOUNTAIN LEDGE`, { exitLanding: !1 }),
      apexRail(386, 0, 52, `MARKET DFD`, { profile: `down-flat-down`, height: 0.94, entry: `transfer` }),
    ],
    [
      apexRail(358, -18, 32, `WATER MAIN`, {
        build: `tube`,
        width: 0.6,
        finish: `worn-tank`,
        paint: `#c4473a`,
        exitLanding: !1,
      }),
      apexRail(392, -18, 46, `PIPE DOWN`, {
        build: `tube`,
        width: 0.6,
        finish: `worn-tank`,
        paint: `#c4473a`,
        height: 1.05,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(358, 18, 22, `TOWN HALL ENTRY`, { exitLanding: !1 }),
      apexRail(382, 18, 58, `TOWN HALL STAIRS`, {
        stairs: { width: 3.6, steps: 72, clearance: 2, railSide: `right` },
        entry: `transfer`,
      }),
    ],
    [
      apexRail(585, 34, 20, `FENCE LINE`, { exitLanding: !1 }),
      apexRail(609, 34, 36, `FENCE DOWN`, { build: `tube`, width: 0.148, profile: `down`, height: 0.95, entry: `transfer` }),
    ],
    [
      apexRail(840, 34, 22, `POWER LINE`, { build: `twin`, width: 0.212, exitLanding: !1 }),
      apexRail(866, 34, 40, `POWER DFD`, { profile: `down-flat-down`, height: 0.94, entry: `transfer` }),
    ],
    [
      apexRail(1060, -34, 24, `ALLEY BOX`, { exitLanding: !1 }),
      apexRail(1088, -34, 44, `ALLEY RAINBOW`, {
        build: `tube`,
        profile: `rainbow`,
        width: 0.148,
        height: 1.05,
        entry: `transfer`,
      }),
    ],
    [
      apexRail(1290, 34, 22, `LAST STOP`, {
        build: `tube`,
        width: 0.6,
        finish: `worn-tank`,
        paint: `#e2c36d`,
        exitLanding: !1,
      }),
      apexRail(1316, 34, 44, `LAST STOP DOWN`, {
        build: `tube`,
        width: 0.6,
        finish: `worn-tank`,
        paint: `#e2c36d`,
        height: 1.05,
        entry: `transfer`,
      }),
    ],
  ];
}
if (isNorthPole) {
  // A pure speed-and-air line: no street rail sections.
  APEX_JIB_SECTIONS = [];
  APEX_RAIL_PAIRS = [];
}
for (let [apexRailPair, t] of APEX_RAIL_PAIRS) {
  apexRailPair.z < 300 && (apexRailPair.height = apexRailPair.offset > 1 ? 2.4 : 3);
  let atan = DeterministicMath.atan(apexCourseTangent(apexRailPair.z));
  ((t.z = apexRailPair.z + DeterministicMath.cos(atan) * (apexRailPair.length + 3)), (t.height = apexRailPair.z < 300 ? 2.15 : 2.1), (t.exitLanding = !1));
  let r = t.z - apexRailPair.z;
  ((t.offset = apexCenter(apexRailPair.z) + apexRailPair.offset + DeterministicMath.tan(atan) * r - apexCenter(t.z)), (t.angle = ((atan - DeterministicMath.atan(apexCourseTangent(t.z))) * 180) / DeterministicMath.PI));
}
var APEX_RAILS = APEX_RAIL_PAIRS.flat(),
  APEX_PAIR_PLATFORMS = APEX_RAIL_PAIRS.map(([e, t]) => ({
    start: e.z - 13,
    end: t.z + t.length + 1,
    offset: e.offset,
    height: e.offset < -1 ? 2.3 : e.offset > 1 ? 1.4 : 2.8,
    stepRise: e.offset > 1 && e.z < 300 ? 4.4 : 0,
    ...(e.z > 300
      ? {
          height: DeterministicMath.abs(e.offset) < 1 ? 5 : 7,
          level: e.z,
          descent: {
            start: e.z + e.length + 0.5,
            end: t.z + t.length,
            drop: e.offset < -1 || e.offset > 1 ? 12 : 10.5,
          },
        }
      : {}),
    halfWidth: 6,
    cut: e.z < 300 && e.offset <= 0 ? 0.45 : 0.7,
    approach: e.z < 300 ? 64 : 86,
    downhillApproach: !0,
    exit: 20,
  })),
  APEX_DECK_PLATFORMS = (isNorthPole ? [] : [244, 444]).map((item) => ({
    start: item,
    end: item,
    offset: 0,
    height: 1.8,
    halfWidth: 27,
    cut: 5,
    approach: 18,
    exit: 52,
  })),
  APEX_JIB_PLATFORMS = [...APEX_PAIR_PLATFORMS, ...APEX_DECK_PLATFORMS];
for (let apexRail of APEX_RAILS) apexRail.build === `tube` && !apexRail.paint && (apexRail.paint = `#8074c5`);
var APEX_ROLLERS = [],
  APEX_PARK_BANKS = [],
  APEX_SNOW_FORMS = [],
  APEX_ZONES = [
    [0, `DROP IN`],
    [125, `BREMS / STREET LINK`],
    [166, `STREET LINK`],
    [260, `DROP / SWITCH YARD`],
    [312, `BREMS / SWITCH YARD`],
    [346, `SWITCH YARD`],
    [465, `DROP / FIRST WALL`],
    [570, `FIRST WALL`],
    [760, `HIGH TIDE`],
    [977, `STEEZ EIGHT`],
    [1250, `LAST LIGHT`],
    [1515, `UTLØP / BREMS`],
    [1540, `FINISH`],
  ],
  ridgelineZones =
    isRidgeline &&
    (APEX_ZONES = [
      [0, "RIDGELINE / DROP IN"],
      [166, "MAIN STREET"],
      [312, "BREMS / TOWN SQUARE"],
      [346, "TOWN SQUARE"],
      [465, "DROP / WELCOME SIGN"],
      [570, "WELCOME SIGN / BUS STOP"],
      [760, "BLUEBIRD / GAS STATION"],
      [977, "STEEZ TOWN / ROOFTOP"],
      [1250, "LAST CALL / LAST STOP"],
      [1515, "RUNOUT"],
      [1540, "FINISH"],
    ]),
  northPoleZones =
    isNorthPole &&
    (APEX_ZONES = [
      [0, "NORTH POLE / DROP IN"],
      [170, "CANDY CANE CHUTE"],
      [380, "REINDEER RUN"],
      [770, "DROP / TINSEL TRAIL"],
      [890, "SLEIGH BELLS / THE CHIMNEY"],
      [1220, "DROP / FROST FALLS"],
      [1330, "NORTHERN LIGHTS / PRESENT DROP"],
      [1670, "DROP / ICICLE WALL"],
      [1790, "MISTLETOE"],
      [2140, "DROP / GINGERBREAD GULLY"],
      [2240, "SANTA'S SEND"],
      [2560, "GINGERBREAD VILLAGE"],
      [2668, "FINISH"],
    ]),
  apexCourse = __export({
    AIR_ANGLE: () => APEX_AIR_ANGLE,
    AIR_GRAVITY: () => APEX_AIR_GRAVITY,
    AIR_RATE: () => APEX_AIR_RATE,
    AIR_REACH: () => 1,
    AIR_WINDOW: () => APEX_AIR_WINDOW,
    BRANCHES: () => APEX_BRANCHES,
    COURSE_LENGTH: () => APEX_COURSE_LENGTH,
    COURSE_WIDTH: () => 260,
    FINISH_HALF_WIDTH: () => 22,
    FINISH_Z: () => APEX_FINISH_Z,
    FLAT_SLAM: () => 33,
    FLIP_RATE: () => APEX_FLIP_RATE,
    FORWARD_TUCK_SPEED: () => 18,
    FORWARD_TUCK_TIME: () => APEX_FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => APEX_FUNNEL_ANGLE,
    FUNNEL_PULL: () => APEX_FUNNEL_PULL,
    FUNNEL_REACH: () => APEX_FUNNEL_REACH,
    GRAB_SPIN_RATE: () => APEX_GRAB_SPIN_RATE,
    JIB_PLATFORMS: () => APEX_JIB_PLATFORMS,
    JIB_SECTIONS: () => APEX_JIB_SECTIONS,
    JUMPS: () => APEX_JUMPS,
    KICKER_BACK: () => APEX_KICKER_BACK,
    LIFT_DURATION: () => APEX_LIFT_DURATION,
    LIFT_SPEED: () => 6,
    LIFT_TOWER_SPACING: () => 190,
    PARK_BANKS: () => APEX_PARK_BANKS,
    PARK_ENTRY_Z: () => 61,
    POP_CATCH: () => APEX_POP_CATCH,
    POP_CLEAR: () => APEX_POP_CLEAR,
    POP_CLIMB: () => APEX_POP_CLIMB,
    POP_GAP: () => APEX_POP_GAP,
    POP_KICK: () => 24,
    POP_STEP: () => APEX_POP_STEP,
    RAILS: () => APEX_RAILS,
    RAIL_HOPS: () => 2,
    RAIL_LIP: () => APEX_RAIL_LIP,
    RAIL_PULL: () => APEX_RAIL_PULL,
    RAIL_SPIN_RATE: () => APEX_RAIL_SPIN_RATE,
    RAIL_SWAPS: () => 2,
    ROLLERS: () => APEX_ROLLERS,
    SNOW_FORMS: () => APEX_SNOW_FORMS,
    SPIN_RATE: () => APEX_SPIN_RATE,
    SPIN_TURN_RATE: () => APEX_SPIN_TURN_RATE,
    SkiSimulation: () => ApexSimulation,
    UP_RUN: () => 3,
    UP_START: () => APEX_UP_START,
    ZONES: () => APEX_ZONES,
    baseHeight: () => apexBaseHeight,
    branchOffset: () => apexBranchOffset,
    cabinTravel: () => apexCabinTravel,
    center: () => apexCenter,
    clamp: () => apexClamp,
    climbsOut: () => apexClimbsOut,
    courseTangent: () => apexCourseTangent,
    damp: () => apexDamp,
    groundHeight: () => apexGroundHeight,
    groundLaunch: () => apexGroundLaunch,
    groundPop: () => apexGroundPop,
    jibGrooming: () => apexJibGrooming,
    jibLips: () => apexJibLips,
    jibSectionCenter: () => apexJibSectionCenter,
    jibTerraces: () => apexJibTerraces,
    jumpCenter: () => apexJumpCenter,
    jumpStyle: () => apexJumpStyle,
    lerp: () => apexLerp,
    liftX: () => apexLiftX,
    lineDistance: () => apexLineDistance,
    mountainHeight: () => apexMountainHeight,
    mountainShoulder: () => apexMountainShoulder,
    onKickerWall: () => apexOnKickerWall,
    parkBanks: () => apexParkBanks,
    parkGrooming: () => apexParkGrooming,
    popLine: () => apexPopLine,
    railCrest: () => apexRailCrest,
    railFrame: () => apexRailFrame,
    railHeading: () => apexRailHeading,
    railLipRun: () => apexRailLipRun,
    railPoint: () => apexRailPoint,
    railPopGap: () => apexRailPopGap,
    railTop: () => apexRailTop,
    rampHeight: () => apexRampHeight,
    rampLaunch: () => apexRampLaunch,
    riderSurface: () => apexRiderSurface,
    sculptedSnow: () => apexSculptedSnow,
    snowGrade: () => apexSnowGrade,
    snowSurface: () => apexSnowSurface,
    terrainHeight: () => apexTerrainHeight,
    zoneAt: () => apexZoneAt,
  }),
  apexClamp = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  apexLerp = (e, t, n) => e + (t - e) * n,
  apexDamp = (e, t, n, r) => apexLerp(e, t, 1 - DeterministicMath.exp(-n * r)),
  apexLandingEase = (e) => {
    let t = apexClamp(e, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  },
  apexTableEase = (e) => {
    let t = apexClamp(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  APEX_ENTRY_X = apexCenter(61),
  APEX_ENTRY_HEADING = DeterministicMath.atan(apexCourseTangent(61)),
  APEX_ENTRY_COS = DeterministicMath.cos(APEX_ENTRY_HEADING),
  APEX_ENTRY_SIN = DeterministicMath.sin(APEX_ENTRY_HEADING),
  APEX_ENTRY_HEIGHT = apexBaseHeight(53),
  apexJumpStyle = (e) => (e.kick === `high` ? `HIGH KICK` : e.kind === `step-up` ? `STEP UP` : e.kind === `hip` ? `HIP` : `FLOW`),
  _apexJumpCenterMap = new Map();
function apexJumpCenter(apexJump, t) {
  let get = _apexJumpCenterMap.get(apexJump);
  (!get || !Object.is(get.z, apexJump.z)) &&
    _apexJumpCenterMap.set(
      apexJump,
      (get = {
        z: apexJump.z,
        x: apexCenter(apexJump.z),
        tangent: apexCourseTangent(apexJump.z),
      }),
    );
  let r = DeterministicMath.max(0, t - apexJump.z),
    i = get.x + get.tangent * r;
  return apexLerp(apexCenter(t), i, apexTableEase(r / apexJump.table)) + apexJump.offset + apexJump.transfer * apexClamp(r / 65, 0, 1);
}
function apexRampLaunch(apexJump, speed, charge, travelHeading = 0) {
  let i = DeterministicMath.atan(DeterministicMath.tan((apexJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.max(0.2, DeterministicMath.cos(travelHeading))),
    o = 1.2 + apexClamp(charge, 0, 1) * 2.2;
  return {
    horizontal: speed * DeterministicMath.cos(i) - o * DeterministicMath.sin(i),
    vertical: speed * DeterministicMath.sin(i) + o * DeterministicMath.cos(i),
  };
}
var APEX_POP_CLIMB = DeterministicMath.tan((12 * DeterministicMath.PI) / 180),
  apexOnHalfpipeKicker = (e, t) =>
    APEX_JUMPS.some((apexJump) => {
      if (t < apexJump.z - apexJump.run || t > apexJump.z + 1) return !1;
      let r = apexJumpCenter(apexJump, t),
        i = DeterministicMath.abs(e - r) - apexJump.width / 2;
      return i >= 0 && i < 1.5 && apexTerrainHeight(e, t) < apexTerrainHeight(r + DeterministicMath.sign(e - r) * (apexJump.width / 2 - 0.6), t) - 1;
    }),
  apexOnKickerWall = (e, t) => {
    let n = !1;
    for (let apexJump of APEX_JUMPS) {
      let i = t - apexJump.z,
        mound = apexJump.mound;
      if (i < -apexJump.run || i > apexJump.table + apexJump.landing) continue;
      let s = mound?.shoulder ?? 3,
        c = DeterministicMath.abs(e - apexJumpCenter(apexJump, t)) - apexJump.width / 2;
      if (c <= (mound?.height ? s - 1 : 1)) return !1;
      n ||= !!mound?.height && c < s + (mound.wall ?? 4) + 1;
    }
    return n;
  },
  APEX_MAX_WALK_SLOPE = DeterministicMath.tan((60 * DeterministicMath.PI) / 180);
function apexSteepAhead(e, t, n, r) {
  for (let i = 1; i <= 5; i++) {
    let a = terrainSlope(apexTerrainHeight, e + (n * i) / 10, t + (r * i) / 10);
    if (a.length >= APEX_MAX_WALK_SLOPE && a.dx * n + a.dz * r > 0) return !0;
  }
  return !1;
}
function apexGroundLaunch(e, t, velocityX, velocityZ, i) {
  let { slope, crossSlope } = apexRiderSurface(e, t, 0),
    c = APEX_JUMPS.some((apexJump) => t >= apexJump.z - apexJump.run && t <= apexJump.z && DeterministicMath.abs(e - apexJumpCenter(apexJump, t)) < apexJump.width / 2);
  if (!c) {
    let n = apexTerrainHeight(e, t);
    (apexSteepAhead(e, t, 1, 0) ? (crossSlope = (n - apexTerrainHeight(e - 0.5, t)) / 0.5) : apexSteepAhead(e, t, -1, 0) && (crossSlope = (apexTerrainHeight(e + 0.5, t) - n) / 0.5),
      apexSteepAhead(e, t, 0, 1) ? (slope = (n - apexTerrainHeight(e, t - 0.5)) / 0.5) : apexSteepAhead(e, t, 0, -1) && (slope = (apexTerrainHeight(e, t + 0.5) - n) / 0.5));
  }
  let l = (c ? 1.2 + apexClamp(i, 0, 1) * 2.2 : 3.6 + apexClamp(i, 0, 1) * 2.6) / DeterministicMath.hypot(crossSlope, 1, slope),
    u = crossSlope * velocityX + slope * velocityZ,
    d = DeterministicMath.hypot(velocityX, velocityZ) * APEX_POP_CLIMB;
  return {
    velocityX: velocityX - crossSlope * l,
    velocityZ: velocityZ - slope * l,
    vertical: (u > d && (apexOnHalfpipeKicker(e, t) || apexOnKickerWall(e, t)) ? d : u) + l,
  };
}
var apexGroundPop = (e, t, velocityX, velocityZ, i) => apexGroundLaunch(e, t, velocityX, velocityZ, i).vertical;
function apexKickerSideHeight(apexJump, t, n) {
  let r = apexJumpCenter(apexJump, n),
    i = DeterministicMath.max(0.6, apexJump.width / 2 - 0.05),
    o = DeterministicMath.max(r - i, DeterministicMath.min(r + i - 1, t - 0.5));
  return apexTerrainHeight(o + 1, n) - apexTerrainHeight(o, n);
}
function apexSnowGrade(e, t, travelHeading) {
  for (let apexJump of APEX_JUMPS)
    if (t <= apexJump.z && t >= apexJump.z - apexJump.lipLength + 0.5 && DeterministicMath.abs(e - apexJumpCenter(apexJump, t)) < apexJump.width / 2)
      return apexKickerSideHeight(apexJump, e, t) * DeterministicMath.sin(travelHeading) + DeterministicMath.tan((apexJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.cos(travelHeading);
  let r = DeterministicMath.sin(travelHeading) * 0.5,
    i = DeterministicMath.cos(travelHeading) * 0.5;
  return apexTerrainHeight(e + r, t + i) - apexTerrainHeight(e - r, t - i);
}
function apexRiderSurface(e, t, heading, r = !1) {
  let i = apexTerrainHeight(e + 0.5, t) - apexTerrainHeight(e - 0.5, t),
    o = apexTerrainHeight(e, t + 0.5) - apexTerrainHeight(e, t - 0.5),
    lip = 0;
  for (let apexJump of APEX_JUMPS)
    if (t <= apexJump.z && t > apexJump.z - apexJump.lipLength - 3 && DeterministicMath.abs(e - apexJumpCenter(apexJump, t)) < apexJump.width / 2) {
      ((lip = apexTableEase((t - apexJump.z + apexJump.lipLength + 3) / 3)),
        (i = apexKickerSideHeight(apexJump, e, t)),
        t >= apexJump.z - apexJump.lipLength + 0.5 && (o = DeterministicMath.tan((apexJump.lipAngle * DeterministicMath.PI) / 180)));
      break;
    }
  if (r)
    for (let apexRail of APEX_RAILS) {
      let r = apexRailFrame(apexRail, e, t);
      if (r.t >= 0 && r.t <= 1 && DeterministicMath.abs(r.side) < 0.8) {
        let e = DeterministicMath.max(0, r.t - 0.01),
          t = DeterministicMath.min(1, r.t + 0.01),
          s = apexRailHeading(apexRail),
          c = (apexRailTop(apexRail, t) - apexRailTop(apexRail, e)) / ((t - e) * apexRail.length);
        ((i = DeterministicMath.sin(s) * c), (o = DeterministicMath.cos(s) * c));
        break;
      }
    }
  return {
    slope: i * DeterministicMath.sin(heading) + o * DeterministicMath.cos(heading),
    crossSlope: i * DeterministicMath.cos(heading) - o * DeterministicMath.sin(heading),
    lip: lip,
  };
}
var _apexRailFrameOfWeakMap = new WeakMap();
function apexRailFrameOf(apexRail) {
  let get = _apexRailFrameOfWeakMap.get(apexRail);
  if (!get) {
    let n = DeterministicMath.atan(apexCourseTangent(apexRail.z)) + (apexRail.angle * DeterministicMath.PI) / 180;
    ((get = {
      h: n,
      sin: DeterministicMath.sin(n),
      cos: DeterministicMath.cos(n),
      c: apexCenter(apexRail.z),
    }),
      _apexRailFrameOfWeakMap.set(apexRail, get));
  }
  return get;
}
var apexRailHeading = (apexRail) => apexRailFrameOf(apexRail).h;
function apexRailPoint(apexRail, t) {
  let apexRailFrame = apexRailFrameOf(apexRail);
  return {
    x: apexRailFrame.c + apexRail.offset + apexRailFrame.sin * apexRail.length * t,
    z: apexRail.z + apexRailFrame.cos * apexRail.length * t,
  };
}
function apexRailFrame(apexRail, t, n) {
  let apexRailFrame = apexRailFrameOf(apexRail),
    i = t - apexRailFrame.c - apexRail.offset,
    a = n - apexRail.z;
  return {
    t: (i * apexRailFrame.sin + a * apexRailFrame.cos) / apexRail.length,
    side: i * apexRailFrame.cos - a * apexRailFrame.sin,
  };
}
var APEX_RAIL_PROFILES = {
    flat: () => 0,
    kink: (e) => (e < 0.3 ? 0.65 * apexTableEase(e / 0.3) : e < 0.62 ? 0.65 : 0.65 * (1 - apexTableEase((e - 0.62) / 0.38))),
    down: (e) => 0.35 - 0.6 * e,
    "down-flat-down": (e) => (e < 0.28 ? 0.36 * (1 - apexTableEase(e / 0.28)) : e < 0.64 ? 0 : -0.25 * apexTableEase((e - 0.64) / 0.36)),
    rainbow: (e) => 1.5 * DeterministicMath.sin(DeterministicMath.PI * e),
    cannon: (e) => 1.9 * DeterministicMath.pow(apexTableEase((e - 0.55) / 0.45), 1.3),
  },
  APEX_UP_START = 0.5,
  apexClimbsOut = (apexRail) => apexRail.entry === `ride` && apexRail.profile !== `rainbow`,
  apexRailClimb = (apexRail, i) => (apexClimbsOut(apexRail) ? -APEX_UP_START * (1 - apexTableEase((i * apexRail.length) / 3)) : 0);
function apexRailTop(apexRail, t) {
  let n = apexRailPoint(apexRail, 0),
    r = apexRailPoint(apexRail, 1),
    i = apexClamp(t, 0, 1);
  return apexLerp(apexGroundHeight(n.x, n.z), apexGroundHeight(r.x, r.z), i) + apexRail.height + APEX_RAIL_PROFILES[apexRail.profile](i) + apexRailClimb(apexRail, i);
}
var APEX_RAIL_LIP = 8.5,
  apexRailLipRun = (apexRail) => apexRail.entryRun ?? 8.5,
  APEX_POP_GAP = 2.5,
  APEX_POP_STEP = 0.8,
  APEX_POP_CLEAR = 0.35,
  APEX_POP_CATCH = 0.45,
  apexRailPopGap = (apexRail) => apexRail.entryGap ?? 2.5,
  apexPopLine = (apexRail) => apexRailTop(apexRail, 0) - ((apexRailTop(apexRail, 0.1) - apexRailTop(apexRail, 0)) / (0.1 * apexRail.length)) * apexRailPopGap(apexRail),
  APEX_AIR_GRAVITY = 17.5,
  apexRailCrest = (apexRail) => (apexRail.entry === `pop` ? -apexRailPopGap(apexRail) : 0),
  _apexRailPopFrameWeakMap = new WeakMap();
function apexRailPopFrame(apexRail) {
  let get = _apexRailPopFrameWeakMap.get(apexRail);
  if (!get) {
    let n = apexRailPopGap(apexRail),
      r = apexRailPoint(apexRail, -n / apexRail.length),
      i = apexRail.entryHeight ?? apexPopLine(apexRail) - (apexRail.popStep ?? 0.8) - apexGroundHeight(r.x, r.z),
      o = apexRailHeading(apexRail),
      s = DeterministicMath.sin(o) * 0.5,
      c = DeterministicMath.cos(o) * 0.5,
      l = apexRail.popLaunch === `ballistic` ? apexGroundHeight(r.x + s, r.z + c) - apexGroundHeight(r.x - s, r.z - c) : 0;
    ((get = {
      height: i,
      power: ((DeterministicMath.tan(((apexRail.popAngle ?? 24) * DeterministicMath.PI) / 180) - l) * (apexRailLipRun(apexRail) - n)) / i,
    }),
      _apexRailPopFrameWeakMap.set(apexRail, get));
  }
  return get;
}
function apexJibLips(e, t) {
  let n = 0;
  for (let apexRail of APEX_RAILS) {
    let i = apexRailFrame(apexRail, e, t),
      o = i.t * apexRail.length;
    if (apexRail.entry === `transfer` && o < 0) continue;
    let s = apexRailLipRun(apexRail);
    if (o < -s || o > apexRail.length + 14 || DeterministicMath.abs(i.side) > 4.2) continue;
    let c = apexRail.height + APEX_RAIL_PROFILES[apexRail.profile](0) + apexRailClimb(apexRail, 0),
      l = apexTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6),
      u;
    if (apexRail.entry === `pop`) {
      let n = apexRailPopFrame(apexRail),
        i = apexRailPopGap(apexRail);
      if (apexRail.popLaunch === `manual` && o <= -i) {
        let c = apexRailPoint(apexRail, -i / apexRail.length),
          l = apexGroundHeight(c.x, c.z) + n.height;
        u = DeterministicMath.max(0, l - apexGroundHeight(e, t)) * apexTableEase((o + s) / (s - i - 1.5));
      } else if (apexRail.popLaunch === `ballistic` && o <= -i) {
        let e = (o + s) / (s - i);
        u = n.height * (apexTableEase(e) + (e * e * e - e * e) * n.power);
      } else u = o <= -i ? n.height * DeterministicMath.pow((o + s) / (s - i), n.power) : n.height * (1 - apexTableEase((o + i) / 1.4));
    } else u = apexRail.entry === `transfer` ? 0 : c * (o <= 0 ? apexTableEase(1 + o / s) : 1 - apexTableEase(o / 3));
    let d = o - apexRail.length,
      f =
        (apexRail.exitLanding === !1 ? 0 : 1) *
        apexTableEase((d + 0.5) / 3) *
        (1 - apexTableEase((d - 2) / 12)) *
        DeterministicMath.min(0.42, DeterministicMath.max(0, apexRail.height + APEX_RAIL_PROFILES[apexRail.profile](1) - 0.3)),
      p =
        apexTableEase((o - 2) / 5) *
        (1 - apexTableEase((o - apexRail.length + (apexRail.exitLanding === !1 ? 5 : 3)) / 5)) *
        DeterministicMath.exp(-DeterministicMath.pow((DeterministicMath.abs(i.side) - 2.6) / 0.9, 2)) *
        0.22;
    n = DeterministicMath.max(n, (u + f) * l + p);
  }
  return n;
}
function apexJibGrooming(e, t) {
  let n = 0;
  for (let apexJibSection of APEX_JIB_SECTIONS) {
    let i = apexTableEase((t - apexJibSection.start + 16) / 14) * (1 - apexTableEase((t - apexJibSection.end - 4) / 16));
    n = DeterministicMath.max(n, i * (1 - apexTableEase((DeterministicMath.abs(e - apexJibSectionCenter(apexJibSection, t)) - apexJibSection.halfWidth) / 10)));
  }
  return n;
}
var apexBlendMound = (e, t) => {
    let n = DeterministicMath.min(0.8, e, t);
    return DeterministicMath.max(e, t) + (n > 0 ? DeterministicMath.pow(DeterministicMath.max(0, 1 - DeterministicMath.abs(e - t) / n), 2) * n * 0.25 : 0);
  },
  APEX_KICKER_BACK = 0.65,
  _apexMoundHeightWeakMap = new WeakMap();
function apexMoundHeight(apexJump, t, n) {
  let r = n - apexJump.z,
    mound = apexJump.mound;
  if (r < -apexJump.run) return 0;
  let get = _apexMoundHeightWeakMap.get(apexJump);
  if (!get) {
    let t = apexJump.z - apexJump.run;
    ((get = kickerShape(apexJump.run, apexJump.lipLength, apexJump.lipAngle, apexBaseHeight(t + 0.5) - apexBaseHeight(t - 0.5))), _apexMoundHeightWeakMap.set(apexJump, get));
  }
  let s, c;
  if (r <= 0) ((s = DeterministicMath.max(0, apexBaseHeight(apexJump.z - apexJump.run) + get.at(r + apexJump.run) - apexBaseHeight(n))), (c = (s * mound.height) / apexJump.height));
  else {
    let t = apexClamp((r - apexJump.table) / apexJump.landing, 0, 1),
      a = t * t * t * (35 + t * (-105 + t * (126 + t * (-70 + 15 * t)))),
      o = apexLerp(apexLandingEase(t), a, mound.landingBias ?? 0);
    ((c = (mound.height + (mound.levelLanding ? apexBaseHeight(apexJump.z) - apexBaseHeight(n) : 0)) * (1 - o)),
      (s = c + (apexJump.height - mound.height) * (1 - apexTableEase(r / APEX_KICKER_BACK))));
  }
  let l = DeterministicMath.abs(t - apexJumpCenter(apexJump, n)),
    u = apexJump.width / 2,
    d = 1 - apexClamp((l - u) / 0.55, 0, 1),
    f = 1 - apexClamp((l - u - (mound.shoulder ?? 3)) / (mound.wall ?? 4), 0, 1);
  return (c + (s - c) * d) * f;
}
function apexRampHeight(e, t) {
  let n = 0;
  for (let apexJump of APEX_JUMPS) {
    let i = t - apexJump.z,
      o = apexJump.approach ?? (apexJump.main ? 64 : 42);
    if (i < -apexJump.run - o || i > apexJump.table + apexJump.landing) continue;
    if (apexJump.mound) {
      n = apexBlendMound(n, apexMoundHeight(apexJump, e, t));
      continue;
    }
    let s = DeterministicMath.abs(e - apexJumpCenter(apexJump, t)),
      c = i > 0 ? (apexJump.kick === `high` ? 13 : 8) * apexTableEase(i / apexJump.table) : 0,
      l = apexJump.foundation ?? (apexJump.main ? 2 : 0.9),
      u = apexLerp(9, 2.4, apexTableEase((i + apexJump.run) / (apexJump.run * 0.7))),
      d = apexTableEase((apexJump.width / 2 + c + (i > 0.65 ? 9 : u) - s) / (i > 0.65 ? 9 : u)),
      f = l * apexTableEase((i + apexJump.run + o) / o) * (1 - apexTableEase((i - 2) / (apexJump.table * 0.55))) * apexTableEase((apexJump.width / 2 + 12 - s) / 7);
    if (i < -apexJump.run) n = apexBlendMound(n, f);
    else if (i <= 0) {
      let e = apexJump.z - apexJump.lipLength,
        tan = DeterministicMath.tan((apexJump.lipAngle * DeterministicMath.PI) / 180),
        s = apexJump.height - tan * apexJump.lipLength + apexBaseHeight(apexJump.z) - apexBaseHeight(e),
        c = ((tan - (apexBaseHeight(e + 0.5) - apexBaseHeight(e - 0.5))) * (apexJump.run - apexJump.lipLength)) / (s - l),
        u =
          i >= -apexJump.lipLength
            ? apexJump.height + tan * i + apexBaseHeight(apexJump.z) - apexBaseHeight(t)
            : l + DeterministicMath.pow((i + apexJump.run) / (apexJump.run - apexJump.lipLength), DeterministicMath.max(1.5, c)) * (s - l);
      ((f = DeterministicMath.max(f, u * d)), (n = apexBlendMound(n, f)));
    } else {
      let e = apexTableEase(i / apexJump.table),
        t = 1 - apexLandingEase((i - apexJump.table) / apexJump.landing),
        o = apexBaseHeight(apexJump.z) + apexJump.height + apexJump.landingRise - apexBaseHeight(apexJump.z + apexJump.table),
        s = e * t * o,
        c = apexJump.height * (1 - apexTableEase(i / APEX_KICKER_BACK)),
        l = DeterministicMath.max(0, 1 - DeterministicMath.abs(c - s) / 0.8);
      n = apexBlendMound(n, DeterministicMath.max(f, (DeterministicMath.max(c, s) + l * l * 0.2) * d));
    }
  }
  return n;
}
function apexSculptedSnow(e, t) {
  let n = e - apexCenter(t),
    r = 0;
  for (let apexSnowForm of APEX_SNOW_FORMS) {
    let i = (t - apexSnowForm.z) / apexSnowForm.radiusZ;
    if (DeterministicMath.abs(i) > 2.8) continue;
    let o = (n - apexSnowForm.offset) / apexSnowForm.radiusX;
    r += apexSnowForm.height * DeterministicMath.exp(-o * o * 1.5 - i * i * 1.8);
  }
  return r;
}
function apexJibTerraces(e, t) {
  let n = 0;
  for (let apexJibPlatform of APEX_JIB_PLATFORMS) {
    let i = DeterministicMath.abs(e - apexCenter(t) - apexJibPlatform.offset);
    if (i > apexJibPlatform.halfWidth + apexJibPlatform.cut || t < apexJibPlatform.start - apexJibPlatform.approach || t > apexJibPlatform.end + apexJibPlatform.exit) continue;
    let o = apexTableEase((t - apexJibPlatform.start + apexJibPlatform.approach) / apexJibPlatform.approach) * (1 - apexTableEase((t - apexJibPlatform.end) / apexJibPlatform.exit)),
      s =
        (apexJibPlatform.height +
          (apexJibPlatform.level === void 0 ? 0 : apexBaseHeight(apexJibPlatform.level) - apexBaseHeight(t)) +
          (apexJibPlatform.stepRise ?? 0) * apexTableEase((t - apexJibPlatform.start - 13) / 20) -
          (apexJibPlatform.descent ? apexJibPlatform.descent.drop * apexClamp((t - apexJibPlatform.descent.start) / (apexJibPlatform.descent.end - apexJibPlatform.descent.start), 0, 1) : 0)) *
        o;
    if (apexJibPlatform.downhillApproach && t < apexJibPlatform.start) {
      let e = apexJibPlatform.start - apexJibPlatform.approach,
        n = apexClamp((t - e) / apexJibPlatform.approach, 0, 1),
        i = apexBaseHeight(e),
        o = apexBaseHeight(apexJibPlatform.level ?? apexJibPlatform.start) + apexJibPlatform.height,
        c = DeterministicMath.min(0, (o - i) / apexJibPlatform.approach),
        l = apexClamp(apexBaseHeight(e + 0.5) - apexBaseHeight(e - 0.5), c * 3, 0),
        u = apexJibPlatform.level === void 0 ? apexClamp(apexBaseHeight(apexJibPlatform.start + 0.5) - apexBaseHeight(apexJibPlatform.start - 0.5), c * 3, 0) : 0,
        d = n * n,
        f = d * n,
        p =
          (2 * f - 3 * d + 1) * i + (f - 2 * d + n) * apexJibPlatform.approach * l + (-2 * f + 3 * d) * o + (f - d) * apexJibPlatform.approach * u;
      s = DeterministicMath.max(0, p - apexBaseHeight(t));
    }
    n = DeterministicMath.max(n, s * (1 - apexClamp((i - apexJibPlatform.halfWidth) / apexJibPlatform.cut, 0, 1)));
  }
  for (let apexJibSection of APEX_JIB_SECTIONS) {
    if (apexJibSection.branch === void 0 || t < apexJibSection.start - 50 || t > apexJibSection.end + 16) continue;
    let i = 1 - apexTableEase((DeterministicMath.abs(e - apexJibSectionCenter(apexJibSection, t)) - apexJibSection.halfWidth - 2) / 7);
    if (!i) continue;
    let o = apexTableEase((t - apexJibSection.start + 50) / 34) * (1 - apexTableEase((t - apexJibSection.end + 4) / 20)),
      s = apexBaseHeight(apexJibSection.start - 16) + 1.2 - (t - apexJibSection.start + 16) * 0.075;
    n = DeterministicMath.max(n, apexClamp(s - apexBaseHeight(t), 0, 3.5) * o * i);
  }
  return n;
}
function apexParkBanks(e, t) {
  let n = 0;
  for (let apexParkBank of APEX_PARK_BANKS) {
    let i = DeterministicMath.abs(t - apexParkBank.z) / apexParkBank.radiusZ;
    if (i >= 1) continue;
    let o = DeterministicMath.abs(e - apexCenter(t) - apexParkBank.offset) / apexParkBank.radiusX;
    o < 1 && (n = DeterministicMath.max(n, apexParkBank.height * (1 - apexTableEase(i)) * (1 - apexTableEase(o))));
  }
  return n;
}
function apexParkGrooming(e, t) {
  let n = 0;
  for (let apexJump of APEX_JUMPS) {
    let i = t - apexJump.z,
      o = apexJump.mound ? 20 : 12;
    if (i < -apexJump.run - o || i > apexJump.table + apexJump.landing + 15) continue;
    let s = DeterministicMath.abs(e - apexJumpCenter(apexJump, t)),
      c = i > 0 ? (apexJump.kick === `high` ? 13 : 8) * apexTableEase(i / apexJump.table) : 0;
    n = DeterministicMath.max(
      n,
      apexTableEase((i + apexJump.run + o) / 16) * (1 - apexTableEase((i - apexJump.table - apexJump.landing + 8) / 23)) * (1 - apexTableEase((s - apexJump.width / 2 - c - 2) / 12)),
    );
  }
  return DeterministicMath.max(n, apexJibGrooming(e, t));
}
function apexGroundHeight(e, t) {
  let n = e - apexCenter(t),
    r = apexLineDistance(e, t),
    i = apexTableEase((r - 18) / 26),
    o = (DeterministicMath.sin(e * 0.081 + t * 0.029) * 0.9 + DeterministicMath.sin(t * 0.082 - e * 0.049) * 0.6) * i,
    s = DeterministicMath.pow(DeterministicMath.max(0, DeterministicMath.abs(n) - 76), 1.37) * 0.018,
    c = 0;
  for (let apexRoller of APEX_ROLLERS) {
    let n = (t - apexRoller) / 23;
    DeterministicMath.abs(n) < 1 && (c += (1 + DeterministicMath.cos(n * DeterministicMath.PI)) * 1.1 * apexTableEase((25 - r) / 10));
  }
  let l = DeterministicMath.sin(t * 0.006) * n * 0.022 * apexTableEase((DeterministicMath.abs(n) - 12) / 25),
    u = i * (1.35 * DeterministicMath.sin(t * 0.014 + n * 0.036) + 0.55 * DeterministicMath.sin(t * 0.027 - n * 0.041)),
    d = apexParkGrooming(e, t),
    f = i * (1.3 * DeterministicMath.sin(t * 0.021 + n * 0.05) + 0.6 * DeterministicMath.sin(t * 0.041 - n * 0.07)),
    p =
      apexBaseHeight(t) +
      s +
      apexMountainShoulder(n, t) +
      (o * 0.55 + u + f + c + l + apexSculptedSnow(e, t) * 1.12) * (1 - d * 0.97) +
      apexRampHeight(e, t) +
      apexJibTerraces(e, t) +
      apexParkBanks(e, t);
  if (DeterministicMath.abs(t) < 32 && DeterministicMath.abs(e - (apexCenter(0) - 12)) < 26) {
    let n = (1 - apexTableEase((DeterministicMath.abs(t) - 14) / 18)) * (1 - apexTableEase((DeterministicMath.abs(e - (apexCenter(0) - 12)) - 13) / 13));
    return apexLerp(p, apexBaseHeight(0), n);
  }
  if (DeterministicMath.abs(t - 61) < 30 && DeterministicMath.abs(e - APEX_ENTRY_X) < 32) {
    let n = e - APEX_ENTRY_X,
      r = t - 61,
      i = n * APEX_ENTRY_COS - r * APEX_ENTRY_SIN,
      o = n * APEX_ENTRY_SIN + r * APEX_ENTRY_COS;
    return apexLerp(p, APEX_ENTRY_HEIGHT, (1 - apexTableEase((DeterministicMath.abs(i) - 15) / 9)) * apexTableEase((o + 23) / 9) * (1 - apexTableEase((o - 4) / 10)));
  }
  return p;
}
function apexTerrainHeight(e, t) {
  let n = apexSnowSurface(e, t);
  return DeterministicMath.max(n, apexStairHeight(e, t, n));
}
function apexSnowSurface(e, t) {
  return apexGroundHeight(e, t) + apexJibLips(e, t);
}
var APEX_STAIR_RAIL = APEX_RAILS.find((apexRail) => apexRail.stairs),
  APEX_STAIR_BEFORE = 1.2,
  APEX_STAIR_AFTER = 1.5,
  APEX_STAIR_SIDE = 0.45,
  APEX_STAIR_BOUNDS = (() => {
    if (!APEX_STAIR_RAIL?.stairs) return null;
    let e = [apexRailPoint(APEX_STAIR_RAIL, 0), apexRailPoint(APEX_STAIR_RAIL, 1)],
      t = APEX_STAIR_RAIL.stairs.width + APEX_STAIR_SIDE + 2;
    return {
      minX: DeterministicMath.min(e[0].x, e[1].x) - t,
      maxX: DeterministicMath.max(e[0].x, e[1].x) + t,
      minZ: DeterministicMath.min(e[0].z, e[1].z) - t,
      maxZ: DeterministicMath.max(e[0].z, e[1].z) + t,
    };
  })();
function apexStairHeight(e, t, n) {
  let apexRail = APEX_STAIR_RAIL,
    i = APEX_STAIR_BOUNDS;
  if (!apexRail?.stairs || !i || e < i.minX || e > i.maxX || t < i.minZ || t > i.maxZ) return -1 / 0;
  let { width, steps, clearance } = apexRail.stairs,
    l = (apexRail.length - 1) / steps,
    u = (apexRail.stairs.railSide === `right` ? 1 : apexRail.stairs.railSide === `left` ? -1 : 0) * (width / 2 - 0.12),
    d = apexRailFrame(apexRail, e, t),
    f = d.t * apexRail.length,
    p = DeterministicMath.abs(d.side - u) - width / 2,
    m = 0.5,
    h = m + steps * l;
  if (p > APEX_STAIR_SIDE || f < m - APEX_STAIR_BEFORE || f > h + APEX_STAIR_AFTER) return -1 / 0;
  let g = (e) => apexRailTop(apexRail, apexClamp(e, 0, apexRail.length) / apexRail.length) - clearance,
    _ = f <= m + l ? g(m) : g(f <= h ? f - l : h - l),
    v = apexTableEase((f - m + APEX_STAIR_BEFORE) / APEX_STAIR_BEFORE) * (1 - apexTableEase((f - h) / APEX_STAIR_AFTER)) * (1 - apexTableEase(p / APEX_STAIR_SIDE));
  return n + DeterministicMath.max(0, _ - n) * v;
}
function apexMountainHeight(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.abs(e - apexCenter(t)) - 115),
    r = DeterministicMath.sin(t * 0.006 + e * 0.003) * 0.4 + DeterministicMath.cos(t * 0.012 - e * 0.008) * 0.21 + DeterministicMath.sin(t * 0.021 + e * 0.013) * 0.12;
  return apexBaseHeight(t) - 2 + apexMountainShoulder(e - apexCenter(t), t) + DeterministicMath.pow(n, 0.84) * (0.64 + r * 0.88) + DeterministicMath.max(0, -t - 100) * 0.54;
}
function apexLiftX(e, t = 0) {
  return apexCenter(e) - 9 - 79 * apexTableEase(DeterministicMath.min(e, APEX_COURSE_LENGTH - e) / 150) + t;
}
function apexCabinTravel(liftClock, cabinIndex = 0, n = 24) {
  let r = (((liftClock / APEX_LIFT_DURATION + (cabinIndex / n) * 2) % 2) + 2) % 2,
    i = (DeterministicMath.PI * 3) / 2,
    o = r * APEX_COURSE_LENGTH;
  if (DeterministicMath.abs(o - APEX_COURSE_LENGTH) < i) {
    let e = (o - APEX_COURSE_LENGTH + i) / 3;
    return {
      up: r < 1,
      z: -3 * DeterministicMath.sin(e),
      lane: -3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let s = o > 2 * APEX_COURSE_LENGTH - i ? o - 2 * APEX_COURSE_LENGTH : o;
  if (DeterministicMath.abs(s) < i) {
    let e = (s + i) / 3;
    return {
      up: r < 1,
      z: APEX_COURSE_LENGTH + 3 * DeterministicMath.sin(e),
      lane: 3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let c = (r < 1 ? 1 - r : r - 1) * APEX_COURSE_LENGTH,
    l = (e) => i * (1 - apexTableEase((e - i) / (50 - i))),
    u = c - l(c) + l(APEX_COURSE_LENGTH - c);
  return {
    up: r < 1,
    z: u,
    lane: r < 1 ? -3 : 3,
    p: r,
  };
}
function apexZoneAt(e) {
  let t = APEX_ZONES[0][1];
  for (let [apexZone, r] of APEX_ZONES) e >= apexZone && (t = r);
  return t;
}
var APEX_SPIN_RATE = 6.3,
  APEX_RAIL_SPIN_RATE = 4.2,
  APEX_RAIL_PULL = APEX_AIR_GRAVITY * 0.5,
  APEX_FLIP_RATE = APEX_SPIN_RATE,
  APEX_SPIN_TURN_RATE = APEX_SPIN_RATE * 1.08,
  APEX_GRAB_SPIN_RATE = APEX_SPIN_TURN_RATE * 1.4,
  APEX_SPIN_DAMPING = 6.5,
  apexDampSpin = (e, t, n, r, i = 28) => apexDamp(e, t, t ? (r ? i : 10) : APEX_SPIN_DAMPING, n),
  APEX_FORWARD_TUCK_TIME = 1.25,
  APEX_FUNNEL_REACH = 1.5,
  APEX_FUNNEL_ANGLE = (25 * DeterministicMath.PI) / 180,
  APEX_FUNNEL_PULL = 1 / 12,
  APEX_AIR_ANGLE = (35 * DeterministicMath.PI) / 180,
  APEX_AIR_RATE = 0.7,
  APEX_AIR_WINDOW = 0.45,
  apexHeadingDelta = (travelHeading, t) => DeterministicMath.atan2(DeterministicMath.sin(travelHeading - t), DeterministicMath.cos(travelHeading - t)),
  ApexSimulation = class e {
    constructor() {
      ((this.equipmentDetached = !1),
        (this.collisions = null),
        (this.collisionStart = new Vector3()),
        (this.collisionEnd = new Vector3()),
        (this.collisionVelocity = new Vector3()),
        (this.collisionOffsets = [new Vector3(0, 0.28, 0), new Vector3(0, 0.85, 0), new Vector3(0, 1.47, 0)]),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.switchStance = !1),
        (this.x = apexCenter(90)),
        (this.z = 90),
        (this.y = apexTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.carveTransfer = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.airTime = 0),
        (this.maxAir = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.grabLedger = new GrabLedger()),
        (this.scoreFactors = null),
        (this.lastScoreFactors = null),
        (this.spin = 0),
        (this.flip = 0),
        (this.grabTime = 0),
        (this.trickScore = 0),
        (this.score = 0),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.butter = new Butter()),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.trick = ``),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.elapsed = 0),
        (this.liftTime = 0),
        (this.liftClock = 0),
        (this.runs = 0),
        (this.crashes = 0),
        (this.cabinIndex = 0),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.previousSteer = 0),
        (this.corkSet = !1),
        (this.railPitchHeld = 0),
        (this.rollVelocity = 0),
        (this.airRotation = new AirRotation()),
        (this.airOrientation = this.airRotation.orientation),
        (this.landingAssist = new YawAssistB()),
        (this.airLevel = new LevelAssistB()),
        (this.groundTarget = new Quaternion()),
        (this.landingUp = new Vector3()),
        (this.landingNormal = new Vector3()),
        (this.stanceTurn = new Quaternion()),
        (this.landingSettling = !1),
        (this.ragdoll = new Ragdoll(apexTerrainHeight, _apexSimulationData.snowWalls)),
        (this.crashDuration = 0),
        (this.crashSeverity = 0),
        (this.recovery = 0),
        (this.landingSpin = 0),
        (this.landingFlip = 0),
        (this.crashTime = 0),
        (this.landing = 0),
        (this.landingImpact = 0),
        (this.landingBoost = 0),
        (this.crouch = 0),
        (this.grind = !1),
        (this.jumpHeld = !1),
        (this.charge = 0),
        (this.topSpeed = 0),
        (this.skid = 0),
        (this.skidSide = 1),
        (this.polePhase = 0),
        (this.poling = 0),
        (this.takeoffKick = 0),
        (this.jumpDistance = 0),
        (this.lastJumpDistance = 0),
        (this.recoveryPushTime = 0),
        (this.poleProgressZ = 35),
        (this.event = ``),
        (this.rail = null),
        (this.railT = 0),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.barSave = null),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railTarget = null),
        (this.railSteer = 0),
        (this.railPresses = 0),
        (this.chain = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.airRepeatKey = ``),
        (this.chainRepeatKeys = []),
        (this.trickTally = new Map()),
        (this.repeat = 0),
        (this.lost = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.board = !1),
        (this.airSource = `jump`),
        (this.airGrid = SPIN_STEPS));
    }
    collideWithSnow() {
      if (!_apexSimulationData.snowWalls || this.rail || this.crashTime > 0) return !1;
      let e = snowWallContact(apexTerrainHeight, this.collisionStart, this) ?? (this.airborne && this.vy < 0 ? snowWallContact(apexTerrainHeight, this, this) : null);
      if (!e) return !1;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
        landingImpact = DeterministicMath.max(0, -this.velocityX * e.nx - this.velocityZ * e.nz);
      ((this.x = e.x),
        (this.z = e.z),
        this.airborne || (this.y = apexTerrainHeight(this.x, this.z)),
        (this.velocityX += e.nx * landingImpact),
        (this.velocityZ += e.nz * landingImpact));
      let r = impactKind(landingImpact, hypot);
      return r === `fall` || r === `crash`
        ? ((this.landingImpact = landingImpact), this.beginCrash(landingImpact, !1, r), !0)
        : ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          r === `balance` &&
            ((this.landingSpin = apexClamp(((e.nx * DeterministicMath.cos(this.heading) - e.nz * DeterministicMath.sin(this.heading)) * landingImpact) / 16, -0.8, 0.8)),
            (this.landingFlip = apexClamp((-(e.nx * DeterministicMath.sin(this.heading) + e.nz * DeterministicMath.cos(this.heading)) * landingImpact) / 20, -0.6, 0.6))),
          !1);
    }
    leaveSnowEdge(e) {
      if (!_apexSimulationData.snowWalls) return;
      let t = pipeSnowWall(apexTerrainHeight, this.collisionStart, this);
      if (!t) return;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ);
      this.y = this.collisionStart.y;
      let r = DeterministicMath.cos(this.heading),
        i = DeterministicMath.sin(this.heading),
        o = leanPoseB(t.dx * i + t.dz * r, this.spin, this.edge, new Quaternion(), t.dx * r - t.dz * i);
      (this.takeoff(t.grade * hypot, hypot, `ground`, o),
        (this.takeoffKick = 0),
        (this.railPitchHeld = Number(e.forward) | (Number(e.brake) << 1)),
        (this.charge = 0));
    }
    collideWithPark() {
      if (!this.collisions || this.rail || this.crashTime > 0) return !1;
      (this.collisionEnd.set(this.x, this.y, this.z),
        this.collisionVelocity.set(this.velocityX, this.airborne ? this.vy : 0, this.velocityZ));
      let e = this.collisionVelocity.length(),
        t = this.airborne
          ? -1
          : APEX_RAILS.findIndex((apexRail) => {
              let t = apexRailFrame(apexRail, this.x, this.z),
                n = apexRailHeading(apexRail);
              return (
                apexRail.entry === `ride` &&
                t.t >= -0.7 / apexRail.length &&
                t.t < 0 &&
                DeterministicMath.abs(t.side) < apexRail.width / 2 + 0.1 &&
                this.y >= apexRailTop(apexRail, 0) - 0.65 &&
                this.velocityX * DeterministicMath.sin(n) + this.velocityZ * DeterministicMath.cos(n) > 0
              );
            }),
        move = this.collisions.move(
          this.collisionStart,
          this.collisionEnd,
          this.collisionVelocity,
          this.collisionOffsets,
          0.27,
          t >= 0 ? `rail-${t}` : ``,
        );
      if (!move.touched) return !1;
      ((this.x = this.collisionEnd.x),
        (this.y = this.collisionEnd.y),
        (this.z = this.collisionEnd.z),
        (this.velocityX = this.collisionVelocity.x),
        (this.velocityZ = this.collisionVelocity.z),
        this.airborne && (this.vy = this.collisionVelocity.y));
      let r = impactKind(move.impact, e);
      if (r === `fall` || r === `crash`)
        return ((this.landingImpact = move.impact), this.beginCrash(move.impact, !1, r), (this.notice = `BAIL`), !0);
      if (
        ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
        this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        r === `balance` && !this.airborne)
      ) {
        let e = move.normal.x * DeterministicMath.cos(this.heading) - move.normal.z * DeterministicMath.sin(this.heading),
          t = move.normal.x * DeterministicMath.sin(this.heading) + move.normal.z * DeterministicMath.cos(this.heading);
        ((this.landingSpin = apexClamp((e * move.impact) / 16, -0.8, 0.8)),
          (this.landingFlip = apexClamp((-t * move.impact) / 20, -0.6, 0.6)));
      }
      return !1;
    }
    get trickEvent() {
      let event = this.event;
      if (!event || event === `arrive`) return null;
      let t = (event === `land` && !this.rail) || event === `butter`;
      return {
        t: this.elapsed,
        kind: event,
        text: event === `crash` || t ? this.notice : this.chain.length ? this.trick : ``,
        score: event === `crash` ? this.lost : t ? this.lastScore : 0,
        impact: this.landingImpact,
      };
    }
    toLobby() {
      (this.butter.reset(),
        (this.railPitchHeld = 0),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.crashTime = 0),
        (this.recovery = 0),
        (this.airborne = !1),
        (this.rail = null),
        (this.grind = !1),
        (this.x = apexCenter(90)),
        (this.z = 90),
        (this.y = apexTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.vy = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.skid = 0),
        (this.crouch = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.spinVelocity = 0),
        (this.flipVelocity = 0),
        (this.spinWindup = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.landingPrepare = 0),
        (this.trick = ``),
        (this.trickScore = 0),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.liftTime = 0),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.switchStance = !1),
        this.clearChain());
    }
    boardLift(liftClock) {
      if (
        (this.butter.reset(),
        !(this.phase !== `intro` && this.phase !== `finished`) &&
          ((this.phase = `gondola`),
          (this.liftTime = 0),
          (this.speed = 0),
          (this.paused = !1),
          (this.liftClock = liftClock ?? 0),
          (this.cabinIndex = 0),
          liftClock !== void 0))
      ) {
        let t = 1 / 0;
        for (let cabinIndex = 0; cabinIndex < 24; cabinIndex++) {
          let r = apexCabinTravel(liftClock, cabinIndex);
          r.up && r.p < t && ((t = r.p), (this.cabinIndex = cabinIndex));
        }
      }
    }
    arrive() {
      (Object.assign(this, new e(), {
        liftClock: this.liftClock,
        liftTime: this.liftTime,
        cabinIndex: this.cabinIndex,
        runs: this.runs,
        collisions: this.collisions,
      }),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `skiing`),
        (this.z = 35),
        (this.x = apexCenter(35)),
        (this.y = apexTerrainHeight(this.x, 35)),
        (this.speed = 3),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = DeterministicMath.atan(apexCourseTangent(35))),
        (this.travelHeading = this.heading),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.elapsed = 0),
        (this.score = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.crashes = 0),
        (this.crashTime = 0),
        (this.landingImpact = 0),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.switchStance = !1),
        (this.trick = ``),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.topSpeed = 0),
        (this.spin = 0),
        (this.flip = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.skid = 0),
        (this.poling = 0),
        (this.polePhase = 0),
        (this.lastJumpDistance = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.spinReversal = this.flipReversal = 0),
        (this.rail = null),
        (this.grind = !1),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        this.clearChain(),
        this.trickTally.clear(),
        (this.lost = 0),
        (this.notice = `FIND YOUR LINE`),
        (this.noticeTime = 3),
        (this.event = `arrive`));
    }
    fastTravel() {
      if (this.phase !== `gondola` || this.paused) return;
      let e = (1 - apexCabinTravel(this.liftClock, this.cabinIndex).p) * APEX_LIFT_DURATION;
      ((this.liftClock += e), (this.liftTime += e), this.arrive());
    }
    recover() {
      (this.butter.reset(!0),
        (this.lastScoreFactors = null),
        this.phase === `skiing` &&
          ((this.railPitchHeld = 0),
          (this.landingSettling = !1),
          this.landingAssist.reset(),
          (this.recoveryPushTime = 0),
          (this.x = apexCenter(this.z)),
          (this.y = apexTerrainHeight(this.x, this.z)),
          (this.vy = 0),
          (this.lateral = 0),
          (this.speed = 5),
          (this.airborne = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.crashTime = 0),
          (this.skid = 0),
          (this.travelHeading = DeterministicMath.atan(apexCourseTangent(this.z))),
          (this.heading = this.travelHeading),
          (this.edge = 0),
          (this.turnRate = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.flipVelocity = 0),
          (this.flipWindup = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.spinVelocity = 0),
          (this.spinWindup = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 0),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.recovery = 0),
          (this.landingSpin = 0),
          (this.landingFlip = 0),
          (this.carveTransfer = 0),
          (this.previousSteer = 0),
          (this.spinReversal = this.flipReversal = 0),
          (this.rail = null),
          (this.grind = !1),
          (this.railSpin = 0),
          (this.railSpinVelocity = 0),
          (this.railSpinTravel = 0),
          this.clearChain(),
          (this.notice = `BACK ON TRACK`),
          (this.noticeTime = 2)));
    }
    rideOutButter() {
      let e = apexRiderSurface(this.x, this.z, this.heading);
      (this.butter.release(this, leanPoseB(e.slope, this.spin, this.edge, this.airOrientation, e.crossSlope)),
        (this.flipTightness = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.spinWindup = 0));
      let repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length,
        lastScore = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat));
      ((this.butter.entryPoints = 0),
        !(lastScore <= 0) &&
          ((this.lastScore = lastScore),
          (this.score += lastScore),
          (this.runScore.tricks += lastScore),
          this.trickTally.set(`BUTTER`, (this.trickTally.get(`BUTTER`) ?? 0) + 1),
          lastScore > this.bestCombo && ((this.bestCombo = lastScore), (this.bestTrick = this.butter.entry)),
          (this.notice = `STOMPED. ${this.butter.entry}`),
          (this.noticeTime = 3),
          (this.event = `butter`)));
    }
    takeoff(vertical, speed = this.speed, airSource = `jump`, r) {
      this.railPitchHeld = 0;
      let i = apexRiderSurface(this.x, this.z, this.heading, this.grind),
        o = this.landingSettling
          ? this.airOrientation.clone()
          : (r ?? leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope)),
        launch = this.butter.launch(this, o);
      ((this.speed = speed),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.airborne = !0),
        (this.vy = vertical + launch.pop),
        (this.airTime = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.corkSet = !1),
        this.airRotation.reset(0, 0, o),
        (this.rollVelocity = 0),
        this.landingAssist.reset(),
        (this.landingSettling = !1),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.spinVelocity = launch.spin),
        (this.flipVelocity = launch.flip),
        (this.velocityZ = this.speed * DeterministicMath.cos(this.travelHeading)),
        (this.velocityX = this.speed * DeterministicMath.sin(this.travelHeading)),
        (this.grabTime = 0),
        this.grabLedger.reset(),
        (this.scoreFactors = null),
        (this.maxAir = 0),
        (this.jumpDistance = 0),
        (this.trickScore = this.projectChain(0, 0, 0, 0)),
        (this.trick = this.chainText(``)),
        (this.event = `jump`),
        (this.takeoffKick = 1),
        (this.airSource = airSource),
        (this.airGrid = SPIN_STEPS),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = 0));
    }
    mountRail(rail, t, n, spinVelocity = 0) {
      (this.butter.reset(), (this.landingSettling = !1), this.landingAssist.reset());
      let i = apexRailHeading(rail),
        o = DeterministicMath.atan2(DeterministicMath.sin(this.travelHeading - i), DeterministicMath.cos(this.travelHeading - i)),
        railSpin = DeterministicMath.atan2(DeterministicMath.sin(n - i), DeterministicMath.cos(n - i));
      ((this.spin = 0),
        (this.spinTightness = 0),
        (this.rail = rail),
        (this.railT = apexClamp(t, 0, 1)),
        (this.grind = !0),
        (this.airborne = !1),
        (this.vy = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railSpinVelocity = spinVelocity),
        (this.railTarget = null),
        (this.railPresses = 0),
        (this.railSpin = railSpin),
        (this.railSpinTravel = 0),
        (this.switchStance = !1),
        (this.skid = 0),
        (this.charge = 0),
        (this.speed = DeterministicMath.max(9, this.speed * DeterministicMath.max(0.35, DeterministicMath.cos(o)))),
        (this.travelHeading = this.heading = i),
        (this.velocityX = this.speed * DeterministicMath.sin(i)),
        (this.velocityZ = this.speed * DeterministicMath.cos(i)));
      let c = apexRailPoint(rail, this.railT);
      ((this.x = c.x), (this.z = c.z), (this.y = apexRailTop(rail, this.railT)));
    }
    chainText(e) {
      return [...this.chain, e].filter(Boolean).join(` → `);
    }
    railName() {
      return [this.railSwaps ? `RAIL ${this.railSwaps * 90}` : `RAIL SLIDE`, ...this.railHops].join(` + `);
    }
    barPoints() {
      return railPoints(this.railTime, this.railSwaps) + this.railHopPoints;
    }
    hopValue(railHops) {
      let rotations = this.airRotation.judge.result(!1, !0, QUARTER_STEPS).rotations;
      if (rotations < 90 || railHops.length >= 2) return null;
      let n = `HOP ${rotations}`,
        repeat = (this.trickTally.get(n) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === n).length;
      return {
        name: n,
        points: DeterministicMath.round((rotations / 90) * 450 * repeatFactor(repeat)),
      };
    }
    projectChain(e, t, n, r, i = 0) {
      let o = lineMultiplier(this.chainLinks + r);
      return (
        this.chainButter +
        i +
        DeterministicMath.round((this.chainTricks + e) * o) +
        DeterministicMath.round((this.chainGrabs + t) * o) +
        DeterministicMath.round((this.chainRails + n) * o)
      );
    }
    pushAirLink() {
      ((this.chainButter += this.butterPoints),
        this.butterPoints > 0 && this.chainRepeatKeys.push(`BUTTER`),
        (this.butter.entryPoints = 0),
        (this.chainTricks += DeterministicMath.round(this.airPoints * repeatFactor(this.repeat))),
        (this.chainGrabs += this.grabPoints),
        this.airName && this.chain.push(this.airName),
        this.airIsLink && this.airRepeatKey && this.chainRepeatKeys.push(this.airRepeatKey),
        this.airIsLink && this.chainLinks++,
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    pushRailLink() {
      ((this.chainRails += this.barPoints()), this.chain.push(this.railName()), this.chainLinks++);
    }
    clearChain() {
      ((this.scoreFactors = null),
        (this.chain = []),
        (this.chainRepeatKeys = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    judgeAir(e = !1, t = !1) {
      if (!e && this.barSave && apexRailFrame(this.barSave.r, this.x, this.z).t <= 1) {
        let hopValue = this.hopValue(this.barSave.railHops),
          t = this.chain.length - 1;
        ((this.trick = [...this.chain.slice(0, t), [this.chain[t], ...(hopValue ? [hopValue.name] : [])].join(` + `)].join(` → `)),
          (this.trickScore = this.projectChain(0, 0, hopValue?.points ?? 0, 0)));
        return;
      }
      let n =
          t || (this.velocityZ > 0.5 && (this.airSource !== `ground` || (this.airTime >= 1.05 && this.maxAir >= 1.3))),
        result = this.airRotation.judge.result(this.switchStance, e, t ? QUARTER_STEPS : this.airGrid, this.board),
        i = t ? `ON` : this.airSource === `rail` ? `OFF` : ``,
        o = result.name && i ? `${result.name} ${i}` : result.name,
        namesOn = this.grabLedger.namesOn(this.board),
        repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length;
      ((this.butterPoints = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat))),
        (this.airName = [this.butterPoints > 0 ? this.butter.entry : ``, ...(n ? [o, ...namesOn] : [])]
          .filter(Boolean)
          .join(` + `)));
      let l = rotationJudge({
        airTime: this.airTime,
        maxAir: this.maxAir,
        ...result,
        switchStance: this.switchStance,
      });
      ((this.airRepeatKey = n ? (result.type && i ? `${result.type} ${i}` : result.type) || `STRAIGHT AIR` : ``),
        (this.repeat = this.airRepeatKey
          ? (this.trickTally.get(this.airRepeatKey) ?? 0) +
            this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === this.airRepeatKey).length
          : 0),
        (this.airPoints = n ? l.total : 0),
        (this.grabPoints = n
          ? grabPoints(this.grabLedger.time, namesOn.length, l.rotation, repeatFactor(this.repeat), this.grabLedger.longest)
          : 0),
        (this.airIsLink = n && (this.airTime >= 0.5 || o !== `` || namesOn.length > 0)),
        (this.scoreFactors = n
          ? {
              turns: l.turns,
              grabs: namesOn.length,
              grabMultiplier: grabMultiplier(namesOn.length, this.grabLedger.longest),
              lineMultiplier: lineMultiplier(this.chainLinks + +!!this.airIsLink),
              offAxis: result.offAxis,
              switchStance: this.switchStance,
              flips: l.flips,
            }
          : null),
        (this.trickScore = this.projectChain(
          DeterministicMath.round(this.airPoints * repeatFactor(this.repeat)),
          this.grabPoints,
          0,
          +!!this.airIsLink,
          this.butterPoints,
        )),
        (this.trick = this.trickScore > 0 ? this.chainText(this.airName) : ``));
    }
    landOnRail(e = !1) {
      let t = DeterministicMath.abs(this.flipVelocity) > 0.1;
      for (let apexRail of APEX_RAILS) {
        let r = apexRailFrame(apexRail, this.x, this.z),
          i = r.t * apexRail.length,
          o = apexRail.entry === `pop`;
        if (i < (o ? -0.45 : 0) || r.t > 1 || DeterministicMath.abs(r.side) > apexRail.width / 2 + 0.5) continue;
        let s = apexRailTop(apexRail, r.t);
        if (
          (e && (apexRail.popLaunch === `ballistic` || apexRail.popLaunch === `manual`)) ||
          (e
            ? !o || i > 3 || t || this.y > s + 0.1 || this.y < s - 0.35
            : this.y > s + 0.05 || this.y < s - (o && i < 3 ? 0.35 : 0.75))
        )
          continue;
        if (this.airRotation.upright < 0.45)
          return ((this.landingImpact = DeterministicMath.max(2, -this.vy)), this.beginCrash(this.landingImpact), !0);
        let c = this.heading + this.airRotation.landingYaw + (this.switchStance ? DeterministicMath.PI : 0);
        return this.barSave?.r === apexRail
          ? (this.resumeBar(apexRail, r.t, c), !0)
          : (this.judgeAir(!0, !0),
            this.pushAirLink(),
            this.landedJumps++,
            (this.totalAirTime += this.airTime),
            (this.lastJumpDistance = this.jumpDistance),
            (this.landingImpact = 0),
            (this.landing = 0.6),
            this.mountRail(apexRail, r.t, c, this.spinVelocity),
            (this.event = `land`),
            (this.spin = 0),
            (this.flip = 0),
            (this.rollVelocity = 0),
            (this.trick = this.chainText(this.railName())),
            (this.trickScore = this.projectChain(0, 0, 0, 0)),
            (this.flipVelocity = 0),
            (this.flipTightness = 0),
            (this.spinVelocity = 0),
            (this.spinTightness = 0),
            (this.landingPrepare = 1),
            !0);
      }
      return !1;
    }
    resumeBar(apexRail, t, n) {
      let barSave = this.barSave;
      ((this.barSave = null), this.chain.pop(), this.chainLinks--, (this.chainRails -= barSave.rails));
      let i = this.hopValue(barSave.railHops),
        airTime = this.airTime;
      (this.mountRail(apexRail, t, n, this.spinVelocity),
        (this.railTime = barSave.railTime + airTime),
        (this.railPresses = barSave.railPresses),
        (this.railSpinTravel = barSave.railSpinTravel),
        (this.railSwaps = barSave.railSwaps),
        (this.railHops = i ? [...barSave.railHops, i.name] : barSave.railHops),
        (this.railHopPoints = barSave.railHopPoints + (i?.points ?? 0)),
        i && this.chainRepeatKeys.push(i.name),
        (this.landing = 0.3),
        (this.landingImpact = 0),
        (this.event = ``),
        (this.spin = 0),
        (this.flip = 0),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipTightness = 0),
        (this.spinVelocity = 0),
        (this.spinTightness = 0),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)));
    }
    shiftAcross(apexRail, t) {
      let n = apexRailHeading(apexRail);
      ((this.x += DeterministicMath.cos(n) * t), (this.z -= DeterministicMath.sin(n) * t));
    }
    funnelToRail(e, t) {
      for (let apexRail of APEX_RAILS) {
        if (apexRail.entry !== `ride`) continue;
        let r = apexRailFrame(apexRail, this.x, this.z),
          i = r.t * apexRail.length,
          o = apexRailLipRun(apexRail);
        if (i < -o || i >= 0 || DeterministicMath.abs(r.side) > 1.5) continue;
        let s = apexHeadingDelta(this.travelHeading, apexRailHeading(apexRail));
        if (DeterministicMath.abs(s) > APEX_FUNNEL_ANGLE || this.speed < 4 || t.steer * DeterministicMath.sign(r.side) > 0.3) return;
        let c = apexTableEase((i + o) / o);
        (this.shiftAcross(apexRail, -DeterministicMath.sign(r.side) * DeterministicMath.min(DeterministicMath.abs(r.side), APEX_FUNNEL_PULL * c * this.speed * e)),
          (this.travelHeading -= s * (1 - DeterministicMath.exp(-3 * c * e))));
        return;
      }
    }
    funnelInAir(e) {
      for (let apexRail of APEX_RAILS) {
        let n = apexRailFrame(apexRail, this.x, this.z),
          r = n.t * apexRail.length,
          i = apexRail.entry === `pop` && r >= -apexRailPopGap(apexRail) && r <= 3;
        if ((n.t < -0.02 && !i) || n.t > 1 || DeterministicMath.abs(n.side) > 1) continue;
        let o = this.y - apexRailTop(apexRail, apexClamp(n.t, 0, 1));
        if (
          !(!i && (this.vy >= 0 || o < -0.2 || o > -this.vy * 0.45)) &&
          !(DeterministicMath.abs(apexHeadingDelta(this.travelHeading, apexRailHeading(apexRail))) > APEX_AIR_ANGLE)
        ) {
          this.shiftAcross(apexRail, -DeterministicMath.sign(n.side) * DeterministicMath.min(DeterministicMath.abs(n.side), APEX_AIR_RATE * e));
          return;
        }
      }
    }
    popOffKicker(e, t, n) {
      for (let apexRail of APEX_RAILS) {
        if (apexRail.entry !== `pop` || apexRail.popLaunch === `manual` || this.speed < 5) continue;
        let r = apexRailFrame(apexRail, this.x, this.z),
          i = apexRailPopGap(apexRail);
        if (
          apexRailFrame(apexRail, e, t).t * apexRail.length >= -i ||
          r.t * apexRail.length < -i ||
          apexRailPopFrame(apexRail).height * apexTableEase((3.2 - DeterministicMath.abs(r.side)) / 1.6) < 0.4
        )
          continue;
        let o = apexRailHeading(apexRail),
          s = apexRailPoint(apexRail, -i / apexRail.length),
          c = {
            x: s.x + DeterministicMath.cos(o) * r.side,
            z: s.z - DeterministicMath.sin(o) * r.side,
          },
          hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
          u = hypot * DeterministicMath.max(0.2, DeterministicMath.cos(apexHeadingDelta(this.travelHeading, o))),
          d = (apexRailTop(apexRail, 0.1) - apexRailTop(apexRail, 0)) / (0.1 * apexRail.length),
          f = apexTerrainHeight(c.x, c.z),
          p = DeterministicMath.max(0.3, -r.t * apexRail.length),
          m = apexRailTop(apexRail, 0) - d * p - f,
          h = p / DeterministicMath.max(u, 1),
          _ = DeterministicMath.max(DeterministicMath.sqrt(2 * APEX_AIR_GRAVITY * (m + APEX_POP_CLEAR)), (m - 0.1) / h + (APEX_AIR_GRAVITY * h) / 2),
          v = apexRail.popLaunch === `ballistic`,
          y = ((apexRail.popAngle ?? 24) * DeterministicMath.PI) / 180,
          b = v ? this.speed * DeterministicMath.cos(y) : hypot,
          x = v ? this.speed * DeterministicMath.sin(y) : _ + d * u;
        ((this.y = f), this.takeoff(x, b, `jump`, leanPoseB(x / b, this.spin, this.edge, new Quaternion(), 0)), (this.charge = 0));
        return;
      }
    }
    slide(e, t) {
      let rail = this.rail,
        heading = apexRailHeading(rail);
      ((this.grind = !0), (this.railTime += e));
      let i = apexClamp(this.railT, 0, 1),
        o = DeterministicMath.max(0, i - 0.02),
        s = DeterministicMath.min(1, i + 0.02),
        c = (apexRailTop(rail, s) - apexRailTop(rail, o)) / ((s - o) * rail.length);
      ((this.speed = DeterministicMath.max(9, this.speed - ((APEX_RAIL_PULL * c) / DeterministicMath.hypot(1, c)) * e)),
        (this.railT += (this.speed * e) / rail.length));
      let l = apexClamp(this.railT, 0, 1),
        u = apexRailPoint(rail, l);
      ((this.x = u.x),
        (this.z = u.z),
        (this.y = apexRailTop(rail, l)),
        (this.travelHeading = this.heading = heading),
        (this.velocityX = this.speed * DeterministicMath.sin(heading)),
        (this.velocityZ = this.speed * DeterministicMath.cos(heading)),
        (this.turnRate = 0),
        (this.lateral = 0),
        (this.skid = 0));
      let d = DeterministicMath.abs(t.steer) > 0.06 ? apexClamp(t.steer, -1, 1) : 0,
        railSteer = DeterministicMath.sign(d);
      (railSteer &&
        railSteer !== this.railSteer &&
        this.railPresses < 2 &&
        (this.railPresses++,
        (this.railTarget = (this.railTarget ?? DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2)) + (railSteer * DeterministicMath.PI) / 2)),
        (this.railSteer = railSteer));
      let p;
      if (this.railTarget !== null) {
        let t = this.railTarget - this.railSpin;
        ((p = DeterministicMath.sign(t) * DeterministicMath.min(DeterministicMath.abs(t), APEX_RAIL_SPIN_RATE * e)),
          (this.railSpinVelocity = p / e),
          DeterministicMath.abs(t - p) < 1e-6 && ((this.railTarget = null), (this.railSpinVelocity = 0)));
      } else ((this.railSpinVelocity = apexDamp(this.railSpinVelocity, 0, 1.65, e)), (p = this.railSpinVelocity * e));
      if (
        ((this.railSpin += p),
        (this.railSpinTravel += DeterministicMath.abs(p)),
        this.railTarget === null && DeterministicMath.abs(this.railSpinVelocity) < 0.45)
      ) {
        let t = DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2);
        this.railSpin = apexDamp(this.railSpin, t, 4.8, e);
      }
      let m = DeterministicMath.floor((this.railSpinTravel + 0.12) / (DeterministicMath.PI / 2));
      (m > this.railSwaps && (this.railSwaps = DeterministicMath.min(m, 2)),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)),
        (this.scoreFactors = {
          turns: 0,
          grabs: 0,
          grabMultiplier: 1,
          lineMultiplier: lineMultiplier(this.chainLinks + 1),
          offAxis: !1,
          switchStance: !1,
        }),
        t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
        !t.jump && this.jumpHeld
          ? this.dismount(4.6 + this.charge * 3.4, !0, t)
          : this.railT >= 1 && this.dismount(0.5, !1, t));
    }
    dismount(e, t, n) {
      let rail = this.rail,
        railSpin = this.railSpin,
        railSpinVelocity = this.railSpinVelocity,
        s = apexClamp(this.railT, 0, 1),
        c = 0.02,
        l = (apexRailTop(rail, DeterministicMath.min(1, s + c)) - apexRailTop(rail, DeterministicMath.max(0, s - c))) / ((DeterministicMath.min(1, s + c) - DeterministicMath.max(0, s - c)) * rail.length);
      ((this.barSave = {
        r: rail,
        railTime: this.railTime,
        railSwaps: this.railSwaps,
        railSpinTravel: this.railSpinTravel,
        railPresses: this.railPresses,
        railHops: this.railHops,
        railHopPoints: this.railHopPoints,
        rails: this.barPoints(),
      }),
        this.pushRailLink(),
        (this.rail = null),
        (this.grind = !1));
      let u = leanPoseB(l, railSpin, 0, new Quaternion());
      (this.takeoff(this.speed * l + e, this.speed, `rail`, u),
        (this.airGrid = DeterministicMath.abs(DeterministicMath.round(railSpin / (DeterministicMath.PI / 2))) % 2 ? RAIL_SPIN_STEPS : SPIN_STEPS),
        this.airRotation.reset(0, railSpin, u),
        (this.spinVelocity = railSpinVelocity),
        (this.charge = 0),
        t || ((this.event = `dismount`), (this.railPitchHeld = Number(n.forward) | (Number(n.brake) << 1))));
    }
    faceplant() {
      (faceplant(this.airOrientation), this.beginCrash(this.landingImpact), (this.notice = `FACEPLANT`));
    }
    beginCrash(landingImpact, t = !1, n) {
      if (this.crashTime > 0) return;
      ((this.equipmentDetached = !1),
        (this.lastScoreFactors = null),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.recoveryPushTime = 0),
        (this.crashSeverity = apexClamp(
          n
            ? (landingImpact / 42) * 0.8 + (DeterministicMath.max(0, this.y - apexTerrainHeight(this.x, this.z)) / 45) * 0.2
            : (this.speed / 43) * 0.35 + (landingImpact / 42) * 0.45 + (this.maxAir / 45) * 0.2,
          0.12,
          1,
        )));
      let r = n ? n === `fall` : !t && landingImpact < 16 && this.maxAir < 5.5 && this.speed < 27;
      ((this.crashDuration = r ? 0.8 + this.crashSeverity * 0.4 : 1.35 + this.crashSeverity * 1.35),
        (this.crashTime = this.crashDuration),
        (this.recovery = 0),
        this.ragdoll.start(
          this.x,
          this.y,
          this.z,
          this.heading,
          this.spin + (this.switchStance ? DeterministicMath.PI : 0),
          this.flip,
          this.velocityX,
          this.velocityZ,
          landingImpact,
          this.flipVelocity,
          this.spinVelocity,
          this.airOrientation,
          this.switchStance ? DeterministicMath.PI : 0,
          t,
          r,
        ),
        this.crashes++,
        (this.airborne = !1),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.event = `crash`),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = this.trickScore),
        (this.notice = t ? `LANDED FLAT` : `BAIL`),
        (this.noticeTime = this.crashDuration),
        (this.trick = ``),
        (this.trickScore = 0),
        this.clearChain());
    }
    updateCrash(e) {
      ((this.ragdoll.collisions = this.collisions),
        (this.crashTime = DeterministicMath.max(0, this.crashTime - e)),
        (this.recovery = 1 - apexClamp(this.crashTime / (this.ragdoll.gentle ? 0.45 : 0.6), 0, 1)),
        this.ragdoll.update(e, this.crashTime < (this.ragdoll.gentle ? 0.55 : 0.75)),
        (this.equipmentDetached = this.crashTime > 0 && this.ragdoll.shedsEquipment));
      let t = this.ragdoll.nodes.Hips.p,
        n = apexClamp(t.z, -22, APEX_COURSE_LENGTH),
        r = apexClamp(t.x, apexCenter(n) - 123, apexCenter(n) + 123);
      (this.ragdoll.translate(r - t.x, n - t.z),
        (this.x = r),
        (this.z = n),
        (this.y = apexTerrainHeight(r, n)),
        (this.velocityX = this.ragdoll.velocity.x),
        (this.velocityZ = this.ragdoll.velocity.z),
        (this.speed = DeterministicMath.min(43, DeterministicMath.hypot(this.velocityX, this.velocityZ))),
        this.speed > 1.5 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        this.crashTime === 0 &&
          ((this.speed = apexClamp(this.speed, 4, this.ragdoll.gentle ? 32 : 23)),
          (this.vy = 0),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.skid = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.spinVelocity = 0),
          (this.flipVelocity = 0),
          (this.spinWindup = 0),
          (this.flipWindup = 0),
          (this.spinTightness = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.switchStance = !1),
          (this.heading = this.travelHeading),
          (this.recovery = 0),
          (this.crouch = 0.5),
          (this.poling = 0),
          (this.charge = 0),
          (this.jumpHeld = !1),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.polePhase = 0),
          (this.recoveryPushTime = 6),
          (this.velocityX = DeterministicMath.sin(this.travelHeading) * this.speed),
          (this.velocityZ = DeterministicMath.cos(this.travelHeading) * this.speed),
          (this.notice = `BACK ON YOUR FEET`),
          (this.noticeTime = 2)));
    }
    update(e, t) {
      if (
        ((this.board = !!t.board),
        (this.event = ``),
        !this.airborne && !this.grind && (this.barSave = null),
        this.grind || (this.railSteer = DeterministicMath.abs(t.steer) > 0.06 ? DeterministicMath.sign(t.steer) : 0),
        this.crashTime <= 0 && (this.equipmentDetached = !1),
        this.paused)
      )
        return;
      if (
        ((this.liftClock += e),
        (this.noticeTime = DeterministicMath.max(0, this.noticeTime - e)),
        (this.landing = DeterministicMath.max(0, this.landing - e * 3.4)),
        (this.landingBoost = DeterministicMath.max(0, this.landingBoost - e)),
        (this.takeoffKick = DeterministicMath.max(0, this.takeoffKick - e * 4)),
        this.phase === `gondola`)
      ) {
        ((this.liftTime += e), apexCabinTravel(this.liftClock, this.cabinIndex).p >= 0.999999999 && this.arrive());
        return;
      }
      if (this.phase !== `skiing`) return;
      if (
        ((this.railPitchHeld &= Number(t.forward) | (Number(t.brake) << 1)),
        (this.poleProgressZ = DeterministicMath.max(this.poleProgressZ, this.z)),
        (this.elapsed += e),
        this.crashTime > 0)
      ) {
        (this.butter.reset(), this.updateCrash(e));
        return;
      }
      this.recoveryPushTime = this.speed >= 18 ? 0 : DeterministicMath.max(0, this.recoveryPushTime - e);
      let airborne = this.airborne;
      ((this.landingSpin = apexDamp(this.landingSpin, 0, 5, e)), (this.landingFlip = apexDamp(this.landingFlip, 0, 5, e)));
      let step = this.butter.step(
        this,
        t,
        e,
        !this.airborne && (t.butter || this.butter.active) ? apexSnowGrade(this.x, this.z, this.travelHeading) : 0,
      );
      this.butter.ready && !this.rail && this.rideOutButter();
      let i = !step && t.brake && !this.airborne && !this.rail;
      ((this.forwardHeld = !step && t.forward && !this.airborne && !this.rail && !i ? this.forwardHeld + e : 0),
        (this.tucking =
          !step &&
          t.forward &&
          !this.airborne &&
          !this.rail &&
          !i &&
          (this.switchStance || this.forwardHeld >= 1.25 || this.speed >= 18)),
        (this.crouch = apexDamp(this.crouch, !this.airborne && (this.tucking || t.jump) ? 1 : 0, 9, e)),
        DeterministicMath.abs(t.steer) > 0.15 && (this.skidSide = DeterministicMath.sign(t.steer)),
        (this.skid = apexDamp(this.skid, i ? this.skidSide * apexClamp(this.speed / 9, 0, 1) : 0, 7, e)));
      let o = !step && DeterministicMath.abs(t.steer) > 0.05 ? apexClamp(t.steer, -1, 1) : 0;
      ((this.carveTransfer *= DeterministicMath.exp(-6 * e)),
        !this.airborne &&
          !i &&
          this.previousSteer * o < 0 &&
          (this.carveTransfer = DeterministicMath.abs(this.edge) * apexClamp(this.speed / 18, 0, 1)),
        (this.previousSteer = this.airborne || (!o && DeterministicMath.abs(this.edge) < 0.1) ? 0 : o || this.previousSteer));
      let s = apexClamp(13 / DeterministicMath.max(this.speed, 1), 0.45, 1),
        l = o ? (11 + this.carveTransfer * 11) * s : 9,
        u = apexTableEase((1 - this.landing) / 0.68);
      this.edge = apexDamp(this.edge, !this.airborne && !this.rail ? o * u : 0, l, e);
      let d = !step && t.forward && !this.switchStance && !this.tucking && !this.airborne && !this.rail && !i && !t.jump;
      if (((this.poling = apexDamp(this.poling, +!!d, 12, e)), this.airborne))
        ((this.velocityX *= DeterministicMath.exp(-0.003 * e)),
          (this.velocityZ *= DeterministicMath.exp(-0.003 * e)),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          (this.turnRate = 0),
          (this.lateral = 0));
      else {
        (this.landingSettling &&
          !this.rail &&
          !step &&
          ((this.spinVelocity += (-100 * this.spin - 20 * this.spinVelocity) * e),
          (this.spin += this.spinVelocity * e)),
          step ||
            ((this.spinWindup = apexDamp(this.spinWindup, 0, 10, e)),
            (this.spinTightness = apexDamp(this.spinTightness, 0, 14, e))),
          (this.landingPrepare = this.butter.active ? -1 : 0));
        let t = apexLineDistance(this.x, this.z) > 24 && apexParkGrooming(this.x, this.z) < 0.5,
          n = this.edge * (0.8 + apexClamp(this.speed / 85, 0, 0.44)) * (1 + this.carveTransfer * 0.14) * (i ? 0.7 : 1);
        ((this.turnRate = this.rail ? 0 : n),
          (this.travelHeading += this.turnRate * e),
          step &&
            (this.travelHeading += butterTurn(apexSnowGrade(this.x, this.z, this.travelHeading + DeterministicMath.PI / 2), this.speed, 9.81 * 1.7) * e));
        let o = apexSnowGrade(this.x, this.z, this.travelHeading);
        if (_apexSimulationData.snowWalls && o < -1) {
          let e = {
              x: this.x + DeterministicMath.sin(this.travelHeading) * 0.5,
              y: this.y,
              z: this.z + DeterministicMath.cos(this.travelHeading) * 0.5,
            },
            t = pipeSnowWall(apexTerrainHeight, this, e);
          t && (o = t.grade);
        }
        let s = -o,
          c = (this.tucking ? 0.0024 : 0.0028) * (t ? 1.38 : 1),
          l = 9.81 * DeterministicMath.sin(DeterministicMath.atan(s)) * 1.7 - 0.13 - c * this.speed * this.speed - DeterministicMath.abs(this.edge) * 0.38;
        if ((this.rail || (this.speed = apexClamp(this.speed + (l - (i ? 17 : 0)) * e, 0, 43)), d)) {
          let polePhase = this.polePhase;
          if (((this.polePhase = (this.polePhase + e / 0.95) % 1), polePhase < 0.34 && this.polePhase >= 0.34)) {
            let e = DeterministicMath.cos(this.travelHeading) < 0 ? 1 - apexTableEase((this.poleProgressZ - this.z - 8) / 8) : 1;
            ((this.speed = DeterministicMath.min(43, this.speed + e * 1.65 * apexClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += e * DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0));
          }
        } else this.poling < 0.02 && (this.polePhase = 0);
        let u = this.skid * this.speed * 0.1,
          f = this.speed / DeterministicMath.hypot(1, o);
        ((this.velocityZ = f * DeterministicMath.cos(this.travelHeading) - u * DeterministicMath.sin(this.travelHeading)),
          (this.velocityX = f * DeterministicMath.sin(this.travelHeading) + u * DeterministicMath.cos(this.travelHeading)),
          (this.lateral = this.edge * this.speed * 0.35 + u));
      }
      this.topSpeed = DeterministicMath.max(this.topSpeed, this.speed * 3.6);
      let p = DeterministicMath.atan2(
        DeterministicMath.sin(this.travelHeading + this.skid * 0.72 - this.heading),
        DeterministicMath.cos(this.travelHeading + this.skid * 0.72 - this.heading),
      );
      this.heading += p * (1 - DeterministicMath.exp(-12 * e));
      let m = this.x,
        h = this.z;
      (this.collisionStart.set(this.x, this.y, this.z),
        (this.x += this.velocityX * e),
        (this.z += this.velocityZ * e),
        (this.z = DeterministicMath.max(-22, this.z)));
      let _ = apexCenter(this.z);
      if (DeterministicMath.abs(this.x - _) > 126) {
        let sign = DeterministicMath.sign(this.x - _);
        this.x = _ + sign * 126;
        let n = this.velocityX - apexCourseTangent(this.z) * this.velocityZ;
        sign * n > 0 && ((this.velocityX -= n), (this.speed *= DeterministicMath.exp(-e * 2.8)));
      }
      if ((!this.airborne && !this.rail && this.funnelToRail(e, t), !(!this.airborne && this.collideWithSnow()))) {
        if (!this.airborne && !this.rail)
          for (let apexRail of APEX_RAILS) {
            let t = apexRailFrame(apexRail, this.x, this.z);
            if (t.t >= 0 && t.t <= 1 && DeterministicMath.abs(t.side) < apexRail.width / 2 + 0.35 && this.y >= apexRailTop(apexRail, t.t) - 0.4) {
              this.mountRail(apexRail, t.t, this.heading + this.spin + (this.switchStance ? DeterministicMath.PI : 0), this.spinVelocity);
              break;
            }
          }
        if (this.rail) this.slide(e, t);
        else if (!this.airborne) {
          for (let apexJump of APEX_JUMPS)
            if (h <= apexJump.z && this.z > apexJump.z && DeterministicMath.abs(this.x - apexCenter(this.z) - apexJump.offset) < apexJump.width / 2 + 1 && this.speed > 7) {
              let t = apexCenter(this.z) + apexJump.offset,
                n = DeterministicMath.max(t - apexJump.width / 2 + 0.6, DeterministicMath.min(t + apexJump.width / 2 - 0.6, this.x));
              if (this.y < apexTerrainHeight(n, apexJump.z - 0.01) - 1) continue;
              let r = apexRampLaunch(apexJump, this.speed, this.charge, this.travelHeading),
                i = apexRiderSurface(n, apexJump.z - 0.01, this.heading),
                o = leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope);
              ((this.y = apexTerrainHeight(this.x, apexJump.z - 0.01)),
                this.takeoff(r.vertical, r.horizontal, `jump`, o),
                (this.velocityX += apexJump.transfer * 0.22),
                (this.charge = 0));
              break;
            }
          if (
            (this.airborne || this.popOffKicker(m, h, t),
            this.airborne || this.leaveSnowEdge(t),
            !this.airborne &&
              ((this.y = apexTerrainHeight(this.x, this.z)),
              t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
              !t.jump && this.jumpHeld))
          ) {
            let e = apexGroundLaunch(this.x, this.z, this.velocityX, this.velocityZ, this.charge);
            (this.takeoff(e.vertical, DeterministicMath.hypot(e.velocityX, e.velocityZ), `ground`),
              (this.velocityX = e.velocityX),
              (this.velocityZ = e.velocityZ),
              (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
              (this.charge = 0));
          }
        }
        if (!(!this.airborne && this.collideWithPark())) {
          if (this.airborne) {
            let r = !airborne;
            if (
              (r ||
                ((this.vy -= APEX_AIR_GRAVITY * e),
                (this.y += this.vy * e),
                (this.airTime += e),
                (this.jumpDistance += DeterministicMath.hypot(this.velocityX, this.velocityZ) * e)),
              this.collideWithSnow())
            )
              return;
            if (!r) {
              let vector = kickerCrossing(apexTerrainHeight, APEX_JUMPS, this.collisionStart, this);
              vector && ((this.x = vector.x), (this.y = vector.y), (this.z = vector.z));
            }
            let i = apexTerrainHeight(this.x, this.z),
              o = this.y <= i ? apexRiderSurface(this.x, this.z, 0) : null,
              s = o ? o.slope : apexTerrainHeight(this.x, this.z + 0.5) - apexTerrainHeight(this.x, this.z - 0.5),
              c = o ? o.crossSlope : apexTerrainHeight(this.x + 0.5, this.z) - apexTerrainHeight(this.x - 0.5, this.z),
              l = s * this.velocityZ + c * this.velocityX,
              u = l - this.vy,
              d = u > 0.1 ? DeterministicMath.max(0, this.y - i) / u : 1 / 0;
            this.landingPrepare = apexDamp(DeterministicMath.max(0, this.landingPrepare), 1 - apexTableEase((d - 0.1) / 0.45), 14, e);
            let f = DeterministicMath.abs(t.steer) > 0.06 ? apexClamp(t.steer, -1, 1) : 0,
              p = Number(t.forward && !(this.railPitchHeld & 1)) - Number(t.brake && !(this.railPitchHeld & 2));
            this.airRotation.controlPitch(p, this.switchStance && !t.board, this.flipVelocity, this.rollVelocity);
            let m = DeterministicMath.abs(t.airRoll ?? 0) > 0.06 ? apexClamp(t.airRoll ?? 0, -1, 1) : 0;
            ((this.spinTightness = apexDamp(this.spinTightness, DeterministicMath.abs(f), f ? 12 : 10, e)),
              (this.airGrab = apexDamp(this.airGrab, +!!t.grab, 12, e)));
            let h = apexLerp(APEX_SPIN_RATE, apexLerp(APEX_SPIN_TURN_RATE, APEX_GRAB_SPIN_RATE, this.airGrab), this.spinTightness),
              g = f * h,
              _ = p * h;
            ((this.spinReversal = f * this.spinVelocity < 0 ? 0.12 : DeterministicMath.max(0, this.spinReversal - e)),
              (!p || DeterministicMath.sign(p) !== this.flipReversal) && (this.flipReversal = 0),
              p * this.flipVelocity < -0.12 && (this.flipReversal = DeterministicMath.sign(p)),
              DeterministicMath.abs(_ - this.flipVelocity) < h * 0.05 && (this.flipReversal = 0),
              (this.spinVelocity = apexDampSpin(
                this.spinVelocity,
                g,
                e,
                this.spinReversal > 0 || this.flipReversal !== 0,
                this.flipReversal ? 3.2 : 28,
              )),
              (this.flipVelocity = apexDampSpin(this.flipVelocity, _, e, this.flipReversal !== 0, 3.2)),
              (this.rollVelocity = apexDampSpin(this.rollVelocity, m * h, e, m * this.rollVelocity < 0, 5)),
              this.flipReversal &&
                (this.spinVelocity =
                  DeterministicMath.sign(this.spinVelocity) * DeterministicMath.min(DeterministicMath.abs(this.spinVelocity), DeterministicMath.abs(this.flipVelocity))));
            let v = this.flipReversal ? apexClamp(this.spinVelocity / h, -1, 1) : f;
            this.spinWindup = apexDamp(this.spinWindup, v, f ? 17 : 8, e);
            let y = this.flipReversal ? apexClamp(this.flipVelocity / h, -1, 1) : p;
            ((this.flipWindup = apexDamp(this.flipWindup, y, p ? 24 : 9, e)),
              (this.flipTightness = apexDamp(this.flipTightness, DeterministicMath.abs(y), p ? 14 : 10, e)),
              !p && DeterministicMath.abs(this.flipVelocity) < 0.015 && (this.flipVelocity = 0),
              !f && DeterministicMath.abs(this.spinVelocity) < 0.015 && (this.spinVelocity = 0),
              (this.spin += this.spinVelocity * e),
              (this.flip += this.flipVelocity * e),
              !m && DeterministicMath.abs(this.rollVelocity) < 0.015 && (this.rollVelocity = 0),
              t.cork && this.airTime <= 0.25 && (this.corkSet = !0));
            let b = !!t.cork && this.corkSet;
            this.airRotation.update(this.flipVelocity, this.spinVelocity, e, b, this.rollVelocity, !!t.over && b);
            let x = !!(f || p || m || t.grab),
              S = c * DeterministicMath.sin(this.heading) + s * DeterministicMath.cos(this.heading),
              C =
                !x &&
                APEX_RAILS.some((apexRail) => {
                  for (let item of [0, 0.25, 0.5, 0.75]) {
                    let n = apexRailFrame(apexRail, this.x + this.velocityX * item, this.z + this.velocityZ * item);
                    if (n.t >= 0 && n.t <= 1 && DeterministicMath.abs(n.side) < apexRail.width / 2 + 0.7 && this.y >= apexRailTop(apexRail, n.t) - 0.1)
                      return !0;
                  }
                  return !1;
                }),
              w = DeterministicMath.abs(this.flipVelocity) < 0.1 && DeterministicMath.abs(this.rollVelocity) < 0.1 ? this.spinVelocity / APEX_SPIN_DAMPING : 0,
              T =
                this.airRotation.upright > 0.64 &&
                DeterministicMath.abs(this.airRotation.flipAngle) < 0.5 &&
                this.airRotation.inversions === 0 &&
                !this.airRotation.corked &&
                !p &&
                !m &&
                !t.cork &&
                DeterministicMath.abs(this.flipVelocity) < 0.1 &&
                DeterministicMath.abs(this.rollVelocity) < 0.1 &&
                !C,
              ee = t.grab && T,
              te = !!(f || p || m),
              update = this.landingAssist.update(
                e,
                this.airOrientation,
                this.airRotation.landingYaw,
                C ? 0 : S,
                d,
                this.airRotation.speed,
                te || (t.grab && !ee) || (this.airTime < 0.22 && this.vy > 0),
                C,
                C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                w,
                ee,
              );
            if (
              (this.airRotation.correct(update),
              T && (DeterministicMath.abs(this.spinVelocity) > 0.5 || f) && update.x === 0 && update.y === 0 && update.z === 0)
            ) {
              let t = Number.isFinite(d) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - d) / 1.2)) : 0;
              this.airRotation.correct(
                this.airLevel.update(
                  e,
                  this.airOrientation,
                  this.airRotation.landingYaw,
                  this.airTime,
                  C ? 0 : S,
                  C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                  t,
                ),
              );
            }
            (t.grab && (this.grabTime += e),
              this.grabLedger.update(e, t.grab, t.grabStyle ?? 0, !!t.board),
              (this.maxAir = DeterministicMath.max(this.maxAir, this.y - apexTerrainHeight(this.x, this.z))),
              this.judgeAir(),
              r || this.funnelInAir(e));
            let ne = !r && this.landOnRail(this.vy >= 0);
            if (!ne && this.collideWithPark()) return;
            if (!ne && !r && this.y <= i) {
              ((this.landingImpact = DeterministicMath.max(0, l - this.vy) / DeterministicMath.hypot(1, c, s)),
                (this.y = i),
                (this.airborne = !1),
                (this.landing = 1),
                (this.lastJumpDistance = this.jumpDistance));
              let landingYaw = this.airRotation.landingYaw,
                t = DeterministicMath.abs(DeterministicMath.sin(landingYaw));
              this.landingNormal
                .set(
                  -c * DeterministicMath.cos(this.heading) + s * DeterministicMath.sin(this.heading),
                  1,
                  -c * DeterministicMath.sin(this.heading) - s * DeterministicMath.cos(this.heading),
                )
                .normalize();
              let n = this.landingUp.set(0, 1, 0).applyQuaternion(this.airOrientation).dot(this.landingNormal),
                acos = DeterministicMath.acos(apexClamp(n, -1, 1)),
                o =
                  !this.butter.catchLanding(this, this.airOrientation, this.landingNormal) &&
                  n < 0.25 &&
                  (n < 0 || this.landingImpact > 3 || this.airTime > 0.3),
                u = this.landingImpact > 33 && this.airTime > 0.35,
                d = o || u ? null : this.butter.landingFor(this),
                f = !o && !u && d !== `faceplant`,
                p = !1;
              if (f) {
                (this.judgeAir(!0), (this.lastScoreFactors = this.scoreFactors));
                let n = DeterministicMath.round((landingYaw + w) / DeterministicMath.PI);
                DeterministicMath.abs(n) % 2 == 1 &&
                  ((this.switchStance = !this.switchStance),
                  this.airOrientation.multiply(this.stanceTurn.set(0, 1, 0, 0)));
                let i = t >= 0.3 || landingAlignment(this.airOrientation, this.landingNormal),
                  o = !i && this.airTime > 0.65,
                  s = o && this.speed > 3 && this.velocityZ > 0.5 && l < -0.15,
                  c = DeterministicMath.max(0, (this.speed * this.speed + this.vy * l) / (DeterministicMath.hypot(this.speed, l) || 1));
                ((this.speed = apexClamp(c * (o ? 1 : 0.975 - t * 0.065 - apexClamp(acos, 0, 1) * 0.045) + (s ? 2.6 : 0), 0, 43)),
                  (this.landingBoost = s ? 2.2 : 0),
                  this.pushAirLink());
                let u = lineMultiplier(this.chainLinks),
                  landing = i ? sketchyFactor(t) : 1;
                landing < 1 &&
                  this.lastScoreFactors &&
                  (this.lastScoreFactors = {
                    ...this.lastScoreFactors,
                    landing: landing,
                  });
                let m = DeterministicMath.round(DeterministicMath.round(this.chainTricks * u) * landing) + this.chainButter,
                  h = DeterministicMath.round(this.chainGrabs * u * landing),
                  g = DeterministicMath.round(this.chainRails * u * landing),
                  _ = o && this.chainLinks > 0 ? 450 + DeterministicMath.round((m - this.chainButter + h + g) * STOMP_LINE_SHARE) : 0;
                ((this.lastScore = m + h + g + _),
                  (this.score += this.lastScore),
                  (this.runScore.tricks += m),
                  (this.runScore.grabs += h),
                  (this.runScore.rails += g),
                  (this.runScore.landings += _));
                for (let chainRepeatKey of this.chainRepeatKeys) this.trickTally.set(chainRepeatKey, (this.trickTally.get(chainRepeatKey) ?? 0) + 1);
                let v = this.chain.join(` → `);
                (this.landedJumps++,
                  (this.cleanLandings += Number(o)),
                  (this.totalAirTime += this.airTime),
                  this.lastScore > this.bestCombo &&
                    ((this.bestCombo = this.lastScore), (this.bestTrick = v || `STRAIGHT AIR`)),
                  (this.landingSpin = apexHeadingDelta(landingYaw, n * DeterministicMath.PI)),
                  (this.landingFlip = acos * (DeterministicMath.sign(this.landingUp.z) || 1)),
                  (p = d === `press` && this.butter.pressLanding(this, this.landingImpact)),
                  (this.spin = this.landingSpin),
                  (this.spinVelocity = p ? this.butter.velocity : apexClamp(this.spinVelocity, -3, 3)),
                  (this.landingSettling = !p),
                  (this.notice =
                    this.lastScore > 0 ? (v ? `${i ? `SAVED IT` : `STOMPED`}. ${v}` : o ? `CLEAN LANDING` : ``) : ``),
                  (this.noticeTime = this.notice ? 3 : 0),
                  (this.event = `land`),
                  this.clearChain());
              } else d === `faceplant` ? this.faceplant() : this.beginCrash(this.landingImpact, u && !o);
              ((this.vy = 0),
                (this.flip = 0),
                (this.trick = ``),
                (this.rollVelocity = 0),
                (this.flipVelocity = 0),
                (this.flipTightness = 0),
                (this.spinTightness = 0),
                (this.landingPrepare = 1),
                p && this.butter.pose(this));
            }
          }
          if (!this.airborne && !airborne && this.landingSettling && !this.grind && this.crashTime <= 0) {
            leanPoseB(
              apexSnowGrade(this.x, this.z, this.heading),
              this.spin,
              this.edge,
              this.groundTarget,
              apexSnowGrade(this.x, this.z, this.heading + DeterministicMath.PI / 2),
            );
            let t = quaternionAngle(this.airOrientation, this.groundTarget);
            (rotateTowards(this.airOrientation, this.groundTarget, DeterministicMath.min(8 * e, t * (1 - DeterministicMath.exp(-18 * e)))),
              t < 0.035 &&
                DeterministicMath.abs(this.spin) < 0.002 &&
                DeterministicMath.abs(this.spinVelocity) < 0.02 &&
                ((this.landingSettling = !1), (this.spin = 0), (this.spinVelocity = 0)));
          }
          ((this.jumpHeld = t.jump),
            this.z >= APEX_FINISH_Z &&
              this.crashTime <= 0 &&
              ((this.z = APEX_FINISH_Z), (this.phase = `finished`), (this.speed = 0), this.runs++));
        }
      }
    }
  },
  BIG_AIR_LIP_HEIGHT = 2.2,
  BIG_AIR_LIP_SHARE = 0.65,
  bigAirSideHeight = (e) => -32 - 39 * DeterministicMath.max(0, DeterministicMath.min(1, e / 730)),
  _bigAirSimulationData = {
    snowWalls: !0,
    maxSpeed: 52,
  },
  bigAirCenter = (e) => 0,
  bigAirCourseTangent = (e) => 0,
  bigAirLineDistance = (e, t) => DeterministicMath.abs(e),
  BIG_AIR_BRANCHES = [],
  bigAirBranchOffset = (e, t) => 0,
  _bigAirBaseHeightList = [
    [0, 0],
    [46, 0],
    [100, 0.92],
    [210, 0.92],
    [254, 0],
    [346, 0],
    [390, 1],
    [510, 1],
    [600, 0.14],
    [630, 0],
    [730, 0],
  ],
  _bigAirBaseHeightListB = [0];
for (let j = 1; j < _bigAirBaseHeightList.length; j++) {
  let t = _bigAirBaseHeightList[j - 1],
    n = _bigAirBaseHeightList[j];
  _bigAirBaseHeightListB.push(_bigAirBaseHeightListB[j - 1] + ((n[0] - t[0]) * (t[1] + n[1])) / 2);
}
function bigAirBaseHeight(e) {
  let t = DeterministicMath.max(0, DeterministicMath.min(730, e)),
    n = 0;
  for (; n + 2 < _bigAirBaseHeightList.length && t > _bigAirBaseHeightList[n + 1][0]; ) n++;
  let r = _bigAirBaseHeightList[n],
    i = _bigAirBaseHeightList[n + 1],
    o = i[0] - r[0],
    s = (t - r[0]) / o;
  return 1020 - _bigAirBaseHeightListB[n] - o * (r[1] * s + (i[1] - r[1]) * (DeterministicMath.pow(s, 3) - DeterministicMath.pow(s, 4) / 2));
}
function bigAirMountainShoulder(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.min(1, (DeterministicMath.abs(e) - 84) / 100));
  return 30 * n * n * (3 - 2 * n) * DeterministicMath.exp(-DeterministicMath.pow((t - 355) / 540, 2));
}
function bigAirFlatten(e, t, n) {
  let r = (e) => {
      let t = DeterministicMath.max(0, DeterministicMath.min(1, e));
      return t * t * (3 - 2 * t);
    },
    i = r((t - 600) / 40) * (1 - r((DeterministicMath.abs(e) - 96) / 36)) * (1 - r((t - 730 - 20) / 60));
  return n + (bigAirBaseHeight(t) - n) * i;
}
var BIG_AIR_KICKER_Z = 294,
  BIG_AIR_KICKER_RUN = 40,
  BIG_AIR_KICKER_LIP = 4,
  BIG_AIR_KICKER_ANGLE = 28,
  BIG_AIR_KICKER_SHAPE = kickerShape(BIG_AIR_KICKER_RUN, BIG_AIR_KICKER_LIP, BIG_AIR_KICKER_ANGLE, bigAirBaseHeight(BIG_AIR_KICKER_Z - BIG_AIR_KICKER_RUN + 0.5) - bigAirBaseHeight(BIG_AIR_KICKER_Z - BIG_AIR_KICKER_RUN - 0.5)),
  BIG_AIR_KICKER_HEIGHT = bigAirBaseHeight(BIG_AIR_KICKER_Z - BIG_AIR_KICKER_RUN) + BIG_AIR_KICKER_SHAPE.rise - bigAirBaseHeight(BIG_AIR_KICKER_Z),
  BIG_AIR_JUMPS = [
    {
      name: `BIG AIR`,
      z: BIG_AIR_KICKER_Z,
      run: BIG_AIR_KICKER_RUN,
      height: BIG_AIR_KICKER_HEIGHT,
      width: 26,
      lipAngle: BIG_AIR_KICKER_ANGLE,
      lipLength: BIG_AIR_KICKER_LIP,
      table: 52,
      landing: 264,
      landingRise: -BIG_AIR_KICKER_HEIGHT,
      offset: 0,
      transfer: 0,
      main: !0,
      kind: `kicker`,
      kick: `high`,
      approach: 64,
      mound: {
        height: 0,
        shoulder: 0,
        wall: 1,
      },
    },
  ],
  BIG_AIR_RAILS = [],
  BIG_AIR_JIB_SECTIONS = [],
  BIG_AIR_JIB_PLATFORMS = [],
  bigAirJibSectionCenter = (bigAirJibSection, t) => bigAirCenter(t),
  BIG_AIR_ROLLERS = [],
  BIG_AIR_SNOW_FORMS = [],
  BIG_AIR_PARK_BANKS = [],
  BIG_AIR_ZONES = [
    [0, `BIG AIR / DROP IN`],
    [75, `STRAIGHT DOWN`],
    [254, `BIG AIR`],
    [346, `LANDING`],
    [610, `RUNOUT / BRAKE`],
    [630, `FINISH PLAZA`],
  ],
  bigAirCourse = __export({
    AIR_ANGLE: () => BIG_AIR_AIR_ANGLE,
    AIR_GRAVITY: () => BIG_AIR_AIR_GRAVITY,
    AIR_RATE: () => BIG_AIR_AIR_RATE,
    AIR_REACH: () => 1,
    AIR_WINDOW: () => BIG_AIR_AIR_WINDOW,
    BRANCHES: () => BIG_AIR_BRANCHES,
    COURSE_LENGTH: () => 730,
    COURSE_WIDTH: () => 260,
    FINISH_HALF_WIDTH: () => 58,
    FINISH_Z: () => 650,
    FLAT_SLAM: () => 33,
    FLIP_RATE: () => BIG_AIR_FLIP_RATE,
    FORWARD_TUCK_SPEED: () => 18,
    FORWARD_TUCK_TIME: () => BIG_AIR_FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => BIG_AIR_FUNNEL_ANGLE,
    FUNNEL_PULL: () => BIG_AIR_FUNNEL_PULL,
    FUNNEL_REACH: () => BIG_AIR_FUNNEL_REACH,
    GRAB_SPIN_RATE: () => BIG_AIR_GRAB_SPIN_RATE,
    JIB_PLATFORMS: () => BIG_AIR_JIB_PLATFORMS,
    JIB_SECTIONS: () => BIG_AIR_JIB_SECTIONS,
    JUMPS: () => BIG_AIR_JUMPS,
    KICKER_BACK: () => BIG_AIR_KICKER_BACK,
    LIFT_DURATION: () => 146,
    LIFT_SPEED: () => 5,
    LIFT_TOWER_SPACING: () => 60,
    PARK_BANKS: () => BIG_AIR_PARK_BANKS,
    PARK_ENTRY_Z: () => 44,
    POP_CATCH: () => BIG_AIR_POP_CATCH,
    POP_CLEAR: () => BIG_AIR_POP_CLEAR,
    POP_CLIMB: () => BIG_AIR_POP_CLIMB,
    POP_GAP: () => BIG_AIR_POP_GAP,
    POP_KICK: () => 24,
    POP_STEP: () => BIG_AIR_POP_STEP,
    RAILS: () => BIG_AIR_RAILS,
    RAIL_HOPS: () => 2,
    RAIL_LIP: () => BIG_AIR_RAIL_LIP,
    RAIL_PULL: () => BIG_AIR_RAIL_PULL,
    RAIL_SPIN_RATE: () => BIG_AIR_RAIL_SPIN_RATE,
    RAIL_SWAPS: () => 2,
    ROLLERS: () => BIG_AIR_ROLLERS,
    SNOW_FORMS: () => BIG_AIR_SNOW_FORMS,
    SPIN_RATE: () => BIG_AIR_SPIN_RATE,
    SPIN_TURN_RATE: () => BIG_AIR_SPIN_TURN_RATE,
    SkiSimulation: () => BigAirSimulation,
    UP_RUN: () => 3,
    UP_START: () => BIG_AIR_UP_START,
    ZONES: () => BIG_AIR_ZONES,
    baseHeight: () => bigAirBaseHeight,
    branchOffset: () => bigAirBranchOffset,
    cabinTravel: () => bigAirCabinTravel,
    center: () => bigAirCenter,
    clamp: () => bigAirClamp,
    climbsOut: () => bigAirClimbsOut,
    courseTangent: () => bigAirCourseTangent,
    damp: () => bigAirDamp,
    groundHeight: () => bigAirGroundHeight,
    groundLaunch: () => bigAirGroundLaunch,
    groundPop: () => bigAirGroundPop,
    jibGrooming: () => bigAirJibGrooming,
    jibLips: () => bigAirJibLips,
    jibSectionCenter: () => bigAirJibSectionCenter,
    jibTerraces: () => bigAirJibTerraces,
    jumpCenter: () => bigAirJumpCenter,
    jumpStyle: () => bigAirJumpStyle,
    lerp: () => bigAirLerp,
    liftX: () => bigAirLiftX,
    lineDistance: () => bigAirLineDistance,
    mountainHeight: () => bigAirMountainHeight,
    mountainShoulder: () => bigAirMountainShoulder,
    onKickerWall: () => bigAirOnKickerWall,
    parkBanks: () => bigAirParkBanks,
    parkGrooming: () => bigAirParkGrooming,
    popLine: () => bigAirPopLine,
    railCrest: () => bigAirRailCrest,
    railFrame: () => bigAirRailFrame,
    railHeading: () => bigAirRailHeading,
    railLipRun: () => bigAirRailLipRun,
    railPoint: () => bigAirRailPoint,
    railPopGap: () => bigAirRailPopGap,
    railTop: () => bigAirRailTop,
    rampHeight: () => bigAirRampHeight,
    rampLaunch: () => bigAirRampLaunch,
    riderSurface: () => bigAirRiderSurface,
    sculptedSnow: () => bigAirSculptedSnow,
    snowGrade: () => bigAirSnowGrade,
    snowSurface: () => bigAirSnowSurface,
    terrainHeight: () => bigAirTerrainHeight,
    zoneAt: () => bigAirZoneAt,
  }),
  bigAirClamp = (e, t, n) => DeterministicMath.max(t, DeterministicMath.min(n, e)),
  bigAirLerp = (e, t, n) => e + (t - e) * n,
  bigAirDamp = (e, t, n, r) => bigAirLerp(e, t, 1 - DeterministicMath.exp(-n * r)),
  bigAirLandingEase = (e) => {
    let t = bigAirClamp(e, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  },
  bigAirTableEase = (e) => {
    let t = bigAirClamp(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  BIG_AIR_ENTRY_X = bigAirCenter(44),
  BIG_AIR_ENTRY_HEADING = DeterministicMath.atan(bigAirCourseTangent(44)),
  BIG_AIR_ENTRY_COS = DeterministicMath.cos(BIG_AIR_ENTRY_HEADING),
  BIG_AIR_ENTRY_SIN = DeterministicMath.sin(BIG_AIR_ENTRY_HEADING),
  BIG_AIR_ENTRY_HEIGHT = bigAirBaseHeight(36),
  bigAirJumpStyle = (e) => (e.kick === `high` ? `HIGH KICK` : e.kind === `step-up` ? `STEP UP` : e.kind === `hip` ? `HIP` : `FLOW`),
  _bigAirJumpCenterMap = new Map();
function bigAirJumpCenter(bigAirJump, t) {
  let get = _bigAirJumpCenterMap.get(bigAirJump);
  (!get || !Object.is(get.z, bigAirJump.z)) &&
    _bigAirJumpCenterMap.set(
      bigAirJump,
      (get = {
        z: bigAirJump.z,
        x: bigAirCenter(bigAirJump.z),
        tangent: bigAirCourseTangent(bigAirJump.z),
      }),
    );
  let r = DeterministicMath.max(0, t - bigAirJump.z),
    i = get.x + get.tangent * r;
  return bigAirLerp(bigAirCenter(t), i, bigAirTableEase(r / bigAirJump.table)) + bigAirJump.offset + bigAirJump.transfer * bigAirClamp(r / 65, 0, 1);
}
function bigAirRampLaunch(bigAirJump, speed, charge, travelHeading = 0) {
  let i = DeterministicMath.atan(DeterministicMath.tan((bigAirJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.max(0.2, DeterministicMath.cos(travelHeading))),
    o = 1.2 + bigAirClamp(charge, 0, 1) * 2.2;
  return {
    horizontal: speed * DeterministicMath.cos(i) - o * DeterministicMath.sin(i),
    vertical: speed * DeterministicMath.sin(i) + o * DeterministicMath.cos(i),
  };
}
var BIG_AIR_POP_CLIMB = DeterministicMath.tan((12 * DeterministicMath.PI) / 180),
  bigAirOnHalfpipeKicker = (e, t) =>
    BIG_AIR_JUMPS.some((bigAirJump) => {
      if (t < bigAirJump.z - bigAirJump.run || t > bigAirJump.z + 1) return !1;
      let r = bigAirJumpCenter(bigAirJump, t),
        i = DeterministicMath.abs(e - r) - bigAirJump.width / 2;
      return i >= 0 && i < 1.5 && bigAirTerrainHeight(e, t) < bigAirTerrainHeight(r + DeterministicMath.sign(e - r) * (bigAirJump.width / 2 - 0.6), t) - 1;
    }),
  bigAirOnKickerWall = (e, t) => {
    let n = !1;
    for (let bigAirJump of BIG_AIR_JUMPS) {
      let i = t - bigAirJump.z,
        mound = bigAirJump.mound;
      if (i < -bigAirJump.run || i > bigAirJump.table + bigAirJump.landing) continue;
      let s = mound?.shoulder ?? 3,
        c = DeterministicMath.abs(e - bigAirJumpCenter(bigAirJump, t)) - bigAirJump.width / 2;
      if (c <= (mound?.height ? s - 1 : 1)) return !1;
      n ||= !!mound?.height && c < s + (mound.wall ?? 4) + 1;
    }
    return n;
  },
  BIG_AIR_MAX_WALK_SLOPE = DeterministicMath.tan((60 * DeterministicMath.PI) / 180);
function bigAirSteepAhead(e, t, n, r) {
  for (let i = 1; i <= 5; i++) {
    let a = terrainSlope(bigAirTerrainHeight, e + (n * i) / 10, t + (r * i) / 10);
    if (a.length >= BIG_AIR_MAX_WALK_SLOPE && a.dx * n + a.dz * r > 0) return !0;
  }
  return !1;
}
function bigAirGroundLaunch(e, t, velocityX, velocityZ, i) {
  let { slope, crossSlope } = bigAirRiderSurface(e, t, 0),
    c = BIG_AIR_JUMPS.some((bigAirJump) => t >= bigAirJump.z - bigAirJump.run && t <= bigAirJump.z && DeterministicMath.abs(e - bigAirJumpCenter(bigAirJump, t)) < bigAirJump.width / 2);
  if (!c) {
    let n = bigAirTerrainHeight(e, t);
    (bigAirSteepAhead(e, t, 1, 0) ? (crossSlope = (n - bigAirTerrainHeight(e - 0.5, t)) / 0.5) : bigAirSteepAhead(e, t, -1, 0) && (crossSlope = (bigAirTerrainHeight(e + 0.5, t) - n) / 0.5),
      bigAirSteepAhead(e, t, 0, 1) ? (slope = (n - bigAirTerrainHeight(e, t - 0.5)) / 0.5) : bigAirSteepAhead(e, t, 0, -1) && (slope = (bigAirTerrainHeight(e, t + 0.5) - n) / 0.5));
  }
  let l = (c ? 1.2 + bigAirClamp(i, 0, 1) * 2.2 : 3.6 + bigAirClamp(i, 0, 1) * 2.6) / DeterministicMath.hypot(crossSlope, 1, slope),
    u = crossSlope * velocityX + slope * velocityZ,
    d = DeterministicMath.hypot(velocityX, velocityZ) * BIG_AIR_POP_CLIMB;
  return {
    velocityX: velocityX - crossSlope * l,
    velocityZ: velocityZ - slope * l,
    vertical: (u > d && (bigAirOnHalfpipeKicker(e, t) || bigAirOnKickerWall(e, t)) ? d : u) + l,
  };
}
var bigAirGroundPop = (e, t, velocityX, velocityZ, i) => bigAirGroundLaunch(e, t, velocityX, velocityZ, i).vertical;
function bigAirKickerSideHeight(bigAirJump, t, n) {
  let r = bigAirJumpCenter(bigAirJump, n),
    i = DeterministicMath.max(0.6, bigAirJump.width / 2 - 0.05),
    o = DeterministicMath.max(r - i, DeterministicMath.min(r + i - 1, t - 0.5));
  return bigAirTerrainHeight(o + 1, n) - bigAirTerrainHeight(o, n);
}
function bigAirSnowGrade(e, t, travelHeading) {
  for (let bigAirJump of BIG_AIR_JUMPS)
    if (t <= bigAirJump.z && t >= bigAirJump.z - bigAirJump.lipLength + 0.5 && DeterministicMath.abs(e - bigAirJumpCenter(bigAirJump, t)) < bigAirJump.width / 2)
      return bigAirKickerSideHeight(bigAirJump, e, t) * DeterministicMath.sin(travelHeading) + DeterministicMath.tan((bigAirJump.lipAngle * DeterministicMath.PI) / 180) * DeterministicMath.cos(travelHeading);
  let r = DeterministicMath.sin(travelHeading) * 0.5,
    i = DeterministicMath.cos(travelHeading) * 0.5;
  return bigAirTerrainHeight(e + r, t + i) - bigAirTerrainHeight(e - r, t - i);
}
function bigAirRiderSurface(e, t, heading, r = !1) {
  let i = bigAirTerrainHeight(e + 0.5, t) - bigAirTerrainHeight(e - 0.5, t),
    o = bigAirTerrainHeight(e, t + 0.5) - bigAirTerrainHeight(e, t - 0.5),
    lip = 0;
  for (let bigAirJump of BIG_AIR_JUMPS)
    if (t <= bigAirJump.z && t > bigAirJump.z - bigAirJump.lipLength - 3 && DeterministicMath.abs(e - bigAirJumpCenter(bigAirJump, t)) < bigAirJump.width / 2) {
      ((lip = bigAirTableEase((t - bigAirJump.z + bigAirJump.lipLength + 3) / 3)),
        (i = bigAirKickerSideHeight(bigAirJump, e, t)),
        t >= bigAirJump.z - bigAirJump.lipLength + 0.5 && (o = DeterministicMath.tan((bigAirJump.lipAngle * DeterministicMath.PI) / 180)));
      break;
    }
  if (r)
    for (let bigAirRail of BIG_AIR_RAILS) {
      let r = bigAirRailFrame(bigAirRail, e, t);
      if (r.t >= 0 && r.t <= 1 && DeterministicMath.abs(r.side) < 0.8) {
        let e = DeterministicMath.max(0, r.t - 0.01),
          t = DeterministicMath.min(1, r.t + 0.01),
          s = bigAirRailHeading(bigAirRail),
          c = (bigAirRailTop(bigAirRail, t) - bigAirRailTop(bigAirRail, e)) / ((t - e) * bigAirRail.length);
        ((i = DeterministicMath.sin(s) * c), (o = DeterministicMath.cos(s) * c));
        break;
      }
    }
  return {
    slope: i * DeterministicMath.sin(heading) + o * DeterministicMath.cos(heading),
    crossSlope: i * DeterministicMath.cos(heading) - o * DeterministicMath.sin(heading),
    lip: lip,
  };
}
var _bigAirRailFrameOfWeakMap = new WeakMap();
function bigAirRailFrameOf(bigAirRail) {
  let get = _bigAirRailFrameOfWeakMap.get(bigAirRail);
  if (!get) {
    let n = DeterministicMath.atan(bigAirCourseTangent(bigAirRail.z)) + (bigAirRail.angle * DeterministicMath.PI) / 180;
    ((get = {
      h: n,
      sin: DeterministicMath.sin(n),
      cos: DeterministicMath.cos(n),
      c: bigAirCenter(bigAirRail.z),
    }),
      _bigAirRailFrameOfWeakMap.set(bigAirRail, get));
  }
  return get;
}
var bigAirRailHeading = (bigAirRail) => bigAirRailFrameOf(bigAirRail).h;
function bigAirRailPoint(bigAirRail, t) {
  let bigAirRailFrame = bigAirRailFrameOf(bigAirRail);
  return {
    x: bigAirRailFrame.c + bigAirRail.offset + bigAirRailFrame.sin * bigAirRail.length * t,
    z: bigAirRail.z + bigAirRailFrame.cos * bigAirRail.length * t,
  };
}
function bigAirRailFrame(bigAirRail, t, n) {
  let bigAirRailFrame = bigAirRailFrameOf(bigAirRail),
    i = t - bigAirRailFrame.c - bigAirRail.offset,
    a = n - bigAirRail.z;
  return {
    t: (i * bigAirRailFrame.sin + a * bigAirRailFrame.cos) / bigAirRail.length,
    side: i * bigAirRailFrame.cos - a * bigAirRailFrame.sin,
  };
}
var BIG_AIR_RAIL_PROFILES = {
    flat: () => 0,
    kink: (e) => (e < 0.3 ? 0.65 * bigAirTableEase(e / 0.3) : e < 0.62 ? 0.65 : 0.65 * (1 - bigAirTableEase((e - 0.62) / 0.38))),
    down: (e) => 0.35 - 0.6 * e,
    "down-flat-down": (e) => (e < 0.28 ? 0.36 * (1 - bigAirTableEase(e / 0.28)) : e < 0.64 ? 0 : -0.25 * bigAirTableEase((e - 0.64) / 0.36)),
    rainbow: (e) => 1.5 * DeterministicMath.sin(DeterministicMath.PI * e),
    cannon: (e) => 1.9 * DeterministicMath.pow(bigAirTableEase((e - 0.55) / 0.45), 1.3),
  },
  BIG_AIR_UP_START = 0.5,
  bigAirClimbsOut = (bigAirRail) => bigAirRail.entry === `ride` && bigAirRail.profile !== `rainbow`,
  bigAirRailClimb = (bigAirRail, i) => (bigAirClimbsOut(bigAirRail) ? -BIG_AIR_UP_START * (1 - bigAirTableEase((i * bigAirRail.length) / 3)) : 0);
function bigAirRailTop(bigAirRail, t) {
  let n = bigAirRailPoint(bigAirRail, 0),
    r = bigAirRailPoint(bigAirRail, 1),
    i = bigAirClamp(t, 0, 1);
  return bigAirLerp(bigAirGroundHeight(n.x, n.z), bigAirGroundHeight(r.x, r.z), i) + bigAirRail.height + BIG_AIR_RAIL_PROFILES[bigAirRail.profile](i) + bigAirRailClimb(bigAirRail, i);
}
var BIG_AIR_RAIL_LIP = 8.5,
  bigAirRailLipRun = (bigAirRail) => bigAirRail.entryRun ?? 8.5,
  BIG_AIR_POP_GAP = 2.5,
  BIG_AIR_POP_STEP = 0.8,
  BIG_AIR_POP_CLEAR = 0.35,
  BIG_AIR_POP_CATCH = 0.45,
  bigAirRailPopGap = (bigAirRail) => bigAirRail.entryGap ?? 2.5,
  bigAirPopLine = (bigAirRail) => bigAirRailTop(bigAirRail, 0) - ((bigAirRailTop(bigAirRail, 0.1) - bigAirRailTop(bigAirRail, 0)) / (0.1 * bigAirRail.length)) * bigAirRailPopGap(bigAirRail),
  BIG_AIR_AIR_GRAVITY = 17.5,
  bigAirRailCrest = (bigAirRail) => (bigAirRail.entry === `pop` ? -bigAirRailPopGap(bigAirRail) : 0),
  _bigAirRailPopFrameWeakMap = new WeakMap();
function bigAirRailPopFrame(bigAirRail) {
  let get = _bigAirRailPopFrameWeakMap.get(bigAirRail);
  if (!get) {
    let n = bigAirRailPopGap(bigAirRail),
      r = bigAirRailPoint(bigAirRail, -n / bigAirRail.length),
      i = bigAirRail.entryHeight ?? bigAirPopLine(bigAirRail) - (bigAirRail.popStep ?? 0.8) - bigAirGroundHeight(r.x, r.z),
      o = bigAirRailHeading(bigAirRail),
      s = DeterministicMath.sin(o) * 0.5,
      c = DeterministicMath.cos(o) * 0.5,
      l = bigAirRail.popLaunch === `ballistic` ? bigAirGroundHeight(r.x + s, r.z + c) - bigAirGroundHeight(r.x - s, r.z - c) : 0;
    ((get = {
      height: i,
      power: ((DeterministicMath.tan(((bigAirRail.popAngle ?? 24) * DeterministicMath.PI) / 180) - l) * (bigAirRailLipRun(bigAirRail) - n)) / i,
    }),
      _bigAirRailPopFrameWeakMap.set(bigAirRail, get));
  }
  return get;
}
function bigAirJibLips(e, t) {
  let n = 0;
  for (let bigAirRail of BIG_AIR_RAILS) {
    let i = bigAirRailFrame(bigAirRail, e, t),
      o = i.t * bigAirRail.length;
    if (bigAirRail.entry === `transfer` && o < 0) continue;
    let s = bigAirRailLipRun(bigAirRail);
    if (o < -s || o > bigAirRail.length + 14 || DeterministicMath.abs(i.side) > 4.2) continue;
    let c = bigAirRail.height + BIG_AIR_RAIL_PROFILES[bigAirRail.profile](0) + bigAirRailClimb(bigAirRail, 0),
      l = bigAirTableEase((3.2 - DeterministicMath.abs(i.side)) / 1.6),
      u;
    if (bigAirRail.entry === `pop`) {
      let n = bigAirRailPopFrame(bigAirRail),
        i = bigAirRailPopGap(bigAirRail);
      if (bigAirRail.popLaunch === `manual` && o <= -i) {
        let c = bigAirRailPoint(bigAirRail, -i / bigAirRail.length),
          l = bigAirGroundHeight(c.x, c.z) + n.height;
        u = DeterministicMath.max(0, l - bigAirGroundHeight(e, t)) * bigAirTableEase((o + s) / (s - i - 1.5));
      } else if (bigAirRail.popLaunch === `ballistic` && o <= -i) {
        let e = (o + s) / (s - i);
        u = n.height * (bigAirTableEase(e) + (e * e * e - e * e) * n.power);
      } else u = o <= -i ? n.height * DeterministicMath.pow((o + s) / (s - i), n.power) : n.height * (1 - bigAirTableEase((o + i) / 1.4));
    } else u = bigAirRail.entry === `transfer` ? 0 : c * (o <= 0 ? bigAirTableEase(1 + o / s) : 1 - bigAirTableEase(o / 3));
    let d = o - bigAirRail.length,
      f =
        (bigAirRail.exitLanding === !1 ? 0 : 1) *
        bigAirTableEase((d + 0.5) / 3) *
        (1 - bigAirTableEase((d - 2) / 12)) *
        DeterministicMath.min(0.42, DeterministicMath.max(0, bigAirRail.height + BIG_AIR_RAIL_PROFILES[bigAirRail.profile](1) - 0.3)),
      p =
        bigAirTableEase((o - 2) / 5) *
        (1 - bigAirTableEase((o - bigAirRail.length + (bigAirRail.exitLanding === !1 ? 5 : 3)) / 5)) *
        DeterministicMath.exp(-DeterministicMath.pow((DeterministicMath.abs(i.side) - 2.6) / 0.9, 2)) *
        0.22;
    n = DeterministicMath.max(n, (u + f) * l + p);
  }
  return n;
}
function bigAirJibGrooming(e, t) {
  let n = 0;
  for (let bigAirJibSection of BIG_AIR_JIB_SECTIONS) {
    let i = bigAirTableEase((t - bigAirJibSection.start + 16) / 14) * (1 - bigAirTableEase((t - bigAirJibSection.end - 4) / 16));
    n = DeterministicMath.max(n, i * (1 - bigAirTableEase((DeterministicMath.abs(e - bigAirJibSectionCenter(bigAirJibSection, t)) - bigAirJibSection.halfWidth) / 10)));
  }
  return n;
}
var bigAirBlendMound = (e, t) => {
    let n = DeterministicMath.min(0.8, e, t);
    return DeterministicMath.max(e, t) + (n > 0 ? DeterministicMath.pow(DeterministicMath.max(0, 1 - DeterministicMath.abs(e - t) / n), 2) * n * 0.25 : 0);
  },
  BIG_AIR_KICKER_BACK = 0.65,
  _bigAirMoundHeightWeakMap = new WeakMap();
function bigAirMoundHeight(bigAirJump, t, n) {
  let r = n - bigAirJump.z,
    mound = bigAirJump.mound;
  if (r < -bigAirJump.run) return 0;
  let get = _bigAirMoundHeightWeakMap.get(bigAirJump);
  if (!get) {
    let t = bigAirJump.z - bigAirJump.run;
    ((get = kickerShape(bigAirJump.run, bigAirJump.lipLength, bigAirJump.lipAngle, bigAirBaseHeight(t + 0.5) - bigAirBaseHeight(t - 0.5))), _bigAirMoundHeightWeakMap.set(bigAirJump, get));
  }
  let s, c;
  if (r <= 0) ((s = DeterministicMath.max(0, bigAirBaseHeight(bigAirJump.z - bigAirJump.run) + get.at(r + bigAirJump.run) - bigAirBaseHeight(n))), (c = (s * mound.height) / bigAirJump.height));
  else {
    let t = bigAirClamp((r - bigAirJump.table) / bigAirJump.landing, 0, 1),
      a = t * t * t * (35 + t * (-105 + t * (126 + t * (-70 + 15 * t)))),
      o = bigAirLerp(bigAirLandingEase(t), a, mound.landingBias ?? 0);
    ((c = (mound.height + (mound.levelLanding ? bigAirBaseHeight(bigAirJump.z) - bigAirBaseHeight(n) : 0)) * (1 - o)),
      (s = c + (bigAirJump.height - mound.height) * (1 - bigAirTableEase(r / BIG_AIR_KICKER_BACK))));
  }
  let l = DeterministicMath.abs(t - bigAirJumpCenter(bigAirJump, n)),
    u = bigAirJump.width / 2,
    d = 1 - bigAirClamp((l - u) / 0.55, 0, 1),
    f = 1 - bigAirClamp((l - u - (mound.shoulder ?? 3)) / (mound.wall ?? 4), 0, 1);
  return (c + (s - c) * d) * f;
}
function bigAirRampHeight(e, t) {
  let n = 0;
  for (let bigAirJump of BIG_AIR_JUMPS) {
    let i = t - bigAirJump.z,
      o = bigAirJump.approach ?? (bigAirJump.main ? 64 : 42);
    if (i < -bigAirJump.run - o || i > bigAirJump.table + bigAirJump.landing) continue;
    if (bigAirJump.mound) {
      n = bigAirBlendMound(n, bigAirMoundHeight(bigAirJump, e, t));
      continue;
    }
    let s = DeterministicMath.abs(e - bigAirJumpCenter(bigAirJump, t)),
      c = i > 0 ? (bigAirJump.kick === `high` ? 13 : 8) * bigAirTableEase(i / bigAirJump.table) : 0,
      l = bigAirJump.foundation ?? (bigAirJump.main ? 2 : 0.9),
      u = bigAirLerp(9, 2.4, bigAirTableEase((i + bigAirJump.run) / (bigAirJump.run * 0.7))),
      d = bigAirTableEase((bigAirJump.width / 2 + c + (i > 0.65 ? 9 : u) - s) / (i > 0.65 ? 9 : u)),
      f = l * bigAirTableEase((i + bigAirJump.run + o) / o) * (1 - bigAirTableEase((i - 2) / (bigAirJump.table * 0.55))) * bigAirTableEase((bigAirJump.width / 2 + 12 - s) / 7);
    if (i < -bigAirJump.run) n = bigAirBlendMound(n, f);
    else if (i <= 0) {
      let e = bigAirJump.z - bigAirJump.lipLength,
        tan = DeterministicMath.tan((bigAirJump.lipAngle * DeterministicMath.PI) / 180),
        s = bigAirJump.height - tan * bigAirJump.lipLength + bigAirBaseHeight(bigAirJump.z) - bigAirBaseHeight(e),
        c = ((tan - (bigAirBaseHeight(e + 0.5) - bigAirBaseHeight(e - 0.5))) * (bigAirJump.run - bigAirJump.lipLength)) / (s - l),
        u =
          i >= -bigAirJump.lipLength
            ? bigAirJump.height + tan * i + bigAirBaseHeight(bigAirJump.z) - bigAirBaseHeight(t)
            : l + DeterministicMath.pow((i + bigAirJump.run) / (bigAirJump.run - bigAirJump.lipLength), DeterministicMath.max(1.5, c)) * (s - l);
      ((f = DeterministicMath.max(f, u * d)), (n = bigAirBlendMound(n, f)));
    } else {
      let e = bigAirTableEase(i / bigAirJump.table),
        t = 1 - bigAirLandingEase((i - bigAirJump.table) / bigAirJump.landing),
        o = bigAirBaseHeight(bigAirJump.z) + bigAirJump.height + bigAirJump.landingRise - bigAirBaseHeight(bigAirJump.z + bigAirJump.table),
        s = e * t * o,
        c = bigAirJump.height * (1 - bigAirTableEase(i / BIG_AIR_KICKER_BACK)),
        l = DeterministicMath.max(0, 1 - DeterministicMath.abs(c - s) / 0.8);
      n = bigAirBlendMound(n, DeterministicMath.max(f, (DeterministicMath.max(c, s) + l * l * 0.2) * d));
    }
  }
  return n;
}
function bigAirSculptedSnow(e, t) {
  let n = e - bigAirCenter(t),
    r = 0;
  for (let bigAirSnowForm of BIG_AIR_SNOW_FORMS) {
    let i = (t - bigAirSnowForm.z) / bigAirSnowForm.radiusZ;
    if (DeterministicMath.abs(i) > 2.8) continue;
    let o = (n - bigAirSnowForm.offset) / bigAirSnowForm.radiusX;
    r += bigAirSnowForm.height * DeterministicMath.exp(-o * o * 1.5 - i * i * 1.8);
  }
  return r;
}
function bigAirJibTerraces(e, t) {
  let n = 0;
  for (let bigAirJibPlatform of BIG_AIR_JIB_PLATFORMS) {
    let i = DeterministicMath.abs(e - bigAirCenter(t) - bigAirJibPlatform.offset);
    if (i > bigAirJibPlatform.halfWidth + bigAirJibPlatform.cut || t < bigAirJibPlatform.start - bigAirJibPlatform.approach || t > bigAirJibPlatform.end + bigAirJibPlatform.exit) continue;
    let o = bigAirTableEase((t - bigAirJibPlatform.start + bigAirJibPlatform.approach) / bigAirJibPlatform.approach) * (1 - bigAirTableEase((t - bigAirJibPlatform.end) / bigAirJibPlatform.exit)),
      s =
        (bigAirJibPlatform.height +
          (bigAirJibPlatform.level === void 0 ? 0 : bigAirBaseHeight(bigAirJibPlatform.level) - bigAirBaseHeight(t)) +
          (bigAirJibPlatform.stepRise ?? 0) * bigAirTableEase((t - bigAirJibPlatform.start - 13) / 20) -
          (bigAirJibPlatform.descent ? bigAirJibPlatform.descent.drop * bigAirClamp((t - bigAirJibPlatform.descent.start) / (bigAirJibPlatform.descent.end - bigAirJibPlatform.descent.start), 0, 1) : 0)) *
        o;
    if (bigAirJibPlatform.downhillApproach && t < bigAirJibPlatform.start) {
      let e = bigAirJibPlatform.start - bigAirJibPlatform.approach,
        n = bigAirClamp((t - e) / bigAirJibPlatform.approach, 0, 1),
        i = bigAirBaseHeight(e),
        o = bigAirBaseHeight(bigAirJibPlatform.level ?? bigAirJibPlatform.start) + bigAirJibPlatform.height,
        c = DeterministicMath.min(0, (o - i) / bigAirJibPlatform.approach),
        l = bigAirClamp(bigAirBaseHeight(e + 0.5) - bigAirBaseHeight(e - 0.5), c * 3, 0),
        u = bigAirJibPlatform.level === void 0 ? bigAirClamp(bigAirBaseHeight(bigAirJibPlatform.start + 0.5) - bigAirBaseHeight(bigAirJibPlatform.start - 0.5), c * 3, 0) : 0,
        d = n * n,
        f = d * n,
        p =
          (2 * f - 3 * d + 1) * i + (f - 2 * d + n) * bigAirJibPlatform.approach * l + (-2 * f + 3 * d) * o + (f - d) * bigAirJibPlatform.approach * u;
      s = DeterministicMath.max(0, p - bigAirBaseHeight(t));
    }
    n = DeterministicMath.max(n, s * (1 - bigAirClamp((i - bigAirJibPlatform.halfWidth) / bigAirJibPlatform.cut, 0, 1)));
  }
  for (let bigAirJibSection of BIG_AIR_JIB_SECTIONS) {
    if (bigAirJibSection.branch === void 0 || t < bigAirJibSection.start - 50 || t > bigAirJibSection.end + 16) continue;
    let i = 1 - bigAirTableEase((DeterministicMath.abs(e - bigAirJibSectionCenter(bigAirJibSection, t)) - bigAirJibSection.halfWidth - 2) / 7);
    if (!i) continue;
    let o = bigAirTableEase((t - bigAirJibSection.start + 50) / 34) * (1 - bigAirTableEase((t - bigAirJibSection.end + 4) / 20)),
      s = bigAirBaseHeight(bigAirJibSection.start - 16) + 1.2 - (t - bigAirJibSection.start + 16) * 0.075;
    n = DeterministicMath.max(n, bigAirClamp(s - bigAirBaseHeight(t), 0, 3.5) * o * i);
  }
  return n;
}
function bigAirParkBanks(e, t) {
  let n = 0;
  for (let bigAirParkBank of BIG_AIR_PARK_BANKS) {
    let i = DeterministicMath.abs(t - bigAirParkBank.z) / bigAirParkBank.radiusZ;
    if (i >= 1) continue;
    let o = DeterministicMath.abs(e - bigAirCenter(t) - bigAirParkBank.offset) / bigAirParkBank.radiusX;
    o < 1 && (n = DeterministicMath.max(n, bigAirParkBank.height * (1 - bigAirTableEase(i)) * (1 - bigAirTableEase(o))));
  }
  return n;
}
function bigAirParkGrooming(e, t) {
  let n = 0;
  for (let bigAirJump of BIG_AIR_JUMPS) {
    let i = t - bigAirJump.z,
      o = bigAirJump.mound ? 20 : 12;
    if (i < -bigAirJump.run - o || i > bigAirJump.table + bigAirJump.landing + 15) continue;
    let s = DeterministicMath.abs(e - bigAirJumpCenter(bigAirJump, t)),
      c = i > 0 ? (bigAirJump.kick === `high` ? 13 : 8) * bigAirTableEase(i / bigAirJump.table) : 0;
    n = DeterministicMath.max(
      n,
      bigAirTableEase((i + bigAirJump.run + o) / 16) * (1 - bigAirTableEase((i - bigAirJump.table - bigAirJump.landing + 8) / 23)) * (1 - bigAirTableEase((s - bigAirJump.width / 2 - c - 2) / 12)),
    );
  }
  return DeterministicMath.max(n, bigAirJibGrooming(e, t));
}
function bigAirGroundHeight(e, t) {
  let n = e - bigAirCenter(t),
    r = bigAirLineDistance(e, t),
    i = bigAirTableEase((r - 18) / 26),
    o = (DeterministicMath.sin(e * 0.081 + t * 0.029) * 0.9 + DeterministicMath.sin(t * 0.082 - e * 0.049) * 0.6) * i,
    s = DeterministicMath.pow(DeterministicMath.max(0, DeterministicMath.abs(n) - 76), 1.37) * 0.018,
    c = 0;
  for (let bigAirRoller of BIG_AIR_ROLLERS) {
    let n = (t - bigAirRoller) / 23;
    DeterministicMath.abs(n) < 1 && (c += (1 + DeterministicMath.cos(n * DeterministicMath.PI)) * 1.1 * bigAirTableEase((25 - r) / 10));
  }
  let l = DeterministicMath.sin(t * 0.006) * n * 0.022 * bigAirTableEase((DeterministicMath.abs(n) - 12) / 25),
    u = i * (1.35 * DeterministicMath.sin(t * 0.014 + n * 0.036) + 0.55 * DeterministicMath.sin(t * 0.027 - n * 0.041)),
    d = DeterministicMath.max(bigAirParkGrooming(e, t), 1 - bigAirTableEase((r - 35) / 16)),
    f = i * (1.3 * DeterministicMath.sin(t * 0.021 + n * 0.05) + 0.6 * DeterministicMath.sin(t * 0.041 - n * 0.07)),
    p =
      bigAirBaseHeight(t) +
      s +
      bigAirMountainShoulder(n, t) +
      (o * 0.55 + u + f + c + l + bigAirSculptedSnow(e, t) * 1.12) * (1 - d * 0.97) +
      bigAirRampHeight(e, t) +
      bigAirJibTerraces(e, t) +
      bigAirParkBanks(e, t);
  if (DeterministicMath.abs(t) < 32 && DeterministicMath.abs(e - (bigAirCenter(0) - 12)) < 26) {
    let n = (1 - bigAirTableEase((DeterministicMath.abs(t) - 14) / 18)) * (1 - bigAirTableEase((DeterministicMath.abs(e - (bigAirCenter(0) - 12)) - 13) / 13));
    return bigAirLerp(p, bigAirBaseHeight(0), n);
  }
  if (DeterministicMath.abs(t - 44) < 30 && DeterministicMath.abs(e - BIG_AIR_ENTRY_X) < 32) {
    let n = e - BIG_AIR_ENTRY_X,
      r = t - 44,
      i = n * BIG_AIR_ENTRY_COS - r * BIG_AIR_ENTRY_SIN,
      o = n * BIG_AIR_ENTRY_SIN + r * BIG_AIR_ENTRY_COS;
    return bigAirLerp(p, BIG_AIR_ENTRY_HEIGHT, (1 - bigAirTableEase((DeterministicMath.abs(i) - 15) / 9)) * bigAirTableEase((o + 23) / 9) * (1 - bigAirTableEase((o - 4) / 10)));
  }
  return bigAirFlatten(e, t, p);
}
function bigAirTerrainHeight(e, t) {
  let n = bigAirSnowSurface(e, t);
  return DeterministicMath.max(n, bigAirStairHeight(e, t, n));
}
function bigAirSnowSurface(e, t) {
  return bigAirGroundHeight(e, t) + bigAirJibLips(e, t);
}
var BIG_AIR_STAIR_RAIL = BIG_AIR_RAILS.find((bigAirRail) => bigAirRail.stairs),
  BIG_AIR_STAIR_BEFORE = 1.2,
  BIG_AIR_STAIR_AFTER = 1.5,
  BIG_AIR_STAIR_SIDE = 0.45,
  BIG_AIR_STAIR_BOUNDS = (() => {
    if (!BIG_AIR_STAIR_RAIL?.stairs) return null;
    let e = [bigAirRailPoint(BIG_AIR_STAIR_RAIL, 0), bigAirRailPoint(BIG_AIR_STAIR_RAIL, 1)],
      t = BIG_AIR_STAIR_RAIL.stairs.width + BIG_AIR_STAIR_SIDE + 2;
    return {
      minX: DeterministicMath.min(e[0].x, e[1].x) - t,
      maxX: DeterministicMath.max(e[0].x, e[1].x) + t,
      minZ: DeterministicMath.min(e[0].z, e[1].z) - t,
      maxZ: DeterministicMath.max(e[0].z, e[1].z) + t,
    };
  })();
function bigAirStairHeight(e, t, n) {
  let bigAirRail = BIG_AIR_STAIR_RAIL,
    i = BIG_AIR_STAIR_BOUNDS;
  if (!bigAirRail?.stairs || !i || e < i.minX || e > i.maxX || t < i.minZ || t > i.maxZ) return -1 / 0;
  let { width, steps, clearance } = bigAirRail.stairs,
    l = (bigAirRail.length - 1) / steps,
    u = (bigAirRail.stairs.railSide === `right` ? 1 : bigAirRail.stairs.railSide === `left` ? -1 : 0) * (width / 2 - 0.12),
    d = bigAirRailFrame(bigAirRail, e, t),
    f = d.t * bigAirRail.length,
    p = DeterministicMath.abs(d.side - u) - width / 2,
    m = 0.5,
    h = m + steps * l;
  if (p > BIG_AIR_STAIR_SIDE || f < m - BIG_AIR_STAIR_BEFORE || f > h + BIG_AIR_STAIR_AFTER) return -1 / 0;
  let g = (e) => bigAirRailTop(bigAirRail, bigAirClamp(e, 0, bigAirRail.length) / bigAirRail.length) - clearance,
    _ = f <= m + l ? g(m) : g(f <= h ? f - l : h - l),
    v = bigAirTableEase((f - m + BIG_AIR_STAIR_BEFORE) / BIG_AIR_STAIR_BEFORE) * (1 - bigAirTableEase((f - h) / BIG_AIR_STAIR_AFTER)) * (1 - bigAirTableEase(p / BIG_AIR_STAIR_SIDE));
  return n + DeterministicMath.max(0, _ - n) * v;
}
function bigAirMountainHeight(e, t) {
  let n = DeterministicMath.max(0, DeterministicMath.abs(e - bigAirCenter(t)) - 115),
    r = DeterministicMath.sin(t * 0.006 + e * 0.003) * 0.4 + DeterministicMath.cos(t * 0.012 - e * 0.008) * 0.21 + DeterministicMath.sin(t * 0.021 + e * 0.013) * 0.12;
  return bigAirFlatten(e, t, bigAirBaseHeight(t) + bigAirMountainShoulder(e - bigAirCenter(t), t) + DeterministicMath.pow(n, 0.84) * (0.64 + r * 0.88) + DeterministicMath.max(0, -t - 100) * 0.54) - 2;
}
function bigAirLiftX(e, lane = 0) {
  return bigAirCenter(e) - 29 - 39 * bigAirClamp(e / 730, 0, 1) + lane;
}
function bigAirCabinTravel(liftClock, cabinIndex = 0, n = 12) {
  let r = (((liftClock / 146 + (cabinIndex / n) * 2) % 2) + 2) % 2,
    i = (DeterministicMath.PI * 3) / 2,
    o = r * 730;
  if (DeterministicMath.abs(o - 730) < i) {
    let e = (o - 730 + i) / 3;
    return {
      up: r < 1,
      z: -3 * DeterministicMath.sin(e),
      lane: -3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let s = o > 2 * 730 - i ? o - 2 * 730 : o;
  if (DeterministicMath.abs(s) < i) {
    let e = (s + i) / 3;
    return {
      up: r < 1,
      z: 730 + 3 * DeterministicMath.sin(e),
      lane: 3 * DeterministicMath.cos(e),
      p: r,
    };
  }
  let c = (r < 1 ? 1 - r : r - 1) * 730,
    l = (e) => i * (1 - bigAirTableEase((e - i) / (50 - i))),
    u = c - l(c) + l(730 - c);
  return {
    up: r < 1,
    z: u,
    lane: r < 1 ? -3 : 3,
    p: r,
  };
}
function bigAirZoneAt(e) {
  let t = BIG_AIR_ZONES[0][1];
  for (let [bigAirZone, r] of BIG_AIR_ZONES) e >= bigAirZone && (t = r);
  return t;
}
var BIG_AIR_SPIN_RATE = 6.3,
  BIG_AIR_RAIL_SPIN_RATE = 4.2,
  BIG_AIR_RAIL_PULL = BIG_AIR_AIR_GRAVITY * 0.5,
  BIG_AIR_FLIP_RATE = BIG_AIR_SPIN_RATE,
  BIG_AIR_SPIN_TURN_RATE = BIG_AIR_SPIN_RATE * 1.08,
  BIG_AIR_GRAB_SPIN_RATE = BIG_AIR_SPIN_TURN_RATE * 1.4,
  BIG_AIR_SPIN_DAMPING = 6.5,
  bigAirDampSpin = (e, t, n, r, i = 28) => bigAirDamp(e, t, t ? (r ? i : 10) : BIG_AIR_SPIN_DAMPING, n),
  BIG_AIR_FORWARD_TUCK_TIME = 1.25,
  BIG_AIR_FUNNEL_REACH = 1.5,
  BIG_AIR_FUNNEL_ANGLE = (25 * DeterministicMath.PI) / 180,
  BIG_AIR_FUNNEL_PULL = 1 / 12,
  BIG_AIR_AIR_ANGLE = (35 * DeterministicMath.PI) / 180,
  BIG_AIR_AIR_RATE = 0.7,
  BIG_AIR_AIR_WINDOW = 0.45,
  bigAirHeadingDelta = (travelHeading, t) => DeterministicMath.atan2(DeterministicMath.sin(travelHeading - t), DeterministicMath.cos(travelHeading - t)),
  BigAirSimulation = class e {
    constructor() {
      ((this.equipmentDetached = !1),
        (this.collisions = null),
        (this.collisionStart = new Vector3()),
        (this.collisionEnd = new Vector3()),
        (this.collisionVelocity = new Vector3()),
        (this.collisionOffsets = [new Vector3(0, 0.28, 0), new Vector3(0, 0.85, 0), new Vector3(0, 1.47, 0)]),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.switchStance = !1),
        (this.x = bigAirCenter(90)),
        (this.z = 90),
        (this.y = bigAirTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.carveTransfer = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.airTime = 0),
        (this.maxAir = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.grabLedger = new GrabLedger()),
        (this.scoreFactors = null),
        (this.lastScoreFactors = null),
        (this.spin = 0),
        (this.flip = 0),
        (this.grabTime = 0),
        (this.trickScore = 0),
        (this.score = 0),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.butter = new Butter()),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.trick = ``),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.elapsed = 0),
        (this.liftTime = 0),
        (this.liftClock = 0),
        (this.runs = 0),
        (this.crashes = 0),
        (this.cabinIndex = 0),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.previousSteer = 0),
        (this.corkSet = !1),
        (this.railPitchHeld = 0),
        (this.rollVelocity = 0),
        (this.airRotation = new AirRotation()),
        (this.airOrientation = this.airRotation.orientation),
        (this.landingAssist = new YawAssistB()),
        (this.airLevel = new LevelAssistB()),
        (this.groundTarget = new Quaternion()),
        (this.landingUp = new Vector3()),
        (this.landingNormal = new Vector3()),
        (this.stanceTurn = new Quaternion()),
        (this.landingSettling = !1),
        (this.ragdoll = new Ragdoll(bigAirTerrainHeight, _bigAirSimulationData.snowWalls)),
        (this.crashDuration = 0),
        (this.crashSeverity = 0),
        (this.recovery = 0),
        (this.landingSpin = 0),
        (this.landingFlip = 0),
        (this.crashTime = 0),
        (this.landing = 0),
        (this.landingImpact = 0),
        (this.landingBoost = 0),
        (this.crouch = 0),
        (this.grind = !1),
        (this.jumpHeld = !1),
        (this.charge = 0),
        (this.topSpeed = 0),
        (this.skid = 0),
        (this.skidSide = 1),
        (this.polePhase = 0),
        (this.poling = 0),
        (this.takeoffKick = 0),
        (this.jumpDistance = 0),
        (this.lastJumpDistance = 0),
        (this.recoveryPushTime = 0),
        (this.event = ``),
        (this.rail = null),
        (this.railT = 0),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.barSave = null),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railTarget = null),
        (this.railSteer = 0),
        (this.railPresses = 0),
        (this.chain = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.airRepeatKey = ``),
        (this.chainRepeatKeys = []),
        (this.trickTally = new Map()),
        (this.repeat = 0),
        (this.lost = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.board = !1),
        (this.airSource = `jump`),
        (this.airGrid = SPIN_STEPS));
    }
    collideWithSnow() {
      if (!_bigAirSimulationData.snowWalls || this.rail || this.crashTime > 0) return !1;
      let e = snowWallContact(bigAirTerrainHeight, this.collisionStart, this) ?? (this.airborne && this.vy < 0 ? snowWallContact(bigAirTerrainHeight, this, this) : null);
      if (!e) return !1;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
        landingImpact = DeterministicMath.max(0, -this.velocityX * e.nx - this.velocityZ * e.nz);
      ((this.x = e.x),
        (this.z = e.z),
        this.airborne || (this.y = bigAirTerrainHeight(this.x, this.z)),
        (this.velocityX += e.nx * landingImpact),
        (this.velocityZ += e.nz * landingImpact));
      let r = impactKind(landingImpact, hypot);
      return r === `fall` || r === `crash`
        ? ((this.landingImpact = landingImpact), this.beginCrash(landingImpact, !1, r), !0)
        : ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          r === `balance` &&
            ((this.landingSpin = bigAirClamp(((e.nx * DeterministicMath.cos(this.heading) - e.nz * DeterministicMath.sin(this.heading)) * landingImpact) / 16, -0.8, 0.8)),
            (this.landingFlip = bigAirClamp((-(e.nx * DeterministicMath.sin(this.heading) + e.nz * DeterministicMath.cos(this.heading)) * landingImpact) / 20, -0.6, 0.6))),
          !1);
    }
    leaveSnowEdge(e) {
      if (!_bigAirSimulationData.snowWalls) return;
      let t = pipeSnowWall(bigAirTerrainHeight, this.collisionStart, this);
      if (!t) return;
      let hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ);
      this.y = this.collisionStart.y;
      let r = DeterministicMath.cos(this.heading),
        i = DeterministicMath.sin(this.heading),
        o = leanPoseB(t.dx * i + t.dz * r, this.spin, this.edge, new Quaternion(), t.dx * r - t.dz * i);
      (this.takeoff(t.grade * hypot, hypot, `ground`, o),
        (this.takeoffKick = 0),
        (this.railPitchHeld = Number(e.forward) | (Number(e.brake) << 1)),
        (this.charge = 0));
    }
    collideWithPark() {
      if (!this.collisions || this.rail || this.crashTime > 0) return !1;
      (this.collisionEnd.set(this.x, this.y, this.z),
        this.collisionVelocity.set(this.velocityX, this.airborne ? this.vy : 0, this.velocityZ));
      let e = this.collisionVelocity.length(),
        t = this.airborne
          ? -1
          : BIG_AIR_RAILS.findIndex((bigAirRail) => {
              let t = bigAirRailFrame(bigAirRail, this.x, this.z),
                n = bigAirRailHeading(bigAirRail);
              return (
                bigAirRail.entry === `ride` &&
                t.t >= -0.7 / bigAirRail.length &&
                t.t < 0 &&
                DeterministicMath.abs(t.side) < bigAirRail.width / 2 + 0.1 &&
                this.y >= bigAirRailTop(bigAirRail, 0) - 0.65 &&
                this.velocityX * DeterministicMath.sin(n) + this.velocityZ * DeterministicMath.cos(n) > 0
              );
            }),
        move = this.collisions.move(
          this.collisionStart,
          this.collisionEnd,
          this.collisionVelocity,
          this.collisionOffsets,
          0.27,
          t >= 0 ? `rail-${t}` : ``,
        );
      if (!move.touched) return !1;
      ((this.x = this.collisionEnd.x),
        (this.y = this.collisionEnd.y),
        (this.z = this.collisionEnd.z),
        (this.velocityX = this.collisionVelocity.x),
        (this.velocityZ = this.collisionVelocity.z),
        this.airborne && (this.vy = this.collisionVelocity.y));
      let r = impactKind(move.impact, e);
      if (r === `fall` || r === `crash`)
        return ((this.landingImpact = move.impact), this.beginCrash(move.impact, !1, r), (this.notice = `BAIL`), !0);
      if (
        ((this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
        this.speed > 0.1 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        r === `balance` && !this.airborne)
      ) {
        let e = move.normal.x * DeterministicMath.cos(this.heading) - move.normal.z * DeterministicMath.sin(this.heading),
          t = move.normal.x * DeterministicMath.sin(this.heading) + move.normal.z * DeterministicMath.cos(this.heading);
        ((this.landingSpin = bigAirClamp((e * move.impact) / 16, -0.8, 0.8)),
          (this.landingFlip = bigAirClamp((-t * move.impact) / 20, -0.6, 0.6)));
      }
      return !1;
    }
    get trickEvent() {
      let event = this.event;
      if (!event || event === `arrive`) return null;
      let t = (event === `land` && !this.rail) || event === `butter`;
      return {
        t: this.elapsed,
        kind: event,
        text: event === `crash` || t ? this.notice : this.chain.length ? this.trick : ``,
        score: event === `crash` ? this.lost : t ? this.lastScore : 0,
        impact: this.landingImpact,
      };
    }
    toLobby() {
      (this.butter.reset(),
        (this.railPitchHeld = 0),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `intro`),
        (this.paused = !1),
        (this.crashTime = 0),
        (this.recovery = 0),
        (this.airborne = !1),
        (this.rail = null),
        (this.grind = !1),
        (this.x = bigAirCenter(90)),
        (this.z = 90),
        (this.y = bigAirTerrainHeight(this.x, this.z)),
        (this.speed = 0),
        (this.vy = 0),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = 0),
        (this.travelHeading = 0),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.skid = 0),
        (this.crouch = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.spinVelocity = 0),
        (this.flipVelocity = 0),
        (this.spinWindup = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.landingPrepare = 0),
        (this.trick = ``),
        (this.trickScore = 0),
        (this.notice = ``),
        (this.noticeTime = 0),
        (this.liftTime = 0),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.switchStance = !1),
        this.clearChain());
    }
    boardLift(liftClock) {
      if ((this.butter.reset(), !(this.phase !== `intro` && this.phase !== `finished`))) {
        if (
          ((this.phase = `gondola`),
          (this.liftTime = 0),
          (this.speed = 0),
          (this.paused = !1),
          (this.liftClock = liftClock ?? 0),
          (this.cabinIndex = 0),
          liftClock !== void 0)
        ) {
          let t = 1 / 0;
          for (let cabinIndex = 0; cabinIndex < 12; cabinIndex++) {
            let r = bigAirCabinTravel(liftClock, cabinIndex);
            r.up && r.p < t && ((t = r.p), (this.cabinIndex = cabinIndex));
          }
        }
        ((this.airborne = !1),
          (this.grind = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.crouch = 0),
          this.placeOnTow());
      }
    }
    placeOnTow() {
      let e = bigAirCabinTravel(this.liftClock, this.cabinIndex),
        t = bigAirCabinTravel(this.liftClock + 0.03, this.cabinIndex);
      ((this.z = e.z),
        (this.x = bigAirLiftX(e.z, e.lane)),
        (this.y = bigAirTerrainHeight(this.x, this.z)),
        (this.heading = DeterministicMath.atan2(bigAirLiftX(t.z, t.lane) - this.x, t.z - this.z)),
        (this.travelHeading = this.heading),
        (this.speed = 730 / 146));
    }
    arrive() {
      (Object.assign(this, new e(), {
        liftClock: this.liftClock,
        liftTime: this.liftTime,
        cabinIndex: this.cabinIndex,
        runs: this.runs,
        collisions: this.collisions,
      }),
        (this.equipmentDetached = !1),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.lastScoreFactors = null),
        (this.recoveryPushTime = 0),
        (this.phase = `skiing`),
        (this.z = 27),
        (this.x = -7),
        (this.y = bigAirTerrainHeight(this.x, 27)),
        (this.speed = 3),
        (this.lateral = 0),
        (this.velocityX = 0),
        (this.velocityZ = 0),
        (this.heading = DeterministicMath.atan(bigAirCourseTangent(27))),
        (this.travelHeading = this.heading),
        (this.edge = 0),
        (this.turnRate = 0),
        (this.vy = 0),
        (this.airborne = !1),
        (this.elapsed = 0),
        (this.score = 0),
        (this.runScore = emptyRunScore()),
        (this.bestTrick = ``),
        (this.cleanLandings = 0),
        (this.landedJumps = 0),
        (this.totalAirTime = 0),
        (this.crashes = 0),
        (this.crashTime = 0),
        (this.landingImpact = 0),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.switchStance = !1),
        (this.trick = ``),
        (this.lastScore = 0),
        (this.bestCombo = 0),
        (this.topSpeed = 0),
        (this.spin = 0),
        (this.flip = 0),
        this.airRotation.reset(),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.forwardHeld = 0),
        (this.tucking = !1),
        (this.charge = 0),
        (this.jumpHeld = !1),
        (this.skid = 0),
        (this.poling = 0),
        (this.polePhase = 0),
        (this.lastJumpDistance = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.spinReversal = this.flipReversal = 0),
        (this.rail = null),
        (this.grind = !1),
        (this.railSpin = 0),
        (this.railSpinVelocity = 0),
        (this.railSpinTravel = 0),
        this.clearChain(),
        this.trickTally.clear(),
        (this.lost = 0),
        (this.notice = `FIND YOUR LINE`),
        (this.noticeTime = 3),
        (this.event = `arrive`));
    }
    fastTravel() {
      if (this.phase !== `gondola` || this.paused) return;
      let e = (1 - bigAirCabinTravel(this.liftClock, this.cabinIndex).p) * 146;
      ((this.liftClock += e), (this.liftTime += e), this.arrive());
    }
    recover() {
      (this.butter.reset(!0),
        (this.lastScoreFactors = null),
        this.phase === `skiing` &&
          ((this.railPitchHeld = 0),
          (this.landingSettling = !1),
          this.landingAssist.reset(),
          (this.recoveryPushTime = 0),
          (this.x = bigAirCenter(this.z)),
          (this.y = bigAirTerrainHeight(this.x, this.z)),
          (this.vy = 0),
          (this.lateral = 0),
          (this.speed = 5),
          (this.airborne = !1),
          (this.spin = 0),
          (this.flip = 0),
          (this.crashTime = 0),
          (this.skid = 0),
          (this.travelHeading = DeterministicMath.atan(bigAirCourseTangent(this.z))),
          (this.heading = this.travelHeading),
          (this.edge = 0),
          (this.turnRate = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.flipVelocity = 0),
          (this.flipWindup = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.spinVelocity = 0),
          (this.spinWindup = 0),
          (this.spinTightness = 0),
          (this.landingPrepare = 0),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.recovery = 0),
          (this.landingSpin = 0),
          (this.landingFlip = 0),
          (this.carveTransfer = 0),
          (this.previousSteer = 0),
          (this.spinReversal = this.flipReversal = 0),
          (this.rail = null),
          (this.grind = !1),
          (this.railSpin = 0),
          (this.railSpinVelocity = 0),
          (this.railSpinTravel = 0),
          this.clearChain(),
          (this.notice = `BACK ON TRACK`),
          (this.noticeTime = 2)));
    }
    rideOutButter() {
      let e = bigAirRiderSurface(this.x, this.z, this.heading);
      (this.butter.release(this, leanPoseB(e.slope, this.spin, this.edge, this.airOrientation, e.crossSlope)),
        (this.flipTightness = 0),
        (this.flipWindup = 0),
        (this.spinTightness = 0),
        (this.spinWindup = 0));
      let repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length,
        lastScore = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat));
      ((this.butter.entryPoints = 0),
        !(lastScore <= 0) &&
          ((this.lastScore = lastScore),
          (this.score += lastScore),
          (this.runScore.tricks += lastScore),
          this.trickTally.set(`BUTTER`, (this.trickTally.get(`BUTTER`) ?? 0) + 1),
          lastScore > this.bestCombo && ((this.bestCombo = lastScore), (this.bestTrick = this.butter.entry)),
          (this.notice = `STOMPED. ${this.butter.entry}`),
          (this.noticeTime = 3),
          (this.event = `butter`)));
    }
    takeoff(vertical, speed = this.speed, airSource = `jump`, r) {
      this.railPitchHeld = 0;
      let i = bigAirRiderSurface(this.x, this.z, this.heading, this.grind),
        o = this.landingSettling
          ? this.airOrientation.clone()
          : (r ?? leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope)),
        launch = this.butter.launch(this, o);
      ((this.speed = speed),
        (this.spinReversal = 0),
        (this.flipReversal = 0),
        (this.carveTransfer = 0),
        (this.previousSteer = 0),
        (this.airborne = !0),
        (this.vy = vertical + launch.pop),
        (this.airTime = 0),
        (this.spin = 0),
        (this.flip = 0),
        (this.corkSet = !1),
        this.airRotation.reset(0, 0, o),
        (this.rollVelocity = 0),
        this.landingAssist.reset(),
        (this.landingSettling = !1),
        (this.flipVelocity = 0),
        (this.flipWindup = 0),
        (this.flipTightness = 0),
        (this.airGrab = 0),
        (this.spinVelocity = 0),
        (this.spinWindup = 0),
        (this.spinTightness = 0),
        (this.landingPrepare = 0),
        (this.spinVelocity = launch.spin),
        (this.flipVelocity = launch.flip),
        (this.velocityZ = this.speed * DeterministicMath.cos(this.travelHeading)),
        (this.velocityX = this.speed * DeterministicMath.sin(this.travelHeading)),
        (this.grabTime = 0),
        this.grabLedger.reset(),
        (this.scoreFactors = null),
        (this.maxAir = 0),
        (this.jumpDistance = 0),
        (this.trickScore = this.projectChain(0, 0, 0, 0)),
        (this.trick = this.chainText(``)),
        (this.event = `jump`),
        (this.takeoffKick = 1),
        (this.airSource = airSource),
        (this.airGrid = SPIN_STEPS),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = 0));
    }
    mountRail(rail, t, n, spinVelocity = 0) {
      (this.butter.reset(), (this.landingSettling = !1), this.landingAssist.reset());
      let i = bigAirRailHeading(rail),
        o = DeterministicMath.atan2(DeterministicMath.sin(this.travelHeading - i), DeterministicMath.cos(this.travelHeading - i)),
        railSpin = DeterministicMath.atan2(DeterministicMath.sin(n - i), DeterministicMath.cos(n - i));
      ((this.spin = 0),
        (this.spinTightness = 0),
        (this.rail = rail),
        (this.railT = bigAirClamp(t, 0, 1)),
        (this.grind = !0),
        (this.airborne = !1),
        (this.vy = 0),
        (this.railTime = 0),
        (this.railSwaps = 0),
        (this.railHops = []),
        (this.railHopPoints = 0),
        (this.railSpinVelocity = spinVelocity),
        (this.railTarget = null),
        (this.railPresses = 0),
        (this.railSpin = railSpin),
        (this.railSpinTravel = 0),
        (this.switchStance = !1),
        (this.skid = 0),
        (this.charge = 0),
        (this.speed = DeterministicMath.max(9, this.speed * DeterministicMath.max(0.35, DeterministicMath.cos(o)))),
        (this.travelHeading = this.heading = i),
        (this.velocityX = this.speed * DeterministicMath.sin(i)),
        (this.velocityZ = this.speed * DeterministicMath.cos(i)));
      let c = bigAirRailPoint(rail, this.railT);
      ((this.x = c.x), (this.z = c.z), (this.y = bigAirRailTop(rail, this.railT)));
    }
    chainText(e) {
      return [...this.chain, e].filter(Boolean).join(` → `);
    }
    railName() {
      return [this.railSwaps ? `RAIL ${this.railSwaps * 90}` : `RAIL SLIDE`, ...this.railHops].join(` + `);
    }
    barPoints() {
      return railPoints(this.railTime, this.railSwaps) + this.railHopPoints;
    }
    hopValue(railHops) {
      let rotations = this.airRotation.judge.result(!1, !0, QUARTER_STEPS).rotations;
      if (rotations < 90 || railHops.length >= 2) return null;
      let n = `HOP ${rotations}`,
        repeat = (this.trickTally.get(n) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === n).length;
      return {
        name: n,
        points: DeterministicMath.round((rotations / 90) * 450 * repeatFactor(repeat)),
      };
    }
    projectChain(e, t, n, r, i = 0) {
      let o = lineMultiplier(this.chainLinks + r);
      return (
        this.chainButter +
        i +
        DeterministicMath.round((this.chainTricks + e) * o) +
        DeterministicMath.round((this.chainGrabs + t) * o) +
        DeterministicMath.round((this.chainRails + n) * o)
      );
    }
    pushAirLink() {
      ((this.chainButter += this.butterPoints),
        this.butterPoints > 0 && this.chainRepeatKeys.push(`BUTTER`),
        (this.butter.entryPoints = 0),
        (this.chainTricks += DeterministicMath.round(this.airPoints * repeatFactor(this.repeat))),
        (this.chainGrabs += this.grabPoints),
        this.airName && this.chain.push(this.airName),
        this.airIsLink && this.airRepeatKey && this.chainRepeatKeys.push(this.airRepeatKey),
        this.airIsLink && this.chainLinks++,
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    pushRailLink() {
      ((this.chainRails += this.barPoints()), this.chain.push(this.railName()), this.chainLinks++);
    }
    clearChain() {
      ((this.scoreFactors = null),
        (this.chain = []),
        (this.chainRepeatKeys = []),
        (this.chainTricks = 0),
        (this.chainGrabs = 0),
        (this.chainRails = 0),
        (this.chainLinks = 0),
        (this.chainButter = 0),
        (this.butterPoints = 0),
        (this.airName = ``),
        (this.airRepeatKey = ``),
        (this.airPoints = 0),
        (this.grabPoints = 0),
        (this.airIsLink = !1),
        (this.repeat = 0));
    }
    judgeAir(e = !1, t = !1) {
      if (!e && this.barSave && bigAirRailFrame(this.barSave.r, this.x, this.z).t <= 1) {
        let hopValue = this.hopValue(this.barSave.railHops),
          t = this.chain.length - 1;
        ((this.trick = [...this.chain.slice(0, t), [this.chain[t], ...(hopValue ? [hopValue.name] : [])].join(` + `)].join(` → `)),
          (this.trickScore = this.projectChain(0, 0, hopValue?.points ?? 0, 0)));
        return;
      }
      let n =
          t || (this.velocityZ > 0.5 && (this.airSource !== `ground` || (this.airTime >= 1.05 && this.maxAir >= 1.3))),
        result = this.airRotation.judge.result(this.switchStance, e, t ? QUARTER_STEPS : this.airGrid, this.board),
        i = t ? `ON` : this.airSource === `rail` ? `OFF` : ``,
        o = result.name && i ? `${result.name} ${i}` : result.name,
        namesOn = this.grabLedger.namesOn(this.board),
        repeat = (this.trickTally.get(`BUTTER`) ?? 0) + this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === `BUTTER`).length;
      ((this.butterPoints = DeterministicMath.round(this.butter.entryPoints * butterRepeatFactor(repeat))),
        (this.airName = [this.butterPoints > 0 ? this.butter.entry : ``, ...(n ? [o, ...namesOn] : [])]
          .filter(Boolean)
          .join(` + `)));
      let l = rotationJudge({
        airTime: this.airTime,
        maxAir: this.maxAir,
        ...result,
        switchStance: this.switchStance,
      });
      ((this.airRepeatKey = n ? (result.type && i ? `${result.type} ${i}` : result.type) || `STRAIGHT AIR` : ``),
        (this.repeat = this.airRepeatKey
          ? (this.trickTally.get(this.airRepeatKey) ?? 0) +
            this.chainRepeatKeys.filter((chainRepeatKey) => chainRepeatKey === this.airRepeatKey).length
          : 0),
        (this.airPoints = n ? l.total : 0),
        (this.grabPoints = n
          ? grabPoints(this.grabLedger.time, namesOn.length, l.rotation, repeatFactor(this.repeat), this.grabLedger.longest)
          : 0),
        (this.airIsLink = n && (this.airTime >= 0.5 || o !== `` || namesOn.length > 0)),
        (this.scoreFactors = n
          ? {
              turns: l.turns,
              grabs: namesOn.length,
              grabMultiplier: grabMultiplier(namesOn.length, this.grabLedger.longest),
              lineMultiplier: lineMultiplier(this.chainLinks + +!!this.airIsLink),
              offAxis: result.offAxis,
              switchStance: this.switchStance,
              flips: l.flips,
            }
          : null),
        (this.trickScore = this.projectChain(
          DeterministicMath.round(this.airPoints * repeatFactor(this.repeat)),
          this.grabPoints,
          0,
          +!!this.airIsLink,
          this.butterPoints,
        )),
        (this.trick = this.trickScore > 0 ? this.chainText(this.airName) : ``));
    }
    landOnRail(e = !1) {
      let t = DeterministicMath.abs(this.flipVelocity) > 0.1;
      for (let bigAirRail of BIG_AIR_RAILS) {
        let r = bigAirRailFrame(bigAirRail, this.x, this.z),
          i = r.t * bigAirRail.length,
          o = bigAirRail.entry === `pop`;
        if (i < (o ? -0.45 : 0) || r.t > 1 || DeterministicMath.abs(r.side) > bigAirRail.width / 2 + 0.5) continue;
        let s = bigAirRailTop(bigAirRail, r.t);
        if (
          (e && (bigAirRail.popLaunch === `ballistic` || bigAirRail.popLaunch === `manual`)) ||
          (e
            ? !o || i > 3 || t || this.y > s + 0.1 || this.y < s - 0.35
            : this.y > s + 0.05 || this.y < s - (o && i < 3 ? 0.35 : 0.75))
        )
          continue;
        if (this.airRotation.upright < 0.45)
          return ((this.landingImpact = DeterministicMath.max(2, -this.vy)), this.beginCrash(this.landingImpact), !0);
        let c = this.heading + this.airRotation.landingYaw + (this.switchStance ? DeterministicMath.PI : 0);
        return this.barSave?.r === bigAirRail
          ? (this.resumeBar(bigAirRail, r.t, c), !0)
          : (this.judgeAir(!0, !0),
            this.pushAirLink(),
            this.landedJumps++,
            (this.totalAirTime += this.airTime),
            (this.lastJumpDistance = this.jumpDistance),
            (this.landingImpact = 0),
            (this.landing = 0.6),
            this.mountRail(bigAirRail, r.t, c, this.spinVelocity),
            (this.event = `land`),
            (this.spin = 0),
            (this.flip = 0),
            (this.rollVelocity = 0),
            (this.trick = this.chainText(this.railName())),
            (this.trickScore = this.projectChain(0, 0, 0, 0)),
            (this.flipVelocity = 0),
            (this.flipTightness = 0),
            (this.spinVelocity = 0),
            (this.spinTightness = 0),
            (this.landingPrepare = 1),
            !0);
      }
      return !1;
    }
    resumeBar(bigAirRail, t, n) {
      let barSave = this.barSave;
      ((this.barSave = null), this.chain.pop(), this.chainLinks--, (this.chainRails -= barSave.rails));
      let i = this.hopValue(barSave.railHops),
        airTime = this.airTime;
      (this.mountRail(bigAirRail, t, n, this.spinVelocity),
        (this.railTime = barSave.railTime + airTime),
        (this.railPresses = barSave.railPresses),
        (this.railSpinTravel = barSave.railSpinTravel),
        (this.railSwaps = barSave.railSwaps),
        (this.railHops = i ? [...barSave.railHops, i.name] : barSave.railHops),
        (this.railHopPoints = barSave.railHopPoints + (i?.points ?? 0)),
        i && this.chainRepeatKeys.push(i.name),
        (this.landing = 0.3),
        (this.landingImpact = 0),
        (this.event = ``),
        (this.spin = 0),
        (this.flip = 0),
        (this.rollVelocity = 0),
        (this.flipVelocity = 0),
        (this.flipTightness = 0),
        (this.spinVelocity = 0),
        (this.spinTightness = 0),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)));
    }
    shiftAcross(bigAirRail, t) {
      let n = bigAirRailHeading(bigAirRail);
      ((this.x += DeterministicMath.cos(n) * t), (this.z -= DeterministicMath.sin(n) * t));
    }
    funnelToRail(e, t) {
      for (let bigAirRail of BIG_AIR_RAILS) {
        if (bigAirRail.entry !== `ride`) continue;
        let r = bigAirRailFrame(bigAirRail, this.x, this.z),
          i = r.t * bigAirRail.length,
          o = bigAirRailLipRun(bigAirRail);
        if (i < -o || i >= 0 || DeterministicMath.abs(r.side) > 1.5) continue;
        let s = bigAirHeadingDelta(this.travelHeading, bigAirRailHeading(bigAirRail));
        if (DeterministicMath.abs(s) > BIG_AIR_FUNNEL_ANGLE || this.speed < 4 || t.steer * DeterministicMath.sign(r.side) > 0.3) return;
        let c = bigAirTableEase((i + o) / o);
        (this.shiftAcross(bigAirRail, -DeterministicMath.sign(r.side) * DeterministicMath.min(DeterministicMath.abs(r.side), BIG_AIR_FUNNEL_PULL * c * this.speed * e)),
          (this.travelHeading -= s * (1 - DeterministicMath.exp(-3 * c * e))));
        return;
      }
    }
    funnelInAir(e) {
      for (let bigAirRail of BIG_AIR_RAILS) {
        let n = bigAirRailFrame(bigAirRail, this.x, this.z),
          r = n.t * bigAirRail.length,
          i = bigAirRail.entry === `pop` && r >= -bigAirRailPopGap(bigAirRail) && r <= 3;
        if ((n.t < -0.02 && !i) || n.t > 1 || DeterministicMath.abs(n.side) > 1) continue;
        let o = this.y - bigAirRailTop(bigAirRail, bigAirClamp(n.t, 0, 1));
        if (
          !(!i && (this.vy >= 0 || o < -0.2 || o > -this.vy * 0.45)) &&
          !(DeterministicMath.abs(bigAirHeadingDelta(this.travelHeading, bigAirRailHeading(bigAirRail))) > BIG_AIR_AIR_ANGLE)
        ) {
          this.shiftAcross(bigAirRail, -DeterministicMath.sign(n.side) * DeterministicMath.min(DeterministicMath.abs(n.side), BIG_AIR_AIR_RATE * e));
          return;
        }
      }
    }
    popOffKicker(e, t, n) {
      for (let bigAirRail of BIG_AIR_RAILS) {
        if (bigAirRail.entry !== `pop` || bigAirRail.popLaunch === `manual` || this.speed < 5) continue;
        let r = bigAirRailFrame(bigAirRail, this.x, this.z),
          i = bigAirRailPopGap(bigAirRail);
        if (
          bigAirRailFrame(bigAirRail, e, t).t * bigAirRail.length >= -i ||
          r.t * bigAirRail.length < -i ||
          bigAirRailPopFrame(bigAirRail).height * bigAirTableEase((3.2 - DeterministicMath.abs(r.side)) / 1.6) < 0.4
        )
          continue;
        let o = bigAirRailHeading(bigAirRail),
          s = bigAirRailPoint(bigAirRail, -i / bigAirRail.length),
          c = {
            x: s.x + DeterministicMath.cos(o) * r.side,
            z: s.z - DeterministicMath.sin(o) * r.side,
          },
          hypot = DeterministicMath.hypot(this.velocityX, this.velocityZ),
          u = hypot * DeterministicMath.max(0.2, DeterministicMath.cos(bigAirHeadingDelta(this.travelHeading, o))),
          d = (bigAirRailTop(bigAirRail, 0.1) - bigAirRailTop(bigAirRail, 0)) / (0.1 * bigAirRail.length),
          f = bigAirTerrainHeight(c.x, c.z),
          p = DeterministicMath.max(0.3, -r.t * bigAirRail.length),
          m = bigAirRailTop(bigAirRail, 0) - d * p - f,
          h = p / DeterministicMath.max(u, 1),
          _ = DeterministicMath.max(DeterministicMath.sqrt(2 * BIG_AIR_AIR_GRAVITY * (m + BIG_AIR_POP_CLEAR)), (m - 0.1) / h + (BIG_AIR_AIR_GRAVITY * h) / 2),
          v = bigAirRail.popLaunch === `ballistic`,
          y = ((bigAirRail.popAngle ?? 24) * DeterministicMath.PI) / 180,
          b = v ? this.speed * DeterministicMath.cos(y) : hypot,
          x = v ? this.speed * DeterministicMath.sin(y) : _ + d * u;
        ((this.y = f), this.takeoff(x, b, `jump`, leanPoseB(x / b, this.spin, this.edge, new Quaternion(), 0)), (this.charge = 0));
        return;
      }
    }
    slide(e, t) {
      let rail = this.rail,
        heading = bigAirRailHeading(rail);
      ((this.grind = !0), (this.railTime += e));
      let i = bigAirClamp(this.railT, 0, 1),
        o = DeterministicMath.max(0, i - 0.02),
        s = DeterministicMath.min(1, i + 0.02),
        c = (bigAirRailTop(rail, s) - bigAirRailTop(rail, o)) / ((s - o) * rail.length);
      ((this.speed = DeterministicMath.max(9, this.speed - ((BIG_AIR_RAIL_PULL * c) / DeterministicMath.hypot(1, c)) * e)),
        (this.railT += (this.speed * e) / rail.length));
      let l = bigAirClamp(this.railT, 0, 1),
        u = bigAirRailPoint(rail, l);
      ((this.x = u.x),
        (this.z = u.z),
        (this.y = bigAirRailTop(rail, l)),
        (this.travelHeading = this.heading = heading),
        (this.velocityX = this.speed * DeterministicMath.sin(heading)),
        (this.velocityZ = this.speed * DeterministicMath.cos(heading)),
        (this.turnRate = 0),
        (this.lateral = 0),
        (this.skid = 0));
      let d = DeterministicMath.abs(t.steer) > 0.06 ? bigAirClamp(t.steer, -1, 1) : 0,
        railSteer = DeterministicMath.sign(d);
      (railSteer &&
        railSteer !== this.railSteer &&
        this.railPresses < 2 &&
        (this.railPresses++,
        (this.railTarget = (this.railTarget ?? DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2)) + (railSteer * DeterministicMath.PI) / 2)),
        (this.railSteer = railSteer));
      let p;
      if (this.railTarget !== null) {
        let t = this.railTarget - this.railSpin;
        ((p = DeterministicMath.sign(t) * DeterministicMath.min(DeterministicMath.abs(t), BIG_AIR_RAIL_SPIN_RATE * e)),
          (this.railSpinVelocity = p / e),
          DeterministicMath.abs(t - p) < 1e-6 && ((this.railTarget = null), (this.railSpinVelocity = 0)));
      } else ((this.railSpinVelocity = bigAirDamp(this.railSpinVelocity, 0, 1.65, e)), (p = this.railSpinVelocity * e));
      if (
        ((this.railSpin += p),
        (this.railSpinTravel += DeterministicMath.abs(p)),
        this.railTarget === null && DeterministicMath.abs(this.railSpinVelocity) < 0.45)
      ) {
        let t = DeterministicMath.round(this.railSpin / (DeterministicMath.PI / 2)) * (DeterministicMath.PI / 2);
        this.railSpin = bigAirDamp(this.railSpin, t, 4.8, e);
      }
      let m = DeterministicMath.floor((this.railSpinTravel + 0.12) / (DeterministicMath.PI / 2));
      (m > this.railSwaps && (this.railSwaps = DeterministicMath.min(m, 2)),
        (this.trick = this.chainText(this.railName())),
        (this.trickScore = this.projectChain(0, 0, this.barPoints(), 1)),
        (this.scoreFactors = {
          turns: 0,
          grabs: 0,
          grabMultiplier: 1,
          lineMultiplier: lineMultiplier(this.chainLinks + 1),
          offAxis: !1,
          switchStance: !1,
        }),
        t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
        !t.jump && this.jumpHeld
          ? this.dismount(4.6 + this.charge * 3.4, !0, t)
          : this.railT >= 1 && this.dismount(0.5, !1, t));
    }
    dismount(e, t, n) {
      let rail = this.rail,
        railSpin = this.railSpin,
        railSpinVelocity = this.railSpinVelocity,
        s = bigAirClamp(this.railT, 0, 1),
        c = 0.02,
        l = (bigAirRailTop(rail, DeterministicMath.min(1, s + c)) - bigAirRailTop(rail, DeterministicMath.max(0, s - c))) / ((DeterministicMath.min(1, s + c) - DeterministicMath.max(0, s - c)) * rail.length);
      ((this.barSave = {
        r: rail,
        railTime: this.railTime,
        railSwaps: this.railSwaps,
        railSpinTravel: this.railSpinTravel,
        railPresses: this.railPresses,
        railHops: this.railHops,
        railHopPoints: this.railHopPoints,
        rails: this.barPoints(),
      }),
        this.pushRailLink(),
        (this.rail = null),
        (this.grind = !1));
      let u = leanPoseB(l, railSpin, 0, new Quaternion());
      (this.takeoff(this.speed * l + e, this.speed, `rail`, u),
        (this.airGrid = DeterministicMath.abs(DeterministicMath.round(railSpin / (DeterministicMath.PI / 2))) % 2 ? RAIL_SPIN_STEPS : SPIN_STEPS),
        this.airRotation.reset(0, railSpin, u),
        (this.spinVelocity = railSpinVelocity),
        (this.charge = 0),
        t || ((this.event = `dismount`), (this.railPitchHeld = Number(n.forward) | (Number(n.brake) << 1))));
    }
    faceplant() {
      (faceplant(this.airOrientation), this.beginCrash(this.landingImpact), (this.notice = `FACEPLANT`));
    }
    beginCrash(landingImpact, t = !1, n) {
      if (this.crashTime > 0) return;
      ((this.equipmentDetached = !1),
        (this.lastScoreFactors = null),
        (this.landingSettling = !1),
        this.landingAssist.reset(),
        (this.recoveryPushTime = 0),
        (this.crashSeverity = bigAirClamp(
          n
            ? (landingImpact / 42) * 0.8 + (DeterministicMath.max(0, this.y - bigAirTerrainHeight(this.x, this.z)) / 45) * 0.2
            : (this.speed / 43) * 0.35 + (landingImpact / 42) * 0.45 + (this.maxAir / 45) * 0.2,
          0.12,
          1,
        )));
      let r = n ? n === `fall` : !t && landingImpact < 16 && this.maxAir < 5.5 && this.speed < 27;
      ((this.crashDuration = r ? 0.8 + this.crashSeverity * 0.4 : 1.35 + this.crashSeverity * 1.35),
        (this.crashTime = this.crashDuration),
        (this.recovery = 0),
        this.ragdoll.start(
          this.x,
          this.y,
          this.z,
          this.heading,
          this.spin + (this.switchStance ? DeterministicMath.PI : 0),
          this.flip,
          this.velocityX,
          this.velocityZ,
          landingImpact,
          this.flipVelocity,
          this.spinVelocity,
          this.airOrientation,
          this.switchStance ? DeterministicMath.PI : 0,
          t,
          r,
        ),
        this.crashes++,
        (this.airborne = !1),
        (this.landing = 0),
        (this.landingBoost = 0),
        (this.event = `crash`),
        (this.rail = null),
        (this.grind = !1),
        (this.lost = this.trickScore),
        (this.notice = t ? `LANDED FLAT` : `BAIL`),
        (this.noticeTime = this.crashDuration),
        (this.trick = ``),
        (this.trickScore = 0),
        this.clearChain());
    }
    updateCrash(e) {
      ((this.ragdoll.collisions = this.collisions),
        (this.crashTime = DeterministicMath.max(0, this.crashTime - e)),
        (this.recovery = 1 - bigAirClamp(this.crashTime / (this.ragdoll.gentle ? 0.45 : 0.6), 0, 1)),
        this.ragdoll.update(e, this.crashTime < (this.ragdoll.gentle ? 0.55 : 0.75)),
        (this.equipmentDetached = this.crashTime > 0 && this.ragdoll.shedsEquipment));
      let t = this.ragdoll.nodes.Hips.p,
        n = bigAirClamp(t.z, -22, 730),
        r = bigAirClamp(t.x, bigAirCenter(n) - 123, bigAirCenter(n) + 123);
      (this.ragdoll.translate(r - t.x, n - t.z),
        (this.x = r),
        (this.z = n),
        (this.y = bigAirTerrainHeight(r, n)),
        (this.velocityX = this.ragdoll.velocity.x),
        (this.velocityZ = this.ragdoll.velocity.z),
        (this.speed = DeterministicMath.min(_bigAirSimulationData.maxSpeed, DeterministicMath.hypot(this.velocityX, this.velocityZ))),
        this.speed > 1.5 && (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
        this.crashTime === 0 &&
          ((this.speed = bigAirClamp(this.speed, 4, this.ragdoll.gentle ? 32 : 23)),
          (this.vy = 0),
          (this.spin = 0),
          (this.flip = 0),
          (this.edge = 0),
          (this.skid = 0),
          this.airRotation.reset(),
          (this.rollVelocity = 0),
          (this.spinVelocity = 0),
          (this.flipVelocity = 0),
          (this.spinWindup = 0),
          (this.flipWindup = 0),
          (this.spinTightness = 0),
          (this.flipTightness = 0),
          (this.airGrab = 0),
          (this.switchStance = !1),
          (this.heading = this.travelHeading),
          (this.recovery = 0),
          (this.crouch = 0.5),
          (this.poling = 0),
          (this.charge = 0),
          (this.jumpHeld = !1),
          (this.forwardHeld = 0),
          (this.tucking = !1),
          (this.polePhase = 0),
          (this.recoveryPushTime = 6),
          (this.velocityX = DeterministicMath.sin(this.travelHeading) * this.speed),
          (this.velocityZ = DeterministicMath.cos(this.travelHeading) * this.speed),
          (this.notice = `BACK ON YOUR FEET`),
          (this.noticeTime = 2)));
    }
    update(e, t) {
      if (
        ((this.board = !!t.board),
        (this.event = ``),
        !this.airborne && !this.grind && (this.barSave = null),
        this.grind || (this.railSteer = DeterministicMath.abs(t.steer) > 0.06 ? DeterministicMath.sign(t.steer) : 0),
        this.crashTime <= 0 && (this.equipmentDetached = !1),
        this.paused)
      )
        return;
      if (
        ((this.liftClock += e),
        (this.noticeTime = DeterministicMath.max(0, this.noticeTime - e)),
        (this.landing = DeterministicMath.max(0, this.landing - e * 3.4)),
        (this.landingBoost = DeterministicMath.max(0, this.landingBoost - e)),
        (this.takeoffKick = DeterministicMath.max(0, this.takeoffKick - e * 4)),
        this.phase === `gondola`)
      ) {
        ((this.liftTime += e),
          this.placeOnTow(),
          bigAirCabinTravel(this.liftClock, this.cabinIndex).p >= 0.999999999 && this.arrive());
        return;
      }
      if (this.phase !== `skiing`) return;
      if (
        ((this.railPitchHeld &= Number(t.forward) | (Number(t.brake) << 1)), (this.elapsed += e), this.crashTime > 0)
      ) {
        (this.butter.reset(), this.updateCrash(e));
        return;
      }
      this.recoveryPushTime = this.speed >= 18 ? 0 : DeterministicMath.max(0, this.recoveryPushTime - e);
      let airborne = this.airborne;
      ((this.landingSpin = bigAirDamp(this.landingSpin, 0, 5, e)), (this.landingFlip = bigAirDamp(this.landingFlip, 0, 5, e)));
      let step = this.butter.step(
        this,
        t,
        e,
        !this.airborne && (t.butter || this.butter.active) ? bigAirSnowGrade(this.x, this.z, this.travelHeading) : 0,
      );
      this.butter.ready && !this.rail && this.rideOutButter();
      let i = !step && t.brake && !this.airborne && !this.rail;
      ((this.forwardHeld = !step && t.forward && !this.airborne && !this.rail && !i ? this.forwardHeld + e : 0),
        (this.tucking =
          !step &&
          t.forward &&
          !this.airborne &&
          !this.rail &&
          !i &&
          (this.switchStance || this.forwardHeld >= 1.25 || this.speed >= 18)),
        (this.crouch = bigAirDamp(this.crouch, !this.airborne && (this.tucking || t.jump) ? 1 : 0, 9, e)),
        DeterministicMath.abs(t.steer) > 0.15 && (this.skidSide = DeterministicMath.sign(t.steer)),
        (this.skid = bigAirDamp(this.skid, i ? this.skidSide * bigAirClamp(this.speed / 9, 0, 1) : 0, 7, e)));
      let o = !step && DeterministicMath.abs(t.steer) > 0.05 ? bigAirClamp(t.steer, -1, 1) : 0;
      ((this.carveTransfer *= DeterministicMath.exp(-6 * e)),
        !this.airborne &&
          !i &&
          this.previousSteer * o < 0 &&
          (this.carveTransfer = DeterministicMath.abs(this.edge) * bigAirClamp(this.speed / 18, 0, 1)),
        (this.previousSteer = this.airborne || (!o && DeterministicMath.abs(this.edge) < 0.1) ? 0 : o || this.previousSteer));
      let s = bigAirClamp(13 / DeterministicMath.max(this.speed, 1), 0.45, 1),
        l = o ? (11 + this.carveTransfer * 11) * s : 9,
        u = bigAirTableEase((1 - this.landing) / 0.68);
      this.edge = bigAirDamp(this.edge, !this.airborne && !this.rail ? o * u : 0, l, e);
      let d = !step && t.forward && !this.switchStance && !this.tucking && !this.airborne && !this.rail && !i && !t.jump;
      if (((this.poling = bigAirDamp(this.poling, +!!d, 12, e)), this.airborne))
        ((this.velocityX *= DeterministicMath.exp(-0.003 * e)),
          (this.velocityZ *= DeterministicMath.exp(-0.003 * e)),
          (this.speed = DeterministicMath.hypot(this.velocityX, this.velocityZ)),
          (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
          (this.turnRate = 0),
          (this.lateral = 0));
      else {
        (this.landingSettling &&
          !this.rail &&
          !step &&
          ((this.spinVelocity += (-100 * this.spin - 20 * this.spinVelocity) * e),
          (this.spin += this.spinVelocity * e)),
          step ||
            ((this.spinWindup = bigAirDamp(this.spinWindup, 0, 10, e)),
            (this.spinTightness = bigAirDamp(this.spinTightness, 0, 14, e))),
          (this.landingPrepare = this.butter.active ? -1 : 0));
        let t = bigAirLineDistance(this.x, this.z) > 24 && bigAirParkGrooming(this.x, this.z) < 0.5,
          n = this.edge * (0.8 + bigAirClamp(this.speed / 85, 0, 0.44)) * (1 + this.carveTransfer * 0.14) * (i ? 0.7 : 1);
        ((this.turnRate = this.rail ? 0 : n),
          (this.travelHeading += this.turnRate * e),
          step &&
            (this.travelHeading += butterTurn(bigAirSnowGrade(this.x, this.z, this.travelHeading + DeterministicMath.PI / 2), this.speed, 9.81 * 1.7) * e));
        let o = bigAirSnowGrade(this.x, this.z, this.travelHeading);
        if (_bigAirSimulationData.snowWalls && o < -1) {
          let e = {
              x: this.x + DeterministicMath.sin(this.travelHeading) * 0.5,
              y: this.y,
              z: this.z + DeterministicMath.cos(this.travelHeading) * 0.5,
            },
            t = pipeSnowWall(bigAirTerrainHeight, this, e);
          t && (o = t.grade);
        }
        let s = -o,
          c = (this.tucking ? 0.0024 : 0.0028) * (t ? 1.38 : 1),
          l = 9.81 * DeterministicMath.sin(DeterministicMath.atan(s)) * 1.7 - 0.13 - c * this.speed * this.speed - DeterministicMath.abs(this.edge) * 0.38;
        if ((this.rail || (this.speed = bigAirClamp(this.speed + (l - (i ? 17 : 0)) * e, 0, _bigAirSimulationData.maxSpeed)), d)) {
          let polePhase = this.polePhase;
          ((this.polePhase = (this.polePhase + e / 0.95) % 1),
            polePhase < 0.34 &&
              this.polePhase >= 0.34 &&
              ((this.speed = DeterministicMath.min(_bigAirSimulationData.maxSpeed, this.speed + 1.65 * bigAirClamp(1 - this.speed / 52, 0.25, 1))),
              this.recoveryPushTime > 0 && (this.speed += DeterministicMath.min(3, DeterministicMath.max(0, 13 - this.speed))),
              (this.recoveryPushTime = 0)));
        } else this.poling < 0.02 && (this.polePhase = 0);
        let u = this.skid * this.speed * 0.1,
          f = this.speed / DeterministicMath.hypot(1, o);
        ((this.velocityZ = f * DeterministicMath.cos(this.travelHeading) - u * DeterministicMath.sin(this.travelHeading)),
          (this.velocityX = f * DeterministicMath.sin(this.travelHeading) + u * DeterministicMath.cos(this.travelHeading)),
          (this.lateral = this.edge * this.speed * 0.35 + u));
      }
      this.topSpeed = DeterministicMath.max(this.topSpeed, this.speed * 3.6);
      let p = DeterministicMath.atan2(
        DeterministicMath.sin(this.travelHeading + this.skid * 0.72 - this.heading),
        DeterministicMath.cos(this.travelHeading + this.skid * 0.72 - this.heading),
      );
      this.heading += p * (1 - DeterministicMath.exp(-12 * e));
      let m = this.x,
        h = this.z;
      (this.collisionStart.set(this.x, this.y, this.z),
        (this.x += this.velocityX * e),
        (this.z += this.velocityZ * e),
        (this.z = DeterministicMath.max(-22, this.z)));
      let _ = bigAirCenter(this.z);
      if (DeterministicMath.abs(this.x - _) > 126) {
        let sign = DeterministicMath.sign(this.x - _);
        this.x = _ + sign * 126;
        let n = this.velocityX - bigAirCourseTangent(this.z) * this.velocityZ;
        sign * n > 0 && ((this.velocityX -= n), (this.speed *= DeterministicMath.exp(-e * 2.8)));
      }
      if ((!this.airborne && !this.rail && this.funnelToRail(e, t), !(!this.airborne && this.collideWithSnow()))) {
        if (!this.airborne && !this.rail)
          for (let bigAirRail of BIG_AIR_RAILS) {
            let t = bigAirRailFrame(bigAirRail, this.x, this.z);
            if (t.t >= 0 && t.t <= 1 && DeterministicMath.abs(t.side) < bigAirRail.width / 2 + 0.35 && this.y >= bigAirRailTop(bigAirRail, t.t) - 0.4) {
              this.mountRail(bigAirRail, t.t, this.heading + this.spin + (this.switchStance ? DeterministicMath.PI : 0), this.spinVelocity);
              break;
            }
          }
        if (this.rail) this.slide(e, t);
        else if (!this.airborne) {
          for (let bigAirJump of BIG_AIR_JUMPS)
            if (h <= bigAirJump.z && this.z > bigAirJump.z && DeterministicMath.abs(this.x - bigAirCenter(this.z) - bigAirJump.offset) < bigAirJump.width / 2 + 1 && this.speed > 7) {
              let t = bigAirCenter(this.z) + bigAirJump.offset,
                n = DeterministicMath.max(t - bigAirJump.width / 2 + 0.6, DeterministicMath.min(t + bigAirJump.width / 2 - 0.6, this.x));
              if (this.y < bigAirTerrainHeight(n, bigAirJump.z - 0.01) - 1) continue;
              let r = bigAirRampLaunch(bigAirJump, this.speed, this.charge, this.travelHeading),
                i = bigAirRiderSurface(n, bigAirJump.z - 0.01, this.heading),
                o = leanPoseB(i.slope, this.spin, this.edge, new Quaternion(), i.crossSlope);
              ((this.y = bigAirTerrainHeight(this.x, bigAirJump.z - 0.01)),
                this.takeoff(r.vertical, r.horizontal, `jump`, o),
                (this.velocityX += bigAirJump.transfer * 0.22),
                (this.charge = 0));
              break;
            }
          if (
            (this.airborne || this.popOffKicker(m, h, t),
            this.airborne || this.leaveSnowEdge(t),
            !this.airborne &&
              ((this.y = bigAirTerrainHeight(this.x, this.z)),
              t.jump && (this.charge = DeterministicMath.min(1, this.charge + e * 1.7)),
              !t.jump && this.jumpHeld))
          ) {
            let e = bigAirGroundLaunch(this.x, this.z, this.velocityX, this.velocityZ, this.charge);
            (this.takeoff(e.vertical, DeterministicMath.hypot(e.velocityX, e.velocityZ), `ground`),
              (this.velocityX = e.velocityX),
              (this.velocityZ = e.velocityZ),
              (this.travelHeading = DeterministicMath.atan2(this.velocityX, this.velocityZ)),
              (this.charge = 0));
          }
        }
        if (!(!this.airborne && this.collideWithPark())) {
          if (this.airborne) {
            let r = !airborne;
            if (
              (r ||
                ((this.vy -= BIG_AIR_AIR_GRAVITY * e),
                (this.y += this.vy * e),
                (this.airTime += e),
                (this.jumpDistance += DeterministicMath.hypot(this.velocityX, this.velocityZ) * e)),
              this.collideWithSnow())
            )
              return;
            if (!r) {
              let vector = kickerCrossing(bigAirTerrainHeight, BIG_AIR_JUMPS, this.collisionStart, this);
              vector && ((this.x = vector.x), (this.y = vector.y), (this.z = vector.z));
            }
            let i = bigAirTerrainHeight(this.x, this.z),
              o = this.y <= i ? bigAirRiderSurface(this.x, this.z, 0) : null,
              s = o ? o.slope : bigAirTerrainHeight(this.x, this.z + 0.5) - bigAirTerrainHeight(this.x, this.z - 0.5),
              c = o ? o.crossSlope : bigAirTerrainHeight(this.x + 0.5, this.z) - bigAirTerrainHeight(this.x - 0.5, this.z),
              l = s * this.velocityZ + c * this.velocityX,
              u = l - this.vy,
              d = u > 0.1 ? DeterministicMath.max(0, this.y - i) / u : 1 / 0;
            this.landingPrepare = bigAirDamp(DeterministicMath.max(0, this.landingPrepare), 1 - bigAirTableEase((d - 0.1) / 0.45), 14, e);
            let f = DeterministicMath.abs(t.steer) > 0.06 ? bigAirClamp(t.steer, -1, 1) : 0,
              p = Number(t.forward && !(this.railPitchHeld & 1)) - Number(t.brake && !(this.railPitchHeld & 2));
            this.airRotation.controlPitch(p, this.switchStance && !t.board, this.flipVelocity, this.rollVelocity);
            let m = DeterministicMath.abs(t.airRoll ?? 0) > 0.06 ? bigAirClamp(t.airRoll ?? 0, -1, 1) : 0;
            ((this.spinTightness = bigAirDamp(this.spinTightness, DeterministicMath.abs(f), f ? 12 : 10, e)),
              (this.airGrab = bigAirDamp(this.airGrab, +!!t.grab, 12, e)));
            let h = bigAirLerp(BIG_AIR_SPIN_RATE, bigAirLerp(BIG_AIR_SPIN_TURN_RATE, BIG_AIR_GRAB_SPIN_RATE, this.airGrab), this.spinTightness),
              g = f * h,
              _ = p * h;
            ((this.spinReversal = f * this.spinVelocity < 0 ? 0.12 : DeterministicMath.max(0, this.spinReversal - e)),
              (!p || DeterministicMath.sign(p) !== this.flipReversal) && (this.flipReversal = 0),
              p * this.flipVelocity < -0.12 && (this.flipReversal = DeterministicMath.sign(p)),
              DeterministicMath.abs(_ - this.flipVelocity) < h * 0.05 && (this.flipReversal = 0),
              (this.spinVelocity = bigAirDampSpin(
                this.spinVelocity,
                g,
                e,
                this.spinReversal > 0 || this.flipReversal !== 0,
                this.flipReversal ? 3.2 : 28,
              )),
              (this.flipVelocity = bigAirDampSpin(this.flipVelocity, _, e, this.flipReversal !== 0, 3.2)),
              (this.rollVelocity = bigAirDampSpin(this.rollVelocity, m * h, e, m * this.rollVelocity < 0, 5)),
              this.flipReversal &&
                (this.spinVelocity =
                  DeterministicMath.sign(this.spinVelocity) * DeterministicMath.min(DeterministicMath.abs(this.spinVelocity), DeterministicMath.abs(this.flipVelocity))));
            let v = this.flipReversal ? bigAirClamp(this.spinVelocity / h, -1, 1) : f;
            this.spinWindup = bigAirDamp(this.spinWindup, v, f ? 17 : 8, e);
            let y = this.flipReversal ? bigAirClamp(this.flipVelocity / h, -1, 1) : p;
            ((this.flipWindup = bigAirDamp(this.flipWindup, y, p ? 24 : 9, e)),
              (this.flipTightness = bigAirDamp(this.flipTightness, DeterministicMath.abs(y), p ? 14 : 10, e)),
              !p && DeterministicMath.abs(this.flipVelocity) < 0.015 && (this.flipVelocity = 0),
              !f && DeterministicMath.abs(this.spinVelocity) < 0.015 && (this.spinVelocity = 0),
              (this.spin += this.spinVelocity * e),
              (this.flip += this.flipVelocity * e),
              !m && DeterministicMath.abs(this.rollVelocity) < 0.015 && (this.rollVelocity = 0),
              t.cork && this.airTime <= 0.25 && (this.corkSet = !0));
            let b = !!t.cork && this.corkSet;
            this.airRotation.update(this.flipVelocity, this.spinVelocity, e, b, this.rollVelocity, !!t.over && b);
            let x = !!(f || p || m || t.grab),
              S = c * DeterministicMath.sin(this.heading) + s * DeterministicMath.cos(this.heading),
              C =
                !x &&
                BIG_AIR_RAILS.some((bigAirRail) => {
                  for (let item of [0, 0.25, 0.5, 0.75]) {
                    let n = bigAirRailFrame(bigAirRail, this.x + this.velocityX * item, this.z + this.velocityZ * item);
                    if (n.t >= 0 && n.t <= 1 && DeterministicMath.abs(n.side) < bigAirRail.width / 2 + 0.7 && this.y >= bigAirRailTop(bigAirRail, n.t) - 0.1)
                      return !0;
                  }
                  return !1;
                }),
              w = DeterministicMath.abs(this.flipVelocity) < 0.1 && DeterministicMath.abs(this.rollVelocity) < 0.1 ? this.spinVelocity / BIG_AIR_SPIN_DAMPING : 0,
              T =
                this.airRotation.upright > 0.64 &&
                DeterministicMath.abs(this.airRotation.flipAngle) < 0.5 &&
                this.airRotation.inversions === 0 &&
                !this.airRotation.corked &&
                !p &&
                !m &&
                !t.cork &&
                DeterministicMath.abs(this.flipVelocity) < 0.1 &&
                DeterministicMath.abs(this.rollVelocity) < 0.1 &&
                !C,
              ee = t.grab && T,
              te = !!(f || p || m),
              update = this.landingAssist.update(
                e,
                this.airOrientation,
                this.airRotation.landingYaw,
                C ? 0 : S,
                d,
                this.airRotation.speed,
                te || (t.grab && !ee) || (this.airTime < 0.22 && this.vy > 0),
                C,
                C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                w,
                ee,
              );
            if (
              (this.airRotation.correct(update),
              T && (DeterministicMath.abs(this.spinVelocity) > 0.5 || f) && update.x === 0 && update.y === 0 && update.z === 0)
            ) {
              let t = Number.isFinite(d) ? DeterministicMath.max(0, DeterministicMath.min(1, (1.5 - d) / 1.2)) : 0;
              this.airRotation.correct(
                this.airLevel.update(
                  e,
                  this.airOrientation,
                  this.airRotation.landingYaw,
                  this.airTime,
                  C ? 0 : S,
                  C ? 0 : c * DeterministicMath.cos(this.heading) - s * DeterministicMath.sin(this.heading),
                  t,
                ),
              );
            }
            (t.grab && (this.grabTime += e),
              this.grabLedger.update(e, t.grab, t.grabStyle ?? 0, !!t.board),
              (this.maxAir = DeterministicMath.max(this.maxAir, this.y - bigAirTerrainHeight(this.x, this.z))),
              this.judgeAir(),
              r || this.funnelInAir(e));
            let ne = !r && this.landOnRail(this.vy >= 0);
            if (!ne && this.collideWithPark()) return;
            if (!ne && !r && this.y <= i) {
              ((this.landingImpact = DeterministicMath.max(0, l - this.vy) / DeterministicMath.hypot(1, c, s)),
                (this.y = i),
                (this.airborne = !1),
                (this.landing = 1),
                (this.lastJumpDistance = this.jumpDistance));
              let landingYaw = this.airRotation.landingYaw,
                t = DeterministicMath.abs(DeterministicMath.sin(landingYaw));
              this.landingNormal
                .set(
                  -c * DeterministicMath.cos(this.heading) + s * DeterministicMath.sin(this.heading),
                  1,
                  -c * DeterministicMath.sin(this.heading) - s * DeterministicMath.cos(this.heading),
                )
                .normalize();
              let n = this.landingUp.set(0, 1, 0).applyQuaternion(this.airOrientation).dot(this.landingNormal),
                acos = DeterministicMath.acos(bigAirClamp(n, -1, 1)),
                o =
                  !this.butter.catchLanding(this, this.airOrientation, this.landingNormal) &&
                  n < 0.25 &&
                  (n < 0 || this.landingImpact > 3 || this.airTime > 0.3),
                u = this.landingImpact > 33 && this.airTime > 0.35,
                d = o || u ? null : this.butter.landingFor(this),
                f = !o && !u && d !== `faceplant`,
                p = !1;
              if (f) {
                (this.judgeAir(!0), (this.lastScoreFactors = this.scoreFactors));
                let n = DeterministicMath.round((landingYaw + w) / DeterministicMath.PI);
                DeterministicMath.abs(n) % 2 == 1 &&
                  ((this.switchStance = !this.switchStance),
                  this.airOrientation.multiply(this.stanceTurn.set(0, 1, 0, 0)));
                let i = t >= 0.3 || landingAlignment(this.airOrientation, this.landingNormal),
                  o = !i && this.airTime > 0.65,
                  s = o && this.speed > 3 && this.velocityZ > 0.5 && l < -0.15,
                  c = DeterministicMath.max(0, (this.speed * this.speed + this.vy * l) / (DeterministicMath.hypot(this.speed, l) || 1));
                ((this.speed = bigAirClamp(c * (o ? 1 : 0.975 - t * 0.065 - bigAirClamp(acos, 0, 1) * 0.045) + (s ? 2.6 : 0), 0, _bigAirSimulationData.maxSpeed)),
                  (this.landingBoost = s ? 2.2 : 0),
                  this.pushAirLink());
                let u = lineMultiplier(this.chainLinks),
                  landing = i ? sketchyFactor(t) : 1;
                landing < 1 &&
                  this.lastScoreFactors &&
                  (this.lastScoreFactors = {
                    ...this.lastScoreFactors,
                    landing: landing,
                  });
                let m = DeterministicMath.round(DeterministicMath.round(this.chainTricks * u) * landing) + this.chainButter,
                  h = DeterministicMath.round(this.chainGrabs * u * landing),
                  g = DeterministicMath.round(this.chainRails * u * landing),
                  _ = o && this.chainLinks > 0 ? 450 + DeterministicMath.round((m - this.chainButter + h + g) * STOMP_LINE_SHARE) : 0;
                ((this.lastScore = m + h + g + _),
                  (this.score += this.lastScore),
                  (this.runScore.tricks += m),
                  (this.runScore.grabs += h),
                  (this.runScore.rails += g),
                  (this.runScore.landings += _));
                for (let chainRepeatKey of this.chainRepeatKeys) this.trickTally.set(chainRepeatKey, (this.trickTally.get(chainRepeatKey) ?? 0) + 1);
                let v = this.chain.join(` → `);
                (this.landedJumps++,
                  (this.cleanLandings += Number(o)),
                  (this.totalAirTime += this.airTime),
                  this.lastScore > this.bestCombo &&
                    ((this.bestCombo = this.lastScore), (this.bestTrick = v || `STRAIGHT AIR`)),
                  (this.landingSpin = bigAirHeadingDelta(landingYaw, n * DeterministicMath.PI)),
                  (this.landingFlip = acos * (DeterministicMath.sign(this.landingUp.z) || 1)),
                  (p = d === `press` && this.butter.pressLanding(this, this.landingImpact)),
                  (this.spin = this.landingSpin),
                  (this.spinVelocity = p ? this.butter.velocity : bigAirClamp(this.spinVelocity, -3, 3)),
                  (this.landingSettling = !p),
                  (this.notice =
                    this.lastScore > 0 ? (v ? `${i ? `SAVED IT` : `STOMPED`}. ${v}` : o ? `CLEAN LANDING` : ``) : ``),
                  (this.noticeTime = this.notice ? 3 : 0),
                  (this.event = `land`),
                  this.clearChain());
              } else d === `faceplant` ? this.faceplant() : this.beginCrash(this.landingImpact, u && !o);
              ((this.vy = 0),
                (this.flip = 0),
                (this.trick = ``),
                (this.rollVelocity = 0),
                (this.flipVelocity = 0),
                (this.flipTightness = 0),
                (this.spinTightness = 0),
                (this.landingPrepare = 1),
                p && this.butter.pose(this));
            }
          }
          if (!this.airborne && !airborne && this.landingSettling && !this.grind && this.crashTime <= 0) {
            leanPoseB(
              bigAirSnowGrade(this.x, this.z, this.heading),
              this.spin,
              this.edge,
              this.groundTarget,
              bigAirSnowGrade(this.x, this.z, this.heading + DeterministicMath.PI / 2),
            );
            let t = quaternionAngle(this.airOrientation, this.groundTarget);
            (rotateTowards(this.airOrientation, this.groundTarget, DeterministicMath.min(8 * e, t * (1 - DeterministicMath.exp(-18 * e)))),
              t < 0.035 &&
                DeterministicMath.abs(this.spin) < 0.002 &&
                DeterministicMath.abs(this.spinVelocity) < 0.02 &&
                ((this.landingSettling = !1), (this.spin = 0), (this.spinVelocity = 0)));
          }
          ((this.jumpHeld = t.jump),
            this.z >= 650 &&
              this.crashTime <= 0 &&
              ((this.z = 650), (this.phase = `finished`), (this.speed = 0), this.runs++));
        }
      }
    }
  },
  activeCourse = __export({
    AIR_ANGLE: () => AIR_ANGLE,
    AIR_GRAVITY: () => AIR_GRAVITY,
    AIR_RATE: () => AIR_RATE,
    AIR_REACH: () => AIR_REACH,
    AIR_WINDOW: () => AIR_WINDOW,
    BRANCHES: () => BRANCHES,
    COURSE_LENGTH: () => COURSE_LENGTH,
    COURSE_WIDTH: () => COURSE_WIDTH,
    FINISH_HALF_WIDTH: () => FINISH_HALF_WIDTH,
    FINISH_Z: () => FINISH_Z,
    FLAT_SLAM: () => FLAT_SLAM,
    FLIP_RATE: () => FLIP_RATE,
    FORWARD_TUCK_SPEED: () => FORWARD_TUCK_SPEED,
    FORWARD_TUCK_TIME: () => FORWARD_TUCK_TIME,
    FUNNEL_ANGLE: () => FUNNEL_ANGLE,
    FUNNEL_PULL: () => FUNNEL_PULL,
    FUNNEL_REACH: () => FUNNEL_REACH,
    GRAB_SPIN_RATE: () => GRAB_SPIN_RATE,
    JIB_PLATFORMS: () => ACTIVE_JIB_PLATFORMS,
    JIB_SECTIONS: () => JIB_SECTIONS,
    JUMPS: () => JUMPS,
    KICKER_BACK: () => ACTIVE_KICKER_BACK,
    LANDMARKS: () => LANDMARKS,
    LIFT_DURATION: () => LIFT_DURATION,
    LIFT_SPEED: () => LIFT_SPEED,
    LIFT_TOWER_SPACING: () => LIFT_TOWER_SPACING,
    MAP_ID: () => MAP_ID,
    MAP_NAME: () => MAP_NAME,
    MAP_VISUALS: () => MAP_VISUALS,
    PARK_ENTRY_Z: () => PARK_ENTRY_Z,
    POP_CATCH: () => POP_CATCH,
    POP_CLEAR: () => POP_CLEAR,
    POP_GAP: () => POP_GAP,
    POP_KICK: () => POP_KICK,
    POP_STEP: () => POP_STEP,
    RAILS: () => RAILS,
    RAIL_ART_URL: () => RAIL_ART_URL,
    RAIL_LIP: () => RAIL_LIP,
    RAIL_SPIN_RATE: () => RAIL_SPIN_RATE,
    ROLLERS: () => ROLLERS,
    SNOW_FORMS: () => SNOW_FORMS,
    SPIN_RATE: () => SPIN_RATE,
    SkiSimulation: () => SkiSimulation,
    UP_RUN: () => UP_RUN,
    UP_START: () => UP_START,
    ZONES: () => ZONES,
    barUnder: () => barUnder,
    baseHeight: () => baseHeight,
    branchOffset: () => branchOffset,
    cabinTravel: () => cabinTravel,
    center: () => center,
    clamp: () => clamp,
    climbsOut: () => climbsOut,
    courseTangent: () => courseTangent,
    damp: () => damp,
    groundHeight: () => groundHeight,
    groundPop: () => groundPop,
    jibGrooming: () => jibGrooming,
    jibLips: () => jibLips,
    jibSectionCenter: () => jibSectionCenter,
    jumpCenter: () => jumpCenter,
    jumpStyle: () => jumpStyle,
    lerp: () => lerp,
    liftX: () => liftX,
    lineDistance: () => lineDistance,
    mountainHeight: () => mountainHeight,
    parkGrooming: () => parkGrooming,
    popLine: () => popLine,
    railBend: () => activeRailBend,
    railCrest: () => railCrest,
    railFrame: () => railFrame,
    railHeading: () => railHeading,
    railHeadingAt: () => activeRailHeadingAt,
    railLipRun: () => activeRailLipRun,
    railPoint: () => railPoint,
    railPopGap: () => activeRailPopGap,
    railTop: () => railTop,
    rampHeight: () => rampHeight,
    rampLaunch: () => rampLaunch,
    replayLift: () => replayLift,
    riderSurface: () => riderSurface,
    sculptedSnow: () => sculptedSnow,
    snowGrade: () => snowGrade,
    snowSurface: () => activeSnowSurface,
    terrainHeight: () => terrainHeight,
    zoneAt: () => zoneAt,
  }),
  currentCourse = isHalfpipe ? halfpipeCourse : isForestLine ? forestLineCourse : isShirakumo ? shirakumoCourse : isBigAir ? bigAirCourse : isApexFamily ? apexCourse : nordryggenCourse,
  SkiSimulation = currentCourse.SkiSimulation,
  {
    clamp,
    lerp,
    damp,
    jumpStyle,
    jumpCenter,
    rampLaunch,
    groundPop,
    snowGrade,
    riderSurface,
    railHeading,
    railPoint,
    railFrame,
    UP_START,
    UP_RUN,
    climbsOut,
    railTop,
    RAIL_LIP,
    POP_GAP,
    POP_STEP,
    POP_CLEAR,
    POP_KICK,
    POP_CATCH,
    popLine,
    AIR_GRAVITY,
    railCrest,
    jibLips,
    jibGrooming,
    rampHeight,
    sculptedSnow,
    parkGrooming,
    groundHeight,
    terrainHeight,
    mountainHeight,
    liftX,
    cabinTravel,
    zoneAt,
    FLAT_SLAM,
    SPIN_RATE,
    RAIL_SPIN_RATE,
    FLIP_RATE,
    GRAB_SPIN_RATE,
    FORWARD_TUCK_TIME,
    FORWARD_TUCK_SPEED,
    FUNNEL_REACH,
    FUNNEL_ANGLE,
    FUNNEL_PULL,
    AIR_REACH,
    AIR_ANGLE,
    AIR_RATE,
    AIR_WINDOW,
    COURSE_LENGTH,
    FINISH_Z,
    FINISH_HALF_WIDTH,
    PARK_ENTRY_Z,
    COURSE_WIDTH,
    LIFT_SPEED,
    LIFT_TOWER_SPACING,
    LIFT_DURATION,
    center,
    courseTangent,
    baseHeight,
    BRANCHES,
    branchOffset,
    lineDistance,
    JUMPS,
    RAILS,
    JIB_SECTIONS,
    jibSectionCenter,
    ROLLERS,
    SNOW_FORMS,
    ZONES,
  } = currentCourse,
  activeSnowSurface = isHalfpipe ? snowSurface : isForestLine ? forestLineSnowSurface : isShirakumo ? shirakumoSnowSurface : isBigAir ? bigAirSnowSurface : isApexFamily ? apexSnowSurface : nordryggenTerrainHeight,
  activeRailLipRun = (item) => (isForestLine ? forestLineRailLipRun(item) : isApexFamily ? apexRailLipRun(item) : NORDRYGGEN_RAIL_LIP),
  activeRailBend = (rail, t) => (isForestLine ? railBend(rail, t) : 0),
  activeRailHeadingAt = (rail, a) => (isForestLine ? railHeadingAt(rail, a) : currentCourse.railHeading(rail)),
  activeRailPopGap = (forestLineRail) => (isForestLine ? forestLineRailPopGap(forestLineRail) : isApexFamily ? apexRailPopGap(forestLineRail) : NORDRYGGEN_POP_GAP),
  ACTIVE_JIB_PLATFORMS = isForestLine ? FOREST_LINE_JIB_PLATFORMS : isApexFamily ? APEX_JIB_PLATFORMS : [],
  LANDMARKS = isForestLine ? FL_LOGOS : [],
  replayLift = (e) => (isForestLine && e === `forestline-v1` ? flRoughBaseHeight : null),
  MAP_VISUALS = {
    halfpipe: isHalfpipe,
    forestLine: isForestLine,
    surfaceLift: hasSurfaceLift,
    pineForest: isBigAir || isForestLine,
    openAlpine: isHalfpipe || isForestLine || isApexFamily || isShirakumo || isBigAir,
    powder: isShirakumo,
    bigAir: isBigAir,
  },
  MAP_NAME = isNorthPole
    ? `NORTH POLE`
    : isRidgeline
    ? `RIDGELINE`
    : isHalfpipe
      ? `ASPEN PIPE`
      : isForestLine
        ? `FOREST LINE`
        : isBigAir
          ? `BIG AIR`
          : isShirakumo
            ? `SHIRAKUMO`
            : isApexFamily
              ? `APEX`
              : `NORDRYGGEN`,
  MAP_ID = PARK.id,
  RAIL_ART_URL = isHalfpipe ? null : isForestLine ? `/models/forest-line/rails-v1.glb` : isShirakumo || isBigAir ? null : isApexFamily ? APEX_RAIL_MODEL : `/models/rails-v2.glb`;
function barUnder(e, t, vector) {
  for (let rail of RAILS) {
    let i = railFrame(rail, e, t);
    if (i.t < -0.05 || i.t > 1.05 || Math.abs(i.side) >= 0.8) continue;
    let a = clamp(i.t, 0, 1),
      o = railPoint(rail, a),
      activeRailHeading = activeRailHeadingAt(rail, a),
      c = Math.max(0, a - 0.01),
      l = Math.min(1, a + 0.01);
    return (
      (vector.x = o.x),
      (vector.y = railTop(rail, a)),
      (vector.z = o.z),
      (vector.sin = Math.sin(activeRailHeading)),
      (vector.cos = Math.cos(activeRailHeading)),
      (vector.grade = (railTop(rail, l) - railTop(rail, c)) / ((l - c) * rail.length)),
      (vector.build = rail.build),
      (vector.width = rail.width),
      vector
    );
  }
}
var ACTIVE_KICKER_BACK = APEX_KICKER_BACK;
export {
  BIG_AIR_LIP_SHARE as $,
  watchLink as $n,
  FL_STEP_RUNOUT as $t,
  climbsOut as A,
  lineMultiplier as An,
  dropFaceDepth as At,
  railCrest as B,
  cupLink as Bn,
  FL_SECTION_SHIFT as Bt,
  activeCourse as C,
  GRAB_HOLD_MIN as Cn,
  SHIRA_DROPS as Ct,
  cabinTravel as D,
  SKETCHY_PENALTY as Dn,
  dropOverlap as Dt,
  branchOffset as E,
  REPEAT_DECAY as En,
  dropLipCurve as Et,
  jumpCenter as F,
  scoreFactors as Fn,
  shiraGroomAt as Ft,
  railTop as G,
  isHalfpipe as Gn,
  FL_TRANSFERS as Gt,
  railHeading as H,
  isApexFamily as Hn,
  FOREST_LINE_COURSE_LENGTH as Ht,
  liftX as I,
  SCORE_PARTS as In,
  onCliff as It,
  activeSnowSurface as J,
  ALLOW_TEST_MATCHES as Jn,
  FOREST_LINE_JUMPS as Jt,
  replayLift as K,
  isShirakumo as Kn,
  FL_MID_Z as Kt,
  lineDistance as L,
  scoreReveal as Ln,
  cliffHeight as Lt,
  damp as M,
  grabMultiplier as Mn,
  SHIRA_PILLOWS as Mt,
  groundHeight as N,
  repeatFactor as Nn,
  SHIRA_STEEPS as Nt,
  center as O,
  STOMP_LINE_SHARE as On,
  dropAcross as Ot,
  jibSectionCenter as P,
  flipPoints as Pn,
  shiraOnLine as Pt,
  BIG_AIR_JUMPS as Q,
  isTrainLive as Qn,
  FL_TABLES as Qt,
  mountainHeight as R,
  PARK as Rn,
  lineTopAt as Rt,
  UP_RUN as S,
  pipeSlopeX as Sn,
  shiraRollerHeight as St,
  baseHeight as T,
  SCORE_CAP as Tn,
  onDrop as Tt,
  activeRailLipRun as U,
  isBigAir as Un,
  FOREST_LINE_FINISH_Z as Ut,
  railFrame as V,
  duelLink as Vn,
  _fOREST_LINE_ZONESData as Vt,
  railPoint as W,
  isForestLine as Wn,
  FL_FIRST_RAIL as Wt,
  zoneAt as X,
  teamLink as Xn,
  FL_LOGOS as Xt,
  terrainHeight as Y,
  launch as Yn,
  _fOREST_LINE_ZONESDataB as Yt,
  bigAirCourse as Z,
  isTestMatch as Zn,
  FL_DRIFT as Zt,
  PARK_ENTRY_Z as _,
  PIPE_COPING_X as _n,
  towerPadHeight as _t,
  FINISH_Z as a,
  flNoCollider as an,
  SHIRA_TOP_STATION_Z as at,
  RAIL_LIP as b,
  pipeHeight as bn,
  SHIRA_KNOLLS as bt,
  JUMPS as c,
  halfpipeCourse as cn,
  shirakumoBaseHeight as ct,
  LIFT_DURATION as d,
  LANDING_ROLL_RANGE as dn,
  windLipZ as dt,
  FL_PLATFORM_Z as en,
  BIG_AIR_LIP_HEIGHT as et,
  LIFT_SPEED as f,
  OVER_INPUT as fn,
  shiraLineGround as ft,
  MAP_VISUALS as g,
  PIPE_FLAT_HALF as gn,
  shiraSurfaceHeight as gt,
  MAP_NAME as h,
  PIPE_WALL_ANGLE as hn,
  powderSink as ht,
  FINISH_HALF_WIDTH as i,
  forestLineLineDistance as in,
  SHIRAKUMO_FINISH_Z as it,
  courseTangent as j,
  emptyRunScore as jn,
  dropLip as jt,
  clamp as k,
  SWITCH_MULTIPLIER as kn,
  dropHeight as kt,
  ACTIVE_KICKER_BACK as l,
  leanPose as ln,
  shirakumoCenter as lt,
  MAP_ID as m,
  pipeGradient as mn,
  shiraFeatureHeight as mt,
  COURSE_LENGTH as n,
  forestLineCenter as nn,
  apexCourse as nt,
  ACTIVE_JIB_PLATFORMS as o,
  turnedQuaternion as on,
  SHIRA_TOWERS as ot,
  LIFT_TOWER_SPACING as p,
  onPipeWall as pn,
  powderDepth as pt,
  riderSurface as q,
  hasSurfaceLift as qn,
  FOREST_LINE_JIB_PLATFORMS as qt,
  COURSE_WIDTH as r,
  forestLineCourseTangent as rn,
  SHIRAKUMO_COURSE_LENGTH as rt,
  JIB_SECTIONS as s,
  leanPoseB as sn,
  shiraCableX as st,
  BRANCHES as t,
  FOREST_LINE_RAILS as tn,
  bigAirSideHeight as tt,
  LANDMARKS as u,
  LANDING_PITCH_RANGE as un,
  windLipHeight as ut,
  RAILS as v,
  PIPE_RADIUS as vn,
  towerPads as vt,
  barUnder as w,
  INVERT_BONUS as wn,
  reachOf as wt,
  SkiSimulation as x,
  pipeShare as xn,
  nearKnoll as xt,
  RAIL_ART_URL as y,
  halfpipeBaseHeight as yn,
  shiraCableLine as yt,
  activeRailBend as z,
  countsForLeaderboard as zn,
  forestLineCourse as zt,
};
