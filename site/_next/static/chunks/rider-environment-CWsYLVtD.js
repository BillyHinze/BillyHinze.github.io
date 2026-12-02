import { n as BOARD_ITEMS } from "./rider-appearance-Cs5aq3V7.js?release=40921c0adcb1";
import { St as mergeGeometries, pt as markRiderSurface } from "./rider-outfit-BI9AmbRj.js?release=40921c0adcb1";
import { ut as itemIconUrl } from "./shop-day-DKdIHqyF.js?release=40921c0adcb1";
import {
  C as PMREMGenerator,
  I as CanvasTexture,
  It as MeshStandardMaterial,
  M as BoxGeometry,
  Mt as Mesh,
  N as BufferAttribute,
  P as BufferGeometry,
  Q as Float32BufferAttribute,
  Tn as Vector3,
  U as DataTexture,
  W as DataUtils,
  X as ExtrudeGeometry,
  _n as TextureLoader,
  an as SRGBColorSpace,
  cn as Shape,
  en as RGBAFormat,
  gn as Texture,
  it as HalfFloatType,
  jt as Matrix4,
  kt as MathUtils,
  rt as Group,
  un as SkinnedMesh,
  wt as LinearSRGBColorSpace,
  xt as LinearFilter,
  z as Color,
} from "./replay-Bo7bmJ9f.js?release=40921c0adcb1";
var BOARD_EDGE = 0.007,
  boardSmoothstep = (e) => {
    let t = Math.min(1, Math.max(0, e));
    return t * t * (3 - 2 * t);
  },
  boardThickness = (e) => 0.108 + -0.032 * boardSmoothstep((e - BOARD_EDGE - 0.095) / 0.15),
  vec3 = (e, t, n) => new Vector3(e, t, n);
function gridGeometry(list, t, n) {
  let r = list.length,
    i = list[0].length,
    a = (index, n) => [
      list[index][Math.min(n + 1, i - 1)].clone().sub(list[index][Math.max(n - 1, 0)]),
      list[Math.min(index + 1, r - 1)][n].clone().sub(list[Math.max(index - 1, 0)][n]),
    ],
    o = (index, r) => {
      let [i, o] = a(index, r),
        normalize = i.cross(o).normalize();
      return normalize.dot(n(list[index][r])) < 0 ? normalize.negate() : normalize;
    },
    s = list.map((item, index) => item.map((item, r) => item.clone().addScaledVector(o(index, r), t))),
    [c, l] = a(0, 0),
    f = c.cross(l).dot(n(list[0][0])) > 0,
    p = [],
    m = [],
    h = (list, t) => {
      let n = p.length / 3;
      for (let item of list) for (let vector of item) p.push(vector.x, vector.y, vector.z);
      for (let j = 0; j < r - 1; j++)
        for (let k = 0; k < i - 1; k++) {
          let a = n + j * i + k,
            o = a + 1,
            s = a + i,
            c = s + 1;
          t === f ? m.push(a, o, s, o, c, s) : m.push(a, s, o, o, s, c);
        }
    };
  (h(s, !0), h(list, !1));
  let g = (list, t) => {
    for (let j = 0; j < list.length - 1; j++) {
      let r = p.length / 3;
      for (let item of [list[j], list[j + 1], t[j + 1], t[j]]) p.push(item.x, item.y, item.z);
      m.push(r, r + 1, r + 2, r, r + 2, r + 3);
    }
  };
  (g(list[0], s[0]),
    g(list[r - 1], s[r - 1]),
    g(
      list.map((item) => item[0]),
      s.map((item) => item[0]),
    ),
    g(
      list.map((item) => item[i - 1]),
      s.map((item) => item[i - 1]),
    ));
  let _ = new BufferGeometry();
  return (_.setAttribute(`position`, new Float32BufferAttribute(p, 3)), _.setIndex(m), _.computeVertexNormals(), _);
}
function boardCurve(item, t, n, r, i, a = 18) {
  let o = vec3(0, 0, t),
    sub = n.clone().sub(item),
    normalize = o.clone().cross(sub).normalize(),
    path = Array.from(
      {
        length: a + 1,
      },
      (t, n) => {
        let r = (Math.PI * n) / a;
        return item.clone().addScaledVector(o, Math.cos(r)).addScaledVector(sub, Math.sin(r));
      },
    );
  return {
    geometry: gridGeometry(
      [-1, 1].map((item) => path.map((t) => t.clone().addScaledVector(normalize, (item * r) / 2))),
      i,
      (t) => {
        let sub = t.clone().sub(item);
        return sub.addScaledVector(normalize, -sub.dot(normalize));
      },
    ),
    path: path,
  };
}
var BINDING_DARK = `#1d2024`,
  BINDING_MID = `#2c3036`,
  BINDING_LIGHT = `#8e949a`;
function bindingGeometry() {
  let e = [],
    shape = new Shape(),
    n = -0.15,
    r = 0.112,
    i = 0.056,
    a = 0.03;
  (shape.moveTo(n + a, -i),
    shape.lineTo(r - a, -i),
    shape.quadraticCurveTo(r, -i, r, -i + a),
    shape.lineTo(r, i - a),
    shape.quadraticCurveTo(r, i, r - a, i),
    shape.lineTo(n + a, i),
    shape.quadraticCurveTo(n, i, n, i - a),
    shape.lineTo(n, -i + a),
    shape.quadraticCurveTo(n, -i, n + a, -i));
  let extrudeGeometry = new ExtrudeGeometry(shape, {
    depth: BOARD_EDGE,
    bevelEnabled: !0,
    bevelThickness: 0.0015,
    bevelSize: 0.002,
    bevelSegments: 1,
    curveSegments: 5,
  });
  (extrudeGeometry.rotateX(Math.PI / 2).translate(0, BOARD_EDGE, 0), extrudeGeometry.deleteAttribute(`uv`), e.push([extrudeGeometry, BINDING_DARK]));
  let c = (e, t) => vec3(e, 0, t),
    l = [],
    u = 0.068,
    d = 0.06;
  for (let j = 0; j <= 4; j++) l.push(c(-0.004 + ((u + 0.004) * j) / 4, d));
  for (let j = 1; j < 16; j++) {
    let t = Math.PI / 2 - (Math.PI * j) / 16;
    l.push(c(u + d * Math.cos(t), d * Math.sin(t)));
  }
  for (let j = 0; j <= 4; j++) l.push(c(u - ((u + 0.004) * j) / 4, -d));
  let f = (item) => BOARD_EDGE + 0.032 + 0.03 * boardSmoothstep((item.x + 0.004) / (u + d + 0.004));
  e.push([
    gridGeometry([l.map((item) => vec3(item.x, 0.001, item.z)), l.map((item) => vec3(item.x, f(item), item.z))], 0.008, (e) =>
      vec3(e.x - Math.min(e.x, u), 0, e.z),
    ),
    BINDING_DARK,
  ]);
  let list = [],
    m = 0.062;
  for (let j = 0; j <= 8; j++) {
    let t = j / 8,
      n = BOARD_EDGE + 0.054 + 0.156 * t,
      r = boardThickness(n) + 0.01 - m,
      i = 1.25 - 0.42 * t * t,
      a = [];
    for (let k = 0; k <= 22; k++) {
      let o = -i + (2 * i * k) / 22,
        s = 0.052 * t ** 4 * Math.abs(o / i) ** 2.2;
      a.push(vec3(r + m * Math.cos(o), n - s, m * 1.04 * Math.sin(o)));
    }
    list.push(a);
  }
  e.push([gridGeometry(list, 0.008, (vector) => vec3(vector.x - (boardThickness(vector.y) + 0.01 - m), 0, vector.z)), BINDING_DARK]);
  for (let [item, n, r] of [
    [vec3(0.04, BOARD_EDGE + 0.036, 0), vec3(-0.058, BOARD_EDGE + 0.158, 0), 0.042],
    [vec3(-0.098, BOARD_EDGE + 0.006, 0), vec3(-0.129, BOARD_EDGE + 0.116, 0), 0.03],
  ]) {
    let i = boardCurve(item, 0.064, n, r, 0.009);
    e.push([i.geometry, BINDING_MID]);
    for (let item of [i.path[2], i.path[i.path.length - 3]]) {
      let translate = new BoxGeometry(0.018, 0.022, 0.01).translate(item.x, item.y, item.z + Math.sign(item.z) * 0.006);
      (translate.deleteAttribute(`uv`), e.push([translate, BINDING_LIGHT]));
    }
  }
  return e;
}
var BOARD_LENGTH = 1.62,
  BOARD_WAIST = 0.39,
  BOARD_WAIST_WIDTH = 0.36,
  BOARD_ROCKER = 0.09,
  BOARD_LIFT = 0.014,
  STANCE_OFFSET = 0.205,
  STANCE_ANGLE = (3 * Math.PI) / 180,
  BINDING_SIDE = 0.011,
  BINDING_BACK = 0.108,
  BOARD_HALF = BOARD_LENGTH / 2,
  EFFECTIVE_EDGE = BOARD_HALF - BOARD_WAIST / 2,
  NOSE_START = EFFECTIVE_EDGE - 0.06,
  rockerAt = (item) => {
    let t = Math.abs(item);
    if (t <= NOSE_START) return 0;
    let n = (t - NOSE_START) / (BOARD_HALF - NOSE_START);
    return BOARD_ROCKER * n * n;
  };
function boardGeometry() {
  let e = BOARD_WAIST / 2,
    t = EFFECTIVE_EDGE,
    n = (item) => {
      let r = Math.abs(item);
      return r <= t ? BOARD_WAIST_WIDTH / 2 + (e - BOARD_WAIST_WIDTH / 2) * (r / t) ** 2 : Math.sqrt(Math.max(0, e * e - (r - t) ** 2));
    },
    r = [];
  for (let j = 0; j <= 24; j++) r.push(-t + (2 * t * j) / 24);
  for (let j = 1; j <= 16; j++) {
    let i = t + e * Math.sin(((Math.PI / 2) * j) / 16);
    r.push(i, -i);
  }
  r.sort((a, b) => a - b);
  let i = [],
    a = [],
    o = [],
    s = (j, t) => j * 4 + t;
  for (let item of r) {
    let t = n(item),
      rocker = rockerAt(item);
    i.push(-t, rocker + BOARD_LIFT, item, t, rocker + BOARD_LIFT, item, -t, rocker, item, t, rocker, item);
  }
  let c = (e, t, n, r) => a.push(e, t, n, e, n, r),
    l = a.length;
  for (let j = 0; j < r.length - 1; j++)
    (c(s(j, 0), s(j + 1, 0), s(j + 1, 1), s(j, 1)), c(s(j, 2), s(j, 3), s(j + 1, 3), s(j + 1, 2)));
  o.push([l, a.length - l, 0]);
  let f = a.length;
  for (let j = 0; j < r.length - 1; j++)
    (c(s(j, 2), s(j + 1, 2), s(j + 1, 0), s(j, 0)), c(s(j, 1), s(j + 1, 1), s(j + 1, 3), s(j, 3)));
  o.push([f, a.length - f, 1]);
  let bufferGeometry = new BufferGeometry();
  (bufferGeometry.setAttribute(`position`, new Float32BufferAttribute(i, 3)), bufferGeometry.setIndex(a));
  for (let [item, t, n] of o) bufferGeometry.addGroup(item, t, n);
  let nonIndexed = bufferGeometry.toNonIndexed();
  return (nonIndexed.computeVertexNormals(), nonIndexed);
}
var withColor = (a, t) => {
  let count = a.getAttribute(`position`).count,
    float32Array = new Float32Array(count * 3);
  for (let [item, n, i] of t) for (let t = n; t < n + i; t++) item.toArray(float32Array, t * 3);
  return (a.setAttribute(`color`, new BufferAttribute(float32Array, 3)), a.clearGroups(), a);
};
function buildBoard(painted = `#d43b42`, r, i = `park-board`) {
  let a = boardGeometry(),
    s = a.groups.map((group) => [group.start, group.count, group.materialIndex ?? 0]),
    color = new Color(painted),
    colorValue = new Color(`#15181c`),
    d = [
      withColor(
        a,
        s.map(([e, t, n]) => [n === 0 ? color : colorValue, e, t]),
      ),
    ],
    matrix4 = new Matrix4(),
    matrix4Value = new Matrix4(),
    m = bindingGeometry();
  for (let [item, t] of [
    [STANCE_OFFSET, STANCE_ANGLE],
    [-STANCE_OFFSET, -STANCE_ANGLE],
  ]) {
    matrix4.makeTranslation(BINDING_SIDE, BOARD_LIFT, item).multiply(matrix4Value.makeRotationY(t));
    for (let [item, t] of m) {
      let applyMatrix4 = (item.index ? item.toNonIndexed() : item.clone()).applyMatrix4(matrix4);
      d.push(withColor(applyMatrix4, [[new Color(t), 0, applyMatrix4.getAttribute(`position`).count]]));
    }
  }
  for (let [item] of m) item.dispose();
  let h = mergeGeometries(d);
  for (let item of d) item.dispose();
  let g = markRiderSurface(
    new MeshStandardMaterial({
      vertexColors: !0,
      roughness: 0.55,
      side: 2,
    }),
  );
  r?.(g);
  let _ = new Group();
  _.name = `Snowboard`;
  let mesh = new Mesh(h, g);
  return (
    (mesh.name = `Snowboard deck`),
    (mesh.castShadow = !0),
    (mesh.receiveShadow = !0),
    (mesh.userData.deckPoints = a.getAttribute(`position`).count),
    (mesh.userData.topsheet = s.filter(([, , e]) => e === 0).map(([e, t]) => [e, t])),
    (mesh.userData.painted = painted),
    (mesh.userData.boardItem = `park-board`),
    _.add(mesh),
    paintBoard(_, painted, i),
    _
  );
}
function addBoardUv(objectByName) {
  let geometry = objectByName.geometry;
  if (geometry.hasAttribute(`uv`)) return;
  let attribute = geometry.getAttribute(`position`),
    float32Array = new Float32Array(attribute.count * 2),
    i = objectByName.userData.topsheet[0][1];
  for (let j = 0; j < attribute.count; j++) {
    let t = j < i,
      a = j % 12 < 6;
    ((float32Array[j * 2] = t ? (a ? 0.25 - (attribute.getX(j) / BOARD_WAIST) * 0.5 : 0.75 + (attribute.getX(j) / BOARD_WAIST) * 0.5) : 0.5),
      (float32Array[j * 2 + 1] = t ? 1 / 32 + ((BOARD_HALF - attribute.getZ(j)) / BOARD_LENGTH) * (31 / 32) : 1 / 64));
  }
  geometry.setAttribute(`uv`, new BufferAttribute(float32Array, 2));
}
var BOARD_PRINTS = new Map();
function boardPrint(i) {
  if (!BOARD_ITEMS.some((boardItem) => boardItem.value === i && `print` in boardItem)) return null;
  let get = BOARD_PRINTS.get(i);
  return (
    get ||
      ((get = typeof document > `u` ? new Texture() : new TextureLoader().load(itemIconUrl(`/items/boards/${i}.webp?v=3`, i))),
      (get.name = i),
      (get.flipY = !1),
      (get.colorSpace = SRGBColorSpace),
      (get.anisotropy = 4),
      BOARD_PRINTS.set(i, get)),
    get
  );
}
function paintBoard(e, painted, i = `park-board`) {
  let objectByName = e.getObjectByName(`Snowboard deck`);
  if (!objectByName || (objectByName.userData.painted === painted && objectByName.userData.boardItem === i)) return;
  let material = objectByName.material,
    a = boardPrint(i),
    color = new Color(painted);
  if ((a && addBoardUv(objectByName), material.map !== a)) {
    let e = !!material.map != !!a;
    ((material.map = a), e && (material.needsUpdate = !0));
  }
  let attribute = objectByName.geometry.getAttribute(`color`);
  for (let [item, t] of objectByName.userData.topsheet)
    for (let n = item; n < item + t; n++) a ? attribute.setXYZ(n, 1, 1, 1) : attribute.setXYZ(n, color.r, color.g, color.b);
  ((attribute.needsUpdate = !0), (objectByName.userData.painted = painted), (objectByName.userData.boardItem = i));
}
function disposeBoard(e) {
  (e.traverse((mesh) => {
    mesh instanceof Mesh && (mesh.geometry.dispose(), mesh.material.dispose());
  }),
    e.removeFromParent());
}
var _boneMatrix = new Matrix4(),
  _boneUp = new Vector3(),
  _inverseMatrix = new Matrix4(),
  BoardSoles = class {
    constructor(e, t) {
      ((this.feet = []),
        e.traverse((e) => {
          if (this.feet.length || !(e instanceof SkinnedMesh)) return;
          let n = t.map((item) => e.skeleton.bones.indexOf(item));
          if (!n.some((item) => item < 0))
            for (let item of n)
              this.feet.push({
                bone: e.skeleton.bones[item],
                inverse: e.skeleton.boneInverses[item],
              });
        }));
    }
    up(e, t) {
      if (!this.feet.length) return !1;
      t.set(0, 0, 0);
      for (let { bone, inverse } of this.feet)
        (bone.updateWorldMatrix(!0, !1), t.add(_boneUp.set(0, 1, 0).transformDirection(_boneMatrix.multiplyMatrices(bone.matrixWorld, inverse))));
      return (t.transformDirection(_inverseMatrix.copy(e.matrixWorld).invert()), !0);
    }
  },
  _footA = new Vector3(),
  _footB = new Vector3(),
  _footAxis = new Vector3(),
  _footUp = new Vector3(),
  _footSide = new Vector3(),
  _footBasis = new Matrix4();
function placeBoard(object, t, n, r, i) {
  (r.updateWorldMatrix(!0, !1),
    r.worldToLocal(t.getWorldPosition(_footA)),
    r.worldToLocal(n.getWorldPosition(_footB)),
    _footAxis.subVectors(_footA, _footB),
    !(_footAxis.lengthSq() < 1e-6) &&
      (_footAxis.normalize(),
      i?.up(r, _footUp) || _footUp.set(0, 1, 0),
      _footUp.addScaledVector(_footAxis, -_footUp.dot(_footAxis)).normalize(),
      _footSide.crossVectors(_footUp, _footAxis).normalize(),
      object.quaternion.setFromRotationMatrix(_footBasis.makeBasis(_footSide, _footUp, _footAxis)),
      object.position.addVectors(_footA, _footB).multiplyScalar(0.5).addScaledVector(_footUp, -BINDING_BACK).addScaledVector(_footSide, -BINDING_SIDE)));
}
var CARVE_TILT = (14 * Math.PI) / 180,
  SLOW_TILT_SPEED = 6,
  FAST_TILT_SPEED = 14,
  ROLL_RATE_GAIN = 0.08,
  MAX_ROLL = (9 * Math.PI) / 180,
  BOUND_PAD = 0.05,
  TAIL_START = STANCE_OFFSET + 0.07,
  TAIL_LENGTH = NOSE_START - TAIL_START,
  KICK_ANGLE = 0.4,
  KICK_HEIGHT = Math.tan(KICK_ANGLE) * (BOARD_HALF - TAIL_START - TAIL_LENGTH / 2);
function kickHeight(e) {
  let t = Math.tan(Math.min(Math.abs(e), 1.4)),
    n = Math.tan(Math.min(Math.abs(e), KICK_ANGLE));
  if (t - n < 1e-6) return TAIL_START + TAIL_LENGTH / 2;
  let r = BOARD_HALF - NOSE_START,
    i = Math.min(1, ((t - n) * r) / (2 * BOARD_ROCKER)),
    a = NOSE_START + r * i;
  return a - (n * (a - TAIL_START - TAIL_LENGTH / 2) + BOARD_ROCKER * i * i) / t;
}
var PIVOT_SCALE = 0.72,
  SPRAY_MAX = 0.3,
  LANDED_FADE_FROM = 1.2,
  LANDED_FADE_TO = 1.5,
  clampBoard = (e, t, n) => Math.min(n, Math.max(t, e)),
  dampBoard = (e, t, n, r) => t + (e - t) * Math.exp(-n * r),
  _boardSide = new Vector3(),
  BoardMotion = class e {
    constructor(e) {
      ((this.pivot = 0),
        (this.twist = 0),
        (this.bow = 0),
        (this.press = 0),
        (this.roll = NaN),
        (this.rollRate = 0),
        (this.shaped = !1),
        (this.landed = 1 / 0),
        (this.ends = []),
        (this.point = new Vector3()),
        (this.normal = new Vector3()),
        (this.axis = new Vector3()));
      let objectByName = e.getObjectByName(`Snowboard deck`);
      ((this.geometry = objectByName.geometry),
        (this.rest = Float32Array.from(this.geometry.getAttribute(`position`).array)),
        (this.restNormals = Float32Array.from(this.geometry.getAttribute(`normal`).array)),
        (this.deckPoints = objectByName.userData.deckPoints ?? this.geometry.getAttribute(`position`).count),
        this.geometry.computeBoundingSphere(),
        this.geometry.boundingSphere && (this.geometry.boundingSphere.radius += Math.max(BOUND_PAD, KICK_HEIGHT) + 0.03));
      let set = new Set(),
        r = objectByName.userData.topsheet?.[0]?.[1] ?? 0;
      for (let j = 0; j < r; j++) {
        let t = this.rest[j * 3],
          r = this.rest[j * 3 + 2],
          i = `${t.toFixed(4)} ${r.toFixed(4)}`;
        j % 12 >= 6 && Math.abs(r) > TAIL_START && !set.has(i) && (set.add(i), this.ends.push(j));
      }
    }
    static riding(e) {
      return e.phase === `skiing` && !e.airborne && !e.grind && e.crashTime <= 0 && !e.landingSettling;
    }
    turn(t, n, r = !1) {
      let i = clampBoard((FAST_TILT_SPEED - n.speed) / (FAST_TILT_SPEED - SLOW_TILT_SPEED), 0, 1) * clampBoard((n.speed - 1.5) / 3, 0, 1),
        a = e.riding(n)
          ? Math.sign(n.edge) * CARVE_TILT * Math.abs(n.edge) ** 1.5 * i * (1 - Math.min(1, Math.abs(n.skid)))
          : 0;
      return ((this.pivot = r || t <= 0 ? a : dampBoard(this.pivot, a, 6, t)), this.pivot);
    }
    aboutLeadingFoot(e) {
      ((e.x -= STANCE_OFFSET * Math.sin(this.pivot)), (e.z += STANCE_OFFSET * (1 - Math.cos(this.pivot))));
    }
    sprayLateral(e) {
      return (this.pivot / PIVOT_SCALE) * e * 0.7;
    }
    sprayAmount(e) {
      return e <= 2 ? 0 : Math.abs(this.pivot / PIVOT_SCALE) * e * 1.2;
    }
    bend(t, n, r, i = !1, a = 0) {
      ((this.landed = n.airborne ? 0 : i ? 1 / 0 : this.landed + Math.max(0, t)),
        _boardSide.set(1, 0, 0).applyQuaternion(r.quaternion));
      let roll = Math.asin(clampBoard(_boardSide.y, -1, 1)),
        riding = e.riding(n);
      ((this.rollRate =
        i || t <= 0 || !Number.isFinite(this.roll) ? 0 : dampBoard(this.rollRate, riding ? (roll - this.roll) / t : 0, 25, t)),
        (this.roll = roll));
      let c = riding ? clampBoard(this.rollRate * ROLL_RATE_GAIN, -MAX_ROLL, MAX_ROLL) * (n.switchStance ? -1 : 1) : 0,
        l = riding ? BOUND_PAD * clampBoard((Math.abs(n.edge) - 0.35) / 0.65, 0, 1) ** 2 * clampBoard((n.speed - 4) / 10, 0, 1) : 0;
      ((this.twist = i || t <= 0 ? c : dampBoard(this.twist, c, 25, t)),
        (this.bow = i || t <= 0 ? l : dampBoard(this.bow, l, 8, t)),
        (this.press = a),
        this.shape());
    }
    shape() {
      let attribute = this.geometry.getAttribute(`position`),
        array = attribute.array,
        rest = this.rest,
        r = this.geometry.getAttribute(`normal`),
        i = this.deckPoints * 3;
      if (Math.abs(this.twist) < 1e-4 && this.bow < 1e-4 && Math.abs(this.press) < 1e-4) {
        this.shaped &&=
          (array.set(rest.subarray(0, i)), r.array.set(this.restNormals.subarray(0, i)), this.upload(attribute), this.upload(r), !1);
        return;
      }
      let a = Math.sign(this.press),
        o = Math.tan(Math.min(Math.abs(this.press), KICK_ANGLE));
      for (let j = 0; j < i; j += 3) {
        let r = rest[j],
          i = rest[j + 1],
          item = rest[j + 2],
          c = Math.abs(item);
        if (c <= TAIL_START) {
          ((array[j] = r), (array[j + 1] = i));
          continue;
        }
        let l = ((c - TAIL_START) / (BOARD_HALF - TAIL_START)) ** 2,
          u = Math.sign(item) * this.twist * l,
          d = rockerAt(item) + BOARD_LIFT / 2,
          f = Math.cos(u),
          p = Math.sin(u),
          m = i - d,
          h = (c - TAIL_START) / TAIL_LENGTH,
          g = a && Math.sign(item) === a ? o * (h < 1 ? (TAIL_LENGTH * h * h) / 2 : c - TAIL_START - TAIL_LENGTH / 2) : 0;
        ((array[j] = r * f - m * p), (array[j + 1] = d + r * p + m * f + this.bow * l + g));
      }
      (this.upload(attribute), this.shadeDeck(array, r), (this.shaped = !0));
    }
    holdUp(e, t) {
      let n = 1 - MathUtils.smoothstep(this.landed, LANDED_FADE_FROM, LANDED_FADE_TO);
      if (n <= 0 || !this.ends.length) return 0;
      let r = e.getObjectByName(`Snowboard deck`) ?? e,
        array = this.geometry.getAttribute(`position`).array;
      (r.updateWorldMatrix(!0, !1), this.point.setFromMatrixPosition(r.matrixWorld));
      let a = t(this.point.x, this.point.z);
      this.normal
        .set(2 * (a - t(this.point.x + 0.5, this.point.z)), 1, 2 * (a - t(this.point.x, this.point.z + 0.5)))
        .normalize();
      let o =
        BOARD_HALF * Math.abs(this.axis.set(0, 0, 1).transformDirection(r.matrixWorld).dot(this.normal)) +
        (BOARD_WAIST / 2) * Math.abs(this.axis.set(1, 0, 0).transformDirection(r.matrixWorld).dot(this.normal)) +
        0.035;
      if ((this.point.y - a) * this.normal.y > o) return 0;
      let s = 0;
      for (let end of this.ends)
        (this.point.set(array[end * 3], array[end * 3 + 1], array[end * 3 + 2]).applyMatrix4(r.matrixWorld),
          (s = Math.max(s, t(this.point.x, this.point.z) - this.point.y)));
      return Math.min(SPRAY_MAX, s) * n;
    }
    upload(attribute) {
      (attribute.clearUpdateRanges(), attribute.addUpdateRange(0, this.deckPoints * 3), (attribute.needsUpdate = !0));
    }
    shadeDeck(e, attribute) {
      let array = attribute.array;
      for (let j = 0; j < this.deckPoints * 3; j += 9) {
        let r = e[j + 3] - e[j],
          i = e[j + 4] - e[j + 1],
          a = e[j + 5] - e[j + 2],
          o = e[j + 6] - e[j],
          s = e[j + 7] - e[j + 1],
          c = e[j + 8] - e[j + 2],
          l = i * c - a * s,
          u = a * o - r * c,
          d = r * s - i * o,
          f = Math.hypot(l, u, d) || 1;
        ((l /= f), (u /= f), (d /= f));
        for (let k = 0; k < 9; k += 3) ((array[j + k] = l), (array[j + k + 1] = u), (array[j + k + 2] = d));
      }
      this.upload(attribute);
    }
  },
  BOARD_HIDDEN_SLOTS = new Set([`SKIS`, `POLES`, `BINDINGS`]),
  BoardGear = class {
    constructor() {
      this.was = new Map();
    }
    hide(e) {
      e.traverse((e) => {
        let t =
          typeof e.userData.whiteout_slot == `string`
            ? e.userData.whiteout_slot
            : e.name.startsWith(`SLOT_`)
              ? e.name.slice(5).split(`__`)[0]
              : ``;
        BOARD_HIDDEN_SLOTS.has(t) && (this.was.has(e) || (this.was.set(e, e.visible), (e.userData[SHOWN_KEY] = e.visible)), (e.visible = !1));
      });
    }
    restore() {
      for (let [item, visible] of this.was) ((item.visible = visible), delete item.userData[SHOWN_KEY]);
      this.was.clear();
    }
  },
  SHOWN_KEY = `shownBeforeBoard`;
function restoreShown(e) {
  e.traverse((e) => {
    typeof e.userData[SHOWN_KEY] == `boolean` && ((e.visible = e.userData[SHOWN_KEY]), delete e.userData[SHOWN_KEY]);
  });
}
function boardLogoTexture(e) {
  let element = document.createElement(`canvas`);
  ((element.width = 512), (element.height = 256));
  let context = element.getContext(`2d`),
    fillStyle = context.createLinearGradient(0, 0, 0, 256);
  for (let [item, t] of [
    [0, `#426c99`],
    [0.36, `#9ebbd7`],
    [0.5, `#dde7ed`],
    [0.56, `#c9d9e7`],
    [1, `#b6ccd9`],
  ])
    fillStyle.addColorStop(item, t);
  ((context.fillStyle = fillStyle), context.fillRect(0, 0, 512, 256));
  let radialGradient = context.createRadialGradient(311, 88, 1, 311, 88, 25);
  (radialGradient.addColorStop(0, `#fff2d9`),
    radialGradient.addColorStop(0.12, `#fff2d9`),
    radialGradient.addColorStop(1, `#fff2d900`),
    (context.fillStyle = radialGradient),
    context.fillRect(280, 57, 62, 62));
  let canvasTexture = new CanvasTexture(element);
  ((canvasTexture.colorSpace = SRGBColorSpace), (canvasTexture.mapping = 303));
  let pmremGenerator = new PMREMGenerator(e),
    fromEquirectangular = pmremGenerator.fromEquirectangular(canvasTexture);
  return (canvasTexture.dispose(), pmremGenerator.dispose(), fromEquirectangular);
}
var SKY_WIDTH = 512,
  SKY_HEIGHT = 256,
  ZENITH = [0.1, 0.22, 0.55],
  HORIZON = [1.05, 1.18, 1.32],
  HAZE_TOP = [0.35, 0.42, 0.55],
  HAZE = [1.3, 1.4, 1.55],
  GROUND_TOP = [0.95, 1, 1.08],
  GROUND = [0.52, 0.56, 0.62],
  SUN_POWER = 9,
  SUN_SIZE = 0.09,
  mixRgb = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n],
  hash1 = (e) => {
    let t = Math.sin(e * 127.1) * 43758.5453;
    return t - Math.floor(t);
  },
  periodicNoise = (e, t) => {
    let n = e * t,
      r = Math.floor(n),
      i = n - r,
      a = i * i * (3 - 2 * i);
    return hash1(r % t) * (1 - a) + hash1((r + 1) % t) * a;
  },
  hazeHeight = (i) => 0.018 + 0.05 * periodicNoise(i, 7) ** 1.6 + 0.016 * periodicNoise(i, 23) + 0.005 * periodicNoise(i, 61),
  _skyPixels = null;
function skyPixels() {
  if (_skyPixels) return _skyPixels;
  let float32Array = new Float32Array(SKY_WIDTH * SKY_HEIGHT * 3);
  for (let j = 0; j < SKY_HEIGHT; j++) {
    let n = ((j + 0.5) / SKY_HEIGHT - 0.5) * Math.PI;
    for (let k = 0; k < SKY_WIDTH; k++) {
      let i = (k + 0.5) / SKY_WIDTH,
        a;
      if (n > 0) {
        a = mixRgb(HORIZON, ZENITH, Math.sin(n) ** 0.55);
        let e = hazeHeight(i);
        n < e && (a = mixRgb(HAZE_TOP, HAZE, Math.min(1, Math.max(0, (n - e * 0.55) / (e * 0.45))) * 0.85));
      } else a = mixRgb(GROUND_TOP, GROUND, Math.sin(-n) ** 0.6);
      float32Array.set(a, (j * SKY_WIDTH + k) * 3);
    }
  }
  return (_skyPixels = float32Array);
}
function directionUv(i) {
  let normalize = i.clone().normalize();
  return {
    x: (Math.atan2(normalize.z, normalize.x) / (2 * Math.PI) + 0.5) * SKY_WIDTH - 0.5,
    y: (Math.asin(MathUtils.clamp(normalize.y, -1, 1)) / Math.PI + 0.5) * SKY_HEIGHT - 0.5,
  };
}
var _skyHalf = null;
function skyHalf() {
  if (_skyHalf) return _skyHalf;
  let list = skyPixels(),
    uint16Array = new Uint16Array(SKY_WIDTH * SKY_HEIGHT * 4),
    n = (e) => DataUtils.toHalfFloat(e),
    r = n(1);
  for (let i = 0, a = 0; i < list.length; i += 3, a += 4)
    ((uint16Array[a] = n(list[i])), (uint16Array[a + 1] = n(list[i + 1])), (uint16Array[a + 2] = n(list[i + 2])), (uint16Array[a + 3] = r));
  return (_skyHalf = uint16Array);
}
function skyWithSun(e) {
  let t = skyPixels(),
    n = skyHalf().slice(),
    r = (e) => DataUtils.toHalfFloat(e),
    i = e.clone().normalize(),
    a = directionUv(i),
    o = Math.ceil(((4 * SUN_SIZE) / Math.PI) * SKY_HEIGHT),
    s = Math.asin(MathUtils.clamp(i.y, -1, 1)),
    c = Math.atan2(i.z, i.x);
  for (let e = Math.max(0, Math.floor(a.y) - o); e <= Math.min(SKY_HEIGHT - 1, Math.ceil(a.y) + o); e++) {
    let i = ((e + 0.5) / SKY_HEIGHT - 0.5) * Math.PI,
      l = Math.cos(i),
      u = Math.min(SKY_WIDTH / 2, Math.ceil(o / Math.max(0.05, l)));
    for (let o = -u; o <= u; o++) {
      let u = (((Math.round(a.x) + o) % SKY_WIDTH) + SKY_WIDTH) % SKY_WIDTH,
        d = ((u + 0.5) / SKY_WIDTH - 0.5) * 2 * Math.PI,
        f = Math.sin(i) * Math.sin(s) + l * Math.cos(s) * Math.cos(d - c),
        p = Math.acos(MathUtils.clamp(f, -1, 1)),
        m = SUN_POWER * Math.exp((-p * p) / (2 * SUN_SIZE * SUN_SIZE));
      if (m < 0.002) continue;
      let h = (e * SKY_WIDTH + u) * 3,
        g = (e * SKY_WIDTH + u) * 4;
      for (let l = 0; l < 3; l++) n[g + l] = r(t[h + l] + m);
    }
  }
  return n;
}
function skyTexture(e, t) {
  let dataTexture = new DataTexture(skyWithSun(t), SKY_WIDTH, SKY_HEIGHT, RGBAFormat, HalfFloatType);
  ((dataTexture.mapping = 303), (dataTexture.colorSpace = LinearSRGBColorSpace), (dataTexture.magFilter = dataTexture.minFilter = LinearFilter), (dataTexture.needsUpdate = !0));
  let pmremGenerator = new PMREMGenerator(e),
    a = pmremGenerator.fromEquirectangular(dataTexture);
  return (
    dataTexture.dispose(),
    pmremGenerator.dispose(),
    {
      target: a,
      texture: a.texture,
      sun: t.clone().normalize(),
      dispose: () => a.dispose(),
    }
  );
}
export { BoardSoles as a, buildBoard as c, placeBoard as d, restoreShown as f, BoardMotion as i, disposeBoard as l, boardLogoTexture as n, BoardGear as o, BINDING_BACK as r, kickHeight as s, skyTexture as t, paintBoard as u };
