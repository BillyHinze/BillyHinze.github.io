import {
  applySignatureGrabPose as sigGrab,
  stabilizeSignaturePoles as sigPoles,
  boardGrabBase,
} from "../../../signature-grab-poses.js?release=c447658da815";
import { Dt as bounceShift, Ot as bounceLean, it as TrouserFit, mt as RiderPresence, q as fitClothing, wt as SettleSpring } from "./rider-outfit-BI9AmbRj.js?release=c447658da815";
import {
  A as Bone,
  D as AnimationMixer,
  Dt as LoopOnce,
  E as AnimationClip,
  Qt as QuaternionLinearInterpolant,
  Tn as Vector3,
  Xt as Quaternion,
  Y as Euler,
  jt as Matrix4,
  kt as MathUtils,
} from "./replay-Bo7bmJ9f.js?release=c447658da815";
import { r as BINDING_BACK, s as kickHeight } from "./rider-environment-CWsYLVtD.js?release=c447658da815";
var clampFoot = (e, t, n) => Math.max(t, Math.min(n, e)),
  LEG_LENGTH = 0.72,
  BOOT_HEIGHT = 0.24;
function footSupport(ground, binding, forward, speed, i = 0.16) {
  let a = LEG_LENGTH,
    distance = Math.hypot(forward.x, forward.z),
    s = Math.max(0.1, a * distance),
    c = forward.y / Math.max(0.15, distance),
    height = ground(binding.x, binding.z),
    u = ground(binding.x + forward.x * a, binding.z + forward.z * a),
    d = ground(binding.x - forward.x * a, binding.z - forward.z * a),
    noseSupported = height + c * s - u < 0.22,
    tailSupported = height - c * s - d < 0.22,
    m = noseSupported && tailSupported ? (u - d) / (2 * s) : noseSupported ? (u - height) / s : tailSupported ? (height - d) / s : c,
    pitch = clampFoot(Math.atan(m) - Math.atan(c), -i, i),
    g = noseSupported && tailSupported ? (u + d - 2 * height) / (s * s * Math.hypot(1, m) ** 3) : 0,
    _ = clampFoot(1 + (speed * speed * g) / 9.81, 0.35, 3),
    ee = LEG_LENGTH - BOOT_HEIGHT,
    x = (e, t, noseSupported) => (noseSupported ? clampFoot(Math.atan((e - height - m * t) / Math.hypot(1, m) / ee) + (_ - 1) * 0.009, -0.065, 0.18) : 0);
  return {
    height: height,
    pitch: pitch,
    noseFlex: x(u, s, noseSupported),
    tailFlex: x(d, -s, tailSupported),
    load: _,
    noseSupported: noseSupported,
    tailSupported: tailSupported,
  };
}
var FOOT_PROBE_SPREAD = 0.055,
  FOOT_PROBE_REACH = 0.15,
  TWIN_TIP_SHARE = 0.57,
  TWIN_TIP_SLOPE = TWIN_TIP_SHARE / Math.sqrt(1 - TWIN_TIP_SHARE * TWIN_TIP_SHARE);
function railTopProfile(build, width, n) {
  let r = Math.abs(n);
  if (r > width / 2 + 1e-6) return NaN;
  if (build === `box`) return Math.max(0, r - (width / 2 - 0.01)) * 1.2;
  let i = build === `twin` ? width / 4 : width / 2,
    a = build === `twin` ? Math.abs(r - width / 4) : r,
    o = TWIN_TIP_SHARE * i;
  return a <= o ? i - Math.sqrt(i * i - a * a) : i - Math.sqrt(i * i - o * o) + (a - o) * TWIN_TIP_SLOPE;
}
function railContactX(vector, t) {
  return vector.build === `twin`
    ? vector.width / 4 + ((t ? 1 : -1) * TWIN_TIP_SHARE * vector.width) / 4
    : t
      ? NaN
      : vector.build === `box`
        ? vector.width / 2 - 0.01
        : (TWIN_TIP_SHARE * vector.width) / 2;
}
function railDrop(vector, skiAt, skiAlong, skiAcross) {
  let cos = vector.cos,
    a = -vector.sin,
    o = vector.width / 2,
    s = skiAlong.x * cos + skiAlong.z * a,
    c = 1 / 0;
  for (let item of [-FOOT_PROBE_SPREAD, 0, FOOT_PROBE_SPREAD]) {
    let u = skiAt.x + skiAcross.x * item - vector.x,
      d = skiAt.y + skiAcross.y * item,
      f = skiAt.z + skiAcross.z * item - vector.z,
      p = u * cos + f * a,
      m = -FOOT_PROBE_REACH,
      h = FOOT_PROBE_REACH;
    if (Math.abs(s) > 1e-4) {
      let e = (-o - p) / s,
        t = (o - p) / s;
      ((m = Math.max(m, Math.min(e, t))), (h = Math.min(h, Math.max(e, t))));
    } else if (Math.abs(p) > o) continue;
    if (m > h) continue;
    let g = (t) => {
      let r = u + skiAlong.x * t,
        o = f + skiAlong.z * t,
        s = railTopProfile(vector.build, vector.width, r * cos + o * a);
      return Number.isNaN(s) ? 1 / 0 : d + skiAlong.y * t - (vector.y + vector.grade * (r * vector.sin + o * vector.cos) - s);
    };
    for (let k = 0; k <= 8; k++) c = Math.min(c, g(m + ((h - m) * k) / 8));
    if (Math.abs(s) > 1e-4)
      for (let k = 0; k < 4; k++) {
        let n = (railContactX(vector, k >> 1) * (k & 1 ? -1 : 1) - p) / s;
        n > m && n < h && (c = Math.min(c, g(n)));
      }
  }
  return c < 1 / 0 ? c : skiAt.y - (vector.y + vector.grade * ((skiAt.x - vector.x) * vector.sin + (skiAt.z - vector.z) * vector.cos));
}
var SKI_SURFACE_GAP = 0.003,
  FOOT_REACH_TOLERANCE = 0.004,
  MIN_LEG_BEND = 0.17,
  MAX_LEG_BEND = 0.95,
  PELVIS_TURN_RATE = 0.5,
  PELVIS_MAX_SHIFT = 0.14,
  PELVIS_TORSO_BACK = 0.65,
  LOAD_SINK_GAIN = 0.018,
  LOAD_SINK_MAX = 0.035,
  LOAD_SINK_MIN = 0.006,
  SINK_SPRING = 20,
  SINK_REACH = 0.006,
  BINDING_SHARE = 0.15,
  BINDING_TILT_SHIFT = 0.05,
  BINDING_HEIGHT = 0.103,
  STANCE_HALF_WIDTH = 0.26,
  FootContact = class {
    constructor(root) {
      ((this.legs = []),
        (this.hip = new Vector3()),
        (this.knee = new Vector3()),
        (this.foot = new Vector3()),
        (this.target = new Vector3()),
        (this.middle = new Vector3()),
        (this.axis = new Vector3()),
        (this.bend = new Vector3()),
        (this.from = new Vector3()),
        (this.to = new Vector3()),
        (this.rotation = new Quaternion()),
        (this.parent = new Quaternion()),
        (this.alignment = new Quaternion()),
        (this.footRotation = new Quaternion()),
        (this.left = new Vector3()),
        (this.right = new Vector3()),
        (this.forward = new Vector3()),
        (this.up = new Vector3()),
        (this.across = new Vector3()),
        (this.binding = new Vector3()),
        (this.pelvis = new Vector3()),
        (this.savedRotations = new Map()),
        (this.savedHips = new Vector3()),
        (this.hipsMoved = !1),
        (this.airborneBoots = []),
        (this.airborneFrame = new Quaternion()),
        (this.barBoots = []),
        (this.pressJoints = new Map()),
        (this.pressHips = new Vector3()),
        (this.releaseTorso = new Quaternion()),
        (this.lastContactWasPress = !1),
        (this.bootTurns = [new Quaternion(), new Quaternion()]),
        (this.poles = [new Vector3(), new Vector3()]),
        (this.polesSet = !1),
        (this.hinges = [new Vector3(), new Vector3()]),
        (this.thighs = [0, 0]),
        (this.hipGoals = [new Vector3(), new Vector3()]),
        (this.pelvisRotation = new Quaternion()),
        (this.pelvisShift = new Vector3()),
        (this.pelvisTorsoBack = PELVIS_TORSO_BACK),
        (this.turnWorld = new Quaternion()),
        (this.spin = new Quaternion()),
        (this.twist = new Quaternion()),
        (this.shin = new Vector3()),
        (this.bootRotations = [new Quaternion(), new Quaternion()]),
        (this.rootRotation = new Quaternion()),
        (this.skiAt = new Vector3()),
        (this.skiAlong = new Vector3()),
        (this.skiAcross = new Vector3()),
        (this.drops = [0, 0]),
        (this.railDrop = 0),
        (this.sunk = 0),
        (this.sinking = 0),
        (this.towShift = new Vector3()),
        (this.root = root),
        (this.hips = root.getObjectByName(`Hips`)),
        (this.torso = root.getObjectByName(`Torso`)));
      for (let item of [`L`, `R`]) {
        let hip = root.getObjectByName(`Leg_${item}`),
          knee = root.getObjectByName(`Knee_${item}`),
          i = root.getObjectByName(`Foot_${item}`);
        hip &&
          knee &&
          i &&
          this.legs.push({
            hip: hip,
            knee: knee,
            foot: i,
            ski: root.getObjectByName(`Ski_${item}`),
            nose: root.getObjectByName(`SkiNose_${item}`),
            tail: root.getObjectByName(`SkiTail_${item}`),
            target: new Vector3(),
          });
      }
      this.hips && this.pressJoints.set(this.hips, new Quaternion());
      for (let leg of this.legs)
        for (let item of [leg.hip, leg.knee, leg.foot, leg.nose, leg.tail]) item && this.pressJoints.set(item, new Quaternion());
    }
    restore() {
      for (let [savedRotation, t] of this.savedRotations) savedRotation.quaternion.copy(t);
      (this.savedRotations.clear(),
        this.hipsMoved && this.hips && this.hips.position.copy(this.savedHips),
        (this.hipsMoved = !1));
    }
    reset() {
      ((this.airborneBoots.length = 0), (this.lastContactWasPress = !1), (this.sunk = this.sinking = 0));
    }
    sinkUnderLoad(sunk, t) {
      if (!(t > 0)) return ((this.sinking = 0), (this.sunk = sunk));
      let n = this.sunk - sunk,
        r = (this.sinking + SINK_SPRING * n) * t,
        i = Math.exp(-SINK_SPRING * t);
      return ((this.sunk = sunk + (n + r) * i), (this.sinking = (this.sinking - SINK_SPRING * r) * i), this.sunk);
    }
    save(e) {
      e && !this.savedRotations.has(e) && this.savedRotations.set(e, e.quaternion.clone());
    }
    bendSkis(e, t) {
      if (!(Math.abs(e) < 1e-4 && Math.abs(t) < 1e-4)) {
        (this.root.updateWorldMatrix(!0, !1), this.across.set(1, 0, 0).transformDirection(this.root.matrixWorld));
        for (let leg of this.legs)
          for (let [item, i] of [
            [leg.nose, -e],
            [leg.tail, t],
          ])
            !item ||
              Math.abs(i) < 1e-4 ||
              (this.save(item),
              item.getWorldQuaternion(this.rotation),
              this.alignment.setFromAxisAngle(this.across, i),
              this.rotation.premultiply(this.alignment),
              this.setWorldRotation(item, this.rotation));
      }
    }
    setDown(vector, t, n, r) {
      let i = 0;
      for (let [a, item] of this.legs.entries())
        (this.root.worldToLocal(item.foot.getWorldPosition(this.target)),
          (this.target.y += (0.14 - this.target.y) * t),
          (this.target.x += (item.foot.name.endsWith(`L`) ? -1 : 1) * n),
          this.root.localToWorld(this.target),
          item.target.copy(this.target),
          (this.drops[a] = 0),
          item.ski &&
            (item.ski.getWorldPosition(this.skiAt).add(this.target).sub(item.foot.getWorldPosition(this.foot)),
            item.ski.getWorldQuaternion(this.rotation),
            this.skiAlong.set(0, 0, 1).applyQuaternion(this.rotation),
            this.skiAcross.set(1, 0, 0).applyQuaternion(this.rotation),
            (this.drops[a] = MathUtils.clamp(railDrop(vector, this.skiAt, this.skiAlong, this.skiAcross) - SKI_SURFACE_GAP, -0.06, 0.16) * r)),
          (item.target.y -= this.drops[a]),
          (i += this.drops[a]));
      this.railDrop = this.legs.length ? i / this.legs.length : 0;
    }
    stiffBoots(e, t = !1, n) {
      if (!this.hips || this.legs.length !== 2) return !1;
      (this.root.getWorldQuaternion(this.rootRotation),
        this.pelvisRotation.identity(),
        this.pelvisShift.set(0, 0, 0),
        this.spin.copy(this.bootTurns[0]).slerp(this.bootTurns[1], 0.5));
      let r = n
          ? MathUtils.clamp(2 * Math.atan2(this.spin.x * (this.spin.w < 0 ? -1 : 1), Math.abs(this.spin.w)), -1.4, 1.4)
          : 0,
        i = n ? MathUtils.smoothstep(n.pitch ?? 0, 0.6, 1.25) : 0,
        a = n && n.end < 0 ? 0.7 * n.shift * (1 - i * 0.35) : 0,
        o = Math.max(a, 0.6 * i),
        s = !1,
        c = 0;
      for (let [item, i] of this.legs.entries()) {
        if (
          (i.hip.getWorldPosition(this.hip), i.knee.getWorldPosition(this.knee), i.foot.getWorldPosition(this.foot), t)
        ) {
          let t = (i.support?.pitch ?? 0) * e;
          (this.turnWorld.setFromAxisAngle(this.across, -t), (c = Math.max(c, Math.abs(t))));
        } else
          this.turnWorld
            .copy(this.rootRotation)
            .multiply(this.bootTurns[item])
            .multiply(this.spin.copy(this.rootRotation).invert());
        (1 - Math.abs(this.turnWorld.w) > 1e-8 && (s = !0),
          this.shin.subVectors(this.knee, this.foot),
          this.axis.subVectors(this.hip, this.knee));
        let a = n && e < 1 ? this.airborneBoots[item] : void 0;
        if (a) {
          (i.foot.getWorldQuaternion(this.rotation), this.spin.copy(this.rotation).invert().multiply(this.turnWorld));
          let t = this.shin.length(),
            n = this.axis.length();
          (this.shin
            .applyQuaternion(this.spin)
            .lerp(a.shin, 1 - e)
            .normalize()
            .multiplyScalar(t)
            .applyQuaternion(this.rotation),
            this.axis
              .applyQuaternion(this.spin)
              .lerp(a.thigh, 1 - e)
              .normalize()
              .multiplyScalar(n)
              .applyQuaternion(this.rotation));
        } else (this.shin.applyQuaternion(this.turnWorld), this.axis.applyQuaternion(this.turnWorld));
        (this.hinges[item].crossVectors(this.shin, this.axis),
          this.hinges[item].lengthSq() < 1e-10 && this.hinges[item].set(-1, 0, 0).applyQuaternion(this.rootRotation),
          this.hinges[item].normalize(),
          this.poles[item].copy(this.shin).add(i.target),
          (this.thighs[item] = this.hip.distanceTo(this.knee)),
          n && this.hipGoals[item].copy(this.poles[item]).add(this.axis),
          i.foot.getWorldQuaternion(this.bootRotations[item]),
          t && this.bootRotations[item].premultiply(this.turnWorld));
      }
      if (!s) return !1;
      this.polesSet = !0;
      let l = n ? 1 : t ? MathUtils.smoothstep(c, 0, 0.08) : e;
      (this.legs[0].hip.getWorldPosition(this.left),
        this.legs[1].hip.getWorldPosition(this.right),
        this.pelvis.addVectors(this.left, this.right).multiplyScalar(0.5),
        this.turnWorld.identity(),
        n &&
          (this.turnWorld.setFromUnitVectors(
            this.axis.subVectors(this.right, this.left).normalize(),
            this.bend.subVectors(this.hipGoals[1], this.hipGoals[0]).normalize(),
          ),
          this.left.copy(this.hipGoals[0]),
          this.right.copy(this.hipGoals[1])));
      for (let j = 0; j < 3; j++) {
        for (let k = 0; k < 2; k++) {
          let normalize = this.from.subVectors(this.poles[k], this.legs[k].target).normalize(),
            i = this.to.subVectors(k ? this.right : this.left, this.poles[k]).normalize(),
            a = Math.atan2(this.middle.crossVectors(normalize, i).dot(this.hinges[k]), normalize.dot(i)),
            s = MathUtils.clamp(a, MIN_LEG_BEND + o, n ? 0.26 + o : MAX_LEG_BEND),
            c = n ? MathUtils.lerp(a, s, e) : s;
          (c !== a && i.applyAxisAngle(this.hinges[k], c - a),
            this.hipGoals[k].copy(this.poles[k]).addScaledVector(i, this.thighs[k]));
        }
        (this.middle.addVectors(this.left, this.right).multiplyScalar(0.5),
          this.spin.setFromUnitVectors(
            this.axis.subVectors(this.right, this.left).normalize(),
            this.bend.subVectors(this.hipGoals[1], this.hipGoals[0]).normalize(),
          ),
          this.turnWorld.premultiply(this.spin),
          this.target.addVectors(this.hipGoals[0], this.hipGoals[1]).multiplyScalar(0.5));
        for (let item of [this.left, this.right]) item.sub(this.middle).applyQuaternion(this.spin).add(this.target);
      }
      let u = 2 * Math.acos(Math.min(1, Math.abs(this.turnWorld.w)));
      return (
        this.turnWorld.copy(
          this.spin.identity().slerp(this.turnWorld, (n ? 1 : Math.min(1, PELVIS_TURN_RATE / Math.max(u, 1e-9))) * l),
        ),
        n &&
          (this.across.subVectors(this.right, this.left).normalize(),
          this.alignment.setFromAxisAngle(this.across, r * l),
          this.turnWorld.premultiply(this.alignment)),
        (this.pelvisTorsoBack = n ? 1 : PELVIS_TORSO_BACK),
        this.shin
          .addVectors(this.left, this.right)
          .multiplyScalar(0.5)
          .sub(this.pelvis)
          .clampLength(0, n ? 1.1 : t ? 0.75 : PELVIS_MAX_SHIFT)
          .multiplyScalar(l),
        this.spin.copy(this.rootRotation).invert(),
        this.pelvisRotation.copy(this.spin).multiply(this.turnWorld).multiply(this.rootRotation),
        this.pelvisShift.copy(this.shin).applyQuaternion(this.spin),
        this.turnPelvis(this.turnWorld, this.shin),
        t && this.towShift.copy(this.pelvisShift),
        !0
      );
    }
    turnPelvis(turnWorld, shin) {
      let hips = this.hips;
      if (!(!hips || this.legs.length !== 2)) {
        (this.legs[0].hip.getWorldPosition(this.left),
          this.legs[1].hip.getWorldPosition(this.right),
          this.pelvis.addVectors(this.left, this.right).multiplyScalar(0.5),
          this.save(hips),
          this.torso && this.save(this.torso),
          (this.hipsMoved ||= (this.savedHips.copy(hips.position), !0)),
          hips.getWorldPosition(this.hip).sub(this.pelvis).applyQuaternion(turnWorld).add(this.pelvis).add(shin),
          hips.getWorldQuaternion(this.rotation).premultiply(turnWorld),
          this.setWorldRotation(hips, this.rotation),
          hips.parent.worldToLocal(this.hip),
          hips.position.copy(this.hip),
          hips.updateWorldMatrix(!1, !0),
          this.twist.copy(turnWorld).invert());
        for (let leg of this.legs)
          (this.save(leg.hip),
            leg.hip.getWorldQuaternion(this.rotation).premultiply(this.twist),
            this.setWorldRotation(leg.hip, this.rotation));
        (this.torso &&
          (this.twist.identity().slerp(this.spin.copy(turnWorld).invert(), this.pelvisTorsoBack),
          this.torso.getWorldQuaternion(this.rotation).premultiply(this.twist),
          this.setWorldRotation(this.torso, this.rotation)),
          this.root.updateWorldMatrix(!0, !0));
      }
    }
    reachTargets(fOOT_REACH_TOLERANCE) {
      let t = 0;
      for (let leg of this.legs) {
        (leg.hip.getWorldPosition(this.hip), leg.knee.getWorldPosition(this.knee), leg.foot.getWorldPosition(this.foot));
        let r = this.hip.distanceTo(this.knee) + this.knee.distanceTo(this.foot),
          i = this.hip.distanceTo(leg.target),
          a = Math.max(0.3, this.axis.subVectors(this.hip, leg.target).normalize().dot(this.up));
        t = Math.max(t, (i - r * (1 - fOOT_REACH_TOLERANCE)) / a);
      }
      t > 0 &&
        this.hips &&
        ((this.hipsMoved ||= (this.savedHips.copy(this.hips.position), !0)),
        this.hips.getWorldPosition(this.pelvis).addScaledVector(this.up, -Math.min(t, 0.12)),
        this.hips.parent.worldToLocal(this.pelvis),
        this.hips.position.copy(this.pelvis),
        this.root.updateWorldMatrix(!0, !0));
    }
    setWorldRotation(e, rotation) {
      (e.parent.getWorldQuaternion(this.parent).invert(),
        e.quaternion.copy(this.parent.multiply(rotation)).normalize(),
        e.updateWorldMatrix(!1, !0));
    }
    aim(hip, t, knee, middle) {
      (this.from.subVectors(knee, t).normalize(),
        this.to.subVectors(middle, t).normalize(),
        this.alignment.setFromUnitVectors(this.from, this.to),
        hip.getWorldQuaternion(this.rotation),
        this.rotation.premultiply(this.alignment),
        this.setWorldRotation(hip, this.rotation));
    }
    releasePress(e, t) {
      if (this.hips) {
        (this.torso && (this.save(this.torso), this.torso.getWorldQuaternion(this.releaseTorso)),
          (this.hipsMoved ||= (this.savedHips.copy(this.hips.position), !0)),
          this.hips.position.lerp(this.pressHips, e));
        for (let [pressJoint, n] of this.pressJoints) (this.save(pressJoint), pressJoint.quaternion.slerp(n, e));
        if (
          (this.root.updateWorldMatrix(!0, !0), this.torso && this.setWorldRotation(this.torso, this.releaseTorso), t)
        )
          for (let [item, t] of this.legs.entries()) {
            let object = this.airborneBoots[item];
            object &&
              (this.root.worldToLocal(t.foot.getWorldPosition(object.position)),
              t.foot.getWorldQuaternion(this.rotation),
              this.root.getWorldQuaternion(this.rootRotation).invert(),
              object.rotation.copy(this.rootRotation).multiply(this.rotation),
              this.rotation.invert(),
              t.foot.getWorldPosition(this.foot),
              t.knee.getWorldPosition(this.knee),
              t.hip.getWorldPosition(this.hip),
              object.shin.subVectors(this.knee, this.foot).applyQuaternion(this.rotation),
              object.thigh.subVectors(this.hip, this.knee).applyQuaternion(this.rotation));
          }
      }
    }
    sink(e) {
      !this.hips ||
        e <= 0 ||
        ((this.hipsMoved ||= (this.savedHips.copy(this.hips.position), !0)), (this.hips.position.y -= e));
    }
    edgeOver(foot, t) {
      let n = foot.name.endsWith(`L`) ? -1 : 1;
      (this.root.worldToLocal(this.binding.copy(this.target)), this.root.worldToLocal(this.middle.copy(this.hip)));
      let r =
        Math.atan2(Math.max(0, n * (this.binding.x - this.middle.x)), Math.max(0.2, this.middle.y - this.binding.y)) *
        (1 - BINDING_SHARE) *
        MathUtils.clamp(t, 0, 1);
      ((this.binding.x -= n * (BINDING_TILT_SHIFT * (1 - Math.cos(r)) + BINDING_HEIGHT * Math.sin(r))),
        (this.binding.y += BINDING_TILT_SHIFT * Math.sin(r) + BINDING_HEIGHT * (Math.cos(r) - 1)),
        this.root.localToWorld(this.target.copy(this.binding)),
        this.forward.set(0, 0, 1).transformDirection(this.root.matrixWorld),
        this.alignment.setFromAxisAngle(this.forward, n * r),
        this.footRotation.premultiply(this.alignment));
    }
    update(n = 0, r = 0, i, a = 0, o = 0, s = 1 / 0, c = 0, vector, u = 0, p = 1, m = 0, g, _ = 0, v = 0, y = 0) {
      this.towShift.set(0, 0, 0);
      let b = !n && !!g;
      (b || vector) && (this.lastContactWasPress = b);
      let x = !b && !vector && this.lastContactWasPress && m > 0.001;
      (!n && r > 0.001 && (!b || (g.settle ?? 1) >= 1) && (this.airborneBoots.length = 0),
        this.root.updateWorldMatrix(!0, !0));
      let S = b ? 0 : x ? 1 : 1 - MathUtils.smoothstep(r, 0, 0.25),
        C = !!vector && !n,
        w = !x && !C && !b && m > 0.001 && this.barBoots.length === this.legs.length;
      C && this.setDown(vector, S, a, p);
      let T = c + (C || n || i ? this.railDrop * u : 0);
      if (
        (Math.abs(T) > 1e-4 &&
          this.hips &&
          (this.savedHips.copy(this.hips.position),
          (this.hipsMoved = !0),
          this.up.set(0, 1, 0).transformDirection(this.root.matrixWorld),
          this.hips.getWorldPosition(this.pelvis).addScaledVector(this.up, -T),
          this.hips.parent.worldToLocal(this.pelvis),
          this.hips.position.copy(this.pelvis),
          this.root.updateWorldMatrix(!0, !0)),
        C && (this.up.set(0, 1, 0).transformDirection(this.root.matrixWorld), this.reachTargets(FOOT_REACH_TOLERANCE)),
        (this.polesSet = !1),
        b)
      ) {
        let e = Math.max(0, Math.min(1.4, g.pitch ?? 0) - 0.1),
          n = g.end * Math.max(bounceLean(g.shift, g.compression) * 0.82, e);
        (this.root.getWorldQuaternion(this.rootRotation), this.across.set(1, 0, 0).applyQuaternion(this.rootRotation));
        for (let [item, t] of this.legs.entries()) {
          for (let item of [t.hip, t.knee, t.foot]) this.save(item);
          t.foot.getWorldPosition(t.target);
          let r = (item ? -0.035 : 0.045) * g.shift;
          (this.turnWorld.setFromAxisAngle(this.across, n + g.end * r),
            t.hip.getWorldPosition(this.hip),
            this.shin.subVectors(this.hip, t.target),
            this.target.copy(this.shin).applyAxisAngle(this.across, n),
            t.target.add(this.target.sub(this.shin.applyQuaternion(this.turnWorld))),
            t.foot.getWorldQuaternion(this.footRotation),
            this.rotation.copy(this.footRotation).premultiply(this.turnWorld));
          let i = this.airborneBoots[item],
            a = g.settle ?? 1;
          if (i && a < 1) {
            (this.root.localToWorld(this.binding.copy(i.position)), t.target.lerp(this.binding, 1 - a));
            let e =
              2 *
              (Math.atan2(this.rootRotation.y, this.rootRotation.w) -
                Math.atan2(this.airborneFrame.y, this.airborneFrame.w));
            (this.alignment
              .setFromAxisAngle(this.axis.set(0, 1, 0), e)
              .multiply(this.airborneFrame)
              .multiply(i.rotation),
              this.rotation.slerp(this.alignment, 1 - a));
          }
          (this.setWorldRotation(t.foot, this.rotation),
            this.bootTurns[item]
              .copy(this.rootRotation)
              .invert()
              .multiply(this.rotation)
              .multiply(this.footRotation.invert())
              .multiply(this.rootRotation));
        }
        this.stiffBoots(g.settle ?? 1, !1, g);
      }
      C &&
        this.stiffBoots(p) &&
        (this.up.set(0, 1, 0).transformDirection(this.root.matrixWorld), this.reachTargets(FOOT_REACH_TOLERANCE));
      let E = n || w ? 0 : MathUtils.clamp(i?.weight ?? 0, 0, 1) * S,
        D = !!i?.upright && E > 0;
      if (i && !n && !w && S > 0) {
        (this.forward.set(0, 0, 1).transformDirection(this.root.matrixWorld),
          this.up.set(0, 1, 0).transformDirection(this.root.matrixWorld),
          this.across.set(1, 0, 0).transformDirection(this.root.matrixWorld));
        let e = 0;
        for (let leg of this.legs) {
          (this.root.worldToLocal(leg.foot.getWorldPosition(leg.target)),
            (leg.target.y += (0.14 - leg.target.y) * S),
            (leg.target.x += (leg.foot.name.endsWith(`L`) ? -1 : 1) * a),
            this.root.localToWorld(leg.target),
            this.binding.copy(leg.target).addScaledVector(this.up, -0.103),
            (leg.support = footSupport(i.ground, this.binding, this.forward, i.speed, i.upright ? Math.PI / 3 : void 0)),
            (leg.target.y += MathUtils.clamp(leg.support.height + 0.008 - this.binding.y, -0.18, 0.18) * E),
            i.upright && (leg.target.y += 0.103 * (1 / Math.cos(leg.support.pitch) - 1) * E),
            (e += leg.support.load));
          for (let item of [leg.hip, leg.knee, leg.foot, leg.nose, leg.tail]) this.save(item);
        }
        if (this.hips && this.legs.length) {
          let t = 0;
          if (_ > 0)
            for (let leg of this.legs)
              t += this.axis.subVectors(leg.foot.getWorldPosition(this.foot), leg.target).dot(this.up) / this.legs.length;
          let n = t > 0 ? Math.min(t, 0.12) * _ : 0,
            sinkUnderLoad = this.sinkUnderLoad(MathUtils.clamp((e / this.legs.length - 1) * LOAD_SINK_GAIN, -LOAD_SINK_MIN, LOAD_SINK_MAX) * E, v);
          ((this.hipsMoved ||= (this.savedHips.copy(this.hips.position), !0)),
            this.hips.getWorldPosition(this.pelvis).addScaledVector(this.up, -(n + sinkUnderLoad)),
            this.hips.parent.worldToLocal(this.pelvis),
            this.hips.position.copy(this.pelvis),
            this.root.updateWorldMatrix(!0, !0),
            this.reachTargets(Math.max(SINK_REACH * _, 0.02 * o)));
        }
        D && this.stiffBoots(E, !0);
      } else this.sunk = this.sinking = 0;
      let O = 0,
        k = !0;
      if (
        (w &&
          1 - Math.abs(this.pelvisRotation.w) + this.pelvisShift.lengthSq() > 1e-8 &&
          (this.root.getWorldQuaternion(this.rootRotation),
          this.turnWorld
            .identity()
            .slerp(this.pelvisRotation, m)
            .premultiply(this.rootRotation)
            .multiply(this.spin.copy(this.rootRotation).invert()),
          this.turnPelvis(
            this.turnWorld,
            this.shin.copy(this.pelvisShift).applyQuaternion(this.rootRotation).multiplyScalar(m),
          )),
        n > 0)
      ) {
        if (this.legs.length !== 2) return;
        (this.root.worldToLocal(this.legs[0].foot.getWorldPosition(this.left)),
          this.root.worldToLocal(this.legs[1].foot.getWorldPosition(this.right)),
          this.root.getWorldQuaternion(this.airborneFrame),
          this.rootRotation.copy(this.airborneFrame).invert());
        for (let [item, t] of this.legs.entries()) {
          let object = (this.airborneBoots[item] ??= { position: new Vector3(), rotation: new Quaternion(), shin: new Vector3(), thigh: new Vector3() });
          (object.position.copy(item ? this.right : this.left),
            t.foot.getWorldQuaternion(this.rotation).invert(),
            t.foot.getWorldPosition(this.foot),
            t.knee.getWorldPosition(this.knee),
            t.hip.getWorldPosition(this.hip),
            object.shin.subVectors(this.knee, this.foot).applyQuaternion(this.rotation),
            object.thigh.subVectors(this.hip, this.knee).applyQuaternion(this.rotation),
            t.foot.getWorldQuaternion(object.rotation).premultiply(this.rootRotation));
        }
        if (((k = this.right.distanceTo(this.left) < n), !w && !k && !y)) {
          x && this.releasePress(m, !0);
          return;
        }
        O = (this.left.x + this.right.x) / 2;
      }
      for (let [item, i] of this.legs.entries()) {
        (i.hip.getWorldPosition(this.hip),
          i.knee.getWorldPosition(this.knee),
          i.foot.getWorldPosition(this.foot),
          i.foot.getWorldQuaternion(this.footRotation));
        let o = this.hip.distanceTo(this.knee),
          c = this.knee.distanceTo(this.foot);
        if ((this.root.worldToLocal(this.target.copy(this.foot)), w)) {
          let object = this.barBoots[item];
          (this.target.lerp(object.position, m),
            this.root.getWorldQuaternion(this.rootRotation),
            this.rotation.copy(this.rootRotation).multiply(object.rotation),
            this.footRotation.slerp(this.rotation, m));
        } else if (n > 0) {
          if ((k && (this.target.x = O + ((i.foot.name.endsWith(`L`) ? -1 : 1) * n) / 2), y > 0)) {
            let e = (i.foot.name.endsWith(`L`) ? -1 : 1) * STANCE_HALF_WIDTH * Math.min(1, y),
              t = Math.cos(e),
              n = Math.sin(e);
            this.root.worldToLocal(this.middle.copy(this.hip));
            let r = this.target.x - this.middle.x,
              a = this.target.y - this.middle.y;
            ((this.target.x = this.middle.x + r * t - a * n), (this.target.y = this.middle.y + r * n + a * t));
          }
        } else this.target.y += (0.14 - this.target.y) * S;
        (n || (this.target.x += (i.foot.name.endsWith(`L`) ? -1 : 1) * a),
          this.root.localToWorld(this.target),
          (C || D || b) && (this.target.copy(i.target), this.polesSet && this.footRotation.copy(this.bootRotations[item])),
          E && i.support
            ? (this.target.copy(i.target),
              this.alignment.setFromAxisAngle(this.across, -i.support.pitch * E),
              (!D || !this.polesSet) && this.footRotation.premultiply(this.alignment),
              y > 0 && !D && !b && this.edgeOver(i.foot, y * E))
            : n > 0 &&
              y > 0 &&
              !w &&
              (this.forward.set(0, 0, 1).transformDirection(this.root.matrixWorld),
              this.alignment.setFromAxisAngle(
                this.forward,
                (i.foot.name.endsWith(`L`) ? -1 : 1) * STANCE_HALF_WIDTH * Math.min(1, y) * (1 - BINDING_SHARE),
              ),
              this.footRotation.premultiply(this.alignment)));
        let object = this.airborneBoots[item];
        if (!n && r < 0.001 && object) {
          this.root.worldToLocal(this.binding.copy(this.target));
          let e = object.position.distanceTo(this.binding);
          (object.position.lerp(this.binding, e > s ? s / e : 1),
            this.root.localToWorld(this.target.copy(object.position)),
            this.root.getWorldQuaternion(this.rootRotation),
            this.rotation.copy(this.rootRotation).invert().multiply(this.footRotation),
            object.rotation.rotateTowards(this.rotation, (10 / 6) * s),
            this.footRotation.copy(this.rootRotation).multiply(object.rotation),
            e < 1e-4 && object.rotation.angleTo(this.rotation) < 1e-4 && (this.airborneBoots[item] = void 0));
        }
        this.axis.subVectors(this.target, this.hip);
        let u = MathUtils.clamp(this.axis.length(), Math.abs(o - c) + 1e-5, o + c - 1e-5);
        (this.axis.normalize(), this.target.copy(this.hip).addScaledVector(this.axis, u));
        let _ = !1;
        if (y > 0 && !C && !D && !b && !w) {
          (this.root.worldToLocal(this.middle.copy(this.hip)),
            this.root.worldToLocal(this.bend.copy(this.foot)),
            this.root.worldToLocal(this.binding.copy(this.target)));
          let e = (binding) => Math.atan2(binding.x - this.middle.x, this.middle.y - binding.y),
            t =
              n > 0
                ? (i.foot.name.endsWith(`L`) ? -1 : 1) * STANCE_HALF_WIDTH * Math.min(1, y)
                : (e(this.binding) - e(this.bend)) * Math.min(1, y),
            r = Math.cos(t),
            a = Math.sin(t);
          this.root.worldToLocal(this.shin.copy(this.knee));
          let o = this.shin.x - this.middle.x,
            s = this.shin.y - this.middle.y;
          ((this.shin.x = this.middle.x + o * r - s * a),
            (this.shin.y = this.middle.y + o * a + s * r),
            this.root.localToWorld(this.shin),
            (_ = !0));
        }
        let v = C ? p : 1,
          ee =
            (C || D || b) && this.polesSet
              ? v < 1
                ? this.shin.copy(this.knee).lerp(this.poles[item], v)
                : this.poles[item]
              : w
                ? this.shin.copy(this.knee).lerp(this.root.localToWorld(this.middle.copy(this.barBoots[item].knee)), m)
                : _
                  ? this.shin
                  : this.knee;
        (this.bend.subVectors(ee, this.hip).addScaledVector(this.axis, -this.bend.dot(this.axis)),
          this.bend.lengthSq() < 1e-8 &&
            (this.bend.set(0, 0, 1).transformDirection(this.root.matrixWorld),
            this.bend.addScaledVector(this.axis, -this.bend.dot(this.axis))));
        let x = (o * o - c * c + u * u) / (2 * u);
        (this.middle
          .copy(this.hip)
          .addScaledVector(this.axis, x)
          .addScaledVector(this.bend.normalize(), Math.sqrt(Math.max(0, o * o - x * x))),
          this.aim(i.hip, this.hip, this.knee, this.middle),
          i.knee.getWorldPosition(this.knee),
          i.foot.getWorldPosition(this.foot),
          this.aim(i.knee, this.knee, this.foot, this.target),
          b &&
            (this.axis.subVectors(this.target, this.knee).normalize(),
            this.turnWorld.setFromAxisAngle(this.axis, (item ? 1 : -1) * 0.035 * g.shift),
            i.knee.getWorldQuaternion(this.rotation).premultiply(this.turnWorld),
            this.setWorldRotation(i.knee, this.rotation),
            this.footRotation.premultiply(this.turnWorld)),
          this.setWorldRotation(i.foot, this.footRotation));
        let T =
          C || b
            ? (this.barBoots[item] ??= { position: new Vector3(), rotation: new Quaternion(), knee: new Vector3() })
            : w
              ? this.airborneBoots[item]
              : void 0;
        if (
          (T &&
            (this.root.worldToLocal(i.foot.getWorldPosition(T.position)),
            this.root.getWorldQuaternion(this.rootRotation).invert(),
            T.rotation.copy(this.rootRotation).multiply(this.footRotation),
            (C || b) && this.root.worldToLocal(i.knee.getWorldPosition(this.barBoots[item].knee))),
          g && (b || w))
        ) {
          let t = g.end > 0 ? i.nose : i.tail;
          t &&
            (this.save(t),
            t.getWorldQuaternion(this.rotation),
            this.across.set(1, 0, 0).transformDirection(this.root.matrixWorld),
            this.alignment.setFromAxisAngle(this.across, -g.end * bounceShift(g.compression) * (b ? 1 : m)),
            this.rotation.premultiply(this.alignment),
            this.setWorldRotation(t, this.rotation));
        }
        if (E && i.support)
          for (let [item, t] of [
            [i.nose, -i.support.noseFlex],
            [i.tail, i.support.tailFlex],
          ])
            item &&
              (item.getWorldQuaternion(this.rotation),
              this.alignment.setFromAxisAngle(this.across, t * E),
              this.rotation.premultiply(this.alignment),
              this.setWorldRotation(item, this.rotation));
      }
      if (b && this.hips) {
        this.pressHips.copy(this.hips.position);
        for (let [pressJoint, t] of this.pressJoints) t.copy(pressJoint.quaternion);
      } else x && this.releasePress(m, n > 0);
    }
  },
  clampSecondary = (e, t, n) => Math.max(t, Math.min(n, e)),
  Spring = class {
    constructor(frequency, damping) {
      ((this.value = 0), (this.velocity = 0), (this.frequency = frequency), (this.damping = damping));
    }
    step(dt, t) {
      let frequency = this.frequency,
        r = frequency * this.damping,
        i = frequency * Math.sqrt(1 - this.damping ** 2),
        a = this.value - dt,
        o = (this.velocity + r * a) / i,
        s = Math.cos(i * t),
        c = Math.sin(i * t),
        l = Math.exp(-r * t);
      ((this.value = dt + l * (a * s + o * c)), (this.velocity = l * ((o * i - r * a) * s - (a * i + r * o) * c)));
    }
    clear() {
      this.value = this.velocity = 0;
    }
  },
  SecondaryMotion = class {
    constructor() {
      ((this.gaze = new Spring(25, 0.92)),
        (this.shoulders = new Spring(14, 0.88)),
        (this.arms = new Spring(10, 0.86)),
        (this.poles = new Spring(8.5, 0.84)),
        (this.flip = new Spring(15, 0.9)),
        (this.roll = new Spring(13, 0.9)),
        (this.chestHit = new Spring(18, 0.82)),
        (this.headHit = new Spring(14, 0.86)),
        (this.armHit = new Spring(11, 0.84)),
        (this.poleHit = new Spring(9, 0.8)));
    }
    land(e) {
      let t = clampSecondary((e - 3) / 24, 0, 1);
      this.chestHit.velocity = clampSecondary(this.chestHit.velocity + t * 6, 0, 7);
    }
    clearImpact() {
      for (let item of [this.chestHit, this.headHit, this.armHit, this.poleHit]) item.clear();
    }
    reset() {
      for (let item of [this.gaze, this.shoulders, this.arms, this.poles, this.flip, this.roll]) item.clear();
      this.clearImpact();
    }
    update(e, t, n, r) {
      let i = clampSecondary(e, 0, 0.1),
        a = Math.max(1, Math.ceil(i * 240)),
        o = i / a;
      for (let j = 0; j < a; j++)
        (this.gaze.step(clampSecondary(t, -1, 1), o),
          this.shoulders.step(this.gaze.value, o),
          this.arms.step(this.shoulders.value, o),
          this.poles.step(this.arms.value, o),
          this.flip.step(clampSecondary(n, -1, 1), o),
          this.roll.step(clampSecondary(r, -1, 1), o),
          this.chestHit.step(0, o),
          this.headHit.step(this.chestHit.value * 1.35, o),
          this.armHit.step(this.chestHit.value, o),
          this.poleHit.step(this.armHit.value, o));
    }
  },
  GRAB_SOCKET = [-0.02, 0.055, 0.64],
  NO_GRAB = { mute: 0, tail: 0, japan: 0 },
  GrabContact = class {
    constructor(root) {
      ((this.socket = new Vector3()),
        (this.chains = []),
        (this.saved = new Map()),
        (this.start = new Vector3()),
        (this.elbow = new Vector3()),
        (this.hand = new Vector3()),
        (this.target = new Vector3()),
        (this.axis = new Vector3()),
        (this.bend = new Vector3()),
        (this.middle = new Vector3()),
        (this.from = new Vector3()),
        (this.to = new Vector3()),
        (this.previous = new Vector3()),
        (this.q = new Quaternion()),
        (this.delta = new Quaternion()),
        (this.parent = new Quaternion()),
        (this.wrist = new Quaternion()),
        (this.held = new Quaternion()),
        (this.root = root));
      for (let side of [`L`, `R`]) {
        let arm = root.getObjectByName(`Arm_${side}`),
          elbow = root.getObjectByName(`Elbow_${side}`),
          i = root.getObjectByName(`Hand_${side}`),
          a = side === `L` ? `R` : `L`;
        arm &&
          elbow &&
          i &&
          this.chains.push({
            arm: arm,
            elbow: elbow,
            hand: i,
            side: side,
            previous: new Vector3(),
            valid: !1,
            ski: root.getObjectByName(`Ski_${a}`),
            tailSki: root.getObjectByName(`Ski_${side}`),
            way: side === `L` ? 1 : -1,
            onTail: new Quaternion(),
            onAcross: new Quaternion(),
          });
      }
    }
    restore() {
      for (let [item, t] of this.saved) item.quaternion.copy(t);
      this.saved.clear();
    }
    hold() {
      this.root.updateWorldMatrix(!0, !0);
      for (let chain of this.chains)
        !chain.ski ||
          !chain.tailSki ||
          (chain.hand.getWorldQuaternion(this.q),
          chain.tailSki.getWorldQuaternion(chain.onTail).invert().multiply(this.q),
          chain.ski.getWorldQuaternion(chain.onAcross).invert().multiply(this.q));
    }
    reset() {
      for (let chain of this.chains) chain.valid = !1;
    }
    rotate(hand, t) {
      (hand.parent.getWorldQuaternion(this.parent).invert(),
        hand.quaternion.copy(this.parent.multiply(t)).normalize(),
        hand.updateWorldMatrix(!1, !0));
    }
    aim(arm, start, elbow, middle) {
      (this.from.subVectors(elbow, start).normalize(),
        this.to.subVectors(middle, start).normalize(),
        this.delta.setFromUnitVectors(this.from, this.to),
        arm.getWorldQuaternion(this.q).premultiply(this.delta),
        this.rotate(arm, this.q));
    }
    update(e, t = NO_GRAB, n, r = 4.2) {
      this.root.updateWorldMatrix(!0, !0);
      for (let i of this.chains) {
        if (!i.ski || !i.tailSki) continue;
        let { mute, tail, japan } = i.side === `L` ? e : t,
          c = mute + japan + tail,
          l = MathUtils.clamp((c - 0.25) / 0.7, 0, 1),
          u = l * l * (3 - 2 * l);
        (i.arm.getWorldPosition(this.start),
          i.elbow.getWorldPosition(this.elbow),
          i.hand.getWorldPosition(this.hand),
          i.hand.getWorldQuaternion(this.wrist),
          this.target.copy(this.hand));
        let d = mute + japan;
        if (
          (u &&
            (this.target.set(0, 0, 0),
            d > 0 &&
              (this.socket.set(
                (i.way * (mute * GRAB_SOCKET[0] - japan * 0.054)) / d,
                (mute * GRAB_SOCKET[1] + japan * 0.04) / d,
                (mute * GRAB_SOCKET[2] - japan * 0.21) / d,
              ),
              i.ski.localToWorld(this.socket),
              this.target.addScaledVector(this.socket, d / c)),
            tail > 0 &&
              (this.socket.set(i.way * -0.146, 0.07, -0.87),
              i.tailSki.localToWorld(this.socket),
              this.target.addScaledVector(this.socket, tail / c)),
            this.target.lerpVectors(this.hand, this.target, u)),
          i.valid)
        ) {
          (this.previous.copy(i.previous), this.root.localToWorld(this.previous));
          let e = this.previous.distanceTo(this.target),
            t = r * Math.max(0, Math.min(n, 0.1));
          e > t && this.target.lerpVectors(this.previous, this.target, t / e);
        }
        let f = this.start.distanceTo(this.elbow),
          p = this.elbow.distanceTo(this.hand);
        this.axis.subVectors(this.target, this.start);
        let m = MathUtils.clamp(this.axis.length(), Math.abs(f - p) + 0.001, (f + p) * 0.985);
        (this.axis.normalize(),
          this.target.copy(this.start).addScaledVector(this.axis, m),
          this.bend.subVectors(this.elbow, this.start),
          this.bend.addScaledVector(this.axis, -this.bend.dot(this.axis)),
          this.bend.lengthSq() < 1e-8 &&
            (this.bend.set(i.side === `L` ? -1 : 1, 0, 0).transformDirection(this.root.matrixWorld),
            this.bend.addScaledVector(this.axis, -this.bend.dot(this.axis))));
        let g = (f * f - p * p + m * m) / (2 * m);
        this.middle
          .copy(this.start)
          .addScaledVector(this.axis, g)
          .addScaledVector(this.bend.normalize(), Math.sqrt(Math.max(0, f * f - g * g)));
        for (let item of [i.arm, i.elbow, i.hand]) this.saved.set(item, item.quaternion.clone());
        (this.aim(i.arm, this.start, this.elbow, this.middle),
          i.elbow.getWorldPosition(this.elbow),
          i.hand.getWorldPosition(this.hand),
          this.aim(i.elbow, this.elbow, this.hand, this.target),
          u &&
            (i.tailSki.getWorldQuaternion(this.held).multiply(i.onTail),
            d > 0 && (i.ski.getWorldQuaternion(this.q).multiply(i.onAcross), this.held.slerp(this.q, d / c)),
            this.wrist.slerp(this.held, u)),
          this.rotate(i.hand, this.wrist),
          i.hand.getWorldPosition(i.previous),
          this.root.worldToLocal(i.previous),
          (i.valid = !0));
      }
    }
  },
  MIRRORED_CLIPS = [
    `MuteGrab`,
    `SpinGrabLeft`,
    `SpinGrabRight`,
    `CorkGrabLeft`,
    `CorkGrabRight`,
    `FrontFlipGrab`,
    `BackFlipGrab`,
    `TailGrab`,
    `JapanGrab`,
  ],
  mirrorBoneName = (e) => e.replace(/_(L|R)$/, (e, t) => (t === `L` ? `_R` : `_L`));
function mirrorClip(item, t = `${item.name}Mirror`) {
  let n = item.tracks.map((track) => {
    let t = track.name.indexOf(`.`),
      n = track.name.slice(0, t),
      r = track.name.slice(t + 1),
      i = Float32Array.from(track.values);
    if (r === `quaternion`) for (let j = 0; j < i.length; j += 4) ((i[j + 1] = -i[j + 1]), (i[j + 2] = -i[j + 2]));
    else if (r === `position`) for (let j = 0; j < i.length; j += 3) i[j] = -i[j];
    let constructor = track.constructor;
    return new constructor(`${mirrorBoneName(n)}.${r}`, track.times, i, track.getInterpolation());
  });
  return new AnimationClip(t, item.duration, n);
}
var MIRROR_CACHE = new WeakMap();
function withMirrors(e) {
  let set = new Set(e.map((item) => item.name)),
    n = [];
  for (let item of e) {
    if (!MIRRORED_CLIPS.includes(item.name) || set.has(`${item.name}Mirror`)) continue;
    let get = MIRROR_CACHE.get(item);
    (get || ((get = mirrorClip(item)), MIRROR_CACHE.set(item, get)), n.push(get));
  }
  return n.length ? [...e, ...n] : e;
}
function clipKind(item) {
  return item.includes(`Grab`)
    ? {
        kind: item.startsWith(`TailGrab`) ? `tail` : item.startsWith(`JapanGrab`) ? `japan` : `mute`,
        left: item.endsWith(`Mirror`) && !item.startsWith(`Board`),
      }
    : null;
}
var clampRail = (e, t, n) => Math.max(t, Math.min(n, e)),
  rangeStepRail = (e, t, i) => {
    let r = clampRail((i - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r);
  },
  wrapRail = (previous) => Math.atan2(Math.sin(previous), Math.cos(previous)),
  RailLook = class {
    constructor() {
      ((this.yaw = 0), (this.previous = null), (this.speed = 0), (this.side = -1));
    }
    update(dt, t, previous) {
      if (dt <= 0) return this.yaw;
      let r = 0;
      if (t) {
        let t = wrapRail(previous),
          i = Math.abs(t),
          a = this.previous === null ? 0 : Math.abs(wrapRail(previous - this.previous)) / dt;
        ((this.previous = previous),
          (this.speed += (a - this.speed) * (1 - Math.exp(-12 * dt))),
          i > 0.12 && i < 2.3 && (this.side = -Math.sign(t)));
        let o = i > 2.3 ? this.side * Math.min(i, 1.8) : clampRail(-t, -1.8, 1.8),
          s = clampRail(-t, -1.8, 1.8) * (1 - rangeStepRail(1.7, 2.65, i)),
          c = rangeStepRail(0.55, 1.5, this.speed);
        r = o * (1 - c) + s * c;
      } else ((this.previous = null), (this.speed = 0));
      return ((this.yaw += (r - this.yaw) * (1 - Math.exp(-11 * dt))), this.yaw);
    }
    reset() {
      ((this.yaw = 0), (this.previous = null), (this.speed = 0), (this.side = -1));
    }
  },
  saturate = (e) => Math.max(0, Math.min(1, e)),
  rangeStep = (e, t, age) => {
    let r = saturate((age - e) / (t - e));
    return r * r * (3 - 2 * r);
  },
  Afterbang = class {
    constructor(e) {
      ((this.weight = 0),
        (this.arms = 0),
        (this.armSwing = 0),
        (this.spineFlex = 0),
        (this.age = 1 / 0),
        (this.pending = !1),
        (this.hardness = 0),
        (this.strength = 0),
        (this.clock = 0),
        (this.lag = 0),
        (this.swingStrength = 0),
        (this.tracks = new Map()),
        (this.soft = new Quaternion()),
        (this.hard = new Quaternion()));
      for (let item of [`Land`, `LandHard`, `LandSwitch`, `LandHardSwitch`]) {
        let map = new Map();
        for (let r of e.find((e) => e.name === item)?.tracks ?? [])
          /^(Torso|Spine)\.quaternion$/.test(r.name) && map.set(r.name.split(`.`)[0], new QuaternionLinearInterpolant(r.times, r.values, 4));
        this.tracks.set(item, map);
      }
    }
    reset() {
      ((this.age = 1 / 0), (this.pending = !1), (this.weight = this.arms = this.armSwing = this.spineFlex = 0));
    }
    land(age) {
      ((this.pending = !0),
        (this.age = 1 / 0),
        (this.weight = this.arms = this.armSwing = this.spineFlex = 0),
        (this.hardness = rangeStep(6, 20, age)),
        (this.strength = Math.max(0.55, Math.min(1, 0.45 + age / 38))));
    }
    update(dt, t, n, r = 0) {
      if (!n) {
        this.reset();
        return;
      }
      if (!t) {
        ((this.weight = this.arms = this.armSwing = this.spineFlex = 0), (this.age = 1 / 0));
        return;
      }
      if (
        (this.pending &&
          ((this.pending = !1),
          (this.age = 0),
          (this.swingStrength = (0.18 + 0.72 * this.hardness) * (0.3 + 0.7 * rangeStep(0, 28, Math.abs(r))))),
        !Number.isFinite(this.age))
      )
        return;
      this.age += Math.max(0, dt);
      let i = 1.55 + 0.65 * this.hardness;
      if (this.age >= i) {
        this.reset();
        return;
      }
      let a = 1 - rangeStep(i - 0.7, i, this.age);
      ((this.weight = this.strength * rangeStep(0.12, 0.28, this.age) * (1 - rangeStep(0.85, 1.45, this.age))),
        (this.lag = rangeStep(0.14, 0.34, this.age) * (1 - rangeStep(0.8, 1.3, this.age))),
        (this.spineFlex =
          this.strength * (0.06 + 0.05 * this.hardness) * rangeStep(0.1, 0.28, this.age) * (1 - rangeStep(0.4, 1.15, this.age))),
        (this.arms = this.strength * rangeStep(0.04, 0.22, this.age) * a));
      let o = Math.max(0, this.age - 0.13) / 0.38;
      ((this.armSwing =
        this.age >= 1.65 ? 0 : this.swingStrength * o ** 2 * Math.exp(2 - 2 * o) * (1 - rangeStep(1.15, 1.65, this.age))),
        (this.clock = Math.min(this.age, 0.14) + Math.max(0, this.age - 0.14) * (1 - 0.34 * this.hardness)));
    }
    pose(item, switchStance) {
      let n = switchStance ? `Switch` : ``,
        r = this.tracks.get(`Land${n}`)?.get(item),
        i = this.tracks.get(`LandHard${n}`)?.get(item);
      if (!r || !i) return null;
      let a = (item === `Spine` ? 0.055 + 0.045 * this.hardness : 0.025 + 0.025 * this.hardness) * this.lag,
        o = Math.max(0, this.clock - a);
      return (
        this.soft.fromArray(r.evaluate(o)).normalize(),
        this.hard.fromArray(i.evaluate(o)).normalize(),
        this.soft.slerp(this.hard, this.hardness)
      );
    }
  },
  clampPole = (e, t, n) => Math.max(t, Math.min(n, e)),
  _poleTurn = new Quaternion(),
  PoleGrip = class {
    constructor(root) {
      ((this.hands = []),
        (this.direction = new Vector3()),
        (this.from = new Vector3()),
        (this.point = new Vector3()),
        (this.x = new Vector3()),
        (this.y = new Vector3()),
        (this.rootInverse = new Matrix4()),
        (this.parent = new Quaternion()),
        (this.frame = new Quaternion()),
        (this.turn = new Quaternion()),
        (this.saved = new Map()),
        (this.applied = !1),
        (this.root = root));
      for (let [item, sign] of [
        [`L`, -1],
        [`R`, 1],
      ]) {
        let pole = root.getObjectByName(`Pole_${item}`),
          i = root.getObjectByName(`Hand_${item}`);
        pole &&
          i &&
          pole.parent === i &&
          (this.hands.push({ pole: pole, hand: i, sign: sign, angle: 0.2, ready: !1 }),
          this.saved.set(pole, pole.quaternion.clone()));
      }
    }
    restore() {
      if (this.applied) for (let [item, t] of this.saved) item.quaternion.copy(t);
      this.applied = !1;
    }
    reset() {
      for (let hand of this.hands) hand.ready = !1;
    }
    update(e, t, n, r, i = 0) {
      ((n = clampPole(n, 0, 1)),
        (r = clampPole(r, 0, 1)),
        (i = clampPole(i, 0, 1)),
        (e = Math.max(0, Math.min(e, 0.1))),
        (this.applied = !0),
        t &&
          (this.root.getWorldQuaternion(this.frame).invert(), this.rootInverse.copy(this.root.matrixWorld).invert()));
      for (let a of this.hands) {
        let { pole, hand, sign } = a;
        (this.saved.get(pole).copy(pole.quaternion), this.from.set(0, -1, 0).applyQuaternion(pole.quaternion).normalize());
        let l = clampPole(Math.atan2(this.from.y, Math.max(0.1, sign * this.from.x)), -0.35, 0.55),
          angle = MathUtils.lerp(0.2 + r * 0.12, l, n);
        if (t) {
          (hand.getWorldQuaternion(this.parent).premultiply(this.frame),
            this.x.set(sign, 0, 0).applyQuaternion(this.parent),
            this.y.set(0, 1, 0).applyQuaternion(this.parent),
            this.point.copy(pole.position).applyMatrix4(hand.matrixWorld).applyMatrix4(this.rootInverse));
          let e = (MathUtils.lerp(0.025, 0.015, n) - this.point.y) / 0.901,
            t = this.x.y,
            r = this.y.y;
          if (t * Math.cos(angle) + r * Math.sin(angle) < e) {
            let n = 1 / 0,
              i = angle,
              a = Math.hypot(t, r),
              o = Math.atan2(r, t),
              s = Math.acos(clampPole(e / Math.max(a, 1e-8), -1, 1));
            for (let t = -1; t <= 1; t++) {
              let r = Math.max(-0.35, o - s + t * Math.PI * 2),
                c = Math.min(0.85, o + s + t * Math.PI * 2);
              if (r > c || e > a) continue;
              let l = clampPole(angle, r, c),
                d = Math.abs(l - angle);
              d < n && ((n = d), (i = l));
            }
            angle = i;
          }
        }
        (a.ready ? (a.angle += clampPole(angle - a.angle, -1.8 * e, 1.8 * e)) : ((a.angle = angle), (a.ready = !0)),
          this.direction.set(sign * Math.cos(a.angle), Math.sin(a.angle), 0),
          this.turn.setFromUnitVectors(this.from, this.direction),
          i > 0 && this.turn.slerp(_poleTurn, i),
          pole.quaternion.premultiply(this.turn).normalize());
      }
    }
  },
  UP_AXIS = new Vector3(0, 1, 0),
  clampSymmetric = (e, t) => Math.max(-t, Math.min(t, e)),
  LandingMotion = class {
    constructor() {
      ((this.rotation = new Vector3()),
        (this.velocity = new Vector3()),
        (this.sample = new Vector3()),
        (this.previous = new Quaternion()),
        (this.orientation = new Quaternion()),
        (this.delta = new Quaternion()),
        (this.stance = new Quaternion()),
        (this.sampleTime = -1),
        (this.pending = !1),
        (this.age = 1 / 0));
    }
    reset() {
      (this.rotation.set(0, 0, 0),
        this.velocity.set(0, 0, 0),
        (this.sampleTime = -1),
        (this.pending = !1),
        (this.age = 1 / 0));
    }
    land() {
      this.pending = !0;
    }
    update(dt, t, n, sampleTime, i, a, o) {
      if ((this.orientation.copy(n).multiply(this.stance.setFromAxisAngle(UP_AXIS, i ? Math.PI : 0)), t)) {
        let e = sampleTime - this.sampleTime;
        if (this.sampleTime >= 0 && e > 1e-5 && e <= 0.12) {
          (this.delta.copy(this.previous).invert().premultiply(this.orientation).normalize(),
            this.delta.w < 0 && this.delta.set(-this.delta.x, -this.delta.y, -this.delta.z, -this.delta.w));
          let distance = Math.hypot(this.delta.x, this.delta.y, this.delta.z);
          (this.sample.set(this.delta.x, this.delta.y, this.delta.z),
            distance > 1e-7
              ? this.sample.multiplyScalar((2 * Math.atan2(distance, this.delta.w)) / (distance * e))
              : this.sample.set(0, 0, 0),
            this.sample.clampLength(0, 12),
            this.velocity.lerp(this.sample, 1 - Math.exp(-32 * e)));
        } else (e < 0 || e > 0.12) && this.velocity.set(0, 0, 0);
        (this.previous.copy(this.orientation), (this.sampleTime = sampleTime));
      } else
        this.pending &&
          ((this.pending = !1),
          (this.age = 0),
          this.sample.set(0, 1, 0).applyQuaternion(this.orientation),
          this.sample.set(this.sample.z, 0, -this.sample.x),
          this.orientation.invert(),
          this.sample.lengthSq() > 1e-6
            ? this.sample
                .applyQuaternion(this.orientation)
                .normalize()
                .multiplyScalar(Math.abs(o) * 1.1)
            : this.sample.set(o * 1.1, 0, 0),
          this.rotation.copy(this.velocity).applyQuaternion(this.orientation),
          (this.rotation.x = clampSymmetric(this.rotation.x * 0.65 + this.sample.x, 5)),
          (this.rotation.y = clampSymmetric(this.rotation.y + a * 1.8, 9)),
          (this.rotation.z = clampSymmetric(this.rotation.z * 0.8 + this.sample.z - a * 1.2, 6)),
          this.velocity.set(0, 0, 0),
          (this.sampleTime = -1));
      !t && Number.isFinite(this.age) && (this.age += dt);
    }
    response(e) {
      if (this.age > 1.8) return 0;
      let t = e === `chest` ? 0 : e === `head` ? 0.025 : e === `arms` ? 0.045 : 0.065,
        n = e === `chest` ? 9 : e === `head` ? 8 : e === `arms` ? 7 : 6.5,
        r = Math.max(0, this.age - t);
      return r * Math.exp(-n * r);
    }
  },
  AirFlip = class {
    constructor() {
      ((this.previous = new Quaternion()),
        (this.delta = new Quaternion()),
        (this.hasPrevious = !1),
        (this.command = 0),
        (this.direction = 1));
    }
    reset() {
      ((this.hasPrevious = !1), (this.command = 0), (this.direction = 1));
    }
    update(e, t, n, r) {
      if (!e) return (this.reset(), this.direction);
      let i = Math.abs(n) > 0.08 ? Math.sign(n) : 0;
      if (!i) this.command = 0;
      else if (i !== this.command)
        if (
          (this.delta.copy(this.previous).invert().multiply(t).normalize(),
          this.delta.w < 0 && this.delta.set(-this.delta.x, -this.delta.y, -this.delta.z, -this.delta.w),
          this.hasPrevious && Math.abs(this.delta.x) > 2e-5)
        )
          ((this.direction = Math.sign(this.delta.x) * (r ? -1 : 1)), (this.command = i));
        else {
          let e = 1 - 2 * (t.y ** 2 + t.z ** 2);
          this.direction = i * (e < 0 ? -1 : 1) * (r ? -1 : 1);
        }
      return (this.previous.copy(t), (this.hasPrevious = !0), this.direction);
    }
  },
  clampCarve = (e, t, n) => Math.max(t, Math.min(n, e)),
  carveSmoothstep = (e) => {
    let t = clampCarve(e, 0, 1);
    return t * t * (3 - 2 * t);
  };
function carveLookAmount(edge, speed) {
  return clampCarve(Math.abs(edge) * clampCarve(speed / 10, 0.3, 1), 0, 1);
}
var CarveCommitment = class {
    constructor() {
      ((this.value = 0), (this.side = 0), (this.turned = 0), (this.neutral = 0), (this.heading = null));
    }
    reset() {
      ((this.value = 0), (this.side = 0), (this.turned = 0), (this.neutral = 0), (this.heading = null));
    }
    update(dt, t, n, heading) {
      let i = this.heading === null ? 0 : Math.atan2(Math.sin(heading - this.heading), Math.cos(heading - this.heading));
      this.heading = heading;
      let a = n && Math.abs(t) > 0.2 ? Math.sign(t) : 0;
      a
        ? (a === this.side
            ? (this.turned += Math.max(0, i * a))
            : ((this.turned = this.side ? carveSmoothstep((this.turned - 0.52) / 0.35) * 0.87 : 0), (this.side = a)),
          (this.neutral = 0))
        : ((this.neutral += dt), this.neutral > 0.25 && ((this.side = 0), (this.turned = 0)));
      let o = this.side ? (a ? carveSmoothstep((this.turned - 0.17) / 0.7) : this.value) : 0;
      return ((this.value += (o - this.value) * (1 - Math.exp(-14 * dt))), this.value);
    }
  },
  ShoulderTurn = class {
    constructor() {
      ((this.side = 0), (this.turned = 0), (this.edged = !1), (this.neutral = 0), (this.heading = null));
    }
    update(dt, t, n, heading) {
      let i = this.heading === null ? 0 : Math.atan2(Math.sin(heading - this.heading), Math.cos(heading - this.heading));
      this.heading = heading;
      let a = n && Math.abs(t) > 0.2 ? Math.sign(t) : 0;
      return (
        (this.edged = a !== 0),
        a
          ? (a === this.side ? (this.turned += Math.max(0, i * a)) : ((this.side = a), (this.turned = 0)),
            (this.neutral = 0))
          : ((this.neutral += dt), this.neutral > 0.25 && ((this.side = 0), (this.turned = 0))),
        this.turned
      );
    }
  };
function scaleLook(e, t) {
  return e * t;
}
var TOW_LEAN_MAX = 1.05,
  TOW_LEAN_SHARE = 0.65,
  TOW_SHIFT_FORWARD = 0.26,
  TOW_SHIFT_DOWN = 0.1,
  TOW_UP = new Vector3(0, 1, 0),
  BoardTow = class {
    constructor(root) {
      ((this.feet = []),
        (this.savedHips = new Vector3()),
        (this.hipsTurn = new Quaternion()),
        (this.torsoTurn = new Quaternion()),
        (this.turned = !1),
        (this.towShift = new Vector3()),
        (this.a = new Vector3()),
        (this.b = new Vector3()),
        (this.middle = new Vector3()),
        (this.along = new Vector3()),
        (this.axis = new Vector3()),
        (this.tilt = new Quaternion()),
        (this.back = new Quaternion()),
        (this.before = new Vector3()),
        (this.after = new Vector3()),
        (this.rotation = new Quaternion()),
        (this.parent = new Quaternion()),
        (this.root = root),
        (this.hips = root.getObjectByName(`Hips`)),
        (this.torso = root.getObjectByName(`Torso`)));
      for (let item of [`Foot_R`, `Foot_L`]) {
        let objectByName = root.getObjectByName(item);
        objectByName && this.feet.push(objectByName);
      }
    }
    restore() {
      (this.turned &&
        this.hips &&
        this.torso &&
        (this.hips.position.copy(this.savedHips),
        this.hips.quaternion.copy(this.hipsTurn),
        this.torso.quaternion.copy(this.torsoTurn)),
        (this.turned = !1),
        this.towShift.set(0, 0, 0));
    }
    update(e) {
      if ((this.towShift.set(0, -TOW_SHIFT_DOWN, TOW_SHIFT_FORWARD), this.feet.length !== 2 || !this.hips || !this.torso)) return;
      this.hips.updateWorldMatrix(!0, !0);
      let { a: vector, b: n } = this;
      (this.feet[0].getWorldPosition(vector), this.feet[1].getWorldPosition(n));
      let distance = Math.hypot(n.x - vector.x, n.z - vector.z);
      if (distance < 0.05) return;
      let i = MathUtils.clamp(Math.atan2(e.ground(n.x, n.z) - e.ground(vector.x, vector.z), distance) - Math.atan2(n.y - vector.y, distance), -TOW_LEAN_MAX, TOW_LEAN_MAX);
      Math.abs(i) < 0.002 ||
        (this.along.set(n.x - vector.x, 0, n.z - vector.z).normalize(),
        this.axis.crossVectors(this.along, TOW_UP).normalize(),
        this.tilt.setFromAxisAngle(this.axis, i),
        this.middle.addVectors(vector, n).multiplyScalar(0.5),
        this.hips.getWorldPosition(this.before),
        this.after.subVectors(this.before, this.middle).applyQuaternion(this.tilt).add(this.middle),
        this.savedHips.copy(this.hips.position),
        this.hipsTurn.copy(this.hips.quaternion),
        this.torsoTurn.copy(this.torso.quaternion),
        (this.turned = !0),
        this.hips.position.copy(this.after),
        this.hips.parent.worldToLocal(this.hips.position),
        this.hips.getWorldQuaternion(this.rotation).premultiply(this.tilt),
        this.setWorldRotation(this.hips, this.rotation),
        this.back.setFromAxisAngle(this.axis, -i * TOW_LEAN_SHARE),
        this.torso.getWorldQuaternion(this.rotation).premultiply(this.back),
        this.setWorldRotation(this.torso, this.rotation),
        this.towShift.add(
          this.before
            .subVectors(this.after, this.before)
            .applyQuaternion(this.root.getWorldQuaternion(this.parent).invert()),
        ));
    }
    setWorldRotation(hips, rotation) {
      (hips.parent.getWorldQuaternion(this.parent).invert(),
        hips.quaternion.copy(this.parent.multiply(rotation)).normalize(),
        hips.updateWorldMatrix(!1, !0));
    }
  },
  PRESS_TAKE_BACK = 0.55,
  BoardPress = class {
    constructor(root) {
      ((this.bend = 0),
        (this.savedHips = new Vector3()),
        (this.hipsTurn = new Quaternion()),
        (this.torsoTurn = new Quaternion()),
        (this.turned = !1),
        (this.a = new Vector3()),
        (this.b = new Vector3()),
        (this.pivot = new Vector3()),
        (this.up = new Vector3()),
        (this.along = new Vector3()),
        (this.axis = new Vector3()),
        (this.tilt = new Quaternion()),
        (this.takeBack = new Quaternion()),
        (this.hipsAt = new Vector3()),
        (this.rotation = new Quaternion()),
        (this.parent = new Quaternion()),
        (this.root = root),
        (this.hips = root.getObjectByName(`Hips`)),
        (this.torso = root.getObjectByName(`Torso`)),
        (this.front = root.getObjectByName(`Foot_R`)),
        (this.back = root.getObjectByName(`Foot_L`)));
    }
    restore() {
      (this.turned &&
        this.hips &&
        this.torso &&
        (this.hips.position.copy(this.savedHips),
        this.hips.quaternion.copy(this.hipsTurn),
        this.torso.quaternion.copy(this.torsoTurn)),
        (this.turned = !1),
        (this.bend = 0));
    }
    update(e, t) {
      ((this.bend = 0),
        !(e < 1e-4 || !t || !this.front || !this.back || !this.hips || !this.torso) &&
          (this.front.getWorldPosition(this.a),
          this.back.getWorldPosition(this.b),
          this.up.set(0, 1, 0).applyQuaternion(this.root.getWorldQuaternion(this.rotation)),
          this.along.subVectors(this.a, this.b),
          this.along.addScaledVector(this.up, -this.along.dot(this.up)),
          !(this.along.lengthSq() < 1e-4) &&
            (this.along.normalize(),
            this.pivot
              .addVectors(this.a, this.b)
              .multiplyScalar(0.5)
              .addScaledVector(this.up, -BINDING_BACK)
              .addScaledVector(this.along, t * kickHeight(e)),
            this.axis.crossVectors(this.up, this.along).normalize(),
            this.tilt.setFromAxisAngle(this.axis, t * e),
            this.savedHips.copy(this.hips.position),
            this.hipsTurn.copy(this.hips.quaternion),
            this.torsoTurn.copy(this.torso.quaternion),
            (this.turned = !0),
            this.hips.getWorldPosition(this.hipsAt).sub(this.pivot).applyQuaternion(this.tilt).add(this.pivot),
            this.hips.position.copy(this.hips.parent.worldToLocal(this.hipsAt)),
            this.hips.getWorldQuaternion(this.rotation).premultiply(this.tilt),
            this.setWorldRotation(this.hips, this.rotation),
            this.takeBack.setFromAxisAngle(this.axis, -t * e * PRESS_TAKE_BACK),
            this.torso.getWorldQuaternion(this.rotation).premultiply(this.takeBack),
            this.setWorldRotation(this.torso, this.rotation),
            this.hips.updateWorldMatrix(!1, !0),
            (this.bend = t * e))));
    }
    setWorldRotation(hips, rotation) {
      (hips.parent.getWorldQuaternion(this.parent).invert(), hips.quaternion.copy(this.parent.multiply(rotation)).normalize());
    }
  },
  clampAnim = (e, t, n) => Math.max(t, Math.min(n, e)),
  SHOULDER_TURN_ANGLE = (30 * Math.PI) / 180,
  SHOULDER_HOLD_SECONDS = 1,
  CARVE_LEAN_FORWARD = 0.3,
  CARVE_LEAN_BACK = 0.16,
  CARVE_LEAN_SIDE = 0.13,
  CARVE_DROP = 0.02,
  CARVE_REACH = 0.19,
  RAIL_PRESS_DROP = 0.06,
  RAIL_AIR_SKIS_SECONDS = 0.12,
  BAR_PRESS_AIR_SECONDS = 0.2,
  AIR_TUCK_SECONDS = 0.15,
  BUTTER_RELEASE_SECONDS = 0.55,
  BUTTER_RELEASE_HOLD = 0.85,
  rangeEase = (e, t, n) => {
    let r = clampAnim((n - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r);
  };
function airTuckWeight(airTime, t, n) {
  return rangeEase(0.04, 0.48, airTime) * (1 - (1 - rangeEase(-10, 2, t)) * 0.88) * (1 - n);
}
var FlipHold = class {
    constructor(value = 0) {
      ((this.velocity = 0), (this.value = value));
    }
    update(dt, t, n) {
      let r = this.value - dt,
        i = (this.velocity + n * r) * t,
        a = Math.exp(-n * t);
      return (
        (this.value = dt + (r + i) * a),
        (this.velocity = (this.velocity - n * i) * a),
        (this.value < 0 || this.value > 1) && ((this.value = clampAnim(this.value, 0, 1)), (this.velocity = 0)),
        this.value
      );
    }
  },
  DampedSpring = class {
    constructor(frequency = 10, damping = 0.66) {
      ((this.value = 0), (this.velocity = 0), (this.frequency = frequency), (this.damping = damping));
    }
    update(dt, t) {
      let n = Math.max(1, Math.ceil(t * 120)),
        r = t / n;
      for (let j = 0; j < n; j++)
        ((this.velocity +=
          ((dt - this.value) * this.frequency ** 2 - 2 * this.damping * this.frequency * this.velocity) * r),
          (this.value += this.velocity * r));
      return this.value;
    }
  },
  NO_GRAB_HANDS = { mute: 0, tail: 0, japan: 0 },
  PULLED_CLIPS = /^(Carve|Shift|Tuck|Pole|Switch|NoseButter|TailButter|RailSlide|GetUp)/,
  SNOW_SINK_SHARE = 0.06400000000000002,
  LANDING_CLIPS = [
    `Land`,
    `LandHard`,
    `LandSwitch`,
    `LandHardSwitch`,
    `BoardLand`,
    `BoardLandMirror`,
    `BoardLandHard`,
    `BoardLandHardMirror`,
  ],
  TUCK_CLIPS = [`Tuck`, `CarveTuckLeft`, `CarveTuckRight`, `ShiftTuckLeft`, `ShiftTuckRight`],
  BOARD_TIP_GAIN = 0.1,
  CLIP_HOLD_TIME = 0.2,
  SNOW_PRESS_SHIFT = 0.5,
  SNOW_PRESS_PITCH_MAX = 0.8,
  RIDE_BLEND_RATE = 16,
  BOARD_RIDE_SHARE = 0.45,
  CARVE_ROOM_SHARE = 0.24,
  RAIL_CHARGE_RATE = 1.7,
  GRIND_DROP = 0.015,
  LET_GO_SECONDS = 0.4,
  BUTTER_DROP = 0.12,
  LANDING_HARDNESS_MIN = 0.3,
  LANDING_RISE_SECONDS = 0.08,
  LANDING_HOLD_FROM = 0.18,
  LANDING_HOLD_TO = 0.4,
  CARVE_LOOK_FROM = 0.05,
  CARVE_LOOK_TO = 0.4,
  CARVE_ROOM_CLOSE = 3,
  CARVE_ROOM_OPEN = 2.5,
  ARMS_CHARGE_SECONDS = 1,
  BUTTER_ARM_POSITION = [-0.3, 0.12, 1.4],
  BUTTER_ARM_ROTATION = [0.42, -0.36, -0.83, 0.57],
  SPIN_ARMS_SHARE = 0.65,
  BACK_ARMS = [0.45, 0, 0.25],
  BACK_ARMS_SWITCH = 0.3,
  WAY_SHOWN_RATE = 5,
  SWITCH_TURN = { Torso: 0.15, Spine: 0.29, arms: 0.56, Neck: -0.16, Head: -0.21 },
  SPIN_TAKEN_RATE = 8,
  WIND_KEY_SECONDS = 0.15,
  WAY_CHARGE = { out: 0.55, rest: 0.25, turn: 0.5 },
  SWITCH_LEAN = { Torso: 0.2, Spine: 0.14 },
  SWITCH_AIR_TURN = { Torso: 0.35, Spine: 0.45, Neck: 0.3, Head: 0.55 },
  SWITCH_LOOK_RATE = 18,
  SWITCH_LEAN_RATE = 9,
  SPIN_WIND_GAIN = 1.6,
  RAIL_WIND_PACE = 0.6,
  UNWIND_DIP = 0.35,
  WIND_TIMES = [0.55, 1.2],
  ARMS_RELEASE_SECONDS = 0.65,
  UNWIND_RATE = 6,
  WIND_TURN = { Torso: 0.45, Spine: 0.75, Neck: 0, Head: 0, arms: 0.45 },
  SPIN_ARMS_TAKEN = 0.35,
  GRAB_WIND_DAMP = 0.6,
  WIND_FAST_TIME = 0.3,
  WIND_FAST_GAIN = 0.6,
  TUCK_HEAD_TIP = { Neck: 0.1, Head: 0.22 },
  TUCK_ARM_KEEP = { arm: 0.9, joint: 0.55 },
  CROUCH_LEAN = { Torso: 0.2, Spine: 0.14 },
  CROUCH_HEAD_TIP = { Neck: 0.1, Head: 0.22 },
  SNOW_TURN_SHARE = [
    [`Torso`, 0.26],
    [`Spine`, 0.09],
    [`Neck`, 0.07],
    [`Head`, 0.12],
  ],
  RiderAnimator = class {
    get boardBend() {
      return this.board ? this.boardPress.bend : 0;
    }
    get pressCurve() {
      return this.skiCurve.state;
    }
    constructor(root, t) {
      ((this.actions = {}),
        (this.pulledActions = []),
        (this.bones = {}),
        (this.lastJoints = new Map()),
        (this.flipHold = new FlipHold(0)),
        (this.railPress = 0),
        (this.charged = 0),
        (this.chargeSpread = 0),
        (this.letGoFrom = 0),
        (this.letGoAge = 0),
        (this.carveRoom = 1),
        (this.armsCharged = 0),
        (this.chargeArms = 0),
        (this.armsFrom = 0),
        (this.butterArms = new Map()),
        (this.backArms = new Map()),
        (this.wayChosen = 0),
        (this.wayShown = 0),
        (this.armPose = new Quaternion()),
        (this.tuckArms = new Map()),
        (this.chargeWind = 0),
        (this.windFrom = 0),
        (this.windAge = 0),
        (this.windNow = 0),
        (this.armsAge = 0),
        (this.switchArms = 0),
        (this.switchLeanNow = 0),
        (this.switchAirKeep = 0),
        (this.switchAirLook = new FlipHold()),
        (this.windReach = 0),
        (this.spinTaken = 0),
        (this.throwNow = 0),
        (this.throwWait = 0),
        (this.grabWait = 0),
        (this.unwindKeep = 1),
        (this.armsWindNow = 0),
        (this.armsThrowNow = 0),
        (this.windKey = 0),
        (this.windKeyAge = 0),
        (this.windTarget = 0),
        (this.windPace = 1),
        (this.barSettle = 1),
        (this.barPress = 0),
        (this.airSkis = [
          [0, 0, 0],
          [0, 0, 0],
        ]),
        (this.airSkisAge = 1 / 0),
        (this.wasAirborne = !1),
        (this.overlaid = new Set()),
        (this.restored = new Map()),
        (this.touched = new Set()),
        (this.delta = new Quaternion()),
        (this.angles = new Euler()),
        (this.switchAxis = new Vector3()),
        (this.switchParent = new Quaternion()),
        (this.switchRoot = new Quaternion()),
        (this.gazeFace = new Vector3()),
        (this.gazeTarget = new Vector3()),
        (this.gazeAxis = new Vector3()),
        (this.gazeQ = new Quaternion()),
        (this.roll = new DampedSpring(10, 0.8)),
        (this.secondary = new SecondaryMotion()),
        (this.skiAfterbang = !0),
        (this.landingMotion = new LandingMotion()),
        (this.airFlip = new AirFlip()),
        (this.fine = !0),
        (this.wasFine = !0),
        (this.board = !1),
        (this.boardLead = 0),
        (this.railLook = new RailLook()),
        (this.railDirection = new Vector3()),
        (this.swapDirection = new Vector3()),
        (this.upAxis = new Vector3(0, 1, 0)),
        (this.carveFollow = new DampedSpring(10, 0.78)),
        (this.boardPressing = new FlipHold()),
        (this.grab = 0),
        (this.grabStyle = 0),
        (this.grabBlend = new FlipHold()),
        (this.leftHand = !1),
        (this.carveCommitment = new CarveCommitment()),
        (this.carveLook = 0),
        (this.pressing = 0),
        (this.releasingPress = 0),
        (this.swapFree = 1),
        (this.butterAir = !1),
        (this.butterReleaseAge = 0),
        (this.pressSettle = 0),
        (this.pressShoulders = new DampedSpring(14, 0.9)),
        (this.pressGaze = new DampedSpring(24, 0.95)),
        (this.snowPress = { shift: 0, compression: 0, end: 1, settle: 1, pitch: 0, turn: 0 }),
        (this.corkTransition = new SettleSpring()),
        (this.blends = {}),
        (this.polePhase = 0),
        (this.wasPoling = !1),
        (this.finishingPole = !1),
        (this.poleReleaseStrength = 0),
        (this.landingAge = 1 / 0),
        (this.landingStrength = 1),
        (this.landingHardness = 0),
        (this.landingPace = 1),
        (this.landingFromGrab = !1),
        (this.airReleaseAge = 0),
        (this.switchBlend = new FlipHold()),
        (this.shoulder = new DampedSpring(6.5, 0.95)),
        (this.shoulderSide = 1),
        (this.shoulderHeld = 1 / 0),
        (this.shoulderTurn = new ShoulderTurn()),
        (this.railSpinWas = null),
        (this.weights = {}),
        (this.swapAxis = new Vector3()),
        (this.swapParent = new Quaternion()),
        (this.swapRoot = new Quaternion()),
        (this.swapFrom = new Vector3()),
        (this.swapTo = new Vector3()),
        (this.swapTurn = new Quaternion()),
        (this.swapUp = new Vector3(0, 1, 0)),
        (this.swapClip = new Quaternion()),
        (this.swapCarried = { L: null, R: null }),
        (this.root = root),
        (t = withMirrors(t)),
        (this.afterbang = new Afterbang(t)),
        (this.poleGrip = new PoleGrip(root)),
        fitClothing(root),
        (this.skiCurve = new RiderPresence(root)),
        (this.cloth = new TrouserFit(root, t)),
        (this.footContact = new FootContact(root)),
        (this.boardTow = new BoardTow(root)),
        (this.boardPress = new BoardPress(root)),
        (this.grabContact = new GrabContact(root)),
        (this.mixer = new AnimationMixer(root)),
        root.traverse((e) => {
          e instanceof Bone && (this.bones[e.name] = e);
        }));
      for (let item of t) {
        let play = this.mixer
          .clipAction(item)
          .setEffectiveWeight(+(item.name === `Idle`))
          .play();
        ((item.name.startsWith(`Land`) || item.name.startsWith(`BoardLand`)) &&
          (play.setLoop(LoopOnce, 1), (play.clampWhenFinished = !0), (play.paused = !0)),
          [`Air`, `AirReady`, `SpinLeft`, `SpinRight`].includes(item.name) && (play.paused = !0),
          (this.actions[item.name] = play),
          PULLED_CLIPS.test(item.name) && this.pulledActions.push(play),
          (this.weights[item.name] = +(item.name === `Idle`)),
          (this.blends[item.name] = new FlipHold(this.weights[item.name])));
      }
      let l = t.find((item) => item.name === `Idle`),
        u = (e) => l?.tracks.find((track) => track.name === `${e}.quaternion`);
      for (let [item, n] of [
        [`L`, -1],
        [`R`, 1],
      ]) {
        let r = u(`Arm_${item}`),
          i = u(`Hand_${item}`);
        if (!r || !i) continue;
        let [a, o, s] = BUTTER_ARM_POSITION,
          [c, l, m, h] = BUTTER_ARM_ROTATION;
        (this.butterArms.set(
          `Arm_${item}`,
          new Quaternion().fromArray(r.values, 0).premultiply(new Quaternion().setFromEuler(new Euler(a, -n * o, n * s, `YXZ`))),
        ),
          this.butterArms.set(`Elbow_${item}`, new Quaternion().setFromAxisAngle(new Vector3(c, -n * l, -n * m).normalize(), h)),
          this.butterArms.set(`Hand_${item}`, new Quaternion().fromArray(i.values, 0)));
        let [g, _, v] = BACK_ARMS;
        this.backArms.set(
          `Arm_${item}`,
          new Quaternion().fromArray(r.values, 0).premultiply(new Quaternion().setFromEuler(new Euler(g, -n * _, n * v, `YXZ`))),
        );
        for (let n of [`Arm`, `Elbow`, `Hand`]) {
          let r = t.find((item) => item.name === `Tuck`)?.tracks.find((track) => track.name === `${n}_${item}.quaternion`);
          r && this.tuckArms.set(`${n}_${item}`, new Quaternion().fromArray(r.values, 0));
        }
      }
      (this.mixer.update(0), this.cloth.update());
      for (let [item, t] of Object.entries(this.bones))
        /^(Torso$|Spine$|Neck$|Head$|Arm_|Elbow_|Hand_|Leg_|Knee_|Foot_|Ski_)/.test(item) &&
          this.lastJoints.set(t, t.quaternion.clone());
    }
    takeoff() {
      (this.afterbang.reset(),
        this.secondary.clearImpact(),
        this.landingMotion.reset(),
        (this.landingAge = 1 / 0),
        (this.airReleaseAge = 0),
        this.actions.Air && (this.actions.Air.reset().play(), (this.actions.Air.paused = !0)),
        this.actions.AirBalance?.reset().play());
    }
    land(e) {
      (this.afterbang.land(e),
        this.landingMotion.land(),
        (this.landingAge = 0),
        (this.landingFromGrab = this.grab > 0.15),
        (this.landingStrength = clampAnim(0.45 + e / 38, 0.55, 1)),
        (this.landingHardness = rangeEase(6, 20, e)),
        (this.landingPace = 1 - this.landingHardness * 0.34));
      for (let landingClip of LANDING_CLIPS) {
        let t = this.actions[landingClip];
        t && ((t.timeScale = 1), t.reset().play());
      }
      this.secondary.land(e);
    }
    bendSkis(e, t) {
      this.footContact.bendSkis(e, t);
    }
    get towShift() {
      return this.board ? this.boardTow.towShift : this.footContact.towShift;
    }
    resetSecondaryMotion() {
      ((this.swapCarried.L = this.swapCarried.R = null),
        this.afterbang.reset(),
        (this.butterAir = !1),
        (this.butterReleaseAge = 0),
        (this.releasingPress = 0),
        (this.pressSettle = 0),
        (this.swapFree = 1),
        (this.pressShoulders.value = this.pressShoulders.velocity = this.pressGaze.value = this.pressGaze.velocity = 0),
        (this.boardPressing.value = this.boardPressing.velocity = 0),
        this.secondary.reset(),
        this.landingMotion.reset(),
        this.airFlip.reset(),
        this.grabContact.reset(),
        this.footContact.reset(),
        this.railLook.reset(),
        this.poleGrip.reset());
    }
    bail() {
      ((this.landingAge = 1 / 0), this.resetSecondaryMotion());
    }
    poleMotion(e, t, poling, crouch, i, a) {
      let wasPoling = t && a.forward && !a.brake && !a.jump && crouch < 0.12 && poling > 0.015,
        s = [`Pole`, `CarvePoleLeft`, `CarvePoleRight`].some((item) => this.actions[item]?.getEffectiveWeight() > 0.001),
        c = wasPoling && !this.wasPoling && !this.finishingPole && !s;
      return (
        c && (this.polePhase = i),
        this.wasPoling &&
          !wasPoling &&
          t &&
          ((this.finishingPole = this.polePhase >= 0.18 && this.polePhase < 0.9), (this.poleReleaseStrength = poling)),
        (!t || wasPoling) && (this.finishingPole = !1),
        !c && (wasPoling || this.finishingPole || s) && (this.polePhase += e / 0.95),
        this.polePhase >= 1 && ((this.polePhase = wasPoling ? this.polePhase % 1 : 1), (this.finishingPole = !1)),
        (this.wasPoling = wasPoling),
        t ? (wasPoling ? poling : this.finishingPole ? this.poleReleaseStrength * (1 - rangeEase(0.64, 1, this.polePhase)) : 0) : 0
      );
    }
    switchSwapPoles(e) {
      let Spine = this.bones.Spine;
      if (e < 0.001 || !Spine) {
        this.swapCarried.L = this.swapCarried.R = null;
        return;
      }
      (this.root.getWorldQuaternion(this.swapRoot).invert(),
        this.swapTo.set(0, 0, 1).applyQuaternion(Spine.getWorldQuaternion(this.swapParent)).applyQuaternion(this.swapRoot));
      let n = Math.atan2(this.swapTo.x, this.swapTo.z),
        r = clampAnim(n / 1.33, -1, 1);
      this.swapAxis
        .set(-r * 0.58, 0.31, -0.75)
        .applyAxisAngle(this.swapUp, n)
        .normalize();
      for (let item of [`L`, `R`]) {
        let n = this.bones[`Pole_${item}`];
        if (!n) continue;
        n.getWorldQuaternion(this.swapClip).premultiply(this.swapRoot);
        let r = this.swapCarried[item];
        (r
          ? r
              .premultiply(
                this.swapTurn.setFromUnitVectors(this.swapFrom.set(0, -1, 0).applyQuaternion(r), this.swapAxis),
              )
              .normalize()
          : (r = this.swapCarried[item] = this.swapClip.clone()),
          this.overlay(n.name, 0, 0, 0),
          n.parent.getWorldQuaternion(this.swapParent).premultiply(this.swapRoot).invert(),
          n.quaternion.copy(this.swapParent.multiply(this.swapClip.slerp(r, e))));
      }
    }
    overlay(e, t, n, r) {
      let i = this.bones[e];
      if (i) {
        if (!this.overlaid.has(i)) {
          let e = this.restored.get(i) ?? new Quaternion();
          (e.copy(i.quaternion), this.restored.set(i, e), this.overlaid.add(i), this.touched.add(i));
        }
        (this.delta.setFromEuler(this.angles.set(t, n, r, `YXZ`)), i.quaternion.premultiply(this.delta));
      }
    }
    tipDown(e, t) {
      let n = this.bones[e];
      !n ||
        Math.abs(t) < 1e-7 ||
        (this.overlay(e, 0, 0, 0),
        n.updateWorldMatrix(!0, !1),
        this.root.getWorldQuaternion(this.switchRoot),
        this.gazeFace.set(0, 0, 1).applyQuaternion(n.getWorldQuaternion(this.gazeQ)),
        this.switchAxis.set(0, 1, 0).applyQuaternion(this.switchRoot).cross(this.gazeFace),
        !(this.switchAxis.lengthSq() < 1e-8) &&
          (n.parent.getWorldQuaternion(this.switchParent).invert(),
          this.switchAxis.normalize().applyQuaternion(this.switchParent),
          n.quaternion.premultiply(this.delta.setFromAxisAngle(this.switchAxis, t))));
    }
    lend(tuckArm, t, n) {
      let r = this.bones[tuckArm];
      if (r) {
        if (!this.overlaid.has(r)) {
          let e = this.restored.get(r) ?? new Quaternion();
          (e.copy(r.quaternion), this.restored.set(r, e), this.overlaid.add(r), this.touched.add(r));
        }
        r.quaternion.slerp(t, n);
      }
    }
    keptBend() {
      let e = 0;
      for (let pulledAction of this.pulledActions) e += pulledAction.getEffectiveWeight();
      return clampAnim(1 - e, 0, 1);
    }
    muteWeight() {
      let e = 0;
      for (let [item, n] of Object.entries(this.actions)) clipKind(item)?.kind === `mute` && (e += n.getEffectiveWeight());
      return clampAnim(e, 0, 1);
    }
    muteShare() {
      let e = 0,
        t = 0;
      for (let [item, r] of Object.entries(this.actions)) {
        let i = clipKind(item);
        if (!i) continue;
        let a = r.getEffectiveWeight();
        ((t += a), i.kind === `mute` && (e += a));
      }
      return t > 0.001 ? clampAnim(e / t, 0, 1) : 0;
    }
    aimFace(e, t, n) {
      let Head = this.bones.Head;
      if (!Head) return;
      let i = Math.min(this.faceNow(Head).angleTo(e), n) * t;
      for (let [item, n] of [
        [`Neck`, 0.4],
        [`Head`, 1],
      ]) {
        let a = this.bones[item];
        if (!a || i < 1e-4) continue;
        let o = i * n;
        ((i -= o),
          this.overlay(item, 0, 0, 0),
          this.gazeAxis.crossVectors(this.faceNow(Head), e),
          !(this.gazeAxis.lengthSq() < 1e-10) &&
            (a.parent.getWorldQuaternion(this.switchParent).invert(),
            this.gazeAxis.normalize().applyQuaternion(this.switchParent),
            a.quaternion.premultiply(this.delta.setFromAxisAngle(this.gazeAxis, o)),
            a.updateWorldMatrix(!1, !0)));
      }
    }
    faceNow(head) {
      return this.gazeFace.set(0, 0, 1).applyQuaternion(head.getWorldQuaternion(this.gazeQ));
    }
    turnSwitch(e, t) {
      let n = this.bones[e];
      !n ||
        Math.abs(t) < 1e-7 ||
        (this.overlay(e, 0, 0, 0),
        n.parent.updateWorldMatrix(!0, !1),
        this.root.getWorldQuaternion(this.switchRoot),
        n.parent.getWorldQuaternion(this.switchParent).invert(),
        this.switchAxis.set(0, 1, 0).applyQuaternion(this.switchRoot).applyQuaternion(this.switchParent),
        n.quaternion.premultiply(this.delta.setFromAxisAngle(this.switchAxis, t)));
    }
    tipAbout(e, t, n, r, i) {
      let a = this.bones[e];
      !a ||
        Math.abs(i) < 1e-7 ||
        (this.overlay(e, 0, 0, 0),
        a.parent.updateWorldMatrix(!0, !1),
        this.root.getWorldQuaternion(this.switchRoot),
        a.parent.getWorldQuaternion(this.switchParent).invert(),
        this.switchAxis.set(t, n, r).applyQuaternion(this.switchRoot).applyQuaternion(this.switchParent),
        a.quaternion.premultiply(this.delta.setFromAxisAngle(this.switchAxis, i)));
    }
    landingRotation(e, t) {
      let n = this.bones[e],
        rotation = this.landingMotion.rotation;
      !n ||
        Math.abs(t) < 1e-7 ||
        rotation.lengthSq() < 1e-9 ||
        (this.overlay(e, 0, 0, 0),
        n.parent.updateWorldMatrix(!0, !1),
        this.root.getWorldQuaternion(this.switchRoot),
        n.parent.getWorldQuaternion(this.switchParent).invert().multiply(this.switchRoot),
        this.delta.setFromEuler(this.angles.set(rotation.x * t, rotation.y * t, rotation.z * t, `YXZ`)),
        this.delta.premultiply(this.switchParent),
        this.delta.multiply(this.switchParent.invert()),
        n.quaternion.premultiply(this.delta));
    }
    relaxAfterbangArms() {
      let e = this.afterbang.arms * 0.85,
        Spine = this.bones.Spine;
      if (e < 1e-5 || !Spine) return;
      (this.root.getWorldQuaternion(this.switchRoot).invert(),
        this.gazeTarget
          .set(0, 0, 1)
          .applyQuaternion(Spine.getWorldQuaternion(this.switchParent))
          .applyQuaternion(this.switchRoot));
      let n = Math.atan2(this.gazeTarget.x, this.gazeTarget.z),
        r = rangeEase(0.06, 0.55, this.afterbang.armSwing) * this.afterbang.arms;
      for (let [item, i] of [
        [`L`, -1],
        [`R`, 1],
      ]) {
        let a = this.bones[`Arm_${item}`],
          o = this.bones[`Elbow_${item}`],
          s = this.bones[`Hand_${item}`];
        if (!a || !o || !s) continue;
        (a.getWorldPosition(this.gazeAxis),
          s.getWorldPosition(this.gazeFace).sub(this.gazeAxis).normalize(),
          this.gazeTarget
            .set(i * (0.23 - 0.065 * r), -0.56, 0.035)
            .normalize()
            .applyAxisAngle(this.gazeAxis.set(1, 0, 0), this.afterbang.armSwing)
            .applyAxisAngle(this.gazeAxis.set(0, 1, 0), n),
          this.root.getWorldQuaternion(this.switchRoot),
          this.gazeTarget.applyQuaternion(this.switchRoot));
        let c = Math.min(1.1, this.gazeFace.angleTo(this.gazeTarget)) * e;
        if (
          (this.gazeAxis.crossVectors(this.gazeFace, this.gazeTarget),
          c > 1e-5 &&
            this.gazeAxis.lengthSq() > 1e-10 &&
            (this.overlay(a.name, 0, 0, 0),
            a.parent.getWorldQuaternion(this.switchParent).invert(),
            this.gazeAxis.normalize().applyQuaternion(this.switchParent),
            a.quaternion.premultiply(this.delta.setFromAxisAngle(this.gazeAxis, c))),
          r > 1e-5)
        ) {
          (o.getWorldPosition(this.gazeAxis),
            s.getWorldPosition(this.gazeFace).sub(this.gazeAxis).normalize(),
            a.getWorldPosition(this.gazeTarget).sub(this.gazeAxis).normalize());
          let e = Math.PI - this.gazeFace.angleTo(this.gazeTarget);
          (this.gazeAxis.crossVectors(this.gazeFace, this.gazeTarget),
            this.gazeAxis.lengthSq() > 1e-10 &&
              (this.overlay(o.name, 0, 0, 0),
              o.parent.getWorldQuaternion(this.switchParent).invert(),
              this.gazeAxis.normalize().applyQuaternion(this.switchParent),
              o.quaternion.premultiply(
                this.delta.setFromAxisAngle(this.gazeAxis, Math.max(0, Math.min(0.42 * r, 1.15 - e))),
              )));
        }
      }
    }
    parallelSkis() {
      let Foot_L = this.bones.Foot_L,
        Foot_R = this.bones.Foot_R;
      if (!(!Foot_L || !Foot_R)) {
        (Foot_L.parent.updateWorldMatrix(!0, !1),
          Foot_R.parent.updateWorldMatrix(!0, !1),
          Foot_L.getWorldQuaternion(this.delta),
          Foot_R.getWorldQuaternion(this.switchParent),
          this.delta.slerp(this.switchParent, 0.5));
        for (let item of [Foot_L, Foot_R])
          (item.parent.getWorldQuaternion(this.switchRoot).invert(),
            item.quaternion.copy(this.switchRoot.multiply(this.delta)));
      }
    }
    skiRotation(e, t, n, r) {
      let i = this.bones[`Foot_${e}`];
      i &&
        (this.overlay(i.name, 0, 0, 0),
        i.parent.updateWorldMatrix(!0, !1),
        this.root.getWorldQuaternion(this.switchRoot),
        i.parent.getWorldQuaternion(this.switchParent).invert().multiply(this.switchRoot),
        this.delta.setFromEuler(this.angles.set(t, n, r, `YXZ`)),
        this.delta.premultiply(this.switchParent).multiply(this.switchParent.invert()),
        i.quaternion.premultiply(this.delta));
    }
    followLook(e, t, n) {
      (this.chooseLook(e, t, n, t.phase === `skiing` && !t.airborne && t.crashTime <= 0),
        (this.shoulder.value = this.shoulderSide),
        (this.shoulder.velocity = 0));
    }
    chooseLook(e, t, n, r) {
      if (
        (t.airborne && Math.abs(t.spinVelocity) > 0.5 && this.lookOver(Math.sign(t.spinVelocity)),
        r && t.grind && e > 0)
      ) {
        let r = this.railSpinWas === null ? 0 : (t.railSpin - this.railSpinWas) / e;
        (Math.abs(n.steer) > 0.5 && Math.abs(r) > 0.5 && this.lookOver(Math.sign(r)), (this.railSpinWas = t.railSpin));
      } else this.railSpinWas = null;
      ((this.shoulderHeld = t.airborne ? 0 : this.shoulderHeld + e),
        this.shoulderTurn.update(e, t.edge, r && t.switchStance, t.travelHeading) >= SHOULDER_TURN_ANGLE &&
          this.shoulderHeld >= SHOULDER_HOLD_SECONDS &&
          this.shoulderTurn.edged &&
          !n.jump &&
          this.lookOver(-this.shoulderTurn.side));
    }
    lookOver(shoulderSide) {
      shoulderSide !== this.shoulderSide && ((this.shoulderSide = shoulderSide), (this.shoulderHeld = 0));
    }
    update(e, n, r, i, a = 0, o, s) {
      if (n.paused) return;
      (this.grabContact.restore(),
        this.footContact.restore(),
        this.poleGrip.restore(),
        this.boardTow.restore(),
        this.boardPress.restore(),
        this.fine && !this.wasFine && (this.grabContact.reset(), this.footContact.reset(), this.poleGrip.reset()),
        (this.wasFine = this.fine),
        this.touched.forEach((item) => {
          let get = this.restored.get(item);
          get && item.quaternion.copy(get);
        }),
        this.touched.clear(),
        this.overlaid.clear());
      for (let item of Object.keys(this.weights)) this.weights[item] = 0;
      let c = n.phase === `skiing`,
        l = c && !n.airborne && n.crashTime <= 0;
      ((this.charged = l && !n.grind && r.jump ? Math.min(1, this.charged + e * RAIL_CHARGE_RATE) : 0),
        (this.wayShown += (clampAnim(Math.abs(this.chargeWind), 0, 1) - this.wayShown) * (1 - Math.exp(-WAY_SHOWN_RATE * e))));
      let u = (this.wayChosen = rangeEase(0, 1, this.wayShown)),
        letGoFrom = this.board ? 0 : rangeEase(0, 1, this.charged) * u;
      (letGoFrom >= this.chargeSpread
        ? ((this.chargeSpread = this.letGoFrom = letGoFrom), (this.letGoAge = 0))
        : ((this.letGoAge += e), (this.chargeSpread = Math.max(letGoFrom, this.letGoFrom * (1 - rangeEase(0, LET_GO_SECONDS, this.letGoAge))))),
        (this.armsCharged = this.board || !(l && r.jump) ? 0 : Math.min(1, this.armsCharged + e / ARMS_CHARGE_SECONDS)));
      let p = n.crashTime <= 0 ? clampAnim(n.spinWindup, -1, 1) : 0;
      this.spinTaken =
        Math.abs(p) >= Math.abs(this.spinTaken) && p * this.spinTaken >= 0
          ? p
          : this.spinTaken + (p - this.spinTaken) * (1 - Math.exp(-SPIN_TAKEN_RATE * e));
      let m = Math.abs(this.spinTaken),
        armsFrom = SPIN_ARMS_SHARE * rangeEase(0, 1, this.armsCharged),
        _ = SPIN_ARMS_TAKEN * m;
      armsFrom >= this.chargeArms
        ? ((this.chargeArms = this.armsFrom = armsFrom), (this.armsAge = 0))
        : ((this.armsAge += e / this.windPace),
          (this.chargeArms = Math.max(armsFrom, this.armsFrom * (1 - rangeEase(_, _ + ARMS_RELEASE_SECONDS, this.armsAge)))));
      let windKey = Math.abs(r.steer) > 0.5 ? Math.sign(r.steer) : 0;
      if (
        (windKey === this.windKey ? (this.windKeyAge += e) : ((this.windKey = windKey), (this.windKeyAge = 0)),
        this.windKeyAge >= WIND_KEY_SECONDS && (this.windTarget = clampAnim(r.steer, -1, 1)),
        this.armsCharged > 0)
      )
        ((this.chargeWind += (this.windTarget - this.chargeWind) * (1 - Math.exp(-SPIN_TAKEN_RATE * e))),
          (this.windReach = this.chargeArms / SPIN_ARMS_SHARE),
          (this.windPace = n.grind ? RAIL_WIND_PACE : 1),
          (this.windNow = this.armsWindNow = this.windFrom = this.chargeWind * this.windReach),
          (this.windAge = 0),
          (this.throwNow = this.armsThrowNow = this.throwWait = this.grabWait = 0));
      else if (this.windReach > 0) {
        this.windAge += e / this.windPace;
        let t = (i) => (this.windAge < i ? rangeEase(0, i, this.windAge) : 1),
          n = (i) =>
            this.windAge < i ? rangeEase(0, i, this.windAge) : this.windAge < WIND_TIMES[0] ? 1 : 1 - rangeEase(WIND_TIMES[0], WIND_TIMES[1], this.windAge),
          r = MathUtils.lerp(WIND_TIMES[0], WIND_FAST_TIME, m),
          i = r * MathUtils.lerp(1, WIND_FAST_GAIN, m);
        ((this.windNow = this.windFrom * (1 - t(r) - UNWIND_DIP * (1 - m) * n(r))),
          (this.throwNow = this.windReach * this.spinTaken * n(r)),
          (this.armsWindNow = this.windFrom * (1 - t(i) - UNWIND_DIP * (1 - m) * n(i))),
          (this.armsThrowNow = this.windReach * this.spinTaken * n(i)),
          (this.throwWait = m * this.windReach * (1 - rangeEase(WIND_TIMES[0] - 0.1, WIND_TIMES[0] + 0.3, this.windAge))),
          (this.grabWait =
            Math.min(1, 2 * Math.max(m, this.wayChosen)) *
            this.windReach *
            (1 - rangeEase(i, Math.max(r, i + 0.05), this.windAge))),
          this.windAge >= WIND_TIMES[1] &&
            (this.windReach =
              this.windNow =
              this.throwNow =
              this.armsWindNow =
              this.armsThrowNow =
              this.throwWait =
              this.grabWait =
                0));
      } else this.windNow = this.throwNow = this.armsWindNow = this.armsThrowNow = this.throwWait = this.grabWait = 0;
      let y = this.carveCommitment.update(e, n.edge, l && !n.grind, n.travelHeading);
      this.carveLook = l && !n.grind ? scaleLook(carveLookAmount(n.edge, n.speed), y) : 0;
      let b = l ? 1 - rangeEase(CARVE_LOOK_FROM, CARVE_LOOK_TO, this.carveLook) : this.carveRoom;
      ((this.carveRoom += clampAnim(b - this.carveRoom, -CARVE_ROOM_CLOSE * e, CARVE_ROOM_OPEN * e)),
        (!n.airborne || !this.wasAirborne) && this.corkTransition.reset());
      let ee = n.airborne ? this.corkTransition.update(!!r.cork && n.corkSet !== !1, e) : 0,
        x = Math.abs(r.steer) > 0.05 || Math.abs(r.airRoll ?? 0) > 0.05 || r.forward || r.brake || r.grab,
        update = this.roll.update(n.airborne ? Math.sign(r.airRoll ?? 0) : 0, e);
      this.airReleaseAge = n.airborne && !x ? this.airReleaseAge + e : 0;
      let C = l && !n.grind ? clampAnim(n.spinTightness, 0, 1) : 0,
        w =
          l &&
          !n.grind &&
          !n.landingSettling &&
          Math.abs(n.flipWindup) > 0.5 &&
          (n.landingPrepare < 0 || (C > 1e-4 && n.flipTightness > 1e-4)),
        shift = w ? clampAnim(n.flipTightness, 0, 1) : 0;
      ((this.pressSettle = w && !this.wasAirborne ? Math.min(1, this.pressSettle + e / 0.18) : 0),
        w
          ? ((this.butterAir = !0),
            (this.butterReleaseAge = 0),
            (this.snowPress.shift = shift),
            (this.snowPress.compression = C / 0.85),
            (this.snowPress.end = Math.sign(n.flipWindup)),
            (this.snowPress.settle = rangeEase(0, 1, this.pressSettle)),
            (this.snowPress.pitch = w && n.landingPrepare < 0 ? Math.abs(n.landingFlip) : 0),
            (this.snowPress.turn = clampAnim(n.spinWindup * 2, -1, 1)))
          : this.butterAir &&
            (n.airborne && !this.wasAirborne && this.butterReleaseAge > 0 && (this.butterAir = !1),
            (this.butterReleaseAge = n.airborne ? n.airTime : this.butterReleaseAge + e),
            (this.butterReleaseAge >= BUTTER_RELEASE_HOLD || !c || n.crashTime > 0 || n.grind) && (this.butterAir = !1)));
      let E = this.butterAir && !w,
        releasingPress = E ? 1 - rangeEase(0, BUTTER_RELEASE_SECONDS, this.butterReleaseAge) : 0;
      this.releasingPress = releasingPress;
      let O = w ? rangeEase(0, 0.3, shift) : C,
        poleMotion = this.poleMotion(e, l && !n.switchStance && C < 0.05, n.poling, n.crouch, n.polePhase, r),
        k = this.switchBlend.update(l && n.switchStance && !n.grind ? 1 - Math.max(C, releasingPress) : 0, e, n.airborne ? 24 : 12);
      (this.chooseLook(e, n, r, l),
        this.shoulder.update(this.shoulderSide, e),
        (!c || n.crashTime > 0) && (this.landingAge = 1 / 0),
        Number.isFinite(this.landingAge) && (this.landingAge += e));
      let ne = n.vy < -1 ? i / -n.vy : 1 / 0,
        A = n.airborne && n.landingPrepare >= 0 && !x ? Math.max(n.landingPrepare, 1 - rangeEase(0.055, 0.3, ne)) : 0,
        j = c && n.airborne && n.crashTime <= 0;
      this.afterbang.update(
        e,
        l,
        this.skiAfterbang &&
          !this.board &&
          c &&
          n.crashTime <= 0 &&
          !n.grind &&
          !o?.upright &&
          !w &&
          C < 0.001 &&
          this.releasingPress < 0.001,
        n.speed,
      );
      let re = this.airFlip.update(j, n.airOrientation, n.flipWindup, n.switchStance);
      (!c || n.crashTime > 0 || n.grind
        ? this.landingMotion.reset()
        : this.landingMotion.update(e, j, n.airOrientation, n.airTime, n.switchStance, n.landingSpin, n.landingFlip),
        (!c || n.crashTime > 0) && this.secondary.reset(),
        this.secondary.update(
          e,
          j ? clampAnim(n.spinWindup + n.spinVelocity * 0.025, -1, 1) * (1 - A) : 0,
          j ? Math.abs(n.flipWindup) * re * (1 - A) : 0,
          j ? Math.sign(r.airRoll ?? 0) * (1 - A) : 0,
        ),
        r.grab && (this.grabStyle = r.grabStyle ?? 0));
      if (typeof window !== "undefined" && window.__steez8GrabDebugEnabled) {
        window.__steez8AnimatorTrace = {
          airborne: n.airborne,
          crashTime: n.crashTime,
          phase: n.phase,
          grabInput: r.grab,
          styleInput: r.grabStyle,
          style: this.grabStyle,
          fine: this.fine,
          board: this.board,
          strength: this.grab,
          count: (window.__steez8AnimatorTrace?.count ?? 0) + 1,
        };
      }
      let ie = !!r.forward != !!r.brake,
        ae = this.flipHold.update(+!!ie, e, ie ? 40 : 12),
        oe = n.airborne && r.grab ? (1 - A) * (1 - this.grabWait) : 0;
      ((this.grab = this.grabBlend.update(oe, e, A > 0.05 || !n.airborne ? 32 : oe > this.grab ? 20 : 13)),
        this.board || (!n.airborne && this.grab < 0.02)
          ? (this.leftHand = !1)
          : n.airborne && this.grab < 0.25 && Math.abs(n.spinWindup) > 0.2 && (this.leftHand = n.spinWindup < 0));
      let M = +!!this.leftHand,
        N = (e, t, n) => {
          ((this.weights[e] = n * (1 - M)), (this.weights[t] = n * M));
        };
      if (!c) this.weights.Idle = 1;
      else if (n.crashTime > 0) this.weights.GetUp = 1;
      else if (n.airborne) {
        let e = this.actions.AirReady ? `AirReady` : `Ride`;
        this.weights[e] = A * 0.75;
        let t = 1 - this.weights[e],
          r = clampAnim(n.flipTightness, 0, 1) * (1 - A) * ae,
          i = clampAnim(n.spinTightness, 0, 1) * (1 - A),
          a = re > 0 ? `Front` : `Back`,
          o = n.spinWindup >= 0 ? `Left` : `Right`,
          s = o === `Left` ? `Right` : `Left`,
          c = ee * r * i,
          l = r - c,
          u = c * (1 - this.throwWait);
        ((this.weights[`${a}Flip`] = t * l * (1 - this.grab)),
          N(`${a}FlipGrab`, `${a}FlipGrabMirror`, t * l * this.grab),
          (this.weights[`${a === `Front` ? `Bio` : `Cork`}${o}`] = t * u * (1 - this.grab)),
          N(`CorkGrab${o}`, `CorkGrab${s}Mirror`, t * u * this.grab));
        let d = t * (1 - r),
          f = t * (c - u);
        (N(`MuteGrab`, `MuteGrabMirror`, d * this.grab * (1 - i)),
          N(`SpinGrab${o}`, `SpinGrab${s}Mirror`, (d * i + f) * this.grab),
          (this.weights[`Spin${o}`] = (d * i + f) * (1 - this.grab)));
        let p = d * (1 - this.grab) * (1 - i),
          m = p * clampAnim(Math.abs(update), 0, 1) * 0.7;
        this.weights.FrontFlip += m;
        let h = rangeEase(2.8, 4.8, n.airTime) * rangeEase(0.7, 1.7, this.airReleaseAge) * rangeEase(-10, 2, n.vy) * (1 - A);
        this.weights.AirBalance = (p - m) * h;
        let g = this.actions.AirReady ? rangeEase(0, 8, -n.vy) * rangeEase(0.08, 0.25, n.airTime) : 0;
        if (
          ((this.weights.Air = (p - m) * (1 - h) * (1 - g)),
          (this.weights[e] += (p - m) * (1 - h) * g),
          this.grabStyle !== 0)
        ) {
          for (let item of Object.keys(this.weights)) item.includes(`Grab`) && (this.weights[item] = 0);
          if (this.grabStyle >= 4 && this.grabStyle <= 7) {
            // Signature grabs are authored procedurally on the neutral Air pose.
            // Do not replay a Tail or Japan clip and pretend it is a new animation.
            // Snowboard signature grabs use a real board-grab clip so a hand is on the
            // board; the authored upper-body profile in signature-grab-poses.js gives
            // each grab its own silhouette. Skis keep the neutral Air base.
            if (this.board) {
              let e = boardGrabBase(this.grabStyle);
              N(e, `${e}Mirror`, t * this.grab);
            } else this.weights.Air += t * this.grab;
          } else {
            let e = [`MuteGrab`, `TailGrab`, `JapanGrab`, `MuteGrab`][this.grabStyle] ?? `MuteGrab`;
            N(e, `${e}Mirror`, t * this.grab);
          }
        }
      } else {
        let e = 0.14 + 0.51 / this.landingPace,
          t =
            !w && Number.isFinite(this.landingAge)
              ? this.landingStrength *
                rangeEase(0, 0.03, this.landingAge) *
                (1 - rangeEase(e, e + 0.34 / this.landingPace, this.landingAge))
              : 0,
          r = 1 - this.chargeSpread * this.carveRoom,
          i = clampAnim(n.crouch, 0, 1) * (1 - a * 0.85),
          o = Math.abs(n.edge) * 0.97 * r,
          s = n.edge > 0 ? `Left` : `Right`,
          c = scaleLook(carveLookAmount(n.edge, n.speed), y) * 0.97 * r,
          l = o * (1 - y),
          u = clampAnim(poleMotion, 0, 1),
          d = 1 - t,
          RailSlide = d * (1 - O),
          p = clampAnim(0.5 + n.spinWindup * 0.5, 0, 1),
          m = n.flipWindup < 0 || (!n.flipWindup && n.switchStance) ? `TailButter` : `NoseButter`;
        w
          ? (this.weights.Idle = d * O)
          : ((this.weights[`${m}Left`] = d * C * p), (this.weights[`${m}Right`] = d * C * (1 - p)));
        let h = n.switchStance && this.actions.LandSwitch ? `Switch` : ``;
        if (
          ((this.weights[`Land${h}`] = t * (1 - this.landingHardness)),
          (this.weights[`LandHard${h}`] = t * this.landingHardness),
          n.grind)
        )
          this.weights.RailSlide = RailSlide;
        else if (n.switchStance) {
          let e = n.edge > 0 ? `Right` : `Left`,
            t = clampAnim((1 - this.shoulder.value) / 2, 0, 1),
            r = (e, n) => {
              let r = this.actions[`${e}Mirror`] ? t : 0;
              ((this.weights[e] = n * (1 - r)), r && (this.weights[`${e}Mirror`] = n * r));
            };
          (r(`SwitchRide`, (1 - i) * (1 - o) * RailSlide),
            r(`SwitchTuck`, i * (1 - o) * RailSlide),
            r(`SwitchCarve${e}`, (1 - i) * o * RailSlide),
            r(`SwitchCarveTuck${e}`, i * o * RailSlide));
        } else
          ((this.weights.Tuck = i * (1 - c - l) * RailSlide),
            (this.weights[`CarveTuck${s}`] = i * c * RailSlide),
            (this.weights[`ShiftTuck${s}`] = i * l * RailSlide),
            (this.weights.Pole = (1 - i) * u * (1 - o) * RailSlide),
            (this.weights[`CarvePole${s}`] = (1 - i) * u * o * RailSlide),
            (this.weights.Ride = (1 - i) * (1 - u) * (1 - c - l) * RailSlide),
            (this.weights[`Carve${s}`] = (1 - i) * (1 - u) * c * RailSlide),
            (this.weights[`Shift${s}`] = (1 - i) * (1 - u) * l * RailSlide));
      }
      if (releasingPress > 0) {
        for (let item of Object.keys(this.weights)) this.weights[item] *= 1 - releasingPress;
        this.weights.Idle += releasingPress;
      }
      this.board && this.boardWeights(n, l, l && r.jump, w ? O : releasingPress);
      let se = 0;
      for (let [item, i] of Object.entries(this.actions)) {
        let a = this.weights[item] ?? 0,
          o = this.blends[item],
          s = a > o.value,
          c = !E && (this.landingAge < 0.3 || n.crashTime > 0 || (n.airborne && (A > 0.05 || !this.wasAirborne))),
          u = l && Math.abs(r.steer) > 0.05 && (item.includes(`Carve`) || item.startsWith(`Shift`)),
          d = !E && item.startsWith(`Land`) && this.landingAge < 0.12,
          f = /Flip|Cork|Bio/.test(item),
          p = !E && l && this.landingFromGrab && this.landingAge < 0.18,
          m = E
            ? 12
            : d
              ? 80
              : p
                ? 64
                : c
                  ? 36
                  : item.startsWith(`Land`)
                    ? 24
                    : n.airborne
                      ? s
                        ? 24
                        : f
                          ? 28
                          : 16
                      : u
                        ? s
                          ? 18
                          : 13
                        : s
                          ? 16
                          : 9;
        (o.update(a, e, m),
          a === 0 && o.value < 1e-5 && Math.abs(o.velocity) < 1e-4 && ((o.value = 0), (o.velocity = 0)),
          i.setEffectiveWeight(o.value),
          (se += i.getEffectiveWeight()));
      }
      if (se > 0) for (let item of Object.values(this.actions)) item.setEffectiveWeight(item.getEffectiveWeight() / se);
      for (let item of [`Pole`, `CarvePoleLeft`, `CarvePoleRight`]) {
        let n = this.actions[item];
        n && n.getEffectiveWeight() > 1e-4 && (n.time = Math.min(this.polePhase, 0.9999) * n.getClip().duration - e);
      }
      if (Number.isFinite(this.landingAge)) {
        let e = Math.min(this.landingAge, 0.14) + Math.max(0, this.landingAge - 0.14) * this.landingPace;
        for (let landingClip of LANDING_CLIPS) {
          let n = this.actions[landingClip];
          n && ((n.paused = !0), (n.time = Math.min(e, n.getClip().duration)));
        }
      }
      let GetUp = this.actions.GetUp;
      if (
        (GetUp && n.crashTime > 0 && (GetUp.time = n.recovery * (GetUp.getClip().duration - 0.001) - e),
        this.board && n.crashTime > 0)
      )
        for (let item of [`BoardLandHard`, `BoardLandHardMirror`]) {
          let t = this.actions[item];
          t && (t.time = CLIP_HOLD_TIME);
        }
      let Air = this.actions.Air;
      Air && ((Air.paused = !0), (Air.time = airTuckWeight(n.airTime, n.vy, A) * Air.getClip().duration));
      let AirReady = this.actions.AirReady;
      AirReady && ((AirReady.paused = !0), (AirReady.time = rangeEase(1, 18, -n.vy) * AirReady.getClip().duration));
      for (let item of [`SpinLeft`, `SpinRight`]) {
        let t = this.actions[item];
        t && ((t.paused = !0), (t.time = rangeEase(0.1, 0.8, n.airTime) * t.getClip().duration));
      }
      if ((this.mixer.update(e), this.board)) {
        this.leadBoard(n, l, e);
        let update = this.boardPressing.update(n.grind || n.crashTime > 0 ? 0 : w ? 1 : releasingPress, e, RIDE_BLEND_RATE),
          i = this.pressShoulders.update(this.snowPress.turn * update, e),
          a = this.pressGaze.update(this.snowPress.turn * update, e);
        for (let [item, t] of SNOW_TURN_SHARE) this.turnSwitch(item, (item === `Neck` || item === `Head` ? a : i) * t);
        let o = Math.max(0, Math.min(SNOW_PRESS_PITCH_MAX, this.snowPress.pitch) - 0.1);
        (this.boardPress.update(
          update > 1e-4 ? Math.max(bounceLean(this.snowPress.shift, this.snowPress.compression) * SNOW_PRESS_SHIFT, o) * update : 0,
          this.snowPress.end,
        ),
          (this.pressing = 0),
          this.grabContact.reset(),
          n.crashTime <= 0 &&
            this.grab > 0.001 &&
            this.grabStyle >= 4 &&
            this.grabStyle <= 7 &&
            sigGrab(this, this.grabStyle, this.grab, n.airTime, e),
          (this.wasAirborne = n.airborne),
          this.cloth.update());
        return;
      }
      if (this.afterbang.weight > 0)
        for (let item of [`Torso`, `Spine`]) {
          let t = this.bones[item],
            pose = this.afterbang.pose(item, n.switchStance);
          if (!t || !pose) continue;
          this.angles.setFromQuaternion(t.quaternion, `YXZ`);
          let i = this.angles.x,
            a = this.angles.y,
            o = this.angles.z,
            s =
              MathUtils.lerp(i, this.angles.setFromQuaternion(pose, `YXZ`).x, this.afterbang.weight) +
              this.afterbang.spineFlex * (item === `Torso` ? -0.75 : 1);
          (this.overlay(item, 0, 0, 0), t.quaternion.setFromEuler(this.angles.set(s, a, o, `YXZ`)));
        }
      (this.fine && l && !n.grind && !C && this.parallelSkis(), this.fine && this.grabContact.hold());
      let I = [`Air`, `AirReady`, `AirBalance`].reduce((total, item) => total + (this.actions[item]?.getEffectiveWeight() ?? 0), 0);
      (this.overlay(`Spine`, 0.11 * I, 0, 0),
        this.overlay(`Neck`, 0.1 * I, 0, 0),
        this.overlay(`Head`, 0.12 * I, 0, 0));
      if (n.airborne && r.grab && !this.board && this.grabStyle === 3) {
        let w = this.grab * (1 - A); // Existing Safety style remains backwards-compatible.
        this.overlay(`Torso`, 0.16 * w, 0, 0.07 * w);
        this.overlay(`Arm_L`, 0.2 * w, 0, 0.32 * w);
      }

      let secondary = this.secondary,
        value = secondary.shoulders.value,
        le = 1 - this.grab * 0.55,
        ue = 1 - this.grab * 0.7,
        z = value * le * (1 - A),
        de = clampAnim(n.flipTightness, 0, 1) * (1 - this.throwWait * ee),
        B = value * de * (1 - A) * (1 - this.grab),
        V = secondary.gaze.value * ue * (1 - A),
        fe = clampAnim(value - secondary.arms.value, -0.45, 0.45),
        pe = fe * (1 - this.grab),
        H = secondary.roll.value * (1 - this.grab * 0.8) * (1 - A),
        he = secondary.flip.value * (1 - A) * (1 - this.grab * 0.7);
      this.carveFollow.update(l ? n.edge : 0, e);
      let ge = LANDING_CLIPS.reduce((total, landingClip) => total + (this.actions[landingClip]?.getEffectiveWeight() ?? 0), 0),
        U = l
          ? clampAnim(this.carveFollow.velocity * 0.12, -0.8, 0.8) *
            (1 + n.carveTransfer * 0.25) *
            (1 - n.crouch * 0.55) *
            (1 - poleMotion) *
            (1 - ge) *
            (n.switchStance ? -1 : 1)
          : 0;
      (this.overlay(`Neck`, he * 0.025, 0, 0),
        this.overlay(`Head`, he * 0.035, 0, 0),
        this.overlay(
          `Torso`,
          0,
          z * (0.3 - n.spinTightness * 0.2) * (1 - de) + B * 0.06 - n.skid * 0.24 - U * 0.1,
          -z * 0.025 - n.skid * 0.045 - U * 0.035,
        ),
        this.overlay(`Spine`, 0, B * 0.06, 0),
        this.overlay(`Spine`, 0, 0, -H * 0.075));
      let _e = [`CorkLeft`, `CorkRight`, `BioLeft`, `BioRight`].reduce(
          (total, item) => total + (this.actions[item]?.getEffectiveWeight() ?? 0),
          0,
        ),
        ve = 1 - clampAnim(_e, 0, 1);
      (this.overlay(`Neck`, 0, (V * 0.075 + B * 0.1) * ve, -V * 0.015 - H * 0.035),
        this.overlay(
          `Head`,
          0,
          (V * (0.65 - n.spinTightness * 0.47) + B * 0.14) * ve + this.carveFollow.value * 0.16 * (1 - k) + U * 0.1,
          -V * 0.055 - H * 0.055,
        ));
      let W = j ? clampAnim(n.spinTightness, 0, 1) * (1 - clampAnim(n.flipTightness, 0, 1)) * (1 - this.grab) * (1 - A) : 0;
      W > 0.001 && (this.tipDown(`Neck`, CROUCH_HEAD_TIP.Neck * W), this.tipDown(`Head`, CROUCH_HEAD_TIP.Head * W));
      let ye = n.airborne ? this.grab * (1 - A) : 0,
        G = ye * secondary.gaze.value,
        be = ye * secondary.flip.value;
      (this.overlay(`Torso`, 0, G * 0.04, 0), this.overlay(`Spine`, be * 0.05, G * 0.08, 0));
      let xe = clampAnim((Math.abs(n.flipVelocity) - 0.5) / 2.5, 0, 1);
      (this.overlay(`Neck`, be * 0.08 * xe, 0, 0),
        this.overlay(`Head`, be * 0.14 * xe, 0, 0),
        this.overlay(
          `Arm_L`,
          -pe * 0.06,
          -z * 0.13 - B * 0.08 - U * 0.18 - pe * 0.32,
          z * 0.025 + B * 0.06 + U * 0.06 + H * 0.07,
        ),
        this.overlay(
          `Arm_R`,
          fe * 0.06,
          -z * 0.1 + B * 0.08 - U * 0.14 - fe * 0.27,
          z * 0.025 - B * 0.06 - U * 0.045 + H * 0.07,
        ));
      let Se = TUCK_CLIPS.reduce((total, tuckClip) => total + (this.actions[tuckClip]?.getEffectiveWeight() ?? 0), 0),
        Ce = l && !n.grind ? Math.min(1, 2 * Se) : 0;
      if (Ce > 0.001) for (let [tuckArm, t] of this.tuckArms) this.lend(tuckArm, t, Ce);
      let we = 0.36 * Se + 0.52 * I;
      if (we > 1e-4)
        for (let [item, t] of [
          [`L`, -1],
          [`R`, 1],
        ]) {
          let n = this.bones[`Elbow_${item}`],
            r = this.bones[`Hand_${item}`];
          !n ||
            !r ||
            (this.tipAbout(n.name, 0, 1, 0, -t * 0.06 * (Se + I)),
            this.switchAxis.copy(r.position).normalize(),
            n.quaternion.multiply(this.delta.setFromAxisAngle(this.switchAxis, t * we)));
        }
      let Te = l ? secondary.chestHit.value : 0,
        Ee = l ? secondary.headHit.value : 0,
        K = l ? secondary.armHit.value : 0;
      (this.overlay(`Torso`, Te * 0.35, 0, 0),
        this.overlay(`Spine`, Te * 0.4, 0, 0),
        this.overlay(`Neck`, Ee * 0.35, 0, 0),
        this.overlay(`Head`, Ee * 0.5, 0, 0),
        this.overlay(`Arm_L`, -K * 0.35, -K * 0.12, K * 0.24),
        this.overlay(`Arm_R`, -K * 0.28, K * 0.1, -K * 0.2),
        this.overlay(`Elbow_L`, K * 0.22, 0, 0),
        this.overlay(`Elbow_R`, K * 0.18, 0, 0));
      let Oe = this.railLook.update(e, l && n.grind, n.railSpin + (n.switchStance ? Math.PI : 0)),
        q = this.actions.RailSlide?.getEffectiveWeight() ?? 0,
        Ae = Math.max(n.airborne && q > 0.001 ? 1 - rangeEase(0, AIR_TUCK_SECONDS, n.airTime) : 0, releasingPress);
      if (q > 0.001 && this.bones.Head) {
        (this.root.getWorldQuaternion(this.switchRoot).invert(),
          this.bones.Head.getWorldQuaternion(this.switchParent),
          this.railDirection.set(0, 0, 1).applyQuaternion(this.switchParent).applyQuaternion(this.switchRoot));
        let e = (Oe - Math.atan2(this.railDirection.x, this.railDirection.z)) * q;
        (this.turnSwitch(`Neck`, e * 0.44), this.turnSwitch(`Head`, e * 0.56));
      }
      if (q > 0.001 && n.crashTime <= 0) {
        let e = rangeEase(0, 1, clampAnim(n.crouch, 0, 1)) * q;
        (this.overlay(`Torso`, CROUCH_LEAN.Torso * e, 0, 0),
          this.overlay(`Spine`, CROUCH_LEAN.Spine * e, 0, 0),
          this.tipDown(`Neck`, TUCK_HEAD_TIP.Neck * q),
          this.tipDown(`Head`, TUCK_HEAD_TIP.Head * q));
      }
      let je = n.crashTime <= 0 && !n.airborne ? rangeEase(0, 1, this.charged) * this.switchArms * (1 - q) : 0;
      ((this.switchLeanNow += (je - this.switchLeanNow) * (1 - Math.exp(-SWITCH_LEAN_RATE * e))),
        this.switchLeanNow > 0.001 &&
          (this.overlay(`Torso`, SWITCH_LEAN.Torso * this.switchLeanNow, 0, 0),
          this.overlay(`Spine`, SWITCH_LEAN.Spine * this.switchLeanNow, 0, 0)));
      let Me = Math.abs(r.steer) > 0.06 || r.forward || r.brake || r.grab ? 1 : 0,
        Ne = Math.max(clampAnim(n.spinTightness, 0, 1), clampAnim(n.flipTightness, 0, 1), this.grab, Me),
        Pe = n.airborne && !this.wasAirborne,
        Fe = (this.switchAirKeep =
          n.airborne && n.switchStance && !n.grind && n.crashTime <= 0
            ? Math.min(Pe ? 1 : this.switchAirKeep, 1 - Ne)
            : 0);
      (Pe && ((this.switchAirLook.value = Fe), (this.switchAirLook.velocity = 0)),
        this.switchAirLook.update(Fe, e, n.airborne ? 10 : SWITCH_LOOK_RATE));
      let Ie = Object.keys(this.actions).reduce(
          (total, item) => (item.startsWith(`Switch`) ? total + this.actions[item].getEffectiveWeight() : total),
          0,
        ),
        Le = this.switchAirLook.value * clampAnim(1 - Ie, 0, 1) * this.shoulder.value;
      if (Math.abs(Le) > 0.001) for (let item of [`Torso`, `Spine`, `Neck`, `Head`]) this.turnSwitch(item, SWITCH_AIR_TURN[item] * Le);
      this.fine &&
        ye * (1 - xe) > 0.001 &&
        this.bones.Spine &&
        (this.bones.Spine.getWorldQuaternion(this.gazeQ),
        this.gazeTarget.set(0, 0, 1).applyQuaternion(this.gazeQ).setY(0),
        this.gazeTarget.lengthSq() < 1e-6 && this.gazeTarget.set(0, 0, 1),
        this.gazeTarget
          .normalize()
          .applyAxisAngle(this.gazeAxis.set(0, 1, 0), (clampAnim(n.spinVelocity / 4, -1, 1) * Math.PI) / 4),
        this.aimFace(
          this.gazeTarget
            .multiplyScalar(0.55)
            .add(this.gazeAxis.set(0, -1, 0))
            .normalize(),
          ye * 0.75 * (1 - xe) * (1 - this.muteShare()),
          0.9,
        ));
      let Y = l ? clampAnim(n.landingSpin, -1, 1) : 0,
        Re = l ? clampAnim(n.landingFlip, -0.8, 0.8) : 0;
      if (
        (this.overlay(`Torso`, Re * 0.1, -Y * 0.12, -Y * 0.1),
        this.overlay(`Neck`, Re * 0.08, 0, Y * 0.045),
        this.overlay(`Arm_L`, 0, 0, Math.max(0, Y) * 0.45),
        this.overlay(`Arm_R`, 0, 0, Math.min(0, Y) * 0.45),
        l)
      ) {
        let response = this.landingMotion.response(`chest`);
        (this.landingRotation(`Torso`, response * 0.6),
          this.landingRotation(`Spine`, response * 0.4),
          this.landingRotation(`Neck`, (this.landingMotion.response(`head`) - response) * 0.35),
          this.landingRotation(`Head`, (this.landingMotion.response(`head`) - response) * 0.65));
        let t = this.landingMotion.response(`arms`);
        (this.landingRotation(`Arm_L`, t - response), this.landingRotation(`Arm_R`, t - response));
      }
      let Z = (1 - this.grab) * (1 - rangeEase(0.75, 1, A));
      if (j) {
        let e = Math.max(0, n.airTime),
          t = rangeEase(0, 0.18, e) * Z,
          r = Math.exp(-e * 1.7),
          i = Math.sin(e * 4) * Math.exp(-e * 0.8),
          a = -0.045 * r + clampAnim(-n.vy / 14, -1, 1) * 0.025,
          o = (0.072 + Math.sin(e * 1.6) * 0.02) * (1 - clampAnim(n.flipTightness, 0, 1) * 0.65 * (1 - clampAnim(_e, 0, 1))),
          s = 0.1 * clampAnim(_e, 0, 1);
        for (let [item, [n, r]] of [
          [`L`, -1],
          [`R`, 1],
        ].entries()) {
          let c = this.airSkis[item];
          ((c[0] = (a + r * o) * t),
            (c[1] = r * (i * 0.008 - s) * t),
            (c[2] = (value * 0.016 + r * i * 0.008) * t),
            this.skiRotation(n, c[0], c[1], c[2]));
        }
        this.airSkisAge = 0;
      } else if (Number.isFinite(this.airSkisAge)) {
        this.airSkisAge += e;
        let t = n.grind ? 1 - rangeEase(0, RAIL_AIR_SKIS_SECONDS, this.airSkisAge) : 0;
        if (t > 0)
          for (let [item, n] of [`L`, `R`].entries()) {
            let r = this.airSkis[item];
            this.skiRotation(n, r[0] * t, r[1] * t, r[2] * t);
          }
        else this.airSkisAge = 1 / 0;
      }
      this.railPress = 0;
      for (let bootTurn of this.footContact.bootTurns) bootTurn.identity();
      if (
        (!n.grind && !n.airborne && (this.barPress = 0), c && n.crashTime <= 0 && (n.grind || n.airborne) && q > 0.001)
      ) {
        let e = n.railSpin + (n.switchStance ? Math.PI : 0),
          t = Math.sin(e),
          r = t * 0.045 * q;
        n.grind && (this.barPress = rangeEase(0, 0.26, n.crouch));
        let i = n.grind ? this.barPress : this.barPress * (1 - rangeEase(0, BAR_PRESS_AIR_SECONDS, n.airTime)),
          a = Math.abs(t) * i,
          o = (1 - t * t) * i;
        this.railPress = a;
        let s = t >= 0,
          c = CARVE_REACH * i,
          l = -(s ? CARVE_LEAN_FORWARD : -CARVE_LEAN_BACK) * a - CARVE_LEAN_SIDE * o,
          u = -(s ? -CARVE_LEAN_BACK : CARVE_LEAN_FORWARD) * a - CARVE_LEAN_SIDE * o;
        (this.skiRotation(`L`, -r + l, 0, -c),
          this.skiRotation(`R`, r + u, 0, c),
          this.footContact.bootTurns[0].setFromEuler(this.angles.set(l, 0, -c, `YXZ`)),
          this.footContact.bootTurns[1].setFromEuler(this.angles.set(u, 0, c, `YXZ`)));
      }
      let landingAge = this.landingAge,
        Qe =
          l && !n.grind && !w && !C && landingAge < 0.9 ? landingAge * 10 * Math.exp(1 - landingAge * 10) * (0.2 + this.landingHardness * 0.8) : 0;
      if (Qe) {
        let e = clampAnim(n.landingSpin * 0.12 + n.spinVelocity * 0.008 + n.edge * 0.012, -0.035, 0.035);
        (this.skiRotation(`L`, 0, (e - 0.018) * Qe, 0), this.skiRotation(`R`, 0, (e + 0.018) * Qe, 0));
      }
      let nt = w ? shift : this.snowPress.shift * releasingPress,
        st = w ? this.snowPress.turn : this.snowPress.turn * releasingPress,
        St = this.pressShoulders.update(st, e),
        Ct = this.pressGaze.update(st, e);
      if (nt > 0) {
        let e = nt,
          t = this.snowPress.end > 0,
          n = St,
          r = rangeEase(0.6, 1.25, this.snowPress.pitch);
        (this.overlay(`Torso`, (t ? 1.4 + 0.5 * r : -0.2) * e, 0, 0),
          this.overlay(`Spine`, (t ? 0.25 : 0.025) * e, 0, 0),
          this.overlay(`Neck`, (t ? 0.16 : 0) * e, 0, 0),
          this.overlay(`Head`, (t ? 0.22 : 0.025) * e, 0, 0),
          this.turnSwitch(`Torso`, St * 0.38 * e),
          this.turnSwitch(`Spine`, St * 0.12 * e),
          this.turnSwitch(`Neck`, Ct * 0.09 * e),
          this.turnSwitch(`Head`, Ct * 0.16 * e));
        for (let [item, i] of [
          [`L`, -1],
          [`R`, 1],
        ]) {
          let a = (1 - i * n) * 0.5,
            o = t ? Math.min(1, Math.abs(n)) * a : 1;
          (this.overlay(
            `Arm_${item}`,
            MathUtils.lerp(-1.05, 0.25 - 1.2 * a, o) * e,
            -i * MathUtils.lerp(0.12, 0.16, o) * e,
            i * MathUtils.lerp(0.85, 0.38 + 1.65 * a, o) * e,
          ),
            this.overlay(`Elbow_${item}`, -0.1 * e, 0, 0));
        }
      }
      this.relaxAfterbangArms();
      let Tt = this.chargeArms * this.carveRoom * (1 - this.grab);
      this.switchArms += ((n.switchStance && !n.grind ? 1 : 0) - this.switchArms) * (1 - Math.exp(-8 * e));
      let Zt = 1 - (1 - MathUtils.lerp(WAY_CHARGE.rest, WAY_CHARGE.out, this.wayChosen)) * this.switchArms,
        Qt = 1 - (1 - WAY_CHARGE.turn) * this.switchArms,
        $t = (1 - this.wayChosen) * (1 - this.switchArms),
        en = MathUtils.lerp(Zt, 1, $t);
      if (Tt > 0)
        for (let [butterArm, t] of this.butterArms) {
          let n = butterArm.startsWith(`Arm_`),
            r = 1 - q * (1 - (n ? TUCK_ARM_KEEP.arm : TUCK_ARM_KEEP.joint));
          this.lend(
            butterArm,
            n ? this.armPose.slerpQuaternions(t, this.backArms.get(butterArm) ?? t, $t) : t,
            Tt * en * r * (n ? 1 : 1 - BACK_ARMS_SWITCH * $t),
          );
        }
      this.armsCharged > 0
        ? (this.unwindKeep = 1)
        : (this.unwindKeep =
            l && this.windAge > 0.1 ? Math.max(0, this.unwindKeep - UNWIND_RATE * e) : Math.min(this.unwindKeep, 1 - A));
      let tn = this.windNow * this.unwindKeep,
        nn = this.throwNow * this.unwindKeep,
        rn = this.armsWindNow * this.unwindKeep,
        an = this.armsThrowNow * this.unwindKeep;
      if (Math.abs(tn) > 0.001 || Math.abs(nn) > 0.001 || Math.abs(rn) > 0.001 || Math.abs(an) > 0.001) {
        let e = 1 + (SPIN_WIND_GAIN - 1) * q,
          t = 1 - GRAB_WIND_DAMP * this.grab;
        for (let item of [`Torso`, `Spine`, `Neck`, `Head`])
          this.turnSwitch(item, -SWITCH_TURN[item] * (item === `Torso` || item === `Spine` ? e : 1) * tn + WIND_TURN[item] * nn * t);
        for (let item of [`Arm_L`, `Arm_R`]) this.turnSwitch(item, -SWITCH_TURN.arms * Qt * rn + WIND_TURN.arms * Qt * an);
      }
      let on =
        n.airborne && n.crashTime <= 0 && !n.grind && this.fine
          ? this.chargeSpread * this.carveRoom * (1 - this.grab)
          : 0;
      for (let [lastJoint, r] of this.lastJoints) {
        if (!this.overlaid.has(lastJoint)) {
          let e = this.restored.get(lastJoint) ?? new Quaternion();
          (e.copy(lastJoint.quaternion), this.restored.set(lastJoint, e), this.touched.add(lastJoint));
        }
        let i = /^(Arm_|Elbow_|Hand_)/.test(lastJoint.name),
          a = /^(Torso|Spine|Neck|Head)$/.test(lastJoint.name),
          o = l && !w && !E && this.landingAge < 0.2 && !this.landingFromGrab,
          s =
            E && (i || a)
              ? 4.5
              : o && a
                ? 14
                : o && i
                  ? 16
                  : a
                    ? /^(Head|Neck)$/.test(lastJoint.name)
                      ? 12
                      : 8
                    : l && i
                      ? 5.5
                      : 9;
        !((Ae > 0 || on > 0) && /^(Leg_|Knee_|Foot_)/.test(lastJoint.name)) &&
        (n.airborne || this.wasAirborne || (l && (i || a))) &&
        r.angleTo(lastJoint.quaternion) > s * e
          ? (r.rotateTowards(lastJoint.quaternion, s * e), lastJoint.quaternion.copy(r))
          : r.copy(lastJoint.quaternion);
      }
      let signatureAirTime = n.airTime;
      if (((this.pressing = 0), l)) {
        let pressing = Math.max(
          w ? 1 : O,
          this.releasingPress,
          [`NoseButterLeft`, `NoseButterRight`, `TailButterLeft`, `TailButterRight`].reduce(
            (total, item) => total + (this.actions[item]?.getEffectiveWeight() ?? 0),
            0,
          ),
        );
        ((this.pressing = pressing),
          (this.barSettle = n.grind ? (this.wasAirborne ? 0 : Math.min(1, this.barSettle + e / RAIL_AIR_SKIS_SECONDS)) : 1));
        let r = this.chargeSpread * this.carveRoom * clampAnim(1 - pressing, 0, 1),
          i = CARVE_ROOM_SHARE * r,
          a =
            this.board || w || !Number.isFinite(this.landingAge)
              ? 0
              : rangeEase(LANDING_HARDNESS_MIN, 1, this.landingHardness) *
                rangeEase(0, LANDING_RISE_SECONDS, this.landingAge) *
                (1 - rangeEase(LANDING_HOLD_FROM, LANDING_HOLD_TO, this.landingAge)) *
                this.carveRoom *
                clampAnim(1 - pressing, 0, 1);
        this.fine
          ? this.footContact.update(
              0,
              pressing,
              n.grind ? void 0 : o,
              n.grind ? RAIL_PRESS_DROP * this.railPress : Qe * 0.022 + i + BUTTER_DROP * a,
              n.grind ? 0 : this.carveLook,
              6 * e,
              -CARVE_DROP * q - (n.grind ? 0 : GRIND_DROP * r),
              n.grind ? s : void 0,
              q,
              this.barSettle,
              this.releasingPress,
              w ? this.snowPress : void 0,
              n.grind ? 0 : this.keptBend(),
              e,
              n.grind ? 0 : Math.max(r, a),
            )
          : n.grind || this.footContact.sink(SNOW_SINK_SHARE * this.keptBend());
        for (let [lastJoint, t] of this.lastJoints) /^(Leg_|Knee_|Foot_)/.test(lastJoint.name) && t.copy(lastJoint.quaternion);
        if (this.fine && !w && !E && (this.wasAirborne || this.landingAge < 0.4)) {
          this.grabContact.update(NO_GRAB_HANDS, NO_GRAB_HANDS, e, this.landingAge < 0.2 && !this.landingFromGrab ? 5.4 : 4.2);
          for (let [lastJoint, t] of this.lastJoints) /^(Arm_|Elbow_|Hand_)/.test(lastJoint.name) && t.copy(lastJoint.quaternion);
        } else this.grabContact.reset();
      } else if (n.airborne && n.crashTime <= 0) {
        this.fine &&
          this.footContact.update(
            0.2 + A * 0.14 * (1 - this.muteWeight()),
            0,
            void 0,
            0,
            0,
            1 / 0,
            -CARVE_DROP * q,
            void 0,
            q,
            1,
            Ae,
            this.butterAir ? this.snowPress : void 0,
            0,
            e,
            on,
          );
        // Capture the normal foot-IK pose BEFORE adding the signature pose. Saving the
        // signature result into lastJoints fed it back as next frame's base, then
        // added the signature again, producing runaway leg twists and full rotations.
        for (let [lastJoint, t] of this.lastJoints) /^(Leg_|Knee_|Foot_)/.test(lastJoint.name) && t.copy(lastJoint.quaternion);
        // The signature changes Arm/Elbow/Hand too; capture their *original*
        // smoothing baseline before the authored signature pose. The old order saved
        // the signature arms into lastJoints and reapplied them each frame.
        const sigHistory = this.grabStyle >= 4 && this.grabStyle <= 7 && this.grab > 0.001;
        if (sigHistory) for (let [lastJoint, t] of this.lastJoints) /^(Arm_|Elbow_|Hand_)/.test(lastJoint.name) && t.copy(lastJoint.quaternion);
        sigGrab(this, this.grabStyle, this.grab, signatureAirTime);
        let t = { mute: 0, tail: 0, japan: 0 },
          n = { mute: 0, tail: 0, japan: 0 },
          i = 1 - clampAnim(Tt / SPIN_ARMS_SHARE, 0, 1);
        for (let [item, r] of Object.entries(this.actions)) {
          let a = clipKind(item);
          a && ((a.left ? n : t)[a.kind] += r.getEffectiveWeight() * i);
        } // The original Mute/Tail/Japan hand solver must never compete with the
        // signature solver. Keep signature chain.valid between frames so its target
        // travels smoothly, and reset the chains only after the grab is released.
        if (this.grabStyle >= 4 && this.grabStyle <= 7) {
          if (!this.fine || (E && !r.grab) || this.grab <= 0.001) this.grabContact.reset();
        } else if (!this.fine || (E && !r.grab)) this.grabContact.reset();
        else this.grabContact.update(t, n, e, 4.2 / Math.max(0.001, 1 - this.throwWait * (1 - this.grab))); // Classic grabs record the normal post-contact arm baseline. Signature
        // arms are fully authored in their distinct pose profiles above, with their
        // base state captured BEFORE the authored overlay. Do not apply the old
        // two-bone ski-contact solver on top: it has unstable elbow singularities
        // for these extreme poses and causes hand/arm flinging in the Locker.
        if (!sigHistory)
          for (let [lastJoint, t] of this.lastJoints) /^(Arm_|Elbow_|Hand_)/.test(lastJoint.name) && t.copy(lastJoint.quaternion);
      } else this.grabContact.reset();
      this.swapFree += (1 - Math.max(O, releasingPress) - this.swapFree) * (1 - Math.exp(-12 * e));
      let sn = l ? k * (1 - rangeEase(0.9, 0.995, Math.abs(this.shoulder.value))) * this.swapFree : 0;
      (this.switchSwapPoles(sn), // Only one pole controller may own the pole bones at a time. Ordinary skiing
        // uses PoleGrip; an airborne signature pose instead directly aims both shafts
        // down and back in the rider's own space.
        this.fine &&
          !(n.airborne && this.grabStyle >= 4 && this.grabStyle <= 7 && this.grab > 0.001) &&
          this.poleGrip.update(e, l && !n.grind && !o?.upright, poleMotion, k, sn),
        sigPoles(this, this.grabStyle, n.airborne ? this.grab : 0, e),
        this.skiCurve.update(w ? this.snowPress.compression : this.snowPress.compression * releasingPress, this.snowPress.end),
        (this.wasAirborne = n.airborne),
        this.cloth.update());
    }
    boardWeights(e, t, n, r) {
      let weights = this.weights,
        a = {
          BoardRide: 0,
          BoardTuck: 0,
          BoardCarveToe: 0,
          BoardCarveHeel: 0,
          BoardAir: 0,
          BoardGrab: 0,
          BoardNose: 0,
          BoardMethod: 0,
          BoardLand: 0,
          BoardLandHard: 0,
          BoardCharge: 0,
        },
        o = (e) => (this.actions[e] ? e : `BoardGrab`);
      for (let [item, n] of Object.entries(weights))
        if (!(!n || item.startsWith(`Board`))) {
          if (item === `GetUp`) {
            let t = rangeEase(0.55, 1, e.recovery);
            ((a.BoardLandHard += n * (1 - t)), (a.BoardRide += n * t));
          } else if (item.includes(`Grab`))
            a[clipKind(item)?.kind === `tail` ? o(`BoardNose`) : clipKind(item)?.kind === `japan` ? o(`BoardMethod`) : `BoardGrab`] += n;
          else if (/^(Air|Spin|FrontFlip|BackFlip|Cork|Bio)/.test(item)) a.BoardAir += n;
          else if (item.startsWith(`LandHard`)) a.BoardLandHard += n;
          else if (item.startsWith(`Land`)) a.BoardLand += n;
          else if (/Carve|Shift/.test(item)) {
            let e = item.startsWith(`Shift`) ? 0.35 : 1;
            ((a[item.includes(`Right`) ? `BoardCarveToe` : `BoardCarveHeel`] += n * e),
              (a[item.includes(`Tuck`) ? `BoardTuck` : `BoardRide`] += n * (1 - e)));
          } else item.includes(`Tuck`) ? (a.BoardTuck += n) : (a.BoardRide += n);
          weights[item] = 0;
        }
      let s = a.BoardRide + a.BoardTuck + a.BoardCarveToe + a.BoardCarveHeel,
        c = (e.switchStance ? e.edge > 0 : e.edge < 0) ? `BoardCarveToe` : `BoardCarveHeel`,
        l = clampAnim(Math.abs(e.edge), 0, 1) * 0.55 * s * (1 - r);
      if (t && !e.grind && l > a[c]) {
        let e = s - a[c],
          t = e > 1e-6 ? (s - l) / e : 0;
        for (let item of [`BoardRide`, `BoardTuck`, `BoardCarveToe`, `BoardCarveHeel`]) item !== c && (a[item] *= t);
        a[c] = l;
      }
      if ((n && ((a.BoardCharge = a.BoardTuck), (a.BoardTuck = 0)), r > 0)) {
        let e = a.BoardRide * BOARD_RIDE_SHARE * r;
        ((a.BoardRide -= e), (a.BoardCharge += e));
      }
      let u = e.switchStance && this.actions.BoardRideMirror ? `Mirror` : ``;
      for (let [item, t] of Object.entries(a)) this.actions[item + u] && (weights[item + u] = t);
    }
    leadBoard(e, t, n) {
      let r = (e) =>
          (this.actions[e]?.getEffectiveWeight() ?? 0) + (this.actions[`${e}Mirror`]?.getEffectiveWeight() ?? 0),
        i = t && !e.grind ? clampAnim(e.switchStance ? e.edge : -e.edge, -1, 1) : 0;
      this.boardLead += (i - this.boardLead) * (1 - Math.exp(-9 * n));
      let a = clampAnim(this.boardLead - (r(`BoardCarveToe`) - r(`BoardCarveHeel`)), -1, 1) * BOARD_TIP_GAIN;
      (this.tipAbout(`Torso`, 0, 0, 1, a * 0.35), this.tipAbout(`Spine`, 0, 0, 1, a * 0.65));
    }
    relaxOnTow(e) {
      if (this.board) {
        this.boardTow.update(e);
        return;
      }
      (this.overlay(`Spine`, -0.045, 0, 0.025),
        this.overlay(`Head`, 0, -0.08, 0),
        this.footContact.update(0, 0, { ...e, upright: !0 }),
        this.cloth.update());
    }
    dispose() {
      (this.mixer.stopAllAction(),
        this.mixer.uncacheRoot(this.mixer.getRoot()),
        this.restored.clear(),
        this.touched.clear());
    }
  };
export { scaleLook as i, CarveCommitment as n, carveLookAmount as r, RiderAnimator as t };
