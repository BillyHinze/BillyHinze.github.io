import { Ft as DeterministicMath } from "./rider-outfit-BI9AmbRj.js?release=955bb4277905";
import { Tn as Vector3, Xt as Quaternion } from "./replay-Bo7bmJ9f.js?release=955bb4277905";
var CELL_SIZE = 16;
function boxContact(applyQuaternion, r, i, a) {
  let o = (e) => {
      let addScaledVector = applyQuaternion.clone().addScaledVector(r, e);
      return addScaledVector.clone().sub(addScaledVector.clone().clamp(i.clone().negate(), i));
    },
    s = o(0),
    c = s.length();
  if (c < a || c < 1e-9) {
    if (c > 1e-9) return { t: 0, normal: s.divideScalar(c), depth: a - c };
    let o = [i.x - DeterministicMath.abs(applyQuaternion.x), i.y - DeterministicMath.abs(applyQuaternion.y), i.z - DeterministicMath.abs(applyQuaternion.z)],
      l = o.indexOf(DeterministicMath.min(...o));
    return {
      t: 0,
      normal: new Vector3().setComponent(l, DeterministicMath.sign(applyQuaternion.getComponent(l)) || -DeterministicMath.sign(r.getComponent(l)) || 1),
      depth: o[l] + a,
    };
  }
  let list = [0, 1];
  for (let j = 0; j < 3; j++) {
    let a = r.getComponent(j);
    if (!(DeterministicMath.abs(a) < 1e-10))
      for (let item of [-1, 1]) {
        let r = (item * i.getComponent(j) - applyQuaternion.getComponent(j)) / a;
        r > 0 && r < 1 && list.push(r);
      }
  }
  list.sort((a, b) => a - b);
  for (let j = 1; j < list.length; j++) {
    let s = list[j - 1],
      c = list[j],
      u = (s + c) / 2,
      d = 0,
      f = 0,
      p = -a * a;
    for (let k = 0; k < 3; k++) {
      let a = applyQuaternion.getComponent(k),
        component = r.getComponent(k),
        s = i.getComponent(k),
        c = a + component * u;
      if (DeterministicMath.abs(c) <= s) continue;
      let l = a - DeterministicMath.sign(c) * s;
      ((d += component * component), (f += 2 * l * component), (p += l * l));
    }
    if (d < 1e-12) continue;
    let m = f * f - 4 * d * p;
    if (m < 0) continue;
    let h = (-f - DeterministicMath.sqrt(m)) / (2 * d);
    if (h < s - 1e-9 || h > c + 1e-9) continue;
    let g = DeterministicMath.max(0, DeterministicMath.min(1, h)),
      _ = o(g).normalize();
    if (!(r.dot(_) >= -1e-9)) return { t: g, normal: _, depth: 0 };
  }
  return null;
}
var ParkCollisions = class {
  constructor() {
    ((this.solids = []), (this.cells = new Map()));
  }
  addBox(i, a, o, s = new Quaternion()) {
    let c = {
      id: i,
      center: a.clone(),
      half: o.clone().multiplyScalar(0.5),
      rotation: s.clone(),
      inverse: s.clone().invert(),
    };
    this.solids.push(c);
    let vector3 = new Vector3(1 / 0, 1 / 0, 1 / 0),
      negate = vector3.clone().negate();
    for (let item of [-1, 1])
      for (let n of [-1, 1])
        for (let r of [-1, 1]) {
          let i = new Vector3(item * c.half.x, n * c.half.y, r * c.half.z).applyQuaternion(s).add(a);
          (vector3.min(i), negate.max(i));
        }
    for (let t = DeterministicMath.floor(vector3.x / CELL_SIZE); t <= DeterministicMath.floor(negate.x / CELL_SIZE); t++)
      for (let n = DeterministicMath.floor(vector3.z / CELL_SIZE); n <= DeterministicMath.floor(negate.z / CELL_SIZE); n++) {
        let e = `${t}/${n}`,
          r = this.cells.get(e) ?? [];
        (r.push(c), this.cells.set(e, r));
      }
  }
  addPost(e, n, r, i, a, o) {
    this.addBox(e, new Vector3(n, r + o / 2, i), new Vector3(a * 1.7, o, a * 1.7));
  }
  candidates(t, n, i) {
    let a = new Set();
    for (let o = DeterministicMath.floor((DeterministicMath.min(t.x, n.x) - i) / CELL_SIZE); o <= DeterministicMath.floor((DeterministicMath.max(t.x, n.x) + i) / CELL_SIZE); o++)
      for (let s = DeterministicMath.floor((DeterministicMath.min(t.z, n.z) - i) / CELL_SIZE); s <= DeterministicMath.floor((DeterministicMath.max(t.z, n.z) + i) / CELL_SIZE); s++)
        for (let item of this.cells.get(`${o}/${s}`) ?? []) a.add(item);
    return a;
  }
  sweep(t, n, i, a = ``) {
    let o = null;
    for (let solid of this.candidates(t, n, i)) {
      if (a && solid.id === a) continue;
      let applyQuaternion = t.clone().sub(solid.center).applyQuaternion(solid.inverse),
        l = n.clone().sub(t).applyQuaternion(solid.inverse),
        addScalar = solid.half.clone().addScalar(i),
        d = 0,
        f = 1;
      for (let k = 0; k < 3; k++) {
        let component = applyQuaternion.getComponent(k),
          r = l.getComponent(k),
          i = addScalar.getComponent(k);
        if (DeterministicMath.abs(r) < 1e-10) {
          if (DeterministicMath.abs(component) > i) {
            f = -1;
            break;
          }
          continue;
        }
        let a = (-i - component) / r,
          o = (i - component) / r,
          s = DeterministicMath.min(a, o),
          p = DeterministicMath.max(a, o);
        if (((d = DeterministicMath.max(d, s)), (f = DeterministicMath.min(f, p)), d > f)) break;
      }
      if (d > f || d > 1 || f < 0) continue;
      let p = boxContact(applyQuaternion, l, solid.half, i);
      p &&
        (!o || p.t < o.t || (p.t === 0 && p.depth > o.depth)) &&
        (o = { ...p, normal: p.normal.applyQuaternion(solid.rotation), solid: solid });
    }
    return o;
  }
  move(n, r, i, a, o, s = ``) {
    let c = n.clone(),
      l = r.clone(),
      impact = 0,
      touched = !1,
      normal = new Vector3();
    for (let j = 0; j < 4; j++) {
      let t = null;
      for (let item of a) {
        let sweep = this.sweep(c.clone().add(item), l.clone().add(item), o, s);
        sweep && (!t || sweep.t < t.t || (sweep.t === 0 && sweep.depth > t.depth)) && (t = sweep);
      }
      if (!t) break;
      touched = !0;
      let addScaledVector = c
          .clone()
          .lerp(l, DeterministicMath.max(0, t.t - 1e-4))
          .addScaledVector(t.normal, t.depth + 0.002),
        multiplyScalar = l
          .clone()
          .sub(c)
          .multiplyScalar(1 - t.t);
      multiplyScalar.addScaledVector(t.normal, -DeterministicMath.min(0, multiplyScalar.dot(t.normal)));
      let p = -i.dot(t.normal);
      (p > impact && ((impact = p), normal.copy(t.normal)),
        i.addScaledVector(t.normal, -DeterministicMath.min(0, i.dot(t.normal))),
        (c = addScaledVector),
        (l = addScaledVector.clone().add(multiplyScalar)));
    }
    return (r.copy(l), { impact: impact, touched: touched, normal: normal });
  }
};
export { ParkCollisions as t };
