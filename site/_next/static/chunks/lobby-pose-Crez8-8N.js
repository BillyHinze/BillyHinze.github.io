var BARE_POSE = {
    yaw: -0.3,
    head: [0.25, 0.28],
    handR: [0.34, 1.12, 0.15],
    handL: [-0.32, 0.95, 0.12],
    skis: { at: [0.38, 0.86, 0.15], dir: [-0.03, 1, 0], step: [0.14, 0, -0.015] },
    poles: { at: [-0.32, 0.925, 0.12], dir: [-0.3, -0.95, 0.12], step: [-0.03, 0, 0] },
  },
  POSES = {
    hold: { yaw: 0, head: [0, 0.34] },
    lean: {
      yaw: -0.38,
      head: [0.3, 0.3],
      handR: [0.34, 1.12, 0.15],
      handL: [-0.18, 1.04, 0.32],
      skis: { at: [0.38, 0.86, 0.15], dir: [-0.03, 1, 0], step: [0.14, 0, -0.015] },
      poles: { at: [-0.18, 1.02, 0.32], dir: [-0.12, -1, 0.2], step: [-0.03, 0, 0] },
      bare: BARE_POSE,
    },
    restLeft: {
      yaw: 0.3,
      head: [-0.25, 0.28],
      handL: [-0.34, 1.12, 0.15],
      handR: [0.32, 0.95, 0.12],
      skis: { at: [-0.38, 0.86, 0.15], dir: [0.03, 1, 0], step: [-0.14, 0, -0.015] },
    },
    restRight: BARE_POSE,
  },
  SPOT_POSES = { you: `hold`, 0: `lean`, 1: `restLeft`, 2: `restRight` },
  SPOT_OFFSETS = { hold: [0.31, 0.38], lean: [0.27, 0.29], restLeft: [0.3, 0.38], restRight: [0.35, 0.3], board: [0.42, 0.24] },
  LOBBY_SCALE = 1.07;
export { LOBBY_SCALE as i, POSES as n, SPOT_POSES as r, SPOT_OFFSETS as t };
