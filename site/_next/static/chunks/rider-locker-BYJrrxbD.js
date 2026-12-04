import { r as __toESM } from "./rolldown-runtime-C60lm6uB.js?release=955bb4277905";
import { i as requireReact, r as requireJsxRuntime } from "./framework-D_rUT4EX.js?release=955bb4277905";
import { P as ridesBoard, v as boardColor } from "./rider-appearance-Cs5aq3V7.js?release=955bb4277905";
import { Nt as GraphicsGuard, bt as GLTFLoader, dt as setRiderPicture, r as applyLight, ut as markRiderSurfaces } from "./rider-outfit-BI9AmbRj.js?release=955bb4277905";
import {
  Gt as PlaneGeometry,
  I as CanvasTexture,
  Mt as Mesh,
  Nt as MeshBasicMaterial,
  T as WebGLRenderer,
  Tn as Vector3,
  Wt as PerspectiveCamera,
  at as HemisphereLight,
  j as Box3,
  kt as MathUtils,
  l as blankPose,
  on as Scene,
  q as DirectionalLight,
} from "./replay-Bo7bmJ9f.js?release=955bb4277905";
import { a as BoardSoles, c as buildBoard, d as placeBoard, n as boardLogoTexture, o as BoardGear, t as skyTexture, u as paintBoard } from "./rider-environment-CWsYLVtD.js?release=955bb4277905";
import { t as RiderAnimator } from "./rider-animation-1mQglCn7.js?release=955bb4277905";
var React = __toESM(requireReact(), 1),
  jsxRuntime = requireJsxRuntime(),
  _defaultData = {
    home: { y: 0.98, distance: 4.9, lift: 0.4, turn: -0.35 },
    jacket: { y: 1.2, distance: 3.2, lift: 0.3, turn: -0.45 },
    pants: { y: 0.72, distance: 3.2, lift: 0.25, turn: -0.5 },
    helmet: { y: 1.68, distance: 1.7, lift: 0.14, turn: -1.05 },
    head: { y: 1.58, distance: 1.8, lift: 0.08, turn: -0.35 },
    goggles: { y: 1.64, distance: 1.5, lift: 0.05, turn: -0.55 },
    boots: { y: 0.26, distance: 2.6, lift: 0.55, turn: -0.7 },
    gloves: { y: 0.7, distance: 1.15, lift: 0.12, turn: -1.2 },
    skis: { y: 0.3, distance: 3.5, lift: 0.95, turn: -1.3 },
    board: { y: 0.12, distance: 4.4, lift: 1.9, turn: -0.35 },
    bindings: { y: 0.12, distance: 1.25, lift: 0.42, turn: -0.75 },
    poles: { y: 0.62, distance: 2.7, lift: 0.35, turn: -0.85 },
  };
function lockerBoard(e, t) {
  if (e.board !== void 0) return e.board;
  let front = t.getObjectByName(`Foot_R`),
    back = t.getObjectByName(`Foot_L`);
  if (!front || !back) return (e.board = null);
  let i = buildBoard();
  return (t.add(i), (e.board = { mesh: i, front: front, back: back, soles: new BoardSoles(t, [front, back]), gear: new BoardGear() }));
}
function showLockerBoard(e, t, current, a) {
  let board = ridesBoard(a);
  current && (current.board = board);
  let s = board ? lockerBoard(e, t) : e.board;
  s && ((s.mesh.visible = board), paintBoard(s.mesh, boardColor(a), a.boardItem), board || s.gear.restore());
}
var _lockerKit = null,
  KEY_LIGHT = new Vector3(-3, 5, 4).normalize(),
  PICTURE_GAIN = 0.6;
function lockerKit() {
  if (_lockerKit) return _lockerKit;
  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: !0, antialias: !0 });
  } catch {
    return null;
  }
  (renderer.setClearColor(0, 0), (renderer.toneMapping = 4), (renderer.toneMappingExposure = 1));
  let sceneValue = new Scene(),
    camera = new PerspectiveCamera(32, 1, 0.05, 50),
    r = boardLogoTexture(renderer);
  ((sceneValue.environment = r.texture), (sceneValue.environmentIntensity = 0.4));
  let i = skyTexture(renderer, KEY_LIGHT);
  setRiderPicture(sceneValue, i.texture, PICTURE_GAIN);
  let graphics = new GraphicsGuard(renderer.domElement, {
    lost: () => {},
    restored: () => {},
    restore: () => {
      (r.dispose(), (r = boardLogoTexture(renderer)), (sceneValue.environment = r.texture), i.dispose(), (i = skyTexture(renderer, KEY_LIGHT)), setRiderPicture(sceneValue, i.texture, PICTURE_GAIN));
    },
    failed: (e) => console.warn(`Rider preview graphics could not recover.`, e),
  });
  (camera.position.set(0, 1.7, 5.8), camera.lookAt(0, 1.05, 0), sceneValue.add(new HemisphereLight(`#f4f5f6`, `#555351`, 1.7)));
  let directionalLight = new DirectionalLight(`#fff8ef`, 2.8);
  (directionalLight.position.set(-3, 5, 4), sceneValue.add(directionalLight));
  let y = new DirectionalLight(`#eef2f7`, 0.8);
  (y.position.set(3, 3, -3), sceneValue.add(y));
  let b = document.createElement(`canvas`);
  b.width = b.height = 64;
  let context = b.getContext(`2d`),
    fillStyle = context.createRadialGradient(32, 32, 3, 32, 32, 32);
  (fillStyle.addColorStop(0, `#00000080`), fillStyle.addColorStop(1, `#00000000`), (context.fillStyle = fillStyle), context.fillRect(0, 0, 64, 64));
  let mesh = new Mesh(new PlaneGeometry(2.6, 1.6), new MeshBasicMaterial({ map: new CanvasTexture(b), transparent: !0, depthWrite: !1 }));
  ((mesh.rotation.x = -Math.PI / 2), (mesh.position.y = -0.035), sceneValue.add(mesh));
  let rider = new GLTFLoader()
    .loadAsync(`/models/rider-v20.glb`)
    .then((result) => {
      let scene = result.scene;
      (markRiderSurfaces(scene), sceneValue.add(scene));
      let setFromObject = new Box3().setFromObject(scene),
        i = setFromObject.max.y - setFromObject.min.y,
        a = 1.85 / Math.max(i, 0.1);
      return (scene.scale.multiplyScalar(a), (scene.position.y = -setFromObject.min.y * a), { root: scene, animator: new RiderAnimator(scene, result.animations) });
    })
    .catch(() => null);
  return (_lockerKit = { renderer: renderer, graphics: graphics, scene: sceneValue, camera: camera, rider: rider });
}
function _default({ outfit, quality = `high`, focus = null }) {
  let i = (0, React.useRef)(null),
    a = (0, React.useRef)(null),
    ref = (0, React.useRef)(quality),
    elementRef = (0, React.useRef)(null);
  (0, React.useEffect)(() => {
    ((ref.current = quality), elementRef.current?.());
  }, [quality]);
  let l = (0, React.useRef)(-0.45),
    u = (0, React.useRef)(`home`);
  (0, React.useEffect)(() => {
    ((u.current = focus ?? `home`), (l.current = _defaultData[u.current].turn));
  }, [focus]);
  let [d, f] = (0, React.useState)(!1),
    [p, m] = (0, React.useState)(!1),
    g = (0, React.useRef)(!1),
    _ = (0, React.useRef)(null),
    v = (0, React.useRef)(null);
  return (
    (0, React.useEffect)(() => {
      if (!i.current) return;
      let current = i.current,
        t = lockerKit();
      if (!t) {
        queueMicrotask(() => m(!0));
        return;
      }
      let { renderer, scene, camera } = t;
      ((v.current = t), current.appendChild(renderer.domElement));
      let d = () => m(!t.graphics.available);
      (renderer.domElement.addEventListener(`webglcontextlost`, d),
        renderer.domElement.addEventListener(`webglcontextrestored`, d),
        queueMicrotask(d));
      let p = !0,
        x = 0,
        S = null,
        now = performance.now(),
        w = !1,
        E = 0;
      t.rider.then((result) => {
        if (p) {
          if (!result) {
            m(!0);
            return;
          }
          ((a.current = result.root), (S = _.current = result.animator), f(!0));
        }
      });
      let D = () => {
        let { width, height } = current.getBoundingClientRect();
        (renderer.setPixelRatio(Math.min(devicePixelRatio, ref.current === `performance` ? 1 : 1.75)),
          renderer.setSize(width, height),
          (camera.aspect = width / Math.max(1, height)),
          camera.updateProjectionMatrix());
      };
      elementRef.current = D;
      let resizeObserver = new ResizeObserver(D);
      (resizeObserver.observe(current), D());
      let k = (t) => {
          ((w = !0), (E = t.clientX), current.setPointerCapture(t.pointerId));
        },
        A = (e) => {
          w && ((l.current += (e.clientX - E) * 0.012), (E = e.clientX));
        },
        j = () => {
          w = !1;
        };
      (current.addEventListener(`pointerdown`, k),
        current.addEventListener(`pointermove`, A),
        current.addEventListener(`pointerup`, j),
        current.addEventListener(`pointercancel`, j));
      let M = blankPose(),
        previewStyle = null,
        previewGrab = (t) => {
          let e = t.detail?.style;
          previewStyle = Number.isInteger(e) && e >= 0 && e <= 7 ? e : null;
          // Update the rider immediately instead of waiting for a WebGL frame,
          // which can be delayed on low-powered or software-rendered devices.
          if (S) {
            M.airborne = previewStyle !== null;
            // Keep the preview at one stable point in the jump. Wrapping airTime every
            // 1.5 seconds made the base animation snap under the extreme signature poses.
            M.airTime = previewStyle !== null ? 1.65 : 1;
            M.input = { ...M.input, grab: previewStyle !== null, grabStyle: previewStyle ?? 0, board: g.current };
            S.update(1 / 30, M, M.input, 0);
          }
        };
      window.addEventListener(`steez8:preview-grab`, previewGrab);
      let vector3 = new Vector3(0, _defaultData.home.y, 0),
        distance = _defaultData.home.distance,
        lift = _defaultData.home.lift,
        L = (e) => {
          if (document.hidden || !t.graphics.available) {
            ((now = e), (x = requestAnimationFrame(L)));
            return;
          }
          let i = Math.min(0.05, (e - now) / 1e3);
          ((now = e),
            (M.airborne = previewStyle !== null),
            (M.airTime = previewStyle !== null ? 1.65 : 1),
            (M.input = { ...M.input, grab: previewStyle !== null, grabStyle: previewStyle ?? 0, board: g.current }),
            S?.update(i, M, M.input, 0),
            a.current && (a.current.rotation.y = MathUtils.damp(a.current.rotation.y, l.current, 10, i)));
          let o = g.current ? t.board : null;
          o &&
            a.current &&
            (a.current.updateMatrixWorld(!0), placeBoard(o.mesh, o.front, o.back, a.current, o.soles), o.gear.hide(a.current));
          let s = _defaultData[u.current],
            d = camera.aspect < 0.8 ? 1.3 : 1;
          ((vector3.y = MathUtils.damp(vector3.y, s.y, 5, i)),
            (distance = MathUtils.damp(distance, s.distance * d, 5, i)),
            (lift = MathUtils.damp(lift, s.lift, 5, i)),
            camera.position.set(0, vector3.y + lift, distance),
            camera.lookAt(vector3),
            renderer.render(scene, camera),
            (x = requestAnimationFrame(L)));
        };
      return (
        (x = requestAnimationFrame(L)),
        () => {
          ((p = !1),
            window.removeEventListener(`steez8:preview-grab`, previewGrab),
            (elementRef.current = null),
            cancelAnimationFrame(x),
            resizeObserver.disconnect(),
            current.removeEventListener(`pointerdown`, k),
            current.removeEventListener(`pointermove`, A),
            current.removeEventListener(`pointerup`, j),
            current.removeEventListener(`pointercancel`, j),
            renderer.domElement.removeEventListener(`webglcontextlost`, d),
            renderer.domElement.removeEventListener(`webglcontextrestored`, d),
            (a.current = null),
            renderer.domElement.remove(),
            renderer.setPixelRatio(1),
            renderer.setSize(1, 1, !1));
        }
      );
    }, []),
    (0, React.useEffect)(() => {
      if (d && a.current) return applyLight(a.current, outfit);
    }, [d, outfit]),
    (0, React.useEffect)(() => {
      g.current = ridesBoard(outfit);
      let current = v.current,
        n = a.current;
      d && current && n && showLockerBoard(current, n, _.current, outfit);
    }, [d, outfit]),
    (0, jsxRuntime.jsxs)(`div`, {
      className: `bc-rider-stage`,
      children: [
        (0, jsxRuntime.jsx)(`div`, { ref: i, className: `bc-rider-canvas`, "aria-label": `3D rider preview. Drag to rotate.` }),
        (!d || p) &&
          (0, jsxRuntime.jsx)(`span`, {
            className: `bc-preview-status`,
            role: p ? `status` : void 0,
            children: p
              ? `Preview unavailable. Your outfit is still selected. Close and reopen after graphics recover.`
              : `Loading rider…`,
          }),
        (0, jsxRuntime.jsxs)(`div`, {
          className: `bc-rotate-hint`,
          children: [
            (0, jsxRuntime.jsx)(`button`, {
              "aria-label": `Rotate rider left`,
              onClick: () => {
                l.current -= 0.4;
              },
              children: `←`,
            }),
            (0, jsxRuntime.jsx)(`span`, { children: `DRAG TO ROTATE` }),
            (0, jsxRuntime.jsx)(`button`, {
              "aria-label": `Rotate rider right`,
              onClick: () => {
                l.current += 0.4;
              },
              children: `→`,
            }),
          ],
        }),
      ],
    })
  );
}
export { _default as default };
