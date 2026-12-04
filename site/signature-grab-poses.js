/**
 * STEEZ8 signature ski grabs (IDs 4-7): Blunt, Rocket Air, True Nose, Back
 * Scratcher.
 *
 * All joint rotations are radians in the rig's YXZ overlay order, added on top
 * of the in-air grab clip every frame. They were solved on the real rider rig
 * (rider-v20, December 2026) so each grabbing hand ends on the ski: within a
 * few millimetres of the point `grips[side].along` metres from the binding
 * (+ toward the nose, - toward the tail). The solver also kept knees and
 * elbows bending the natural way, the skis square to the shins (ski boots),
 * the hands outside the body and the chest up. They are fixed constants, not
 * a runtime IK solver: a second IK pass on the same arm caused elbow flips and
 * wrist twisting. Scores, IDs and the input log are unchanged; only the
 * animation differs.
 */
const pose = (id, name, skeleton, skis, grips) =>
  Object.freeze({
    id, name,
    skeleton: Object.freeze(skeleton),
    skis: Object.freeze(skis),
    grips: Object.freeze(grips),
  });

const freezeBones = bones =>
  Object.freeze(Object.fromEntries(Object.entries(bones).map(([name, values]) =>
    [name, Object.freeze(values)])));

export const SIGNATURE_GRAB_POSES = Object.freeze({
  4: pose(4, "Blunt",
    freezeBones({
      // Kick the right ski back until its tail points up behind you; the right hand holds the very end of the tail. Left leg stays long, left arm out front.
      Torso: [-.026, .18, .22], Spine: [1.026, -.19, -.32],
      Neck: [-.1, .16, -.1], Head: [-.12, .19, -.08],
      Leg_L: [.48, -.09, -.2], Knee_L: [-.88, .193, -.1],
      Foot_L: [.18, -.06, -.14], Leg_R: [1.22, -.306, .275],
      Knee_R: [.001, .286, .289], Foot_R: [.644, .225, .863],
      Arm_L: [-.242, -1.693, -.111], Elbow_L: [-.524, -.05, 1.41],
      Hand_L: [-1.124, .078, .403], Arm_R: [.17, .763, -.52],
      Elbow_R: [.325, 1.232, -.14], Hand_R: [.301, .025, .369],
    }),
    Object.freeze({ L: [.16, -.13, -.12], R: [.06, -.22, -.16] }),
    Object.freeze({ R: Object.freeze({ ski: "same", along: -.62 }) })
  ),
  5: pose(5, "Rocket Air",
    freezeBones({
      // Shoot both skis forward with long legs and the tips up; each hand holds its own ski about a hand's length behind the tip.
      Torso: [1.44, 0, -.04], Spine: [-.94, .012, 0],
      Neck: [-.18, 0, 0], Head: [-.12, .06, 0],
      Leg_L: [-.1, .94, -.27], Knee_L: [-.378, -.505, -.385],
      Foot_L: [-.017, -.194, 1.554], Leg_R: [.108, -.62, .534],
      Knee_R: [-.432, .598, .388], Foot_R: [-.199, .04, -1.747],
      Arm_L: [-.602, .641, -.18], Elbow_L: [-.068, .57, -.469],
      Hand_L: [.097, -.119, -.458], Arm_R: [-.42, -.394, .579],
      Elbow_R: [-.048, .287, -.877], Hand_R: [-.062, .297, .383],
    }),
    Object.freeze({ L: [-.465, .162, .863], R: [-.396, -.486, -.768] }),
    Object.freeze({ L: Object.freeze({ ski: "same", along: .55 }), R: Object.freeze({ ski: "same", along: .55 }) })
  ),
  6: pose(6, "True Nose",
    freezeBones({
      // Pull the left knee to the chest and stand that ski upright beside you; the left hand holds its nose. Right leg long, right arm out for balance.
      Torso: [-.217, -.685, .3], Spine: [-.14, -.175, .058],
      Neck: [-.18, .12, -.07], Head: [-.15, .22, .05],
      Leg_L: [1.48, 1.04, -.548], Knee_L: [-.446, .445, .2],
      Foot_L: [.1, .805, -1.296], Leg_R: [.54, .05, .14],
      Knee_R: [-.411, -.206, -.08], Foot_R: [.1, .06, .12],
      Arm_L: [-.772, .675, -.098], Elbow_L: [.776, .586, -.828],
      Hand_L: [.725, .52, -.396], Arm_R: [.21, 1.317, -.02],
      Elbow_R: [.31, .663, .04], Hand_R: [-1.274, .456, .974],
    }),
    Object.freeze({ L: [1.619, -1.463, .907], R: [-.12, .1, -.13] }),
    Object.freeze({ L: Object.freeze({ ski: "same", along: .55 }) })
  ),
  7: pose(7, "Back Scratcher",
    freezeBones({
      // Fold both knees so the skis hang straight down behind you with the tails up at helmet height. No hand on the skis: arms out wide for balance.
      Torso: [-.689, .13, -.12], Spine: [.027, .06, -.06],
      Neck: [.17, -.11, .05], Head: [.18, -.09, .05],
      Leg_L: [1.433, -.328, -.109], Knee_L: [-.039, -.47, -.48],
      Foot_L: [.205, .37, -.133], Leg_R: [1.28, .09, .14],
      Knee_R: [-.089, -.33, -.32], Foot_R: [-.117, .141, .114],
      Arm_L: [-.2, -1.06, .005], Elbow_L: [-.415, .3, .124],
      Hand_L: [.17, -.034, -.314], Arm_R: [-.507, 1.005, -.66],
      Elbow_R: [-.518, -.237, -.357], Hand_R: [.262, .029, .375],
    }),
    Object.freeze({ L: [.18, -.12, -.05], R: [.522, .12, .112] }),
    Object.freeze({})
  ),
});

export const SIGNATURE_GRAB_IDS = Object.freeze([4, 5, 6, 7]);

/**
 * Snowboard signature grabs (same stable IDs as the ski grabs).
 *
 * The board is attached to the boots, so a snowboard grab needs a real
 * board-grab clip underneath to put a hand on the board: `base` is the ski
 * grab clip name the board mapper converts (MuteGrab -> BoardGrab,
 * TailGrab -> BoardNose, JapanGrab -> BoardMethod). `skeleton` is an authored
 * upper-body overlay in the same YXZ radians as the ski profiles, applied
 * on top of that clip every frame (the mixer re-samples the clip first, so
 * nothing accumulates). Feet are never overlaid: the board stays bound to the
 * bindings.
 *
 * The torso, grabbing arm and elbow angles were solved in the real rig (Locker
 * preview, rider-v20) so the grabbing hand ends within ~7 cm of the board's
 * axis at `grip.along`: board position in rear-to-front boot spacings, 0 at
 * the rear boot, about 2.4 at the nose, negative toward the tail. They are
 * fixed constants, not a runtime IK solver. tests/signature-grab-poses.test.mjs
 * and scripts/locker-browser-smoke.mjs check them.
 */
const boardPose = (id, name, base, grip, skeleton) =>
  Object.freeze({ id, name, base, grip: Object.freeze(grip), skeleton: freezeBones(skeleton) });
export const BOARD_SIGNATURE_POSES = Object.freeze({
  // Rig convention: the nose is past Foot_R, so Hand_R is the front hand and
  // Hand_L the rear hand. "heel" = hand on the side away from the bent knees.
  4: boardPose(4, "Stalefish", "MuteGrab", { hand: "L", along: .15, edge: "heel" }, {
    // Rear hand behind the back leg to the heel edge; chest opens to the
    // grab while the head stays up and looks down the line.
    Torso: [-.20, -.60, .40], Spine: [-.12, -.36, .24],
    Arm_L: [.40, .30, 0], Elbow_L: [-.075, -.20, .05],
    Neck: [-.04, -.20, 0], Head: [-.06, -.30, 0],
  }),
  5: boardPose(5, "Melon", "JapanGrab", { hand: "R", along: .8, edge: "heel" }, {
    // Front hand behind the front leg to the heel edge; the head looks over
    // the lead shoulder.
    Torso: [0, 0, -.40], Spine: [0, 0, -.24],
    Elbow_R: [.275, 0, 0],
    Neck: [-.08, .20, -.02], Head: [-.10, .30, -.04],
  }),
  6: boardPose(6, "Tailfish", "MuteGrab", { hand: "L", along: -.9 }, {
    // Rear hand reaches all the way back to the tail.
    Torso: [.10, -.50, -.40], Spine: [.06, -.30, -.24],
    Arm_L: [0, -.10, -.05], Elbow_L: [.025, -.25, .10],
    Neck: [-.04, -.22, 0], Head: [-.06, -.32, 0],
  }),
  7: boardPose(7, "Seatbelt", "JapanGrab", { hand: "R", along: -.56 }, {
    // Front hand reaches across the body to the tail: deep cross-body twist.
    Torso: [-.375, .40, .225], Spine: [-.225, .24, .135],
    Arm_R: [.575, .375, -.10], Elbow_R: [-.375, .025, -.05],
    Neck: [-.08, -.30, 0], Head: [-.12, -.42, 0],
  }),
});

/** Base grab clip for a snowboard signature grab (rider-animation uses it). */
export function boardGrabBase(style) {
  return BOARD_SIGNATURE_POSES[style]?.base ?? "MuteGrab";
}

export function isSignatureGrab(style) {
  return Number.isInteger(style) && Object.hasOwn(SIGNATURE_GRAB_POSES, style);
}
export function signatureGrip(style, side) {
  if (side !== "L" && side !== "R") return null;
  return SIGNATURE_GRAB_POSES[style]?.grips[side] ?? null;
}
function clamp01(value) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}
function smooth(value) {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
}

/**
 * Snowboard signature overlay. Same baseline rule as the ski poses: the
 * controller has already saved its smoothing baseline, and every frame
 * recomputes the overlay from that baseline (never from last frame's pose).
 */
function applyBoardSignaturePose(controller, style, strength, airTime, step) {
  // The board path has no per-joint smoothing, so the overlay itself must be
  // continuous: changing grab mid-air fades the old profile out and the new
  // one in (~0.17 s each way) instead of snapping. A new jump (airTime went
  // backwards) starts directly on the current style; `strength` fades it in.
  const blend = controller.boardSignatureBlend ??= { style, weight: 1, airTime: 0 };
  const time = Number.isFinite(airTime) ? airTime : 0;
  const dt = Number.isFinite(step) && step > 0 ? Math.min(step, .05) : 1 / 60;
  if (time < blend.airTime - 1e-6) { blend.style = style; blend.weight = 1; }
  blend.airTime = time;
  if (blend.style !== style) {
    blend.weight -= dt * 6;
    if (blend.weight <= 0) { blend.style = style; blend.weight = 0; }
  } else blend.weight = Math.min(1, blend.weight + dt * 6);
  const profile = BOARD_SIGNATURE_POSES[blend.style];
  if (!profile) return false;
  const weight = smooth(strength) * smooth(blend.weight);
  if (weight < .0001) return false;
  const settle = Math.sin(time * 2.15) * .008 * weight;
  for (const [bone, angle] of Object.entries(profile.skeleton)) {
    const breath = bone === "Spine" || bone === "Torso" ? settle : 0;
    controller.overlay(bone,
      angle[0] * weight + breath, angle[1] * weight, angle[2] * weight);
  }
  if (typeof window !== "undefined" &&
      (window.__steez8GrabDebugEnabled || new URLSearchParams(window.location.search).has("grabDebug"))) {
    const names = ["Torso", "Spine", "Neck", "Head", "Leg_L", "Leg_R", "Knee_L", "Knee_R",
      "Foot_L", "Foot_R", "Arm_L", "Arm_R", "Elbow_L", "Elbow_R", "Hand_L", "Hand_R"];
    window.__steez8SignaturePose = {
      id: style, name: profile.name, board: true, stage: "board", strength: +weight.toFixed(3),
      joints: Object.fromEntries(names.map(name =>
        [name, controller.bones?.[name]?.quaternion?.toArray().map(v => +v.toFixed(4)) ?? null])),
      grip: boardGripGeometry(controller, profile.grip.hand),
    };
    window.__steez8BoardAnimator = controller;
  }
  return true;
}

/**
 * Debug-only measurement (allocates): where the grabbing hand is relative to
 * the board axis through both boots. dist = metres from the axis, along =
 * position in boot spacings from the rear boot (Foot_L) toward the nose,
 * side < 0 = heel side (away from the bent knees).
 */
export function boardGripGeometry(controller, hand) {
  const bones = controller?.bones;
  if (!bones?.Foot_L || !bones.Foot_R || !bones["Hand_" + hand] || !bones.Knee_L || !bones.Knee_R) return null;
  controller.root?.updateWorldMatrix?.(true, true);
  const at = name => { const v = bones[name].getWorldPosition(bones[name].position.clone()); return [v.x, v.y, v.z]; };
  const rear = at("Foot_L"), front = at("Foot_R"), axis = front.map((v, i) => v - rear[i]);
  const length = Math.hypot(...axis), unit = axis.map(v => v / length);
  const offset = name => { const p = at(name).map((v, i) => v - rear[i]); const t = p.reduce((s, v, i) => s + v * unit[i], 0); return { t, perp: p.map((v, i) => v - t * unit[i]) }; };
  const handAt = offset("Hand_" + hand);
  const knees = [offset("Knee_L"), offset("Knee_R")];
  const toe = knees[0].perp.map((v, i) => (v + knees[1].perp[i]) / 2); toe[1] = 0;
  const toeLength = Math.hypot(...toe) || 1, flat = handAt.perp.slice(); flat[1] = 0;
  return {
    hand,
    dist: +Math.hypot(...handAt.perp).toFixed(3),
    along: +(handAt.t / length).toFixed(2),
    side: +(flat.reduce((s, v, i) => s + v * toe[i] / toeLength, 0)).toFixed(3),
  };
}

/**
 * Debug-only measurement (allocates): metres from the grabbing palm (the pole
 * socket in the hand) to the point `along` metres from the binding on the
 * same-side ski. It reflects the previous frame's pose.
 */
export function skiGripDistance(controller, side, along) {
  const bones = controller?.bones;
  const ski = bones?.["Ski_" + side], end = bones?.[(along >= 0 ? "SkiNose_" : "SkiTail_") + side], palm = bones?.["Pole_" + side];
  if (!ski || !end || !palm) return null;
  controller.root?.updateWorldMatrix?.(true, true);
  const at = bone => bone.getWorldPosition(bone.position.clone());
  const s = at(ski), e = at(end), p = at(palm);
  const target = e.sub(s).normalize().multiplyScalar(Math.abs(along)).add(s);
  return +p.distanceTo(target).toFixed(3);
}

/**
 * The body pose is applied after the normal foot-contact IK and before arm
 * IK. The animation controller stores its smoothed leg and arm baselines
 * before adding the procedural signature poses. Otherwise those extra joint
 * rotations leak into the next frame's baseline and compound endlessly.
 */
export function applySignatureGrabPose(controller, style, strength, airTime = 0, step) {
  if (controller?.board) return applyBoardSignaturePose(controller, style, strength, airTime, step);
  const profile = SIGNATURE_GRAB_POSES[style];
  if (!profile) return false;
  const weight = smooth(strength);
  if (weight < .0001) return false;
  const settle = Math.sin((Number.isFinite(airTime) ? airTime : 0) * 2.15) * .010 * weight;
  for (const [bone, angle] of Object.entries(profile.skeleton)) {
    // Motion is centred on the held silhouette; no abrupt new spin/flip input.
    const breath = bone === "Spine" || bone === "Torso" ? settle : 0;
    controller.overlay(bone,
      angle[0] * weight + breath, angle[1] * weight, angle[2] * weight);
  }
  for (const [side, angles] of Object.entries(profile.skis)) {
    controller.skiRotation(side,
      angles[0] * weight, angles[1] * weight, angles[2] * weight);
  }
  if (typeof window !== "undefined" &&
      (window.__steez8GrabDebugEnabled || new URLSearchParams(window.location.search).has("grabDebug"))) {
    const names = ["Torso", "Leg_L", "Leg_R", "Knee_L", "Knee_R", "Foot_L", "Foot_R", "Arm_L", "Arm_R"];
    window.__steez8SignaturePose = {
      id: style, name: profile.name, activeGrips: Object.keys(profile.grips).length, stage: "body", strength: +weight.toFixed(3),
      joints: Object.fromEntries(names.map(name =>
        [name, controller.bones?.[name]?.quaternion?.toArray().map(v => +v.toFixed(4)) ?? null])),
      grips: Object.fromEntries(Object.entries(profile.grips).map(([side, grip]) => [side, skiGripDistance(controller, side, grip.along)])),
    };
  }
  return true;
}

/**
 * Point the signature-grab poles down and slightly back in the RIDER'S space.
 * The original PoleGrip controller targets skiing hand positions and must not
 * also run while the hand/arm rig uses extreme signature-grab poses.
 *
 * Work in each pole's PARENT space rather than applying repeated corrections
 * to its previous angle. This prevents pole rotation from accumulating and
 * works identically in Chromium and WebKit regardless of frame rate.
 */
export function stabilizeSignaturePoles(controller, style, strength, step = 1 / 60) {
  if (!isSignatureGrab(style) || controller?.board || !(strength > .001)) return false;
  const fade = smooth(strength);
  const rootRotation = controller.root.getWorldQuaternion(controller.switchRoot);
  let adjusted = 0;
  for (const side of ["L", "R"]) {
    const pole = controller.bones[`Pole_${side}`];
    if (!pole?.parent) continue;
    // Record the original animation pose for the next frame's restore pass.
    // Never leave a modified pole quaternion in the next frame's base.
    controller.overlay(pole.name, 0, 0, 0);
    // Desired pole direction in rider/root space: down and slightly outward/
    // behind. Convert it to the hand bone's LOCAL coordinates.
    controller.gazeTarget.set(side === "L" ? -.22 : .22, -1, -.38)
      .normalize().applyQuaternion(rootRotation);
    pole.parent.getWorldQuaternion(controller.swapParent).invert();
    controller.gazeTarget.applyQuaternion(controller.swapParent).normalize();
    controller.swapClip.setFromUnitVectors(
      controller.gazeFace.set(0, -1, 0), controller.gazeTarget
    ).normalize();
    // Local -Y is the shaft axis; point it toward the stable target.
    // Only the grab fade-in/out blends back toward the normal pole pose.
    pole.quaternion.slerp(controller.swapClip, fade).normalize();
    adjusted++;
  }
  if (adjusted && typeof window !== "undefined" &&
      (window.__steez8GrabDebugEnabled || new URLSearchParams(window.location.search).has("grabDebug")) &&
      window.__steez8SignaturePose?.id === style) {
    const sample = window.__steez8SignaturePose;
    for (const name of ["Elbow_L", "Elbow_R", "Hand_L", "Hand_R", "Pole_L", "Pole_R"]) {
      sample.joints[name] = controller.bones[name]?.quaternion?.toArray()
        .map(v => +v.toFixed(4)) ?? null;
    }
    sample.poleAlignment = {};
    for (const side of ["L", "R"]) {
      const pole = controller.bones[`Pole_${side}`];
      if (!pole) continue;
      pole.getWorldQuaternion(controller.swapClip);
      controller.gazeFace.set(0, -1, 0).applyQuaternion(controller.swapClip).normalize();
      controller.gazeTarget.set(side === "L" ? -.22 : .22, -1, -.38)
        .normalize().applyQuaternion(rootRotation);
      sample.poleAlignment[side] = +controller.gazeFace.dot(controller.gazeTarget).toFixed(3);
    }
  }
  return adjusted > 0;
}
