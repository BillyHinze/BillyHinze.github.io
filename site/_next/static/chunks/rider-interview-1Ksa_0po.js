import {
  I as liftX,
  O as center,
  Y as terrainHeight,
  _ as PARK_ENTRY_Z,
  a as FINISH_Z,
  at as SHIRA_TOP_STATION_Z,
  f as LIFT_SPEED,
  ft as shiraLineGround,
  g as MAP_VISUALS,
  h as MAP_NAME,
  i as FINISH_HALF_WIDTH,
  j as courseTangent,
  k as clamp,
  n as COURSE_LENGTH,
  ot as SHIRA_TOWERS,
  p as LIFT_TOWER_SPACING,
} from "./active-course-BUb4R-L7.js?release=40921c0adcb1";
import { P as ridesBoard, v as boardColor, x as withBoardBoots } from "./rider-appearance-Cs5aq3V7.js?release=40921c0adcb1";
import {
  $ as removeBalaclava,
  C as wearGloves,
  D as wearOf,
  E as removeOf,
  G as removeJacket,
  H as applyPoles,
  K as applyJacket,
  L as wear,
  M as wearValue,
  P as remove,
  S as removeGloves,
  V as removePoles,
  _ as applyHelmet,
  ct as applyHair,
  et as applyBalaclava,
  g as materialSlotOf,
  i as paintMaterial,
  j as removeValue,
  n as applyFace,
  st as removeHair,
  t as ShellSkins,
  v as applyPants,
  xt as cloneSkinned,
} from "./rider-outfit-BI9AmbRj.js?release=40921c0adcb1";
import {
  A as Bone,
  D as AnimationMixer,
  Gt as PlaneGeometry,
  I as CanvasTexture,
  It as MeshStandardMaterial,
  M as BoxGeometry,
  Mt as Mesh,
  P as BufferGeometry,
  Q as Float32BufferAttribute,
  Tn as Vector3,
  Xt as Quaternion,
  Y as Euler,
  _t as Line,
  an as SRGBColorSpace,
  bt as LineSegments,
  dt as InstancedMesh,
  jt as Matrix4,
  pn as SpotLight,
  rt as Group,
  un as SkinnedMesh,
  vt as LineBasicMaterial,
} from "./replay-Bo7bmJ9f.js?release=40921c0adcb1";
import { c as buildBoard, f as restoreShown, l as disposeBoard, o as BoardGear, u as paintBoard } from "./rider-environment-CWsYLVtD.js?release=40921c0adcb1";
function interviewMeshes(model) {
  let t = [];
  return (
    model.traverse((e) => {
      if (!(e instanceof SkinnedMesh)) return;
      let skeleton = e.skeleton,
        r = t.find(
          (item) =>
            item === skeleton ||
            (item.bones.length === skeleton.bones.length &&
              item.bones.every((bone, index) => bone === skeleton.bones[index]) &&
              item.boneInverses.every((boneInverse, index) => boneInverse.equals(skeleton.boneInverses[index]))),
        );
      if (!r) {
        t.push(skeleton);
        return;
      }
      r !== skeleton && (e.bind(r, e.bindMatrix), skeleton.dispose());
    }),
    t.length
  );
}
function refreshMatrix(e, t = !1) {
  (e.matrixAutoUpdate && e.updateMatrix(),
    (e.matrixWorldNeedsUpdate || t) &&
      (e.matrixWorldAutoUpdate &&
        (e.parent === null
          ? e.matrixWorld.copy(e.matrix)
          : e.matrixWorld.multiplyMatrices(e.parent.matrixWorld, e.matrix)),
      (e.matrixWorldNeedsUpdate = !1),
      (t = !0)),
    e instanceof SkinnedMesh &&
      (e.bindMode === `attached`
        ? e.bindMatrixInverse.copy(e.matrixWorld).invert()
        : e.bindMode === `detached` && e.bindMatrixInverse.copy(e.bindMatrix).invert()));
  let children = e.children;
  for (let j = 0; j < children.length; j++) children[j].visible && refreshMatrix(children[j], t);
}
var LIFT_CABLE_OFFSET = 4.4,
  LIFT_BOTTOM_Z = MAP_VISUALS.powder ? -24 : 0,
  LIFT_TOP_Z = MAP_VISUALS.powder ? SHIRA_TOP_STATION_Z : COURSE_LENGTH,
  LIFT_TOWERS = (
    MAP_VISUALS.powder
      ? [LIFT_BOTTOM_Z, ...SHIRA_TOWERS, LIFT_TOP_Z]
      : [
          ...Array.from(
            {
              length: Math.ceil(COURSE_LENGTH / LIFT_TOWER_SPACING),
            },
            (e, t) => t * LIFT_TOWER_SPACING,
          ),
          COURSE_LENGTH,
        ]
  ).map((item) => {
    let r = clamp(Math.min(item, COURSE_LENGTH - item) / 150, 0, 1),
      i = MAP_VISUALS.surfaceLift
        ? 8
        : MAP_VISUALS.powder
          ? item === LIFT_BOTTOM_Z || item === LIFT_TOP_Z
            ? LIFT_CABLE_OFFSET + 0.2
            : 86
          : 4.45 + r * r * (3 - 2 * r) * (19.5 + 1.8 * Math.sin(item * 0.0028) ** 2),
      a = liftX(item);
    return {
      x: a,
      y: (MAP_VISUALS.powder ? shiraLineGround(a, item) : terrainHeight(a, item)) + i,
      z: item,
      height: i,
    };
  });
if (MAP_VISUALS.surfaceLift)
  for (let j = 0; j < LIFT_TOWERS.length - 1; j++) {
    let r = LIFT_TOWERS[j],
      i = LIFT_TOWERS[j + 1],
      a = 0;
    for (let t = r.z; t <= i.z; t++) {
      let o = (t - r.z) / (i.z - r.z),
        s = r.y * (1 - o) + i.y * o - 0.25 * 4 * o * (1 - o);
      for (let item of [-3, 3]) a = Math.max(a, terrainHeight(liftX(t, item), t) + 7 - s);
    }
    for (let item of [r, i]) ((item.y += a), (item.height += a));
  }
if (MAP_VISUALS.powder) {
  let vector = LIFT_TOWERS[1];
  ((vector.y = LIFT_TOWERS[0].y - 0.5), (vector.height = vector.y - shiraLineGround(vector.x, vector.z)));
  for (let j = 0; j < LIFT_TOWERS.length - 1; j++) {
    let vector = LIFT_TOWERS[j],
      n = LIFT_TOWERS[j + 1],
      r = j === LIFT_TOWERS.length - 2,
      i = j === 0 ? 0 : r ? 1 : 8,
      a = 0;
    for (let e = vector.z + 2; e < n.z; e += 2) {
      let o = (e - vector.z) / (n.z - vector.z),
        c = vector.x + (n.x - vector.x) * o,
        l = 0.15 + 7.85 * clamp((Math.min(e - LIFT_BOTTOM_Z, LIFT_TOP_Z - e) - 65) / 130, 0, 1),
        u = Math.max(...[-6, 0, 6].map((item) => shiraLineGround(c + item, e))) + LIFT_CABLE_OFFSET + l;
      a = Math.max(a, (u - (vector.y * (1 - o) + n.y * o - i * 4 * o * (1 - o))) / (r ? 1 - o : o));
    }
    if (a > 0) {
      let e = r ? vector : n;
      ((e.y += a), (e.height += a));
    }
  }
}
function towerHeading(e) {
  let t = LIFT_TOWERS[e],
    n = LIFT_TOWERS[Math.max(0, e - 1)],
    r = LIFT_TOWERS[Math.min(LIFT_TOWERS.length - 1, e + 1)];
  return ((t.y - n.y) / Math.max(1, t.z - n.z) + (r.y - t.y) / Math.max(1, r.z - t.z)) * 0.5;
}
var liftCabinZs = () =>
  [
    ...new Set([
      ...Array.from(
        {
          length: Math.ceil((LIFT_TOP_Z - LIFT_BOTTOM_Z) / 8) + 1,
        },
        (e, t) => Math.min(LIFT_TOP_Z, LIFT_BOTTOM_Z + t * 8),
      ),
      ...LIFT_TOWERS.flatMap((liftTower, index) =>
        index && index < LIFT_TOWERS.length - 1 ? [-3.4, -2.4, -0.8, 0, 0.8, 2.4, 3.4].map((item) => liftTower.z + item) : [liftTower.z],
      ),
    ]),
  ].sort((a, b) => a - b);
function cableAt(item, n = 0) {
  item = clamp(item, LIFT_BOTTOM_Z, LIFT_TOP_Z);
  let r = Math.min(
      LIFT_TOWERS.length - 2,
      MAP_VISUALS.powder
        ? Math.max(
            0,
            LIFT_TOWERS.findIndex((liftTower, index) => index < LIFT_TOWERS.length - 1 && item <= LIFT_TOWERS[index + 1].z),
          )
        : Math.floor(item / LIFT_TOWER_SPACING),
    ),
    i = LIFT_TOWERS[r],
    a = LIFT_TOWERS[r + 1];
  if (MAP_VISUALS.powder) {
    let o = towerHeading(r),
      s = towerHeading(r + 1),
      c = i.z + (r ? 3.4 : 0),
      l = a.z - (r + 1 < LIFT_TOWERS.length - 1 ? 3.4 : 0),
      u = i.y + o * (c - i.z),
      d = a.y + s * (l - a.z),
      p = clamp((item - c) / (l - c), 0, 1),
      m = (r === 0 ? 0 : r === LIFT_TOWERS.length - 2 ? 1 : 8) * 4 * p * (1 - p),
      h = item < c ? i.y + o * (item - i.z) : item > l ? a.y + s * (item - a.z) : u + (d - u) * p - m;
    return {
      x: liftX(item) + n,
      y: h,
      z: item,
    };
  }
  let o = (item - i.z) / (a.z - i.z),
    s = r === 0 || r === LIFT_TOWERS.length - 2,
    l = (MAP_VISUALS.surfaceLift ? 0.25 : s ? 0.75 : 2.1) * 4 * o * (1 - o);
  return {
    x: i.x + (a.x - i.x) * o + n,
    y: i.y + (a.y - i.y) * o - l,
    z: item,
  };
}
function safetyNet(list, sAFETY_ORANGE = `#f5783e`, n = 1.5) {
  let group = new Group();
  group.name = `Safety net`;
  let i = new InstancedMesh(
      new BoxGeometry(0.08, n, 0.08),
      new MeshStandardMaterial({
        color: sAFETY_ORANGE,
        roughness: 0.84,
      }),
      list.length,
    ),
    a = new Matrix4();
  (list.forEach((item, index) => i.setMatrixAt(index, a.makeTranslation(item.x, item.y + n / 2, item.z))),
    (i.castShadow = i.receiveShadow = !0),
    i.computeBoundingSphere(),
    group.add(i));
  let o = [];
  for (let j = 1; j < list.length; j++) {
    let vector = list[j - 1],
      i = list[j];
    for (let k = 0.3; k <= n - 0.15; k += 0.15) o.push(vector.x, vector.y + k, vector.z, i.x, i.y + k, i.z);
    let a = Math.ceil(vector.distanceTo(i) / 0.22);
    for (let k = 0; k <= a; k++) {
      let t = vector.clone().lerp(i, k / a);
      o.push(t.x, t.y + 0.3, t.z, t.x, t.y + n - 0.15, t.z);
    }
  }
  let bufferGeometry = new BufferGeometry();
  return (
    bufferGeometry.setAttribute(`position`, new Float32BufferAttribute(o, 3)),
    group.add(
      new LineSegments(
        bufferGeometry,
        new LineBasicMaterial({
          color: sAFETY_ORANGE,
          transparent: !0,
          opacity: 0.7,
        }),
      ),
    ),
    group
  );
}
var headingTo = (e, t) => Math.atan2(t.x - e.x, t.z - e.z),
  SIGN_BLUE = `#15323b`,
  SIGN_CREAM = `#f2f1e8`,
  SAFETY_ORANGE = `#f5783e`,
  FRAME_STEEL = new MeshStandardMaterial({
    color: `#243a41`,
    roughness: 0.66,
    metalness: 0.4,
  }),
  FRAME_ORANGE = new MeshStandardMaterial({
    color: SAFETY_ORANGE,
    roughness: 0.85,
  }),
  SHARED_MATERIALS = new WeakSet([FRAME_STEEL, FRAME_ORANGE]),
  SIGN_TEXTURES = new WeakMap();
function boxMesh(e, t, n, r, i, a, o, s = FRAME_STEEL) {
  let mesh = new Mesh(new BoxGeometry(t, n, r), s);
  return (mesh.position.set(i, a, o), (mesh.castShadow = !0), (mesh.receiveShadow = !0), e.add(mesh), mesh);
}
function signBoard(map, t, n) {
  let group = new Group();
  boxMesh(group, t + 0.07, n + 0.07, 0.065, 0, 0, 0);
  let i = SIGN_TEXTURES.get(map);
  i ||
    (SIGN_TEXTURES.set(
      map,
      (i = new MeshStandardMaterial({
        map: map,
        roughness: 0.82,
        side: 0,
      })),
    ),
    SHARED_MATERIALS.add(i));
  let a = new Mesh(new PlaneGeometry(t, n), i);
  return ((a.position.z = 0.037), group.add(a), group);
}
function startArch(e, r) {
  let i = new Group(),
    a = center(r),
    o = terrainHeight(a, r),
    s = Math.atan(courseTangent(r));
  ((i.name = `park-entrance-fallback`), i.position.set(a, o, r), (i.rotation.y = s));
  let c = 5.65,
    u = 1.25;
  for (let item of [-1, 1]) {
    let t = item * 12,
      l = terrainHeight(a + Math.cos(s) * t, r - Math.sin(s) * t) - o;
    for (let item of [-0.44, 0.44]) boxMesh(i, 0.16, c + u - l, 0.16, t, (c + u + l) / 2, item);
    (boxMesh(i, 0.85, 1.65, 1.12, t, l + 0.825, 0, FRAME_ORANGE), boxMesh(i, 0.85, 0.12, 1.2, t, l + 0.02, 0));
    for (let a = l + 1.9; a < c + u; a += 0.8) boxMesh(i, 0.2, 0.1, 1.04, t, a, 0);
  }
  boxMesh(i, 24.9, u + 0.12, 1, 0, c + u / 2, 0);
  for (let item of [!1, !0]) {
    let element = document.createElement(`canvas`);
    ((element.width = 2048), (element.height = Math.round((element.width * u) / 23.5)));
    let context = element.getContext(`2d`);
    ((context.fillStyle = SIGN_BLUE),
      context.fillRect(0, 0, element.width, element.height),
      (context.fillStyle = SAFETY_ORANGE),
      context.fillRect(0, element.height * 0.92, element.width, element.height * 0.08),
      (context.fillStyle = SIGN_CREAM),
      (context.textAlign = `center`),
      (context.textBaseline = `middle`),
      (context.font = `900 ${element.height * 0.68}px Arial`),
      context.fillText(item ? `GOOD LINES ONLY` : `STEEZ8 / ${MAP_NAME}`, element.width / 2, element.height * 0.49));
    let map = new CanvasTexture(element);
    ((map.colorSpace = SRGBColorSpace), (map.anisotropy = 4));
    let a = new Mesh(
      new PlaneGeometry(23.5, u),
      new MeshStandardMaterial({
        map: map,
        side: 0,
      }),
    );
    ((a.rotation.y = item ? 0 : Math.PI), a.position.set(0, c + u / 2, item ? 0.506 : -0.506), i.add(a));
  }
  e.add(i);
  for (let i of [-1, 1]) {
    let a = [];
    for (let k = 0; k < 5; k++) {
      let o = r - 18 + k * 6,
        s = center(o) + i * (12 + Math.abs(o - r) * 0.34);
      a.push(new Vector3(s, terrainHeight(s, o), o));
    }
    e.add(safetyNet(a, SAFETY_ORANGE));
  }
  return i;
}
function finishFlags() {
  if (MAP_VISUALS.bigAir) return [];
  let e = center(COURSE_LENGTH);
  return [-1, 1].map((item) => ({
    center: new Vector3(e + item * 28, terrainHeight(e + item * 28, COURSE_LENGTH) + 0.6, COURSE_LENGTH - 3),
    size: new Vector3(0.12, 1.2, 50),
  }));
}
function liftStations(r) {
  for (let item of MAP_VISUALS.surfaceLift ? [COURSE_LENGTH] : [0, COURSE_LENGTH]) {
    let i = liftX(item),
      a = terrainHeight(i, item),
      o = (e, n, o, s, c, l, u) => r.addBox(`terminal-${item}-${e}`, new Vector3(i + n, a + o, item + s), new Vector3(c, l, u));
    (o(`house`, -10, 2.34, 0, 7.7, 4.15, 16.7),
      o(`plinth`, -10, 0.25, 0, 7.9, 0.6, 17),
      o(`canopy`, -3, 6.32, 0, 20, 1.18, 22));
    for (let item of [-5.9, 5.8])
      for (let t of [-7.7, 7.7])
        (o(`column-${item}-${t}`, item, 3.05, t, 0.36, 5.8, 0.4), o(`footing-${item}-${t}`, item, 0.18, t, 1.25, 0.45, 1.25));
  }
  for (let item of [-1, 1]) {
    let a = center(FINISH_Z) + item * FINISH_HALF_WIDTH,
      o = terrainHeight(a, FINISH_Z);
    r.addBox(`finish-marker-${item}`, new Vector3(a, o + 2.2, FINISH_Z), new Vector3(1.6, 4.4, 1.2));
  }
}
var interviewSpot = () => {
  let e = MAP_VISUALS.bigAir ? FINISH_Z + 25 : COURSE_LENGTH + 8,
    r = center(e) + (MAP_VISUALS.bigAir ? 44 : 17);
  return new Vector3(r, terrainHeight(r, e) + 0.045, e);
};
function bannerTexture(e, t = `STEEZ8`, n = 8) {
  let element = document.createElement(`canvas`);
  ((element.width = e === `wall` ? 1024 : 2048), (element.height = e === `wall` ? 512 : Math.round(element.width / n)));
  let i = element.getContext(`2d`);
  if (
    ((i.fillStyle = `#13212b`),
    i.fillRect(0, 0, element.width, element.height),
    (i.textAlign = `center`),
    (i.textBaseline = `middle`),
    e === `wall`)
  )
    for (let j = 0; j < 4; j++)
      for (let t = -1; t < 5; t++) {
        let n = t * 265 + (j % 2 ? 130 : 0) + 70,
          r = j * 128 + 47;
        ((i.fillStyle = `#ecede4`),
          (i.font = `italic 900 42px Arial`),
          i.fillText(`STEEZ8`, n, r),
          (i.fillStyle = `#ea7954`),
          i.fillRect(n - 67, r + 28, 134, 3),
          (i.fillStyle = `#8fa8b3`),
          (i.font = `bold 11px Arial`),
          i.fillText(MAP_NAME.split(``).join(` `), n, r + 45));
      }
  else
    ((i.fillStyle = `#f0eee6`),
      (i.font = `italic 900 ${element.height * 0.68}px Arial`),
      i.fillText(t, element.width / 2, element.height * 0.49),
      (i.fillStyle = `#f17852`),
      i.fillRect(0, element.height * 0.92, element.width, element.height * 0.08));
  let a = new CanvasTexture(element);
  return ((a.colorSpace = SRGBColorSpace), (a.anisotropy = 4), a);
}
function bannerMesh(map, t, n) {
  return new Mesh(
    new PlaneGeometry(t, n),
    new MeshStandardMaterial({
      map: map,
      roughness: 0.94,
      metalness: 0,
    }),
  );
}
function finishGate(
  e,
  r = typeof document < `u`,
  a = {
    halfWidth: FINISH_HALF_WIDTH,
    scale: 1,
  },
) {
  let group = new Group();
  ((group.name = `Open finish line`), (group.userData.noCollision = !0));
  for (let item of [-1, 1]) {
    let c = e?.clone(!0) ?? new Group();
    if (!e) {
      let mesh = new Mesh(
        new BoxGeometry(1.5, 4.4, 0.7),
        new MeshStandardMaterial({
          color: `#22383e`,
        }),
      );
      ((mesh.position.y = 2.2), c.add(mesh));
    }
    let l = center(FINISH_Z) + item * a.halfWidth;
    if ((c.position.set(l, terrainHeight(l, FINISH_Z), FINISH_Z), r))
      for (let item of [!1, !0]) {
        let element = document.createElement(`canvas`);
        ((element.width = 256), (element.height = 768));
        let context = element.getContext(`2d`);
        ((context.fillStyle = `#efefe5`),
          context.fillRect(0, 0, 256, 768),
          context.translate(128, 384),
          context.rotate(-Math.PI / 2),
          (context.fillStyle = `#13212b`),
          (context.textAlign = `center`),
          (context.textBaseline = `middle`),
          (context.font = `900 104px Arial`),
          context.fillText(item ? `STEEZ8` : `FINISH`, 0, 0, 660));
        let canvasTexture = new CanvasTexture(element);
        canvasTexture.colorSpace = SRGBColorSpace;
        let i = bannerMesh(canvasTexture, 1.23, 2.7);
        (i.position.set(0, 2.7, item ? 0.39 : -0.39), (i.rotation.y = item ? 0 : Math.PI), c.add(i));
      }
    (c.scale.setScalar(a.scale), group.add(c));
  }
  return group;
}
function namedObjects(i) {
  i.updateMatrixWorld(!0);
  let map = new Map();
  return (
    i.traverse((e) => {
      if (!e.userData.venueComponent || e.userData.venueComponent === `FinishFence`) return;
      let group = new Group();
      group.name = e.userData.venueComponent;
      let invert = e.matrixWorld.clone().invert();
      (e.traverse((e) => {
        if (e instanceof Mesh) {
          let mesh = new Mesh(e.geometry.clone().applyMatrix4(invert.clone().multiply(e.matrixWorld)), e.material);
          ((mesh.castShadow = mesh.receiveShadow = !0), group.add(mesh));
        }
      }),
        map.set(group.name, group));
    }),
    map
  );
}
function interviewSet(e, a) {
  let group = new Group();
  if ((group.position.copy(interviewSpot()), (group.rotation.y = Math.PI), group.add(e.get(`InterviewWall`).clone(!0)), a)) {
    let e = bannerMesh(bannerTexture(`wall`), 6.5, 3.4);
    (e.position.set(0, 1.75, -0.888), group.add(e));
  }
  let object = e.get(`TVCamera`).clone(!0);
  return (object.position.set(2.3, 0, 3.5), (object.rotation.y = Math.PI + 0.45), group.add(object), group);
}
function interviewWall(i, a = typeof document < `u`) {
  let n = namedObjects(i);
  for (let item of [`InterviewWall`, `TVCamera`]) if (!n.has(item)) throw Error(`Venue missing ${item}`);
  return interviewSet(n, a);
}
function liftTerminals(
  i,
  a = typeof document < `u`,
  s = {
    terminals: !0,
  },
) {
  let u = namedObjects(i);
  for (let item of [`TerminalBuilding`, `TerminalWheel`, `InterviewWall`, `TVCamera`, `StartPortal`, `FinishPylon`])
    if (!u.has(item)) throw Error(`Venue missing ${item}`);
  let group = new Group();
  group.name = `STEEZ8 terminals and finish`;
  let object = u.get(`StartPortal`).clone(!0),
    h = PARK_ENTRY_Z;
  if ((object.position.set(center(h), terrainHeight(center(h), h), h), (object.rotation.y = Math.atan(courseTangent(h))), a))
    for (let item of [!1, !0]) {
      let t = bannerMesh(bannerTexture(`banner`, item ? `GOOD LINES ONLY` : `STEEZ8 / ${MAP_NAME}`, 22.4 / 0.94), 22.4, 0.94);
      (t.position.set(0, 6.275, item ? 0.455 : -0.455), (t.rotation.y = item ? 0 : Math.PI), object.add(t));
    }
  group.add(object, finishGate(u.get(`FinishPylon`), a));
  let wheels = [];
  for (let item of s.terminals ? [0, COURSE_LENGTH] : s.baseTerminal ? [COURSE_LENGTH] : []) {
    let r = liftX(item),
      i = terrainHeight(r, item),
      o = u.get(`TerminalBuilding`).clone(!0);
    if ((o.position.set(r, i, item), group.add(o), !MAP_VISUALS.surfaceLift)) {
      let e = u.get(`TerminalWheel`).clone(!0);
      (e.position.set(r, cableAt(item).y, item), group.add(e), wheels.push(e));
    }
    if (a)
      for (let e of [-1, 1]) {
        let object = bannerMesh(
          bannerTexture(`banner`, MAP_VISUALS.surfaceLift ? `${MAP_NAME} / T-BAR` : item ? `NORD EXPRESS` : `STEEZ8 / SUMMIT`, 8.5 / 0.48),
          8.5,
          0.48,
        );
        (object.position.set(r - 3, i + 6.27, item + e * 11.035), (object.rotation.y = e < 0 ? Math.PI : 0), group.add(object));
      }
    let from = Array.from(
      {
        length: 33,
      },
      (e, n) => {
        let i = (n / 32) * Math.PI;
        return new Vector3(r + 3 * Math.cos(i), cableAt(item).y, item + (item ? 1 : -1) * 3 * Math.sin(i));
      },
    );
    group.add(
      new Line(
        new BufferGeometry().setFromPoints(from),
        new LineBasicMaterial({
          color: `#344952`,
        }),
      ),
    );
  }
  let _ = finishFlags(),
    v = center(COURSE_LENGTH),
    y = (e, t, r, i) => {
      let a = Math.ceil(Math.hypot(r - e, i - t) / 6),
        from = Array.from(
          {
            length: a + 1,
          },
          (o, s) => {
            let c = e + ((r - e) * s) / a,
              l = t + ((i - t) * s) / a;
            return new Vector3(c, terrainHeight(c, l), l);
          },
        );
      group.add(safetyNet(from, `#20272b`));
    };
  for (let item of MAP_VISUALS.bigAir ? [] : [-1, 1]) y(v + item * 28, COURSE_LENGTH - 28, v + item * 28, COURSE_LENGTH + 22);
  MAP_VISUALS.bigAir || y(v - 18, COURSE_LENGTH + 22, v + 28, COURSE_LENGTH + 22);
  let b = interviewSet(u, a);
  return (
    group.add(b),
    {
      group: group,
      interview: b,
      solids: _,
      wheels: wheels,
      update(e) {
        for (let item of wheels) item.rotation.y = (-e * LIFT_SPEED) / 3;
      },
    }
  );
}
var BOARD_REST_POSITION = new Vector3(-0.64, 0, 0.12),
  BOARD_REST_TILT = -0.1,
  BOARD_REST_LIFT = 0.81,
  BOARD_REST_QUATERNION = new Quaternion()
    .setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(-1, 0, 0), new Vector3(0, 0, 1), new Vector3(0, 1, 0)))
    .premultiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), BOARD_REST_TILT)),
  SKI_REST_AXIS = new Vector3(0, 0, 1),
  POLE_REST_AXIS = new Vector3(0, -1, 0),
  InterviewProps = class {
    constructor(e, t, n) {
      ((this.group = new Group()),
        (this.materials = []),
        (this.shellSkins = new ShellSkins()),
        (this.helmetItem = `park`),
        (this.pantsItem = `ripstop`),
        (this.polesItem = `bmx-grip`),
        (this.jacketItem = `park-shell`),
        (this.skiItem = `park-twin`),
        (this.bindingItem = `park-binding`),
        (this.bootItem = `park-boot`),
        (this.gloveItem = `park-mitten`),
        (this.bones = new Map()),
        (this.rest = new Map()),
        (this.q = new Quaternion()),
        (this.parentQ = new Quaternion()),
        (this.a = new Vector3()),
        (this.b = new Vector3()),
        (this.c = new Vector3()),
        (this.from = new Vector3()),
        (this.to = new Vector3()),
        (this.target = new Vector3()),
        (this.bend = new Vector3()),
        (this.middle = new Vector3()),
        (this.poleGrip = new Vector3()),
        (this.heldGrip = new Vector3()),
        (this.board = null),
        (this.onBoard = !1),
        (this.gear = new BoardGear()),
        (this.model = cloneSkinned(e)),
        interviewMeshes(this.model),
        restoreShown(this.model),
        (this.group.name = `Finish interview rider`),
        this.group.add(this.model),
        this.group.position.copy(interviewSpot()),
        (this.group.rotation.y = Math.PI));
      for (let [item, t, n, r] of [
        [-2, 3.1, 3, 22],
        [2, 2.3, 2, 8],
      ]) {
        let i = new SpotLight(`#e9f1ff`, r, 8, Math.PI / 3, 0.8, 2);
        (i.position.set(item, t, n), i.target.position.set(0, 1.2, 0), this.group.add(i, i.target));
      }
      (this.model.traverse((e) => {
        if ((e instanceof Bone && this.bones.set(e.name, e), !(e instanceof Mesh))) return;
        let t = (Array.isArray(e.material) ? e.material : [e.material]).map((item) => {
          let material = item.clone();
          return (
            this.materials.push({
              material: material,
              slot: materialSlotOf(e),
              original: `color` in item ? item.color.clone() : void 0,
            }),
            material
          );
        });
        ((e.material = Array.isArray(e.material) ? t : t[0]),
          (e.castShadow = e.receiveShadow = !0),
          this.shellSkins.track(e),
          (e.frustumCulled = !1));
      }),
        (this.root = this.bones.get(`Root`)),
        (this.mixer = new AnimationMixer(this.model)));
      let r = t.find((item) => item.name === `Idle`);
      (r && this.mixer.clipAction(r).play(), this.mixer.update(0));
      for (let item of this.bones.values())
        this.rest.set(item, {
          position: item.position.clone(),
          rotation: item.quaternion.clone(),
        });
      this.poleGrip.copy(this.bones.get(`Pole_R`).position);
      for (let item of [`Ski_L`, `Ski_R`, `Pole_L`, `Pole_R`]) {
        let get = this.bones.get(item);
        get && this.root.add(get);
      }
      (this.setOutfit(n), this.update(0, 0));
    }
    setOutfit(e) {
      let t = withBoardBoots(e);
      for (let { material, slot, original } of this.materials)
        (original && `color` in material && material.color.copy(original), paintMaterial(material, slot, t));
      (applyFace(this.model, t),
        this.shellSkins.apply(t),
        (this.helmetItem = t.helmetItem),
        applyHelmet(this.model, t, () => this.helmetItem),
        (this.pantsItem = t.pantsItem),
        applyPants(this.model, t, () => this.pantsItem),
        (this.polesItem = t.polesItem),
        applyPoles(this.model, t, () => this.polesItem),
        (this.jacketItem = t.jacketItem),
        applyJacket(this.model, t, () => this.jacketItem),
        (this.skiItem = t.skiItem),
        wear(this.model, t, () => this.skiItem),
        (this.bindingItem = t.bindingItem),
        wearValue(this.model, t, () => this.bindingItem),
        (this.bootItem = t.bootItem),
        wearOf(this.model, t, () => this.bootItem),
        (this.gloveItem = t.gloveItem),
        wearGloves(this.model, t, () => this.gloveItem),
        applyBalaclava(this.model, t),
        applyHair(this.model, t),
        (this.onBoard = ridesBoard(t)),
        this.onBoard &&
          !this.board &&
          ((this.board = buildBoard()),
          (this.board.name = `Interview snowboard`),
          this.model.add(this.board),
          this.board.quaternion.copy(BOARD_REST_QUATERNION),
          this.board.position.copy(BOARD_REST_POSITION).addScaledVector(new Vector3(0, 0, 1).applyQuaternion(BOARD_REST_QUATERNION), BOARD_REST_LIFT),
          this.board.traverse((e) => {
            e instanceof Mesh && (e.frustumCulled = !1);
          })),
        this.board && ((this.board.visible = this.onBoard), paintBoard(this.board, boardColor(t), t.boardItem)),
        this.onBoard ? this.gear.hide(this.model) : this.gear.restore());
    }
    aim(get, a, b, middle) {
      (this.from.subVectors(b, a).normalize(),
        this.to.subVectors(middle, a).normalize(),
        this.q.setFromUnitVectors(this.from, this.to).multiply(get.getWorldQuaternion(new Quaternion())),
        get.parent.getWorldQuaternion(this.parentQ).invert(),
        get.quaternion.copy(this.parentQ.multiply(this.q)),
        get.updateWorldMatrix(!1, !0));
    }
    arm(e, t) {
      let get = this.bones.get(`Arm_` + e),
        r = this.bones.get(`Elbow_` + e),
        i = this.bones.get(`Hand_` + e);
      (this.group.updateMatrixWorld(!0),
        get.getWorldPosition(this.a),
        r.getWorldPosition(this.b),
        i.getWorldPosition(this.c),
        this.target.copy(t),
        this.model.localToWorld(this.target));
      let a = this.a.distanceTo(this.b),
        o = this.b.distanceTo(this.c),
        s = this.to.subVectors(this.target, this.a).normalize().clone(),
        c = Math.min(this.a.distanceTo(this.target), (a + o) * 0.985),
        l = (a * a - o * o + c * c) / (2 * c);
      (this.bend.set(e === `L` ? -0.34 : 0.35, 1.13, -0.06),
        this.model.localToWorld(this.bend),
        this.bend.sub(this.a),
        this.bend.addScaledVector(s, -this.bend.dot(s)).normalize(),
        this.middle
          .copy(this.a)
          .addScaledVector(s, l)
          .addScaledVector(this.bend, Math.sqrt(Math.max(0, a * a - l * l))),
        this.aim(get, this.a, this.b, this.middle),
        r.getWorldPosition(this.b),
        i.getWorldPosition(this.c),
        this.aim(r, this.b, this.c, this.target));
    }
    update(e, t) {
      for (let [item, object] of this.rest) (item.position.copy(object.position), item.quaternion.copy(object.rotation));
      (this.mixer.update(e), this.model.updateWorldMatrix(!0, !0));
      let n = 0.007 * Math.sin(t * 1.1),
        r = 0.004 * Math.sin(t * 1.9);
      this.onBoard
        ? (this.arm(`L`, new Vector3(-0.36 + n, 1.1 + r, 0.14)),
          this.arm(`R`, new Vector3(0.3 + n, 0.93 + r, 0.06)),
          this.gear.hide(this.model))
        : (this.arm(`L`, new Vector3(-0.32 + n, 1.12 + r, 0.16)), this.arm(`R`, new Vector3(0.34 + n, 0.94 + r, 0.19)));
      for (let [item, t] of [`Ski_L`, `Ski_R`].entries()) {
        let i = this.bones.get(t);
        (i.position.set(-0.36 - item * 0.145 + n, 1.015 + r, 0.2 - item * 0.018),
          i.quaternion.setFromEuler(new Euler(-Math.PI / 2, 0, Math.PI + 0.025)));
      }
      (this.heldGrip.copy(this.poleGrip),
        this.bones.get(`Hand_R`).localToWorld(this.heldGrip),
        this.root.worldToLocal(this.heldGrip),
        (this.heldGrip.y -= 0.025));
      for (let [item, t] of [`Pole_L`, `Pole_R`].entries()) {
        let get = this.bones.get(t);
        (get.position.copy(this.heldGrip).add(new Vector3((item - 0.5) * 0.03, 0, 0)),
          get.quaternion.setFromEuler(new Euler(-0.17, 0, 0.31 + item * 0.09)));
      }
      (this.bones
        .get(`Head`)
        .quaternion.multiply(
          new Quaternion().setFromEuler(new Euler(0.015 * Math.sin(t * 0.73), 0.06 + 0.025 * Math.sin(t * 0.46), 0)),
        ),
        this.model.updateMatrixWorld(!0));
    }
    neutral() {
      this.board && (this.board.visible = !1);
      for (let [item, object] of this.rest) (item.position.copy(object.position), item.quaternion.copy(object.rotation));
      (this.mixer.update(0),
        this.model.updateWorldMatrix(!0, !0),
        this.arm(`L`, new Vector3(-0.3, 0.93, 0.05)),
        this.arm(`R`, new Vector3(0.3, 0.93, 0.05)),
        this.model.updateMatrixWorld(!0));
    }
    stance(bare, t) {
      if (bare.bare && bare.poles && !this.polesShown()) {
        this.stance(bare.bare, t);
        return;
      }
      if (((this.group.rotation.y = 0), this.update(0, t), !this.onBoard))
        if (
          (bare.handL && this.arm(`L`, new Vector3(...bare.handL)),
          bare.handR && this.arm(`R`, new Vector3(...bare.handR)),
          this.model.updateMatrixWorld(!0),
          bare.skis && this.place([`Ski_L`, `Ski_R`], bare.skis, SKI_REST_AXIS, Math.PI),
          bare.poles)
        )
          this.place([`Pole_L`, `Pole_R`], bare.poles, POLE_REST_AXIS, 0);
        else {
          (this.heldGrip.copy(this.poleGrip),
            this.bones.get(`Hand_R`).localToWorld(this.heldGrip),
            this.root.worldToLocal(this.heldGrip),
            (this.heldGrip.y -= 0.025));
          for (let [item, t] of [`Pole_L`, `Pole_R`].entries())
            this.bones
              .get(t)
              .position.copy(this.heldGrip)
              .add(this.a.set((item - 0.5) * 0.03, 0, 0));
        }
      let get = this.bones.get(`Head`);
      (get.quaternion.multiply(
        this.q.setFromEuler(new Euler(0.015 * Math.sin(t * 0.73), 0.06 + 0.025 * Math.sin(t * 0.46), 0)).invert(),
      ),
        this.model.updateMatrixWorld(!0));
      let transformDirection = this.a.set(1, 0, 0).transformDirection(this.model.matrixWorld),
        i = this.b.set(0, 1, 0).transformDirection(this.model.matrixWorld),
        a = get
          .getWorldQuaternion(new Quaternion())
          .premultiply(new Quaternion().setFromAxisAngle(transformDirection, bare.head[1]))
          .premultiply(new Quaternion().setFromAxisAngle(i, bare.head[0]));
      (get.quaternion.copy(get.parent.getWorldQuaternion(this.parentQ).invert().multiply(a)),
        (this.group.rotation.y = bare.yaw),
        this.group.updateMatrixWorld(!0));
    }
    headTop(e = new Vector3()) {
      return this.bones
        .get(`Head`)
        .getWorldPosition(e)
        .add(this.c.set(0, 0.2, 0));
    }
    place(e, skis, sKI_REST_AXIS, r) {
      let i = new Quaternion()
        .setFromUnitVectors(sKI_REST_AXIS, this.a.set(...skis.dir).normalize())
        .multiply(new Quaternion().setFromAxisAngle(sKI_REST_AXIS, r + (skis.roll ?? 0)));
      for (let [item, r] of e.entries()) {
        let get = this.bones.get(r);
        (get.position.set(skis.at[0] + item * skis.step[0], skis.at[1] + item * skis.step[1], skis.at[2] + item * skis.step[2]),
          get.quaternion.copy(i));
      }
    }
    polesShown() {
      let e = !1;
      return (
        this.model.traverseVisible((t) => {
          t instanceof Mesh && materialSlotOf(t) === `POLES` && (e = !0);
        }),
        e
      );
    }
    frame(e, t, n, r) {
      let i = r ? 37 : 32,
        a = r ? 3.6 : 3.35,
        o = r ? 0 : Math.tan((i * Math.PI) / 360) * a * n * 0.48;
      return (
        e.set(o, 1.53, a),
        t.set(o, r ? 1.15 : 1.38, 0),
        this.group.localToWorld(e),
        this.group.localToWorld(t),
        i
      );
    }
    dispose() {
      ((this.board &&= (disposeBoard(this.board), null)),
        removeHair(this.model),
        removeBalaclava(this.model),
        removePoles(this.model),
        removeJacket(this.model),
        remove(this.model),
        removeValue(this.model),
        removeOf(this.model),
        removeGloves(this.model),
        this.mixer.stopAllAction(),
        this.mixer.uncacheRoot(this.model),
        this.group.removeFromParent());
      for (let { material } of this.materials) material.dispose();
      this.shellSkins.dispose();
    }
  };
export {
  interviewMeshes as _,
  liftStations as a,
  headingTo as c,
  LIFT_CABLE_OFFSET as d,
  LIFT_TOWERS as f,
  refreshMatrix as g,
  towerHeading as h,
  liftTerminals as i,
  signBoard as l,
  liftCabinZs as m,
  finishGate as n,
  SHARED_MATERIALS as o,
  cableAt as p,
  interviewWall as r,
  startArch as s,
  InterviewProps as t,
  safetyNet as u,
};
