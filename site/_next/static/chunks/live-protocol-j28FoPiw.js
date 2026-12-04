var ROOM_CAPACITY = Object.freeze(
    Object.assign(Object.create(null), {
      nordryggen: 30,
      apex: 30,
      ridgeline: 30,
      northpole: 30,
      shirakumo: 20,
      bigair: 20,
      forestline: 30,
      halfpipe: 20,
    }),
  ),
  overflowCapacity = (e) => Math.ceil((e * 2) / 3),
  roomName = (e, t) => (t <= 1 ? e : `${e}-${t}`);
function parseRoom(base) {
  if (ROOM_CAPACITY[base] !== void 0) return { base: base, n: 1 };
  let n = /^([a-z]+)-([1-9][0-9]?)$/.exec(base),
    r = n ? Number(n[2]) : 0;
  return n && ROOM_CAPACITY[n[1]] !== void 0 && r >= 2 && r <= 30 ? { base: n[1], n: r } : null;
}
function isPosePacket(bytes) {
  if (bytes.byteLength !== 98 && bytes.byteLength !== 194) return !1;
  let dataView = new DataView(bytes),
    n = dataView.getUint8(0);
  if ((n !== 1 && n !== 2) || bytes.byteLength !== (n === 1 ? 98 : 194)) return !1;
  let r = dataView.getFloat32(2, !0);
  if (!Number.isFinite(r) || r < 0 || r > 1e9) return !1;
  for (let j = 0; j < 6; j++) {
    let n = dataView.getFloat32(6 + j * 4, !0);
    if (!Number.isFinite(n) || Math.abs(n) > (j < 4 ? 1e5 : 1e6)) return !1;
  }
  let i = 0;
  for (let j = 0; j < 4; j++) i += (dataView.getInt16(86 + j * 2, !0) / 32767) ** 2;
  return i > 0.95 && i < 1.05;
}
function splitPoseBatch(bytes) {
  if (bytes.byteLength < 4) return [];
  let dataView = new DataView(bytes),
    n = [];
  if (dataView.getUint8(0) !== 3) return n;
  let r = 4;
  for (let i = dataView.getUint16(2, !0); i > 0 && r + 2 <= bytes.byteLength; i--) {
    let i = dataView.getUint16(r, !0);
    if (r + 2 + i > bytes.byteLength) break;
    (n.push(bytes.slice(r + 2, r + 2 + i)), (r += 2 + i));
  }
  return n;
}
var ACTIVITIES = [`ride`, `lift`, `replay`, `results`, `pause`, `away`],
  isActivity = (e) => typeof e == `string` && ACTIVITIES.includes(e);
export { parseRoom as a, roomName as i, overflowCapacity as n, splitPoseBatch as o, isActivity as r, isPosePacket as s, ROOM_CAPACITY as t };
