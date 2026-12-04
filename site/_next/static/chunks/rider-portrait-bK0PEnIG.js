import { C as goggleItemOf, x as withBoardBoots } from "./rider-appearance-Cs5aq3V7.js?release=7af6f120864e";
import {
  A as loadBindings,
  N as loadSkis,
  Q as loadBalaclava,
  R as loadPoles,
  T as loadBoots,
  W as loadJacket,
  Y as balaclavaCut,
  bt as GLTFLoader,
  dt as setRiderPicture,
  ft as disposeMaterials,
  g as materialSlotOf,
  o as loadHelmet,
  rt as loadGoggles,
  s as loadPants,
  ut as markRiderSurfaces,
  x as loadGloves,
} from "./rider-outfit-BI9AmbRj.js?release=7af6f120864e";
import { Mt as Mesh, T as WebGLRenderer, Tn as Vector3, Wt as PerspectiveCamera, at as HemisphereLight, gn as Texture, on as Scene, q as DirectionalLight } from "./replay-Bo7bmJ9f.js?release=7af6f120864e";
import { t as InterviewProps } from "./rider-interview-1Ksa_0po.js?release=7af6f120864e";
import { n as boardLogoTexture, t as skyTexture } from "./rider-environment-CWsYLVtD.js?release=7af6f120864e";
import { texturesLoaded as texturesLoaded } from "./rider-sticker-6ddbGv7j.js?release=7af6f120864e";
var PORTRAIT_WIDTH = 640,
  PORTRAIT_HEIGHT = 520,
  MODEL_URL = `/models/rider-v20.glb`,
  KEY_LIGHT = new Vector3(-3, 5, 4).normalize(),
  PICTURE_GAIN = 0.6,
  IDLE_DISPOSE_MS = 15e3,
  _riderPortraitMap = new Map();
function riderPortrait(e) {
  let stringify = JSON.stringify(e),
    get = _riderPortraitMap.get(stringify);
  return (
    get ||
      ((get = queuePortrait(e).then(({ blob, whole }) => (whole || _riderPortraitMap.delete(stringify), URL.createObjectURL(blob)))),
      get.catch(() => _riderPortraitMap.delete(stringify)),
      _riderPortraitMap.set(stringify, get)),
    get
  );
}
var _portraitKit = null,
  _portraitQueue = Promise.resolve(),
  _disposeTimer = 0;
function portraitKit() {
  return (_portraitKit ??= new GLTFLoader().loadAsync(MODEL_URL).then((result) => {
    markRiderSurfaces(result.scene);
    let renderer = new WebGLRenderer({ alpha: !0, antialias: !0, preserveDrawingBuffer: !0 });
    (renderer.setPixelRatio(1),
      renderer.setSize(PORTRAIT_WIDTH, PORTRAIT_HEIGHT, !1),
      renderer.setClearColor(0, 0),
      (renderer.toneMapping = 4),
      (renderer.toneMappingExposure = 1.25));
    let scene = new Scene(),
      environment = boardLogoTexture(renderer),
      i = skyTexture(renderer, KEY_LIGHT);
    ((scene.environment = environment.texture),
      (scene.environmentIntensity = 0.4),
      setRiderPicture(scene, i.texture, PICTURE_GAIN, 1 / PICTURE_GAIN),
      scene.add(new HemisphereLight(`#cbefff`, `#657e88`, 2.6)));
    let a = new DirectionalLight(`#fff1dc`, 4);
    (a.position.set(-3, 5, 4), scene.add(a));
    let directionalLight = new DirectionalLight(`#8cdbe5`, 3);
    return (directionalLight.position.set(3, 3, -3), scene.add(directionalLight), { gltf: result, renderer: renderer, scene: scene, environment: environment, picture: i });
  }));
}
function disposePortraitKit() {
  let e = _portraitKit;
  ((_portraitKit = null),
    e &&
      e.then(
        ({ gltf, renderer, environment, picture }) => {
          (gltf.scene.traverse((mesh) => {
            if (mesh instanceof Mesh) {
              mesh.geometry.dispose();
              for (let item of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
                for (let e of Object.values(item)) e instanceof Texture && e.dispose();
                item.dispose();
              }
            }
          }),
            environment.dispose(),
            picture.dispose(),
            renderer.dispose(),
            renderer.forceContextLoss());
        },
        () => void 0,
      ));
}
function queuePortrait(e) {
  let t = _portraitQueue.then(() => renderPortrait(e));
  return ((_portraitQueue = t.catch(() => void 0)), t);
}
async function renderPortrait(l) {
  let u = withBoardBoots(l);
  window.clearTimeout(_disposeTimer);
  let g = balaclavaCut(u),
    [{ renderer, scene, gltf }] = await Promise.all([
      portraitKit(),
      loadPants(u.pantsItem),
      loadPoles(u.polesItem),
      loadJacket(u.jacketItem),
      loadSkis(u.skiItem),
      loadBindings(u.bindingItem),
      loadBoots(u.bootItem),
      loadGloves(u.gloveItem),
      g ? loadBalaclava(g) : null,
      loadHelmet(u.helmetItem),
      loadGoggles(goggleItemOf(u).cut),
    ]),
    interviewProps = new InterviewProps(gltf.scene, gltf.animations, u);
  try {
    (interviewProps.group.position.set(0, 0, 0),
      (interviewProps.group.rotation.y = 0),
      interviewProps.neutral(),
      scene.add(interviewProps.group),
      interviewProps.group.traverse((e) => {
        e instanceof Mesh &&
          (/^(SKIS|BINDINGS|POLES)$/.test(materialSlotOf(e) ?? ``) ||
            e.userData.skiItem ||
            e.userData.bindingItem ||
            e.userData.poleItem) &&
          (e.visible = !1);
      }),
      interviewProps.group.updateMatrixWorld(!0));
    let whole = await texturesLoaded(interviewProps.group),
      worldPosition = interviewProps.group.getObjectByName(`Head`).getWorldPosition(new Vector3()),
      perspectiveCamera = new PerspectiveCamera(22, PORTRAIT_WIDTH / PORTRAIT_HEIGHT, 0.1, 40);
    (perspectiveCamera.position.set(0, worldPosition.y - 0.02, worldPosition.z + 3.05),
      perspectiveCamera.lookAt(0, worldPosition.y - 0.1, worldPosition.z),
      disposeMaterials(scene),
      await renderer.compileAsync(scene, perspectiveCamera),
      renderer.render(scene, perspectiveCamera));
    let blob = await new Promise((resolve) => renderer.domElement.toBlob(resolve, `image/png`));
    if (!blob) throw Error(`The portrait could not be drawn.`);
    return { blob: blob, whole: whole };
  } finally {
    (interviewProps.dispose(), (_disposeTimer = window.setTimeout(disposePortraitKit, IDLE_DISPOSE_MS)));
  }
}
export { riderPortrait as riderPortrait };
