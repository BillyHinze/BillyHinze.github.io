const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["_next/static/chunks/clip-mp4-26T1AIYl.js", "_next/static/chunks/rolldown-runtime-C60lm6uB.js?release=c4631eab9d6d"]),
) => i.map((i) => d[i]);
import { t as preloadModules } from "./index-CXkhr5iE.js?release=c4631eab9d6d";
var AIR_LEAD = 1.1,
  RAIL_LEAD = 0.8,
  ACTION_TAIL = 0.9,
  JOIN_GAP = 0.6,
  MAX_CLIP_SECONDS = 30,
  MIN_AIR_SECONDS = 0.45;
function highlightRanges(e, s, c) {
  let l = [];
  for (let a of e) {
    if (!a.rail && !(a.airborne && a.end - a.start >= MIN_AIR_SECONDS)) continue;
    let start = Math.max(0, a.start - (a.airborne ? AIR_LEAD : RAIL_LEAD)),
      end = Math.min(c, a.end + ACTION_TAIL),
      worth = s.reduce(
        (total, item) =>
          (item.kind === `land` || item.kind === `butter`) && item.t >= a.start && item.t <= a.end + 0.4 ? total + item.score : total,
        0,
      ),
      f = l[l.length - 1];
    f && start - f.end < JOIN_GAP
      ? ((f.end = Math.max(f.end, end)), (f.worth += worth))
      : l.push({
          start: start,
          end: end,
          worth: worth,
        });
  }
  let u = () => l.reduce((total, item) => total + item.end - item.start, 0);
  for (; l.length > 1 && u() > MAX_CLIP_SECONDS; ) l.splice(l.indexOf(l.reduce((total, item) => (item.worth < total.worth ? item : total))), 1);
  return l.map(({ start, end }) => ({
    start,
    end,
  }));
}
var ClipTimeline = class {
    constructor(cuts, t, source) {
      ((this.starts = []), (this.films = []), (this.cuts = cuts), (this.source = source));
      let duration = 0;
      for (let item of cuts) (this.starts.push(duration), this.films.push(t(item.start)), (duration += t(item.end) - t(item.start)));
      this.duration = duration;
    }
    at(e) {
      let index = 0;
      for (; index < this.cuts.length - 1 && e >= this.starts[index + 1]; ) index++;
      let film = this.films[index] + Math.max(0, e - this.starts[index]),
        r = this.cuts[index];
      return {
        index: index,
        film: film,
        time: Math.min(r.end, Math.max(r.start, this.source(film))),
      };
    }
  },
  CLIP_HEIGHTS = [1080, 720, 480],
  BITRATE_SCALE = {
    1080: 1,
    720: 0.5,
    480: 0.25,
  };
function clipSize(e, width = 1080) {
  let height = Math.round((width * 16) / 9 / 2) * 2;
  return e === `vertical`
    ? {
        width: width,
        height: height,
      }
    : {
        width: height,
        height: width,
      };
}
var MIME_TYPES = [
  `video/mp4;codecs=avc1.42E01E`,
  `video/mp4;codecs=avc1`,
  `video/mp4`,
  `video/webm;codecs=vp9`,
  `video/webm;codecs=vp8`,
  `video/webm`,
];
function pickMimeType(e = (e) => typeof MediaRecorder < `u` && MediaRecorder.isTypeSupported(e)) {
  return MIME_TYPES.find(e) ?? ``;
}
var fileExtension = (e) => (e.startsWith(`video/mp4`) ? `mp4` : `webm`),
  videoBitrate = (e, t = 1080) => (e > 60 ? 6e6 : 9e6) * BITRATE_SCALE[t],
  clipFps = (e) => (e > 60 ? 22 : 20),
  bitsPerSecond = (e, t = 1080) => (e > 60 ? 48e5 : 6e6) * BITRATE_SCALE[t],
  estimatedMiB = (e, t = 1080) => (bitsPerSecond(e, t) * e) / 8 / 1048576,
  MAX_QUANTIZER = 42,
  QualityGovernor = class {
    constructor(keyQuantizer, ceiling, group) {
      ((this.recent = []),
        (this.key = 0),
        (this.since = 0),
        (this.decided = 0),
        (this.spent = 0),
        (this.back = 0),
        (this.keys = new Map()),
        (this.base = this.quantizer = this.keyQuantizer = keyQuantizer),
        (this.ceiling = ceiling),
        (this.group = group));
    }
    packet(e, key, n) {
      ((this.spent += key),
        (this.back = Math.max(this.back, e + 1)),
        n
          ? ((this.key = key), (this.keyQuantizer = this.keys.get(e) ?? this.base), this.keys.delete(e))
          : e >= this.since && (this.recent.push(key), this.recent.length > 15 && this.recent.shift()));
    }
    next(decided) {
      return (
        decided - this.decided >= 6 && this.recent.length >= 4 && this.decide(decided),
        decided % this.group === 0 && this.keys.set(decided, this.quantizer),
        this.quantizer
      );
    }
    decide(decided) {
      this.decided = decided;
      let t = (e, t) => Math.min(t, Math.max(1, Math.round(6 * Math.log2(e)))),
        n = this.recent.reduce((total, item) => total + item, 0) / this.recent.length,
        r = this.key ? this.key * 2 ** ((this.keyQuantizer - this.quantizer) / 6) : n * 6,
        i = ((n * (this.group - 1) + r) * 8 * 30) / this.group,
        a = (this.ceiling * this.back) / 30 - this.spent * 8,
        o = Math.min(this.ceiling * 1.5, Math.max(this.ceiling * 0.7, this.ceiling + a / 5)),
        quantizer = this.quantizer;
      (i > o
        ? (quantizer = Math.min(MAX_QUANTIZER, quantizer + t(i / o, 6)))
        : i < o * 0.7 && quantizer > this.base && (quantizer = Math.max(this.base, quantizer - t((o * 0.85) / i, 3))),
        quantizer !== this.quantizer && ((this.quantizer = quantizer), (this.since = decided), (this.recent = [])));
    }
  };
function clipRange(e, t, end, r) {
  if (e === `all`)
    return {
      start: 0,
      end: end,
    };
  if (e === `toEnd`)
    return {
      start: Math.max(0, Math.min(t, end - 0.5)),
      end: end,
    };
  if (e === `best`) {
    let e = r.filter((item) => item.kind === `land` || item.kind === `butter`),
      i = e.length ? e.reduce((total, item) => (item.score > total.score ? item : total)) : null,
      a = Math.min(end, (i ? i.t : Math.min(end, t + 12)) + 4);
    return {
      start: Math.max(0, a - 16),
      end: a,
    };
  }
  let i = Math.min(e === `here15` ? 15 : 30, end),
    a = Math.max(0, Math.min(t, end - i));
  return {
    start: a,
    end: Math.min(end, a + i),
  };
}
function clipFileName(e, t, n) {
  let r = (e) => String(e).padStart(2, `0`);
  return `steez8-${e}-${t.getFullYear()}-${r(t.getMonth() + 1)}-${r(t.getDate())}-${r(t.getHours())}.${r(t.getMinutes())}.${r(t.getSeconds())}.${n}`;
}
var landingTimes = (e, t) => e.reduce((total, item) => ((item.kind === `land` || item.kind === `butter`) && item.t <= t ? total + item.score : total), 0),
  ClipEncoder = class {
    get fixedFrames() {
      return !!this.encoder;
    }
    constructor(width, height, mime = pickMimeType()) {
      ((this.canvas = document.createElement(`canvas`)),
        (this.encoder = null),
        (this.bitrate = 9e6),
        (this.recorder = null),
        (this.chunks = []),
        (this.track = null),
        (this.width = width),
        (this.height = height),
        (this.mime = mime),
        (this.canvas.width = width),
        (this.canvas.height = height));
      let ctx = this.canvas.getContext(`2d`);
      if (!ctx) throw Error(`No 2D context for the clip canvas`);
      this.ctx = ctx;
    }
    async prepare(bitrate = 9e6, n, r, i = null) {
      this.bitrate = bitrate;
      try {
        if (typeof VideoEncoder < `u`) {
          let { createMp4Encoder } = await preloadModules(
            async () => {
              let { createMp4Encoder } = await import(`./clip-mp4-26T1AIYl.js`);
              return {
                createMp4Encoder,
              };
            },
            __vite__mapDeps([0, 1]),
          );
          if (((this.encoder = await createMp4Encoder(this.canvas, bitrate, n, r, i)), this.encoder)) {
            this.mime = `video/mp4`;
            return;
          }
        }
      } catch (error) {
        console.warn(`Optional MP4 encoder unavailable; using MediaRecorder.`, error);
      }
      if (!this.mime) throw Error(`No supported video encoder`);
    }
    start() {
      let e = typeof CanvasCaptureMediaStreamTrack < `u` && `requestFrame` in CanvasCaptureMediaStreamTrack.prototype,
        captureStream = this.canvas.captureStream(e ? 0 : 30);
      ((this.track = captureStream.getVideoTracks()[0]),
        (this.recorder = new MediaRecorder(captureStream, {
          mimeType: this.mime || void 0,
          videoBitsPerSecond: this.bitrate,
        })),
        (this.recorder.ondataavailable = (e) => {
          e.data.size && this.chunks.push(e.data);
        }),
        this.recorder.start(250));
    }
    async frame(e, t, n = 0) {
      if ((this.ctx.drawImage(e, 0, 0, this.width, this.height), t(this.ctx, this.width, this.height), this.encoder)) {
        await this.encoder.frame(n);
        return;
      }
      (this.recorder || this.start(), this.track?.requestFrame?.());
    }
    stop() {
      return this.encoder
        ? this.encoder.stop()
        : new Promise((resolve) => {
            let recorder = this.recorder;
            if (!recorder || recorder.state === `inactive`)
              return (
                this.track?.stop(),
                resolve(
                  new Blob(this.chunks, {
                    type: this.mime,
                  }),
                )
              );
            ((recorder.onstop = () => {
              (this.track?.stop(),
                resolve(
                  new Blob(this.chunks, {
                    type: recorder.mimeType || this.mime,
                  }),
                ));
            }),
              recorder.stop());
          });
    }
    cancel() {
      this.encoder?.cancel().catch(() => {});
      try {
        this.recorder && this.recorder.state !== `inactive` && this.recorder.stop();
      } catch {}
      (this.track?.stop(), (this.chunks = []));
    }
  };
export {
  highlightRanges as a,
  bitsPerSecond as c,
  estimatedMiB as d,
  clipFps as f,
  ClipEncoder as i,
  fileExtension as l,
  landingTimes as m,
  ClipTimeline as n,
  clipRange as o,
  clipSize as p,
  QualityGovernor as r,
  videoBitrate as s,
  CLIP_HEIGHTS as t,
  clipFileName as u,
};
