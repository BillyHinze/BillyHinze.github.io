import { dt as setRiderPicture, ft as disposeMaterials, ut as markRiderSurfaces } from "./rider-outfit-BI9AmbRj.js?release=c4631eab9d6d";
import { T as WebGLRenderer, Tn as Vector3, Wt as PerspectiveCamera, at as HemisphereLight, on as Scene, q as DirectionalLight } from "./replay-Bo7bmJ9f.js?release=c4631eab9d6d";
import { n as POSES } from "./lobby-pose-Crez8-8N.js?release=c4631eab9d6d";
import { t as InterviewProps } from "./rider-interview-1Ksa_0po.js?release=c4631eab9d6d";
import { n as boardLogoTexture, t as skyTexture } from "./rider-environment-CWsYLVtD.js?release=c4631eab9d6d";
import {
  MODEL as MODEL,
  PICTURE_GAIN as PICTURE_GAIN,
  disposeModel as disposeModel,
  loadDressed as loadDressed,
  texturesLoaded as texturesLoaded,
} from "./rider-sticker-6ddbGv7j.js?release=c4631eab9d6d";
var PICTURE_WIDTH = 900,
  PICTURE_HEIGHT = 1350,
  STANCE_TIME = 1.2,
  KEY_LIGHT = new Vector3(-3, 3.5, 4),
  LOBBY_CACHE = `cork7-lobby-riders`,
  LOBBY_VERSION = 4,
  _lobbyPictureMap = new Map();
function lobbyPicture(e, t, n = 1, r = !1) {
  let i = `${t}:${n}:${JSON.stringify(e)}`,
    a = _lobbyPictureMap.get(i);
  return (
    a ||
      ((a = (async () => {
        let a = r ? await cachedLobbyPicture(i) : null;
        if (a) return a;
        let { blob, anchors, whole } = await renderLobbyRiders(e, t, n);
        return (whole ? r && (await storeLobbyPicture(i, blob, anchors)) : _lobbyPictureMap.delete(i), { ...anchors, url: URL.createObjectURL(blob) });
      })()),
      a.catch(() => _lobbyPictureMap.delete(i)),
      _lobbyPictureMap.set(i, a)),
    a
  );
}
async function renderLobbyRiders(p, S, C) {
  let { outfit, gltf } = await loadDressed(p),
    webGLRenderer = new WebGLRenderer({ alpha: !0, antialias: !0, preserveDrawingBuffer: !0 }),
    scene = new Scene(),
    k = boardLogoTexture(webGLRenderer),
    A = skyTexture(webGLRenderer, KEY_LIGHT.clone().normalize()),
    j = null;
  try {
    (webGLRenderer.setPixelRatio(1),
      webGLRenderer.setSize(PICTURE_WIDTH * C, PICTURE_HEIGHT * C, !1),
      webGLRenderer.setClearColor(0, 0),
      (webGLRenderer.toneMapping = 4),
      (webGLRenderer.toneMappingExposure = 1.1),
      (scene.environment = k.texture),
      (scene.environmentIntensity = 0.35),
      setRiderPicture(scene, A.texture, PICTURE_GAIN, 1 / PICTURE_GAIN),
      scene.add(new HemisphereLight(`#cbefff`, `#657e88`, 1.5)));
    let directionalLight = new DirectionalLight(`#ffdcb6`, 4.3);
    (directionalLight.position.copy(KEY_LIGHT), scene.add(directionalLight));
    let directionalLightValue = new DirectionalLight(`#9cc8ff`, 5);
    (directionalLightValue.position.set(3, 4, -3),
      scene.add(directionalLightValue),
      markRiderSurfaces(gltf.scene),
      (j = new InterviewProps(gltf.scene, gltf.animations, outfit)),
      j.group.position.set(0, 0, 0),
      j.stance(POSES[S], STANCE_TIME),
      scene.add(j.group));
    let whole = await texturesLoaded(j.group),
      perspectiveCamera = new PerspectiveCamera(22, PICTURE_WIDTH / PICTURE_HEIGHT, 0.1, 60);
    (perspectiveCamera.position.set(0, 0.92, 7), perspectiveCamera.lookAt(0, 0.98, 0), disposeMaterials(scene), await webGLRenderer.compileAsync(scene, perspectiveCamera), webGLRenderer.render(scene, perspectiveCamera));
    let p = cropCanvas(webGLRenderer.domElement),
      h = (point) => (point.project(perspectiveCamera), [((point.x + 1) / 2) * PICTURE_WIDTH * C - p.left, ((1 - point.y) / 2) * PICTURE_HEIGHT * C - p.top]),
      [g, feet] = h(new Vector3(0, 0, 0)),
      [, head] = h(j.headTop()),
      blob = await new Promise((resolve) => p.canvas.toBlob(resolve, `image/png`));
    if (!blob) throw Error(`The rider could not be drawn.`);
    return { blob: blob, anchors: { width: p.canvas.width, height: p.canvas.height, cx: g, feet: feet, head: head }, whole: whole };
  } finally {
    (j?.dispose(), disposeModel(gltf.scene), k.dispose(), A.dispose(), webGLRenderer.dispose(), webGLRenderer.forceContextLoss());
  }
}
function cropCanvas(domElement) {
  let element = document.createElement(`canvas`);
  ((element.width = domElement.width), (element.height = domElement.height));
  let context = element.getContext(`2d`);
  context.drawImage(domElement, 0, 0);
  let { data } = context.getImageData(0, 0, element.width, element.height),
    i = element.width,
    a = 0,
    height = element.height,
    s = 0;
  for (let j = 0; j < element.height; j++)
    for (let k = 0; k < element.width; k++)
      data[(j * element.width + k) * 4 + 3] > 8 && (k < i && (i = k), k > a && (a = k), j < height && (height = j), j > s && (s = j));
  let canvas = document.createElement(`canvas`);
  return (
    (canvas.width = Math.max(1, a - i + 1)),
    (canvas.height = Math.max(1, s - height + 1)),
    canvas.getContext(`2d`).drawImage(element, i, height, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height),
    { canvas: canvas, left: i, top: height }
  );
}
var lobbyPictureUrl = (e) => `/__lobby-rider/${LOBBY_VERSION}/${encodeURIComponent(MODEL)}/${encodeURIComponent(e)}`;
async function cachedLobbyPicture(e) {
  try {
    let t = await (await caches.open(LOBBY_CACHE)).match(lobbyPictureUrl(e)),
      n = t?.headers.get(`x-anchors`)?.split(`,`).map(Number);
    if (!t || n?.length !== 5 || n.some((item) => !Number.isFinite(item))) return null;
    let [width, i, a, feet, head] = n;
    return { width: width, height: i, cx: a, feet: feet, head: head, url: URL.createObjectURL(await t.blob()) };
  } catch {
    return null;
  }
}
async function storeLobbyPicture(e, blob, { width, height, cx: i, feet, head }) {
  try {
    let s = await caches.open(LOBBY_CACHE),
      c = lobbyPictureUrl(e);
    for (let item of await s.keys()) item.url.endsWith(c) || (await s.delete(item));
    await s.put(
      c,
      new Response(blob, { headers: { "content-type": `image/png`, "x-anchors": [width, height, i, feet, head].join(`,`) } }),
    );
  } catch {}
}
export { lobbyPicture as lobbyPicture };
