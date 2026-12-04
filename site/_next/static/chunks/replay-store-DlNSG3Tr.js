import { a as PARK_SEASON } from "./season-BrQumfIM.js?release=7fcf7b400900";
import {
  APEX_SEASON as APEX_SEASON,
  BIG_AIR_SEASON as BIG_AIR_SEASON,
  FOREST_LINE_SEASON as FOREST_LINE_SEASON,
  HALFPIPE_SEASON as HALFPIPE_SEASON,
  PARKS as PARKS,
} from "./parks-1qsmaijL.js?release=7fcf7b400900";
import { f as decodeReplay, h as encodeReplay, p as decompressReplay, u as compressReplay } from "./replay-Bo7bmJ9f.js?release=7fcf7b400900";
var AUTO_REPLAY_LIMIT = 5,
  sameKind = (item, t) => !item.meta.versus == !t.meta.versus,
  replayId = (e) => `run/${e.meta.course === `nordryggen-v1` ? `` : `${e.meta.course}/`}${e.meta.recorded}/${e.meta.run}`,
  DB_NAME = `whiteout-replays`,
  SLOTS_STORE = `slots`,
  REPLAYS_STORE = `replays`,
  ReplayStore = class {
    constructor(course = `nordryggen-v1`, database = DB_NAME) {
      ((this.memory = new Map()),
        (this.writes = Promise.resolve()),
        (this.packed = new WeakMap()),
        (this.course = course),
        (this.database = database),
        (this.db = this.open()));
    }
    get season() {
      return this.course === PARKS.apex.course
        ? APEX_SEASON
        : this.course === PARKS.bigair.course
          ? BIG_AIR_SEASON
          : this.course === PARKS.forestline.course
            ? FOREST_LINE_SEASON
            : this.course === PARKS.halfpipe.course
              ? HALFPIPE_SEASON
              : PARK_SEASON;
    }
    slotKey(e, t) {
      return `${this.course === `nordryggen-v1` ? `` : `${this.course}/`}${t}/${e}`;
    }
    open() {
      return typeof indexedDB > `u`
        ? Promise.resolve(null)
        : new Promise((resolve) => {
            try {
              let t = indexedDB.open(this.database, 1);
              ((t.onupgradeneeded = () => {
                let result = t.result;
                (result.objectStoreNames.contains(SLOTS_STORE) ||
                  result.createObjectStore(SLOTS_STORE, {
                    keyPath: `id`,
                  }),
                  result.objectStoreNames.contains(REPLAYS_STORE) ||
                    result.createObjectStore(REPLAYS_STORE, {
                      keyPath: `id`,
                    }));
              }),
                (t.onsuccess = () => resolve(t.result)),
                (t.onerror = () => resolve(null)),
                (t.onblocked = () => resolve(null)));
            } catch {
              resolve(null);
            }
          });
    }
    async put(sLOTS_STORE, result) {
      let n = await this.db;
      if (!n) {
        this.memory.set(`${sLOTS_STORE}/${result.id}`, result);
        return;
      }
      await new Promise((resolve, i) => {
        let a = n.transaction(sLOTS_STORE, `readwrite`);
        (a.objectStore(sLOTS_STORE).put(result), (a.oncomplete = () => resolve()), (a.onerror = () => i(a.error)));
      });
    }
    async get(sLOTS_STORE, t) {
      let n = await this.db;
      return n
        ? new Promise((resolve) => {
            let i = n.transaction(sLOTS_STORE, `readonly`).objectStore(sLOTS_STORE).get(t);
            ((i.onsuccess = () => resolve(i.result ?? null)), (i.onerror = () => resolve(null)));
          })
        : (this.memory.get(`${sLOTS_STORE}/${t}`) ?? null);
    }
    async all(rEPLAYS_STORE) {
      let t = await this.db;
      return t
        ? new Promise((resolve) => {
            let all = t.transaction(rEPLAYS_STORE, `readonly`).objectStore(rEPLAYS_STORE).getAll();
            ((all.onsuccess = () => resolve(all.result)), (all.onerror = () => resolve([])));
          })
        : [...this.memory.entries()].filter(([t]) => t.startsWith(`${rEPLAYS_STORE}/`)).map(([, e]) => e);
    }
    async remove(rEPLAYS_STORE, t) {
      let n = await this.db;
      if (!n) {
        this.memory.delete(`${rEPLAYS_STORE}/${t}`);
        return;
      }
      await new Promise((resolve) => {
        let i = n.transaction(rEPLAYS_STORE, `readwrite`);
        (i.objectStore(rEPLAYS_STORE).delete(t), (i.oncomplete = () => resolve()), (i.onerror = () => resolve()));
      });
    }
    async pack(id, t) {
      let get = this.packed.get(t);
      return (
        get || this.packed.set(t, (get = compressReplay(encodeReplay(t)))),
        {
          id: id,
          meta: t.meta,
          bytes: await get,
        }
      );
    }
    async unpack(result) {
      try {
        return result ? decodeReplay(await decompressReplay(result.bytes)) : null;
      } catch {
        return null;
      }
    }
    queue(e) {
      let t = this.writes.then(e);
      return ((this.writes = t.catch(() => {})), t);
    }
    saveAutomatic(e) {
      return this.queue(async () => {
        let t = {
            ...(await this.pack(replayId(e), e)),
            automatic: !0,
          },
          n = await this.db;
        if (!n) {
          let get = this.memory.get(`${REPLAYS_STORE}/${t.id}`);
          if (get && !get.automatic) return;
          this.memory.set(`${REPLAYS_STORE}/${t.id}`, t);
          let n = (await this.all(REPLAYS_STORE))
            .filter((item) => item.automatic && sameKind(item, t))
            .sort((a, b) => b.meta.recorded.localeCompare(a.meta.recorded));
          for (let item of n.slice(5)) this.memory.delete(`${REPLAYS_STORE}/${item.id}`);
          return;
        }
        await new Promise((resolve, reject) => {
          let i = n.transaction(REPLAYS_STORE, `readwrite`),
            a = i.objectStore(REPLAYS_STORE),
            all = a.getAll();
          ((all.onsuccess = () => {
            let result = all.result,
              n = result.find((item) => item.id === t.id);
            if (n && !n.automatic) return;
            a.put(t);
            let r = [...result.filter((item) => item.automatic && item.id !== t.id && sameKind(item, t)), t].sort((a, b) =>
              b.meta.recorded.localeCompare(a.meta.recorded),
            );
            for (let item of r.slice(5)) a.delete(item.id);
          }),
            (i.oncomplete = () => resolve()),
            (i.onabort = () => reject(i.error)),
            (i.onerror = () => reject(i.error)));
        });
      });
    }
    saveSlot(e, n) {
      return this.pack(this.slotKey(e, this.course === PARKS.apex.course ? APEX_SEASON : (n.meta.season ?? `legacy`)), n).then((result) =>
        this.put(SLOTS_STORE, result),
      );
    }
    loadSlot(e, t = this.season) {
      return this.get(SLOTS_STORE, this.slotKey(e, t)).then((result) => this.unpack(result));
    }
    saveReplay(id, t) {
      return this.queue(async () => {
        await this.put(REPLAYS_STORE, await this.pack(id, t));
      });
    }
    loadReplay(e) {
      return this.get(REPLAYS_STORE, e).then((result) => this.unpack(result));
    }
    deleteReplay(e) {
      return this.remove(REPLAYS_STORE, e);
    }
    async close() {
      (await this.writes, (await this.db)?.close());
    }
    async listReplays() {
      return (await this.all(REPLAYS_STORE))
        .map(({ id: id, meta, bytes, automatic }) => ({
          id: id,
          meta,
          automatic,
          size: bytes.byteLength,
        }))
        .sort((a, b) => b.meta.recorded.localeCompare(a.meta.recorded));
    }
  };
export { AUTO_REPLAY_LIMIT as AUTO_REPLAY_LIMIT, ReplayStore as ReplayStore, replayId as replayId };
