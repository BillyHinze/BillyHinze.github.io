import { C as goggleItemOf, i as DEFAULT_OUTFIT, x as withBoardBoots } from "./rider-appearance-Cs5aq3V7.js?release=40921c0adcb1";
import {
  A as loadBindings,
  N as loadSkis,
  Q as loadBalaclava,
  R as loadPoles,
  T as loadBoots,
  U as jacketCut,
  W as loadJacket,
  Y as balaclavaCut,
  bt as GLTFLoader,
  dt as setRiderPicture,
  ft as disposeMaterials,
  o as loadHelmet,
  rt as loadGoggles,
  s as loadPants,
  ut as markRiderSurfaces,
  x as loadGloves,
} from "./rider-outfit-BI9AmbRj.js?release=40921c0adcb1";
import {
  Mt as Mesh,
  T as WebGLRenderer,
  Tn as Vector3,
  Wt as PerspectiveCamera,
  Xt as Quaternion,
  Y as Euler,
  at as HemisphereLight,
  gn as Texture,
  on as Scene,
  q as DirectionalLight,
} from "./replay-Bo7bmJ9f.js?release=40921c0adcb1";
import { t as InterviewProps } from "./rider-interview-1Ksa_0po.js?release=40921c0adcb1";
import { n as boardLogoTexture, t as skyTexture } from "./rider-environment-CWsYLVtD.js?release=40921c0adcb1";
var STICKER_WIDTH = 900,
  STICKER_HEIGHT = 1350,
  OUTLINE = 20,
  SHADOW = 6,
  PADDING = OUTLINE + SHADOW + 6,
  STICKER_POSE_TIME = 1.2,
  STICKER_TURN = 0.34,
  STICKER_JOBS = new Map(),
  STICKER_CACHE = `cork7-rider-stickers`,
  STICKER_VERSION = 21,
  MODEL = `/models/rider-v20.glb`,
  PICTURE_GAIN = 0.6,
  KEY_LIGHT = new Vector3(-3, 5, 4).normalize();
function riderSticker(e, t = 1) {
  let n = t === 1 ? JSON.stringify(e) : `${t}x:${JSON.stringify(e)}`,
    get = STICKER_JOBS.get(n);
  return (
    get ||
      ((get = (async () => {
        let r = await cachedSticker(n);
        if (r) return r;
        let { blob, whole } = await renderSticker(e, t);
        return whole ? URL.createObjectURL(await storeSticker(n, blob)) : (STICKER_JOBS.delete(n), URL.createObjectURL(blob));
      })()),
      get.catch(() => STICKER_JOBS.delete(n)),
      STICKER_JOBS.set(n, get)),
    get
  );
}
function otherRiderSticker(e) {
  let stringify = JSON.stringify(e),
    get = STICKER_JOBS.get(stringify);
  return (
    get ||
      ((get = renderSticker(e).then(({ blob, whole }) => (whole || STICKER_JOBS.delete(stringify), URL.createObjectURL(blob)))),
      get.catch(() => STICKER_JOBS.delete(stringify)),
      STICKER_JOBS.set(stringify, get)),
    get
  );
}
var stickerUrl = (e) => `/__rider-sticker/${STICKER_VERSION}/${encodeURIComponent(MODEL)}/${encodeURIComponent(e)}`;
async function cachedSticker(e) {
  try {
    let t = await (await caches.open(STICKER_CACHE)).match(stickerUrl(e));
    return t ? URL.createObjectURL(await t.blob()) : null;
  } catch {
    return null;
  }
}
async function storeSticker(e, blob) {
  try {
    let n = await caches.open(STICKER_CACHE),
      r = stickerUrl(e);
    for (let item of await n.keys()) item.url.endsWith(r) || (await n.delete(item));
    await n.put(
      r,
      new Response(blob, {
        headers: {
          "content-type": `image/png`,
        },
      }),
    );
  } catch {}
  return blob;
}
async function loadDressed(f) {
  let outfit = withBoardBoots(f),
    _ = balaclavaCut(outfit),
    [y, b, x, S, C, w, T, E, D] = await Promise.all([
      new GLTFLoader().loadAsync(MODEL),
      loadPants(outfit.pantsItem),
      loadPoles(outfit.polesItem),
      loadJacket(outfit.jacketItem),
      loadSkis(outfit.skiItem),
      loadBindings(outfit.bindingItem),
      loadBoots(outfit.bootItem),
      loadGloves(outfit.gloveItem),
      _ ? loadBalaclava(_) : null,
      loadHelmet(outfit.helmetItem),
      loadGoggles(goggleItemOf(outfit).cut),
    ]);
  if (!b && outfit.pantsItem !== DEFAULT_OUTFIT.pantsItem) throw Error(`The ${outfit.pantsItem} pants did not load.`);
  if (!x && outfit.polesItem !== DEFAULT_OUTFIT.polesItem) throw Error(`The ${outfit.polesItem} poles did not load.`);
  if (!S && jacketCut(outfit.jacketItem)) throw Error(`The ${outfit.jacketItem} jacket did not load.`);
  if (!C && outfit.skiItem !== DEFAULT_OUTFIT.skiItem) throw Error(`The ${outfit.skiItem} skis did not load.`);
  if (!w && outfit.bindingItem !== DEFAULT_OUTFIT.bindingItem) throw Error(`The ${outfit.bindingItem} bindings did not load.`);
  if (!T && outfit.bootItem !== DEFAULT_OUTFIT.bootItem) throw Error(`The ${outfit.bootItem} boots did not load.`);
  if (!E && outfit.gloveItem !== DEFAULT_OUTFIT.gloveItem) throw Error(`The ${outfit.gloveItem} gloves did not load.`);
  if (!D && _) throw Error(`The ${outfit.headItem} headwear did not load.`);
  return {
    outfit: outfit,
    gltf: y,
  };
}
function disposeModel(scene) {
  scene.traverse((mesh) => {
    if (mesh instanceof Mesh) {
      mesh.geometry.dispose();
      for (let item of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        for (let e of Object.values(item)) e instanceof Texture && e.dispose();
        item.dispose();
      }
    }
  });
}
async function renderSticker(e, t = 1) {
  let { outfit, gltf } = await loadDressed(e),
    i = new WebGLRenderer({
      alpha: !0,
      antialias: !0,
      preserveDrawingBuffer: !0,
    }),
    a = new Scene(),
    o = boardLogoTexture(i),
    s = skyTexture(i, KEY_LIGHT),
    c = null;
  try {
    (i.setPixelRatio(1),
      i.setSize(STICKER_WIDTH * t, STICKER_HEIGHT * t, !1),
      i.setClearColor(0, 0),
      (i.toneMapping = 4),
      (i.toneMappingExposure = 1.25),
      (a.environment = o.texture),
      (a.environmentIntensity = 0.4),
      setRiderPicture(a, s.texture, PICTURE_GAIN, 1 / PICTURE_GAIN),
      a.add(new HemisphereLight(`#cbefff`, `#657e88`, 2.6)));
    let directionalLight = new DirectionalLight(`#fff1dc`, 4);
    (directionalLight.position.set(-3, 5, 4), a.add(directionalLight));
    let directionalLightValue = new DirectionalLight(`#8cdbe5`, 3);
    (directionalLightValue.position.set(3, 3, -3),
      a.add(directionalLightValue),
      markRiderSurfaces(gltf.scene),
      (c = new InterviewProps(gltf.scene, gltf.animations, outfit)),
      c.group.position.set(0, 0, 0),
      (c.group.rotation.y = 0),
      c.update(0, STICKER_POSE_TIME),
      a.add(c.group),
      stickerHeadTilt(c.group.children[0]));
    let whole = await texturesLoaded(c.group),
      perspectiveCamera = new PerspectiveCamera(22, STICKER_WIDTH / STICKER_HEIGHT, 0.1, 60);
    return (
      perspectiveCamera.position.set(0, 0.92, 7),
      perspectiveCamera.lookAt(0, 0.98, 0),
      disposeMaterials(a),
      await i.compileAsync(a, perspectiveCamera),
      i.render(a, perspectiveCamera),
      {
        blob: await outlineSticker(i.domElement, t),
        whole: whole,
      }
    );
  } finally {
    (c?.dispose(), disposeModel(gltf.scene), o.dispose(), s.dispose(), i.dispose(), i.forceContextLoss());
  }
}
async function texturesLoaded(group, t = 8e3) {
  let set = new Set();
  group.traverse((e) => {
    if (e instanceof Mesh) for (let item of [e.material].flat()) for (let e of Object.values(item)) e instanceof Texture && set.add(e);
  });
  let r = () => [...set].some((item) => !item.image),
    i = performance.now() + t;
  for (; r() && performance.now() < i; ) await new Promise((resolve) => setTimeout(resolve, 50));
  return !r();
}
function stickerHeadTilt(e) {
  let objectByName = e.getObjectByName(`Head`);
  (objectByName.quaternion.multiply(
    new Quaternion().setFromEuler(new Euler(0.015 * Math.sin(STICKER_POSE_TIME * 0.73), 0.06 + 0.025 * Math.sin(STICKER_POSE_TIME * 0.46), 0)).invert(),
  ),
    e.updateMatrixWorld(!0));
  let transformDirection = new Vector3(1, 0, 0).transformDirection(e.matrixWorld),
    worldQuaternion = objectByName.getWorldQuaternion(new Quaternion());
  (worldQuaternion.premultiply(new Quaternion().setFromAxisAngle(transformDirection, STICKER_TURN)),
    objectByName.quaternion.copy(objectByName.parent.getWorldQuaternion(new Quaternion()).invert().multiply(worldQuaternion)),
    e.updateMatrixWorld(!0));
}
async function outlineSticker(domElement, t) {
  let n = OUTLINE * t,
    r = SHADOW * t,
    i = PADDING * t,
    a = document.createElement(`canvas`);
  ((a.width = domElement.width), (a.height = domElement.height), a.getContext(`2d`).drawImage(domElement, 0, 0));
  let element = document.createElement(`canvas`);
  ((element.width = a.width + i * 2), (element.height = a.height + i * 2));
  let context = element.getContext(`2d`),
    c = (fillStyle) => {
      let element = document.createElement(`canvas`);
      ((element.width = a.width), (element.height = a.height));
      let context = element.getContext(`2d`);
      return (
        context.drawImage(a, 0, 0),
        (context.globalCompositeOperation = `source-in`),
        (context.fillStyle = fillStyle),
        context.fillRect(0, 0, element.width, element.height),
        element
      );
    },
    l = Math.round(28 * t),
    u = (e, t) => {
      for (let item of [t / 3, (t * 2) / 3, t])
        for (let k = 0; k < l; k++) {
          let r = (k / l) * Math.PI * 2;
          context.drawImage(e, i + Math.cos(r) * item, i + Math.sin(r) * item);
        }
    };
  (u(c(`#101418`), n + r), u(c(`#f7f6ef`), n), context.drawImage(a, i, i));
  let { data } = context.getImageData(0, 0, element.width, element.height),
    width = element.width,
    p = 0,
    height = element.height,
    h = 0;
  for (let j = 0; j < element.height; j++)
    for (let k = 0; k < element.width; k++)
      data[(j * element.width + k) * 4 + 3] > 8 && (k < width && (width = k), k > p && (p = k), j < height && (height = j), j > h && (h = j));
  let canvas = document.createElement(`canvas`);
  ((canvas.width = Math.max(1, p - width + 3)),
    (canvas.height = Math.max(1, h - height + 3)),
    canvas.getContext(`2d`).drawImage(element, width - 1, height - 1, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height));
  let _ = await new Promise((resolve) => canvas.toBlob(resolve, `image/png`));
  if (!_) throw Error(`The sticker could not be drawn.`);
  return _;
}
export {
  MODEL as MODEL,
  PICTURE_GAIN as PICTURE_GAIN,
  disposeModel as disposeModel,
  loadDressed as loadDressed,
  otherRiderSticker as otherRiderSticker,
  riderSticker as riderSticker,
  texturesLoaded as texturesLoaded,
};
