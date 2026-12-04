const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "_next/static/chunks/layout-segment-context-Cw6iy1xX.js?release=c447658da815",
      "_next/static/chunks/rolldown-runtime-C60lm6uB.js?release=c447658da815",
      "_next/static/chunks/framework-D_rUT4EX.js?release=c447658da815",
      "_next/static/chunks/download-button-Ctt4MlQG.js?release=c447658da815",
      "_next/static/chunks/desktop-downloads-DSNPNuob.js?release=c447658da815",
      "_next/static/chunks/patch-notes-CRCSZuih.js?release=c447658da815",
      "_next/static/chunks/leaderboard-guard-D2sYZR6g.js",
      "_next/static/chunks/supabase-BEhtaJUq.js?release=c447658da815",
      "_next/static/chunks/shop-board-v6fEYrdS.js",
      "_next/static/chunks/shop-day-DKdIHqyF.js?release=c447658da815",
      "_next/static/chunks/rider-appearance-Cs5aq3V7.js?release=c447658da815",
      "_next/static/chunks/season-BrQumfIM.js?release=c447658da815",
      "_next/static/css/shop-board.CnQljQ5d.css?release=c447658da815",
      "_next/static/chunks/streamed-icons-CH8wRzjK.js?release=c447658da815",
      "_next/static/chunks/game-client-lLy7DYzG.js?release=c447658da815",
      "_next/static/chunks/lobby-pose-Crez8-8N.js?release=c447658da815",
      "_next/static/chunks/active-course-BUb4R-L7.js?release=c447658da815",
      "_next/static/chunks/rider-outfit-BI9AmbRj.js?release=c447658da815",
      "_next/static/chunks/replay-Bo7bmJ9f.js?release=c447658da815",
      "_next/static/chunks/live-protocol-j28FoPiw.js?release=c447658da815",
      "_next/static/chunks/parks-1qsmaijL.js?release=c447658da815",
      "_next/static/chunks/input-log-BvMdAwyG.js?release=c447658da815",
      "_next/static/chunks/chat-DlnF30mF.js?release=c447658da815",
      "_next/static/chunks/clip-export-Cda1zaM8.js?release=c447658da815",
      "_next/static/chunks/replay-store-DlNSG3Tr.js?release=c447658da815",
      "_next/static/css/game-client.DXRQiZxI.css?release=c447658da815",
      "_next/static/chunks/moderation-console-DI8LkB33.js?release=c447658da815",
    ]),
) => i.map((i) => d[i]);
import { n as __export, r as __toESM, t as __commonJS } from "./rolldown-runtime-C60lm6uB.js?release=c447658da815";
import { i as requireReact, n as requireReactDOM, r as requireJsxRuntime, t as requireReactDOMClient } from "./framework-D_rUT4EX.js?release=c447658da815";
var CLIENT_REACT_KEY = Symbol.for(`vinext.client.react`);
function shareClientReact(react) {
  let get = Reflect.get(globalThis, CLIENT_REACT_KEY);
  return get === void 0 ? (Reflect.set(globalThis, CLIENT_REACT_KEY, react), react) : get;
}
var React = __toESM(requireReact(), 1);
shareClientReact(React);
function isPlainObject(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var NAVIGATION_RUNTIME_KEY = Symbol.for(`vinext.navigationRuntime`),
  NAVIGATION_RUNTIME_SLOT_FIELDS = [
    `boundaries`,
    `defaults`,
    `interceptions`,
    `interceptionsBySlotId`,
    `layouts`,
    `pages`,
    `rootBoundaries`,
    `routeHandlers`,
    `routes`,
    `slotBindings`,
    `slots`,
    `templates`,
  ];
function emptyNavigationRuntime() {
  return {
    bootstrap: {
      routeManifest: null,
      rsc: void 0,
    },
    functions: {},
  };
}
function clientWindow() {
  return window;
}
function isNavigationFunctions(functions) {
  return isPlainObject(functions)
    ? isOptionalFunction(Reflect.get(functions, `clearNavigationCaches`)) &&
        isOptionalFunction(Reflect.get(functions, `commitHashNavigation`)) &&
        isOptionalFunction(Reflect.get(functions, `navigateExternal`)) &&
        isOptionalFunction(Reflect.get(functions, `navigate`)) &&
        isOptionalFunction(Reflect.get(functions, `getPrefetchRouterState`)) &&
        isOptionalFunction(Reflect.get(functions, `notifyLinkNavigationStart`)) &&
        isOptionalFunction(Reflect.get(functions, `pingVisibleLinks`)) &&
        isOptionalFunction(Reflect.get(functions, `preparePrefetchResponse`))
    : !1;
}
function isRscChunk(list) {
  return typeof list == `string` ? !0 : Array.isArray(list) && list.length === 2 && list[0] === 3 && typeof list[1] == `string`;
}
function isNavigationTarget(i) {
  if (!isPlainObject(i)) return !1;
  let get = Reflect.get(i, `pathname`),
    n = Reflect.get(i, `searchParams`);
  return (
    typeof get == `string` &&
    Array.isArray(n) &&
    n.every((item) => Array.isArray(item) && item.length === 2 && typeof item[0] == `string` && typeof item[1] == `string`)
  );
}
function isParamsRecord(a) {
  return isPlainObject(a)
    ? Object.values(a).every((item) => typeof item == `string` || (Array.isArray(item) && item.every((item) => typeof item == `string`)))
    : !1;
}
function isRscCompletion(e) {
  if (!isPlainObject(e)) return !1;
  let get = Reflect.get(e, `done`),
    n = Reflect.get(e, `dynamicStaleTimeSeconds`),
    r = Reflect.get(e, `initialCacheKind`),
    i = Reflect.get(e, `nav`),
    a = Reflect.get(e, `params`),
    o = Reflect.get(e, `rsc`),
    s = Reflect.get(e, `staleTimeSeconds`);
  return (
    (get === void 0 || typeof get == `boolean`) &&
    isOptionalSeconds(n) &&
    (r === void 0 || r === `dynamic` || r === `static`) &&
    (i === void 0 || isNavigationTarget(i)) &&
    (a === void 0 || isParamsRecord(a)) &&
    Array.isArray(o) &&
    o.every(isRscChunk) &&
    isOptionalSeconds(s)
  );
}
function isOptionalSeconds(e) {
  return e === void 0 || (typeof e == `number` && Number.isFinite(e) && e >= 0);
}
function isStringList(sourcePatternParts) {
  return Array.isArray(sourcePatternParts) && sourcePatternParts.every((item) => typeof item == `string`);
}
function isNullableString(e) {
  return e === null || typeof e == `string`;
}
function isInterceptionRoute(item) {
  return isPlainObject(item)
    ? typeof item.id == `string` &&
        typeof item.sourcePattern == `string` &&
        isStringList(item.sourcePatternParts) &&
        typeof item.targetPattern == `string` &&
        isStringList(item.targetPatternParts) &&
        typeof item.slotId == `string` &&
        isNullableString(item.ownerLayoutId) &&
        isNullableString(item.interceptingRouteId) &&
        isNullableString(item.targetRouteId)
    : !1;
}
function isInterceptionRouteList(item) {
  return Array.isArray(item) && item.every(isInterceptionRoute);
}
function isRouteManifest(e) {
  if (!isPlainObject(e)) return !1;
  let get = Reflect.get(e, `graphVersion`),
    n = Reflect.get(e, `segmentGraph`);
  if (typeof get != `string` || !isPlainObject(n)) return !1;
  let r = Reflect.get(n, `interceptions`),
    i = Reflect.get(n, `interceptionsBySlotId`);
  if (!NAVIGATION_RUNTIME_SLOT_FIELDS.every((navigationRuntimeSlotField) => Reflect.get(n, navigationRuntimeSlotField) instanceof Map) || !(r instanceof Map) || !(i instanceof Map)) return !1;
  for (let item of r.values()) if (!isInterceptionRoute(item)) return !1;
  for (let item of i.values()) if (!isInterceptionRouteList(item)) return !1;
  return !0;
}
function isBootstrap(bootstrap) {
  if (!isPlainObject(bootstrap)) return !1;
  let get = Reflect.get(bootstrap, `routeManifest`),
    n = Reflect.get(bootstrap, `rsc`);
  return (get === null || isRouteManifest(get)) && (n === void 0 || isRscCompletion(n));
}
function isNavigationRuntime(get) {
  if (!isPlainObject(get) || !(`bootstrap` in get) || !(`functions` in get)) return !1;
  let { bootstrap, functions } = get;
  return isBootstrap(bootstrap) && isNavigationFunctions(functions);
}
function isOptionalFunction(e) {
  return e === void 0 || typeof e == `function`;
}
function navigationRuntime() {
  let e = clientWindow();
  if (e === null) return null;
  let get = Reflect.get(e, NAVIGATION_RUNTIME_KEY);
  return isNavigationRuntime(get) ? get : null;
}
function ensureNavigationRuntime() {
  let e = clientWindow();
  if (e === null) return emptyNavigationRuntime();
  let get = Reflect.get(e, NAVIGATION_RUNTIME_KEY),
    n = isNavigationRuntime(get) ? get : emptyNavigationRuntime();
  return (Reflect.set(e, NAVIGATION_RUNTIME_KEY, n), n);
}
function setBootstrap(e) {
  let navigationRuntime = ensureNavigationRuntime();
  return (
    (navigationRuntime.bootstrap = {
      ...navigationRuntime.bootstrap,
      ...e,
    }),
    navigationRuntime
  );
}
function setNavigationFunctions(e) {
  let navigationRuntime = ensureNavigationRuntime();
  return (
    (navigationRuntime.functions = {
      ...navigationRuntime.functions,
      ...e,
    }),
    navigationRuntime
  );
}
function bootstrapRsc() {
  return rscStream(ensureNavigationRuntime());
}
function rscStream(e) {
  let rsc = e.bootstrap.rsc;
  if (rsc === void 0) {
    let rsc = {
      rsc: [],
    };
    return ((e.bootstrap.rsc = rsc), rsc);
  }
  return rsc;
}
function hasNavigate() {
  return typeof navigationRuntime()?.functions.navigate == `function`;
}
var HEADER_PARAMS = `X-Vinext-Params`,
  HEADER_MOUNTED_SLOTS = `X-Vinext-Mounted-Slots`,
  HEADER_DYNAMIC_STALE_TIME = `X-Vinext-Dynamic-Stale-Time`,
  HEADER_RSC_COMPLETION = `X-Vinext-Rsc-Completion-Metadata`,
  HEADER_RENDERED_PATH = `X-Vinext-Rendered-Path-And-Search`,
  HEADER_INTERCEPTION_CONTEXT = `X-Vinext-Interception-Context`,
  HEADER_RENDER_MODE = `X-Vinext-Rsc-Render-Mode`,
  HEADER_CLIENT_REUSE = `X-Vinext-Client-Reuse-Manifest`,
  HEADER_RSC_REDIRECT = `X-Vinext-Rsc-Redirect`,
  HEADER_RSC_REDIRECT_TYPE = `X-Vinext-Rsc-Redirect-Type`,
  HEADER_NEXT_STALE_TIME = `x-nextjs-stale-time`,
  HEADER_STALE_TIME_PENDING = `X-Vinext-Stale-Time-Pending`,
  HEADER_ROUTER_STATE_TREE = `Next-Router-State-Tree`,
  HEADER_ROUTER_PREFETCH = `Next-Router-Prefetch`,
  HEADER_SEGMENT_PREFETCH = `Next-Router-Segment-Prefetch`,
  HEADER_NEXT_URL = `Next-Url`;
function isAppPath(e) {
  return e.startsWith(`/`) && !e.startsWith(`//`) && !e.includes(`?`) && !e.includes(`#`) && !e.includes(`\0`);
}
function isRoutePattern(e) {
  if (
    e === `/` ||
    (e.length > 1 &&
      e[0] === `/` &&
      !e.includes(`//`) &&
      !e.includes(`/./`) &&
      !e.includes(`/../`) &&
      !e.endsWith(`/.`) &&
      !e.endsWith(`/..`))
  )
    return e;
  let t = e.split(`/`),
    n = [];
  for (let item of t) item === `` || item === `.` || (item === `..` ? n.pop() : n.push(item));
  return `/` + n.join(`/`);
}
var compareStrings = (e, t) => (e < t ? -1 : +(e > t));
function fnv1a(i) {
  let t = 2166136261;
  for (let j = 0; j < i.length; j++) ((t ^= i.charCodeAt(j)), (t = (t * 16777619) >>> 0));
  let n = 84696351;
  for (let j = 0; j < i.length; j++) ((n ^= i.charCodeAt(j)), (n = (n * 16777619) >>> 0));
  return t.toString(16).padStart(8, `0`) + n.toString(16).padStart(8, `0`);
}
var ARTIFACT_FIELDS = [
  `schemaVersion`,
  `graphVersion`,
  `deploymentVersion`,
  `appElementsSchemaVersion`,
  `rscPayloadSchemaVersion`,
  `rootBoundaryId`,
  `renderEpoch`,
];
function artifactCompatibility(e = {}) {
  return {
    schemaVersion: 1,
    graphVersion: e.graphVersion ?? null,
    deploymentVersion: e.deploymentVersion ?? null,
    appElementsSchemaVersion: 1,
    rscPayloadSchemaVersion: 1,
    rootBoundaryId: e.rootBoundaryId ?? null,
    renderEpoch: e.renderEpoch ?? null,
  };
}
function isOptionalVersion(e) {
  return typeof e == `string` || e === null;
}
function isSupportedSchema(e) {
  return e.schemaVersion === 1 && e.appElementsSchemaVersion === 1 && e.rscPayloadSchemaVersion === 1;
}
function parseArtifactCompatibility(e) {
  return !isPlainObject(e) ||
    !isSupportedSchema(e) ||
    !isOptionalVersion(e.graphVersion) ||
    !isOptionalVersion(e.deploymentVersion) ||
    !isOptionalVersion(e.rootBoundaryId) ||
    !isOptionalVersion(e.renderEpoch)
    ? null
    : {
        schemaVersion: 1,
        graphVersion: e.graphVersion,
        deploymentVersion: e.deploymentVersion,
        appElementsSchemaVersion: 1,
        rscPayloadSchemaVersion: 1,
        rootBoundaryId: e.rootBoundaryId,
        renderEpoch: e.renderEpoch,
      };
}
var jsxRuntime = requireJsxRuntime(),
  ELEMENT_LEASES = new WeakMap();
function releaseElement(element, item) {
  ELEMENT_LEASES.get(element)?.get(item)?.release();
}
var ROUTE_ID_SEPARATOR = `\0`,
  KEY_SOURCE_PAGE = `__sourcePage`,
  KEY_ARTIFACT_COMPATIBILITY = `__artifactCompatibility`,
  KEY_CACHE_REUSE_PROOF = `__cacheEntryReuseProof`,
  KEY_DYNAMIC_STALE_TIME = `__dynamicStaleTime`,
  KEY_INTERCEPTION = `__interception`,
  KEY_INTERCEPTION_CONTEXT = `__interceptionContext`,
  KEY_LAYOUT_IDS = `__layoutIds`,
  KEY_LAYOUT_FLAGS = `__layoutFlags`,
  KEY_ROUTE = `__route`,
  KEY_ROOT_LAYOUT = `__rootLayout`,
  KEY_SKIPPED_LAYOUT_IDS = `__skippedLayoutIds`,
  KEY_SRC_PAGE = `__srcPage`,
  KEY_SLOT_BINDINGS = `__slotBindings`,
  KEY_BFCACHE_SEGMENTS = `__bfcacheSegmentIdentities`,
  UNMATCHED_SLOT_MARKER = `__VINEXT_UNMATCHED_SLOT__`,
  UNMATCHED_SLOT = Symbol.for(`vinext.unmatchedSlot`),
  NO_SKIPPED_ENTRIES = new Set();
function stringSet(e) {
  return new Set(e);
}
var CACHE_PROOF_CODES = stringSet(
    `CP_CACHE_ENTRY_PROOF_MISSING.CP_MODEL_DISABLED.CP_ARTIFACT_COMPATIBILITY_INCOMPATIBLE.CP_ARTIFACT_COMPATIBILITY_UNKNOWN.CP_DIMENSION_COUNT_EXCEEDED.CP_DIMENSION_NAME_MISSING.CP_DIMENSION_NAME_TOO_LONG.CP_DIMENSION_VALUE_COUNT_EXCEEDED.CP_DIMENSION_VALUE_TOO_LONG.CP_DIMENSION_VALUES_MISSING.CP_ENCODED_VARIANT_TOO_LONG.CP_INVALID_VARIANT_BUDGET.CP_ROUTE_VARIANT_BUDGET_ROUTE_MISMATCH.CP_ROUTE_VARIANT_CEILING_EXCEEDED.CP_UNSAFE_PUBLIC_DIMENSION.CP_BOUNDARY_OUTCOME_MISMATCH.CP_BOUNDARY_OUTCOME_UNKNOWN.CP_PRIVATE_DYNAMIC_DOWNGRADE.CP_STATIC_LAYOUT_CANDIDATE_OUTPUT_KIND.CP_STATIC_LAYOUT_CURRENT_OUTPUT_KIND.CP_STATIC_LAYOUT_ID_MISMATCH.CP_STATIC_LAYOUT_OBSERVATION_OUTPUT_KIND.CP_STATIC_LAYOUT_OBSERVATION_OUTPUT_MISMATCH.CP_STATIC_LAYOUT_PRIVATE_DYNAMIC_DOWNGRADE.CP_STATIC_LAYOUT_REQUEST_API_OBSERVED.CP_STATIC_LAYOUT_REQUEST_API_UNKNOWN.CP_STATIC_LAYOUT_ROOT_BOUNDARY_MISMATCH.CP_STATIC_LAYOUT_ROOT_BOUNDARY_UNKNOWN.CP_STATIC_LAYOUT_VARIANT_DIMENSION_UNPROVEN`.split(
      `.`,
    ),
  ),
  compareSlotIds = compareStrings;
function bySlotId(e, t) {
  return compareSlotIds(e.slotId, t.slotId);
}
function slotBindings(e, t = {}) {
  let n = t.layoutIds ? new Set(t.layoutIds) : null,
    set = new Set(),
    i = [];
  for (let item of e) {
    if (set.has(item.slotId)) throw Error(`[vinext] Invalid __slotBindings in App Router payload: duplicate slot id`);
    if ((set.add(item.slotId), n && item.ownerLayoutId !== null && !n.has(item.ownerLayoutId)))
      throw Error(`[vinext] Invalid __slotBindings in App Router payload: owner layout id missing from __layoutIds`);
    i.push({
      ...item,
    });
  }
  return i.sort(bySlotId);
}
function withInterceptionContext(e, t) {
  return t === null ? e : `${e}${ROUTE_ID_SEPARATOR}${t}`;
}
function encodeRouteId(e, t) {
  return withInterceptionContext(`route:${e}`, t);
}
function encodePageId(e, t) {
  return withInterceptionContext(`page:${e}`, t);
}
function encodeLayoutId(e) {
  return `layout:${e}`;
}
function encodeTemplateId(e) {
  return `template:${e}`;
}
function encodeSlotId(e, t) {
  return `slot:${e}:${t}`;
}
function encodeCacheKey(e, t) {
  return withInterceptionContext(e, t);
}
function routePathOf(e) {
  let t = e.indexOf(ROUTE_ID_SEPARATOR),
    path = t === -1 ? e : e.slice(0, t);
  return path.startsWith(`/`)
    ? {
        interceptionContext: t === -1 ? null : e.slice(t + 1),
        path: path,
      }
    : null;
}
function absolutePathOrNull(e) {
  return e.startsWith(`/`) ? e : null;
}
function parseElementKey(e) {
  if (e.startsWith(`route:`)) {
    let routePath = routePathOf(e.slice(6));
    return routePath
      ? {
          interceptionContext: routePath.interceptionContext,
          kind: `route`,
          path: routePath.path,
        }
      : null;
  }
  if (e.startsWith(`page:`)) {
    let routePath = routePathOf(e.slice(5));
    return routePath
      ? {
          interceptionContext: routePath.interceptionContext,
          kind: `page`,
          path: routePath.path,
        }
      : null;
  }
  if (e.startsWith(`layout:`)) {
    let treePath = absolutePathOrNull(e.slice(7));
    return treePath
      ? {
          kind: `layout`,
          treePath: treePath,
        }
      : null;
  }
  if (e.startsWith(`template:`)) {
    let treePath = absolutePathOrNull(e.slice(9));
    return treePath
      ? {
          kind: `template`,
          treePath: treePath,
        }
      : null;
  }
  if (e.startsWith(`slot:`)) {
    let t = e.slice(5),
      n = t.indexOf(`:`);
    if (n <= 0) return null;
    let r = t.slice(0, n),
      i = absolutePathOrNull(t.slice(n + 1));
    return i
      ? {
          kind: `slot`,
          name: r,
          treePath: i,
        }
      : null;
  }
  return null;
}
function isTreeElementKey(item) {
  let t = parseElementKey(item)?.kind;
  return t === `page` || t === `layout` || t === `template` || t === `slot`;
}
function isSlotKey(item) {
  if (!item.startsWith(`slot:`)) return !1;
  let t = item.slice(5),
    n = t.indexOf(`:`);
  return n > 0 && t.charCodeAt(n + 1) === 47;
}
function isPathSegments(e) {
  return Array.isArray(e) && e.length > 0 && e.every((item) => typeof item == `string` && item.length > 0 && !item.includes(`/`));
}
function normalizeSourcePage(sourcePage) {
  if (typeof sourcePage != `string` || !sourcePage.startsWith(`/`)) return null;
  let t = sourcePage.slice(1).split(`/`);
  return isPathSegments(t) ? t : null;
}
function createMetadataEntries(e) {
  let layoutIds = [...(e.layoutIds ?? [])],
    sourcePage = normalizeSourcePage(e.sourcePage),
    r = {
      [KEY_ROUTE]: e.routeId,
      [KEY_INTERCEPTION_CONTEXT]: e.interceptionContext,
      [KEY_LAYOUT_IDS]: layoutIds,
      [KEY_ROOT_LAYOUT]: e.rootLayoutTreePath,
      ...(e.dynamicStaleTimeSeconds === void 0
        ? {}
        : {
            [KEY_DYNAMIC_STALE_TIME]: e.dynamicStaleTimeSeconds,
          }),
      ...(e.bfcacheSegmentIdentities && Object.keys(e.bfcacheSegmentIdentities).length > 0
        ? {
            [KEY_BFCACHE_SEGMENTS]: e.bfcacheSegmentIdentities,
          }
        : {}),
      ...(sourcePage === null
        ? {}
        : {
            [KEY_SRC_PAGE]: sourcePage,
          }),
    },
    i = e.interception
      ? {
          ...r,
          [KEY_INTERCEPTION]: e.interception,
        }
      : r;
  return e.slotBindings && e.slotBindings.length > 0
    ? {
        ...i,
        [KEY_SLOT_BINDINGS]: slotBindings(e.slotBindings, {
          layoutIds: layoutIds,
        }),
      }
    : i;
}
function decode(e) {
  let t = !1;
  for (let [item, r] of Object.entries(e))
    if (isSlotKey(item) && r === `__VINEXT_UNMATCHED_SLOT__`) {
      t = !0;
      break;
    }
  if (!t) return e;
  let n = {};
  for (let [item, r] of Object.entries(e)) n[item] = isSlotKey(item) && r === `__VINEXT_UNMATCHED_SLOT__` ? UNMATCHED_SLOT : r;
  return n;
}
function isElementRecord(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return !1;
  for (let item of Object.values(e)) if (item !== `s` && item !== `d`) return !1;
  return !0;
}
function elementRecordOr(e) {
  return isElementRecord(e) ? e : {};
}
function stringListField(e, kEY_LAYOUT_IDS) {
  if (e === void 0) return [];
  if (!Array.isArray(e)) throw Error(`[vinext] Invalid ${kEY_LAYOUT_IDS} in App Router payload: expected layout id string[]`);
  let n = [];
  for (let item of e) {
    if (typeof item != `string`) throw Error(`[vinext] Invalid ${kEY_LAYOUT_IDS} in App Router payload: expected layout id string[]`);
    if (parseElementKey(item)?.kind !== `layout`) throw Error(`[vinext] Invalid ${kEY_LAYOUT_IDS} in App Router payload: expected layout ids`);
    n.push(item);
  }
  return n;
}
function layoutIdsField(e) {
  return stringListField(e, KEY_LAYOUT_IDS);
}
function skippedLayoutIdsField(e) {
  return stringListField(e, KEY_SKIPPED_LAYOUT_IDS);
}
function isSlotState(state) {
  return state === `active` || state === `default` || state === `unmatched`;
}
function slotBindingsField(e, t = {}) {
  if (e === void 0) return [];
  if (!Array.isArray(e)) throw Error(`[vinext] Invalid __slotBindings in App Router payload: expected array`);
  let n = [];
  for (let item of e) {
    if (!isPlainObject(item)) throw Error(`[vinext] Invalid __slotBindings in App Router payload: expected objects`);
    let slotId = item.slotId;
    if (typeof slotId != `string` || parseElementKey(slotId)?.kind !== `slot`)
      throw Error(`[vinext] Invalid __slotBindings in App Router payload: expected slot ids`);
    let ownerLayoutId = item.ownerLayoutId;
    if (ownerLayoutId !== null && (typeof ownerLayoutId != `string` || parseElementKey(ownerLayoutId)?.kind !== `layout`))
      throw Error(`[vinext] Invalid __slotBindings in App Router payload: expected owner layout ids`);
    let state = item.state;
    if (!isSlotState(state)) throw Error(`[vinext] Invalid __slotBindings in App Router payload: expected state`);
    let activeRouteId = item.activeRouteId;
    if (activeRouteId != null && (typeof activeRouteId != `string` || parseElementKey(activeRouteId)?.kind !== `route`))
      throw Error(`[vinext] Invalid __slotBindings in App Router payload: expected route ids`);
    n.push({
      ...(activeRouteId === void 0
        ? {}
        : {
            activeRouteId,
          }),
      ownerLayoutId,
      slotId,
      state,
    });
  }
  return slotBindings(n, t);
}
function interceptionField(e, t) {
  let n = e[t];
  if (typeof n != `string`) throw Error(`[vinext] Invalid __interception in App Router payload: expected strings`);
  return n;
}
function interceptionPath(e) {
  if (!isAppPath(e)) throw Error(`[vinext] Invalid __interception in App Router payload: expected path URLs`);
  return e;
}
function interceptionRoute(e, sourceMatchedUrl) {
  let elementKey = parseElementKey(e);
  if (elementKey?.kind !== `route` || elementKey.path !== sourceMatchedUrl || elementKey.interceptionContext !== null)
    throw Error(`[vinext] Invalid __interception in App Router payload: expected route ids`);
  return e;
}
function interceptionSlot(e) {
  if (parseElementKey(e)?.kind !== `slot`) throw Error(`[vinext] Invalid __interception in App Router payload: expected slot id`);
  return e;
}
function parseInterception(e) {
  if (e == null) return null;
  if (!isPlainObject(e)) throw Error(`[vinext] Invalid __interception in App Router payload: expected object`);
  let sourceMatchedUrl = interceptionPath(interceptionField(e, `sourceMatchedUrl`)),
    targetMatchedUrl = interceptionPath(interceptionField(e, `targetMatchedUrl`));
  return {
    sourceMatchedUrl: sourceMatchedUrl,
    sourceRouteId: interceptionRoute(interceptionField(e, `sourceRouteId`), sourceMatchedUrl),
    slotId: interceptionSlot(interceptionField(e, `slotId`)),
    targetMatchedUrl: targetMatchedUrl,
    targetRouteId: interceptionRoute(interceptionField(e, `targetRouteId`), targetMatchedUrl),
  };
}
function isElementsObject(element) {
  return !(typeof element != `object` || !element || Array.isArray(element) || (0, React.isValidElement)(element));
}
function withLayoutFlags(e, t) {
  return {
    ...e,
    [KEY_LAYOUT_FLAGS]: t,
  };
}
function encodeOutgoingPayload(e) {
  if (!isElementsObject(e.element)) return e.element;
  let t = skippedEntries(e.skipDisposition),
    n = {};
  for (let [item, i] of Object.entries(e.element)) {
    if (t.has(item)) {
      releaseElement(e.element, item);
      continue;
    }
    n[item] = i === UNMATCHED_SLOT ? UNMATCHED_SLOT_MARKER : i;
  }
  return (
    (n[KEY_LAYOUT_FLAGS] = e.layoutFlags),
    t.size > 0 && (n[KEY_SKIPPED_LAYOUT_IDS] = [...t]),
    (n[KEY_ARTIFACT_COMPATIBILITY] = e.artifactCompatibility ?? artifactCompatibility()),
    e.cacheEntryReuseProof && (n[KEY_CACHE_REUSE_PROOF] = e.cacheEntryReuseProof),
    e.dynamicStaleTimeSeconds !== void 0 && (n[KEY_DYNAMIC_STALE_TIME] = e.dynamicStaleTimeSeconds),
    n
  );
}
function skippedEntries(skipDisposition) {
  if (skipDisposition?.enabled !== !0) return NO_SKIPPED_ENTRIES;
  let set = new Set();
  for (let skippedEntryId of skipDisposition.skippedEntryIds) parseElementKey(skippedEntryId)?.kind === `layout` && set.add(skippedEntryId);
  return set;
}
function artifactCompatibilityOf(e) {
  return e === void 0 ? artifactCompatibility() : (parseArtifactCompatibility(e) ?? artifactCompatibility());
}
function sourcePageOf(e) {
  return e == null ? null : typeof e == `string` ? (e.startsWith(`/`) ? e : null) : isPathSegments(e) ? `/${e.join(`/`)}` : null;
}
function noRuntimeCacheDecision() {
  return {
    kind: `runtime-cache-entry`,
    decision: null,
  };
}
function isCacheProofCode(code) {
  return typeof code == `string` && CACHE_PROOF_CODES.has(code);
}
function isRejectMode(mode) {
  return mode === `renderFresh` || mode === `privateUncacheable`;
}
function isRejectScope(scope) {
  return scope === `affectedOutput` || scope === `route`;
}
function parseRuntimeCacheDecision(e) {
  if (e === void 0) return null;
  if (!isPlainObject(e) || e.kind !== `runtime-cache-entry`) return noRuntimeCacheDecision();
  let decision = e.decision;
  return decision === null || !isPlainObject(decision)
    ? noRuntimeCacheDecision()
    : decision.kind === `reuse` &&
        decision.canReuse === !0 &&
        decision.code === `CP_STATIC_LAYOUT_REUSE_PROVEN` &&
        decision.reuseClass === `static-layout`
      ? {
          kind: `runtime-cache-entry`,
          decision: {
            canReuse: !0,
            code: decision.code,
            kind: `reuse`,
            reuseClass: decision.reuseClass,
          },
        }
      : decision.kind === `reject` && decision.canReuse === !1 && isCacheProofCode(decision.code) && isRejectMode(decision.mode) && isRejectScope(decision.scope)
        ? {
            kind: `runtime-cache-entry`,
            decision: {
              canReuse: !1,
              code: decision.code,
              kind: `reject`,
              mode: decision.mode,
              scope: decision.scope,
            },
          }
        : noRuntimeCacheDecision();
}
function parseSegmentIdentities(e) {
  if (!isPlainObject(e)) return {};
  let t = {};
  for (let [item, r] of Object.entries(e)) {
    if (typeof r != `string` || !isTreeElementKey(item)) return {};
    t[item] = r;
  }
  return t;
}
function readMetadata(e) {
  let routeId = e[KEY_ROUTE];
  if (typeof routeId != `string`) throw Error(`[vinext] Missing __route string in App Router payload`);
  let n = e[KEY_INTERCEPTION_CONTEXT];
  if (n != null && typeof n != `string`) throw Error(`[vinext] Invalid __interceptionContext in App Router payload`);
  let rootLayoutTreePath = e[KEY_ROOT_LAYOUT];
  if (rootLayoutTreePath === void 0) throw Error(`[vinext] Missing __rootLayout key in App Router payload`);
  if (rootLayoutTreePath !== null && typeof rootLayoutTreePath != `string`)
    throw Error(`[vinext] Invalid __rootLayout in App Router payload: expected string or null`);
  let i = elementRecordOr(e[KEY_LAYOUT_FLAGS]),
    a = layoutIdsField(e[KEY_LAYOUT_IDS]),
    skippedLayoutIds = skippedLayoutIdsField(e[KEY_SKIPPED_LAYOUT_IDS]),
    slotBindings = slotBindingsField(e[KEY_SLOT_BINDINGS], {
      layoutIds: a,
    }),
    interception = parseInterception(e[KEY_INTERCEPTION]),
    artifactCompatibility = artifactCompatibilityOf(e[KEY_ARTIFACT_COMPATIBILITY]),
    cacheEntryReuseProof = parseRuntimeCacheDecision(e[KEY_CACHE_REUSE_PROOF]),
    d = e[KEY_DYNAMIC_STALE_TIME],
    dynamicStaleTimeSeconds = typeof d == `number` && Number.isFinite(d) && d >= 0 ? d : void 0,
    sourcePage = sourcePageOf(Object.hasOwn(e, `__srcPage`) ? e[KEY_SRC_PAGE] : e[KEY_SOURCE_PAGE]),
    bfcacheSegmentIdentities = parseSegmentIdentities(e[KEY_BFCACHE_SEGMENTS]);
  return {
    artifactCompatibility: artifactCompatibility,
    ...(cacheEntryReuseProof
      ? {
          cacheEntryReuseProof: cacheEntryReuseProof,
        }
      : {}),
    ...(dynamicStaleTimeSeconds === void 0
      ? {}
      : {
          dynamicStaleTimeSeconds: dynamicStaleTimeSeconds,
        }),
    interception: interception,
    interceptionContext: n ?? null,
    layoutIds: a,
    layoutFlags: i,
    routeId: routeId,
    rootLayoutTreePath: rootLayoutTreePath,
    bfcacheSegmentIdentities: bfcacheSegmentIdentities,
    skippedLayoutIds: skippedLayoutIds,
    slotBindings: slotBindings,
    sourcePage: sourcePage,
  };
}
var AppElements = {
    keys: {
      artifactCompatibility: KEY_ARTIFACT_COMPATIBILITY,
      cacheEntryReuseProof: KEY_CACHE_REUSE_PROOF,
      dynamicStaleTime: KEY_DYNAMIC_STALE_TIME,
      interception: KEY_INTERCEPTION,
      interceptionContext: KEY_INTERCEPTION_CONTEXT,
      layoutIds: KEY_LAYOUT_IDS,
      layoutFlags: KEY_LAYOUT_FLAGS,
      rootLayout: KEY_ROOT_LAYOUT,
      route: KEY_ROUTE,
      bfcacheSegmentIdentities: KEY_BFCACHE_SEGMENTS,
      skippedLayoutIds: KEY_SKIPPED_LAYOUT_IDS,
      slotBindings: KEY_SLOT_BINDINGS,
      sourcePageSegments: KEY_SRC_PAGE,
    },
    unmatchedSlotValue: UNMATCHED_SLOT_MARKER,
    createMetadataEntries,
    decode,
    encodeCacheKey,
    encodeLayoutId,
    encodeOutgoingPayload,
    encodePageId,
    encodeRouteId,
    encodeSlotId,
    encodeTemplateId,
    isSlotId: isSlotKey,
    parseElementKey,
    readMetadata,
    withLayoutFlags,
  },
  MAX_SLOT_HEADER = 4096,
  MAX_SLOT_ID = 256,
  MAX_MOUNTED_SLOTS = 16;
function isMountedSlotId(item) {
  return item.length === 0 || item.length > MAX_SLOT_ID ? !1 : AppElements.isSlotId(item);
}
function mountedSlotsHeader(e) {
  if (!e || e.length > MAX_SLOT_HEADER) return null;
  let t = e.split(/\s+/).filter((item) => item && isMountedSlotId(item));
  return t.length === 0 ? null : Array.from(new Set(t)).sort().slice(0, MAX_MOUNTED_SLOTS).join(` `) || null;
}
function mountedSlotIds(elements) {
  return Object.keys(elements)
    .filter((item) => {
      let n = elements[item],
        elementKey = AppElements.parseElementKey(item);
      return elementKey?.kind === `slot` && elementKey.name !== `children` && n != null && n !== UNMATCHED_SLOT;
    })
    .sort();
}
function mountedSlotsFor(elements) {
  return mountedSlotsHeader(mountedSlotIds(elements).join(` `));
}
function interceptionContextOr(interceptionContext, t) {
  return t ?? interceptionContext;
}
var APP_ROUTER_CONTEXT_KEY = Symbol.for(`vinext.appRouterContext`),
  GLOBAL_LAYOUT_ROUTER_CONTEXT_KEY = Symbol.for(`vinext.globalLayoutRouterContext`),
  LAYOUT_ROUTER_CONTEXT_KEY = Symbol.for(`vinext.layoutRouterContext`),
  MISSING_SLOT_CONTEXT_KEY = Symbol.for(`vinext.missingSlotContext`),
  TEMPLATE_CONTEXT_KEY = Symbol.for(`vinext.templateContext`);
function sharedContext(e, t) {
  if (typeof React.createContext != `function`) return null;
  let n = globalThis;
  return (n[e] || (n[e] = React.createContext(t)), n[e] ?? null);
}
var AppRouterContext = sharedContext(APP_ROUTER_CONTEXT_KEY, null);
(sharedContext(GLOBAL_LAYOUT_ROUTER_CONTEXT_KEY, null), sharedContext(LAYOUT_ROUTER_CONTEXT_KEY, null), sharedContext(MISSING_SLOT_CONTEXT_KEY, new Set()), sharedContext(TEMPLATE_CONTEXT_KEY, null));
var NEXT_VERSION = `1.0.0-beta.5`;
function updateNextGlobal(e) {
  let next = window.next;
  if (next) {
    (e.version !== void 0 && (next.version = e.version),
      e.appDir !== void 0 && (next.appDir = e.appDir),
      e.router !== void 0 && (next.router = e.router),
      e.__pendingUrl !== void 0 && (next.__pendingUrl = e.__pendingUrl),
      e.__internal_src_page !== void 0 && (next.__internal_src_page = e.__internal_src_page));
    return;
  }
  window.next = {
    version: e.version ?? NEXT_VERSION,
    ...e,
  };
}
function setSourcePage(sourcePage) {
  if ((updateNextGlobal({}), sourcePage === null)) {
    delete window.next?.__internal_src_page;
    return;
  }
  let next = window.next;
  next && (next.__internal_src_page = sourcePage);
}
function safeDecode(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function scrollToHash(hash) {
  let t = safeDecode(hash.startsWith(`#`) ? hash.slice(1) : hash);
  if (t === `` || t === `top`) {
    window.scrollTo(0, 0);
    return;
  }
  let element = document.getElementById(t);
  if (element) {
    element.scrollIntoView({
      behavior: `auto`,
    });
    return;
  }
  let r = document.getElementsByName(t)[0];
  if (r) {
    r.scrollIntoView({
      behavior: `auto`,
    });
    return;
  }
  window.scrollTo(0, 0);
}
function scrollToHashNextFrame(hash, t) {
  requestAnimationFrame(() => {
    (t && !t()) || scrollToHash(hash);
  });
}
function waitFrames(vinext_scrollX, vinext_scrollY, n) {
  let r = n?.minFrames ?? 0,
    i = n?.shouldContinue ?? (() => !0),
    a = 0,
    o = () => {
      if (!i()) return;
      window.scrollTo(vinext_scrollX, vinext_scrollY);
      let n = Math.abs(window.scrollY - vinext_scrollY) <= 1;
      !i() || (n && a >= r) || a >= 60 || ((a += 1), requestAnimationFrame(o));
    };
  o();
}
var LAYOUT_SEGMENT_CONTEXT_KEY = Symbol.for(`vinext.layoutSegmentContext`),
  SERVER_INSERTED_HTML_CONTEXT_KEY = Symbol.for(`vinext.serverInsertedHTMLContext`),
  BFCACHE_ID_MAP_CONTEXT_KEY = Symbol.for(`vinext.bfcacheIdMapContext`),
  BFCACHE_SEGMENT_ID_CONTEXT_KEY = Symbol.for(`vinext.bfcacheSegmentIdContext`),
  CLIENT_HYDRATION_CONTEXT_KEY = Symbol.for(`vinext.navigation.clientHydrationContext`),
  NAVIGATION_FALLBACK_KEY = Symbol.for(`vinext.navigation.fallback`);
function createContextSafe(e) {
  return typeof React.createContext == `function` ? React.createContext(e) : null;
}
function serverInsertedHTMLContext() {
  let e = globalThis;
  return (e[SERVER_INSERTED_HTML_CONTEXT_KEY] || (e[SERVER_INSERTED_HTML_CONTEXT_KEY] = createContextSafe(null)), e[SERVER_INSERTED_HTML_CONTEXT_KEY] ?? null);
}
serverInsertedHTMLContext();
function layoutSegmentContext() {
  let e = globalThis;
  return (
    e[LAYOUT_SEGMENT_CONTEXT_KEY] ||
      (e[LAYOUT_SEGMENT_CONTEXT_KEY] = createContextSafe({
        children: [],
      })),
    e[LAYOUT_SEGMENT_CONTEXT_KEY] ?? null
  );
}
function bfcacheIdMapContext() {
  let e = globalThis;
  return (e[BFCACHE_ID_MAP_CONTEXT_KEY] || (e[BFCACHE_ID_MAP_CONTEXT_KEY] = createContextSafe(null)), e[BFCACHE_ID_MAP_CONTEXT_KEY] ?? null);
}
function bfcacheSegmentIdContext() {
  let e = globalThis;
  return (e[BFCACHE_SEGMENT_ID_CONTEXT_KEY] || (e[BFCACHE_SEGMENT_ID_CONTEXT_KEY] = createContextSafe(null)), e[BFCACHE_SEGMENT_ID_CONTEXT_KEY] ?? null);
}
var GLOBAL_ACCESSORS_KEY = Symbol.for(`vinext.navigation.globalAccessors`);
function navigationFallback() {
  let e = globalThis;
  return (e[NAVIGATION_FALLBACK_KEY] ??= {
    serverContext: null,
    serverInsertedHTMLCallbacks: [],
  });
}
function globalAccessors() {
  return globalThis[GLOBAL_ACCESSORS_KEY];
}
function clientHydrationContext() {
  let e = globalThis;
  if (Object.prototype.hasOwnProperty.call(e, CLIENT_HYDRATION_CONTEXT_KEY)) return e[CLIENT_HYDRATION_CONTEXT_KEY] ?? null;
}
function setClientHydrationContext(serverContext) {
  globalThis[CLIENT_HYDRATION_CONTEXT_KEY] = serverContext;
}
function clearClientHydrationContext() {
  setClientHydrationContext(null);
}
var readServerContext = () => {
    {
      let e = clientHydrationContext();
      return e === void 0 ? navigationFallback().serverContext : e;
    }
    return globalAccessors()?.getServerContext() ?? navigationFallback().serverContext;
  },
  setServerContext = (serverContext) => {
    ((navigationFallback().serverContext = serverContext), setClientHydrationContext(serverContext));
  };
function getServerContext() {
  return readServerContext();
}
function setNavigationContext(serverContext) {
  setServerContext(serverContext);
}
var REDIRECT_PREFIX = `NEXT_REDIRECT;`;
function parseRedirectDigest(digest) {
  if (!digest.startsWith(REDIRECT_PREFIX)) return null;
  let t = digest.indexOf(`;`, 14);
  if (t === -1) return null;
  let n = digest.slice(t + 1),
    r = n.match(/;(303|307|308);?$/),
    i = n !== `` && digest.endsWith(`;`);
  if (i && !r) return null;
  let a = r ? n.slice(0, -r[0].length) : n,
    url = a;
  if (!i)
    try {
      url = decodeURIComponent(a);
    } catch {
      return null;
    }
  return {
    status: r ? Number(r[1]) : 307,
    type: digest.slice(14, t) || null,
    url: url,
  };
}
var HTTP_ERROR_FALLBACK = `NEXT_HTTP_ERROR_FALLBACK`,
  HttpAccessError = class extends Error {
    digest;
    constructor(e, digest) {
      (super(e), (this.digest = digest));
    }
  };
function notFound() {
  throw new HttpAccessError(`NEXT_NOT_FOUND`, `${HTTP_ERROR_FALLBACK};404`);
}
function hasDigest(e) {
  return (
    !!e && typeof e == `object` && `digest` in e && typeof e.digest == `string` && e.digest.startsWith(`NEXT_REDIRECT;`)
  );
}
function redirectFromDigest(digest) {
  let redirectDigest = parseRedirectDigest(digest);
  return redirectDigest
    ? {
        url: redirectDigest.url,
        type: redirectDigest.type === `push` ? `push` : `replace`,
      }
    : null;
}
var globalErrorModule = __export({
    default: () => _default,
  }),
  ERROR_STYLES = {
    container: {
      fontFamily: `system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"`,
      height: `100vh`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
    },
    card: {
      marginTop: `-32px`,
      maxWidth: `325px`,
      padding: `32px 28px`,
      textAlign: `left`,
    },
    icon: {
      marginBottom: `24px`,
    },
    title: {
      fontSize: `24px`,
      fontWeight: 500,
      letterSpacing: `-0.02em`,
      lineHeight: `32px`,
      margin: `0 0 12px 0`,
      color: `var(--next-error-title)`,
    },
    message: {
      fontSize: `14px`,
      fontWeight: 400,
      lineHeight: `21px`,
      margin: `0 0 20px 0`,
      color: `var(--next-error-message)`,
    },
    form: {
      margin: 0,
    },
    buttonGroup: {
      display: `flex`,
      gap: `8px`,
      alignItems: `center`,
    },
    button: {
      display: `inline-flex`,
      alignItems: `center`,
      justifyContent: `center`,
      height: `32px`,
      padding: `0 12px`,
      fontSize: `14px`,
      fontWeight: 500,
      lineHeight: `20px`,
      borderRadius: `6px`,
      cursor: `pointer`,
      color: `var(--next-error-btn-text)`,
      background: `var(--next-error-btn-bg)`,
      border: `var(--next-error-btn-border)`,
    },
    buttonSecondary: {
      display: `inline-flex`,
      alignItems: `center`,
      justifyContent: `center`,
      height: `32px`,
      padding: `0 12px`,
      fontSize: `14px`,
      fontWeight: 500,
      lineHeight: `20px`,
      borderRadius: `6px`,
      cursor: `pointer`,
      color: `var(--next-error-btn-secondary-text)`,
      background: `var(--next-error-btn-secondary-bg)`,
      border: `var(--next-error-btn-secondary-border)`,
    },
    digestFooter: {
      position: `fixed`,
      bottom: `32px`,
      left: `0`,
      right: `0`,
      textAlign: `center`,
      fontFamily: `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace`,
      fontSize: `12px`,
      lineHeight: `18px`,
      fontWeight: 400,
      margin: `0`,
      color: `var(--next-error-digest)`,
    },
  },
  ERROR_CSS = `
:root {
  --next-error-bg: #fff;
  --next-error-text: #171717;
  --next-error-title: #171717;
  --next-error-message: #171717;
  --next-error-digest: #666666;
  --next-error-btn-text: #fff;
  --next-error-btn-bg: #171717;
  --next-error-btn-border: none;
  --next-error-btn-secondary-text: #171717;
  --next-error-btn-secondary-bg: transparent;
  --next-error-btn-secondary-border: 1px solid rgba(0,0,0,0.08);
}
@media (prefers-color-scheme: dark) {
  :root {
    --next-error-bg: #0a0a0a;
    --next-error-text: #ededed;
    --next-error-title: #ededed;
    --next-error-message: #ededed;
    --next-error-digest: #a0a0a0;
    --next-error-btn-text: #0a0a0a;
    --next-error-btn-bg: #ededed;
    --next-error-btn-border: none;
    --next-error-btn-secondary-text: #ededed;
    --next-error-btn-secondary-bg: transparent;
    --next-error-btn-secondary-border: 1px solid rgba(255,255,255,0.14);
  }
}
body { margin: 0; color: var(--next-error-text); background: var(--next-error-bg); }
`.replace(/\n\s*/g, ``);
function ErrorIcon() {
  return (0, jsxRuntime.jsx)(`svg`, {
    width: `32`,
    height: `32`,
    viewBox: `-0.2 -1.5 32 32`,
    fill: `none`,
    style: ERROR_STYLES.icon,
    children: (0, jsxRuntime.jsx)(`path`, {
      d: `M16.9328 0C18.0839 0.000116771 19.1334 0.658832 19.634 1.69531L31.4299 26.1309C32.0708 27.4588 31.1036 28.9999 29.6291 29H2.00215C0.527541 29 -0.439628 27.4588 0.201371 26.1309L11.9973 1.69531C12.4979 0.658823 13.5474 7.75066e-05 14.6984 0H16.9328ZM3.59493 26H28.0363L16.9328 3H14.6984L3.59493 26ZM15.8156 19C16.9202 19.0001 17.8156 19.8955 17.8156 21C17.8156 22.1045 16.9202 22.9999 15.8156 23C14.7111 23 13.8156 22.1046 13.8156 21C13.8156 19.8954 14.7111 19 15.8156 19ZM17.3156 16.5H14.3156V8.5H17.3156V16.5Z`,
      fill: `var(--next-error-title)`,
    }),
  });
}
function onClick() {
  window.history.length > 1 ? window.history.back() : (window.location.href = `/`);
}
function _default({ error }) {
  let t = error?.digest,
    n = !!t,
    children = n ? `A server error occurred. Reload to try again.` : `Reload to try again, or go back.`;
  return (0, jsxRuntime.jsxs)(`html`, {
    id: `__next_error__`,
    children: [
      (0, jsxRuntime.jsx)(`head`, {
        children: (0, jsxRuntime.jsx)(`style`, {
          dangerouslySetInnerHTML: {
            __html: ERROR_CSS,
          },
        }),
      }),
      (0, jsxRuntime.jsxs)(`body`, {
        children: [
          (0, jsxRuntime.jsx)(`div`, {
            style: ERROR_STYLES.container,
            children: (0, jsxRuntime.jsxs)(`div`, {
              style: ERROR_STYLES.card,
              children: [
                (0, jsxRuntime.jsx)(ErrorIcon, {}),
                (0, jsxRuntime.jsx)(`h1`, {
                  style: ERROR_STYLES.title,
                  children: `This page couldn’t load`,
                }),
                (0, jsxRuntime.jsx)(`p`, {
                  style: ERROR_STYLES.message,
                  children: children,
                }),
                (0, jsxRuntime.jsxs)(`div`, {
                  style: ERROR_STYLES.buttonGroup,
                  children: [
                    (0, jsxRuntime.jsx)(`form`, {
                      style: ERROR_STYLES.form,
                      children: (0, jsxRuntime.jsx)(`button`, {
                        type: `submit`,
                        style: ERROR_STYLES.button,
                        children: `Reload`,
                      }),
                    }),
                    !n &&
                      (0, jsxRuntime.jsx)(`button`, {
                        type: `button`,
                        style: ERROR_STYLES.buttonSecondary,
                        onClick,
                        children: `Back`,
                      }),
                  ],
                }),
              ],
            }),
          }),
          t &&
            (0, jsxRuntime.jsxs)(`p`, {
              style: ERROR_STYLES.digestFooter,
              children: [`ERROR `, t],
            }),
        ],
      }),
    ],
  });
}
function pendingUrl() {
  return window.next?.__pendingUrl ?? null;
}
function pendingUrlFor(targetHref) {
  let t = pendingUrl();
  return t === null ? null : t.href === new URL(targetHref, window.location.href).href ? t : null;
}
function setPendingUrl(a) {
  if (window.next?.__pendingUrl !== void 0) {
    if (a instanceof URL) {
      if (window.next.__pendingUrl !== a) return;
    } else if (a !== void 0 && window.next.__pendingUrl.href !== new URL(a, window.location.href).href) return;
    delete window.next.__pendingUrl;
  }
}
function isRecoverableError(thrownValue) {
  return !1;
}
function hasBasePath(pathname, t) {
  return t ? pathname === t || pathname.startsWith(t + `/`) : !1;
}
function stripBasePath(pathname, t) {
  return hasBasePath(pathname, t) ? pathname.slice(t.length) || `/` : pathname;
}
var AsyncLocalStorageShim = class {
    run(e, t, ...n) {
      return t(...n);
    }
    getStore() {}
    enterWith() {}
    exit(e, ...t) {
      return e(...t);
    }
    disable() {}
  },
  GLOBAL = globalThis,
  ALS_REGISTRY_KEY = Symbol.for(`vinext.als.registry`),
  ALS_REGISTRY = (GLOBAL[ALS_REGISTRY_KEY] ??= new Set()),
  NoopStorage = class {
    getStore() {}
    run(e, t, ...n) {
      return t(...n);
    }
    exit(e, ...t) {
      return e(...t);
    }
    enterWith(e) {}
    disable() {}
  };
function sharedStorage(e) {
  let t = Symbol.for(e),
    n = (GLOBAL[t] ??= typeof AsyncLocalStorageShim == `function` ? new AsyncLocalStorageShim() : new NoopStorage());
  return (ALS_REGISTRY.add(n), n);
}
(sharedStorage(`vinext.pprFallbackShell.als`), sharedStorage(`vinext.pprFallbackShell.cacheTaskStack.als`));
var CLIENT_NAVIGATION_STATE_KEY = Symbol.for(`vinext.clientNavigationState`),
  NAVIGATION_RENDER_CONTEXT_KEY = Symbol.for(`vinext.clientNavigationRenderContext`),
  BASE_PATH = ``;
function clientNavigationState() {
  return globalThis[CLIENT_NAVIGATION_STATE_KEY];
}
function currentPathname() {
  return clientNavigationState()?.cachedPathname ?? stripBasePath(window.location.pathname, BASE_PATH);
}
function serverPathname() {
  return getServerContext()?.pathname ?? `/`;
}
function subscribeNavigation(e) {
  let t = clientNavigationState();
  return t ? (t.listeners.add(e), () => t.listeners.delete(e)) : () => {};
}
function navigationRenderContext() {
  let e = globalThis;
  return (e[NAVIGATION_RENDER_CONTEXT_KEY] ??= React.createContext(null));
}
function usePathname() {
  let context = React.useContext(navigationRenderContext()),
    syncExternalStore = React.useSyncExternalStore(subscribeNavigation, currentPathname, serverPathname);
  return context && (clientNavigationState()?.navigationSnapshotActiveCount ?? 0) > 0 ? context.pathname : syncExternalStore;
}
function useAppRouter() {
  if (!AppRouterContext || typeof React.useContext != `function`) throw Error(`invariant expected app router to be mounted`);
  let context = React.useContext(AppRouterContext);
  if (context === null) throw Error(`invariant expected app router to be mounted`);
  return context;
}
var DEV_RECOVERY_EVENT = `vinext:dev-error-recovery`;
function digestOf(thrownValue) {
  return !thrownValue || typeof thrownValue != `object` || !(`digest` in thrownValue) ? null : String(thrownValue.digest);
}
function isNavigationDigest(thrownValue) {
  let digest = digestOf(thrownValue);
  return digest === null
    ? !1
    : digest === `NEXT_NOT_FOUND` || digest.startsWith(`NEXT_HTTP_ERROR_FALLBACK;`) || digest.startsWith(`NEXT_REDIRECT;`);
}
var errorBoundaryModule = __export({
  DevRecoveryBoundary: () => DevRecoveryBoundary,
  ErrorBoundary: () => ErrorBoundary,
  ErrorBoundaryInner: () => ErrorBoundaryInner,
  ForbiddenBoundary: () => ForbiddenBoundary,
  ForbiddenBoundaryInner: () => ForbiddenBoundaryInner,
  GlobalErrorBoundary: () => GlobalErrorBoundary,
  NotFoundBoundary: () => NotFoundBoundary,
  RedirectBoundary: () => RedirectBoundary,
  RedirectErrorBoundary: () => RedirectErrorBoundary,
  SerializedErrorBoundary: () => SerializedErrorBoundary,
  UnauthorizedBoundary: () => UnauthorizedBoundary,
  UnauthorizedBoundaryInner: () => UnauthorizedBoundaryInner,
});
function SerializedErrorBoundary({ fallback, error }) {
  return (0, jsxRuntime.jsx)(fallback, {
    error: Object.assign(Error(error.message), {
      digest: error.digest,
      name: error.name ?? `Error`,
      stack: error.stack,
    }),
    reset: () => globalThis.location?.reload(),
  });
}
function resetKeyOrNull(previousResetKey) {
  return previousResetKey == null || previousResetKey === `` ? null : previousResetKey;
}
function boundaryResetState(e) {
  return {
    previousPathname: e.pathname,
    previousResetKey: resetKeyOrNull(e.resetKey),
  };
}
function shouldResetBoundary(e, t) {
  let n = resetKeyOrNull(e.previousResetKey),
    r = resetKeyOrNull(t.previousResetKey);
  return n !== null || r !== null ? n !== r : e.previousPathname !== t.previousPathname;
}
function onDevRecovery(handleDevErrorRecovery) {
  window.addEventListener(DEV_RECOVERY_EVENT, handleDevErrorRecovery);
}
function offDevRecovery(handleDevErrorRecovery) {
  window.removeEventListener(DEV_RECOVERY_EVENT, handleDevErrorRecovery);
}
function HandleRedirect({ redirect, redirectType, reset }) {
  let appRouter = useAppRouter();
  return (
    React.useEffect(() => {
      React.startTransition(() => {
        (redirectType === `push` ? appRouter.push(redirect) : appRouter.replace(redirect), reset());
      });
    }, [redirect, redirectType, reset, appRouter]),
    null
  );
}
var RedirectErrorBoundary = class extends React.Component {
  constructor(e) {
    (super(e),
      (this.state = {
        redirect: null,
        redirectType: null,
      }));
  }
  static getDerivedStateFromError(e) {
    if (hasDigest(e)) {
      if (`handled` in e && e.handled)
        return {
          redirect: null,
          redirectType: null,
        };
      let t = redirectFromDigest(e.digest);
      if (!t) throw e;
      return {
        redirect: t.url,
        redirectType: t.type,
      };
    }
    throw e;
  }
  render() {
    let { redirect, redirectType } = this.state;
    return redirect !== null && redirectType !== null
      ? (0, jsxRuntime.jsx)(HandleRedirect, {
          redirect,
          redirectType,
          reset: () =>
            this.setState({
              redirect: null,
              redirectType: null,
            }),
        })
      : this.props.children;
  }
};
function RedirectBoundary({ children }) {
  return (0, jsxRuntime.jsx)(RedirectErrorBoundary, {
    children,
  });
}
var ErrorBoundaryInner = class extends React.Component {
  constructor(e) {
    (super(e),
      (this.state = {
        error: null,
        ...boundaryResetState(e),
      }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = boundaryResetState(e);
    return (t.error && isRecoverableError(t.error.thrownValue)) || (t.error && shouldResetBoundary(n, t))
      ? {
          error: null,
          ...n,
        }
      : {
          error: t.error,
          ...n,
        };
  }
  static getDerivedStateFromError(thrownValue) {
    if (isNavigationDigest(thrownValue)) throw thrownValue;
    return {
      error: {
        thrownValue: thrownValue,
      },
    };
  }
  handleDevErrorRecovery = () => {
    this.state.error &&
      this.setState({
        error: null,
        ...boundaryResetState(this.props),
      });
  };
  componentDidMount() {
    onDevRecovery(this.handleDevErrorRecovery);
  }
  componentWillUnmount() {
    offDevRecovery(this.handleDevErrorRecovery);
  }
  reset = () => {
    this.setState({
      error: null,
    });
  };
  render() {
    if (this.state.error) {
      let fallback = this.props.fallback;
      return (0, jsxRuntime.jsx)(fallback, {
        error: this.state.error.thrownValue,
        reset: this.reset,
      });
    }
    return this.props.children;
  }
};
function ErrorBoundary({ fallback, children, resetKey }) {
  return (0, jsxRuntime.jsx)(ErrorBoundaryInner, {
    pathname: usePathname(),
    resetKey,
    fallback,
    children,
  });
}
function GlobalErrorBoundary({ fallback, children }) {
  return (0, jsxRuntime.jsx)(ErrorBoundaryInner, {
    pathname: usePathname(),
    fallback,
    isImplicitRootErrorBoundary: fallback === _default,
    children,
  });
}
var RootErrorBoundary = class extends React.Component {
  constructor(e) {
    (super(e),
      (this.state = {
        notFound: !1,
        ...boundaryResetState(e),
      }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = boundaryResetState(e);
    return t.notFound && shouldResetBoundary(n, t)
      ? {
          notFound: !1,
          ...n,
        }
      : {
          notFound: t.notFound,
          ...n,
        };
  }
  static getDerivedStateFromError(e) {
    if (e && typeof e == `object` && `digest` in e) {
      let string = String(e.digest);
      if (string === `NEXT_NOT_FOUND` || string === `NEXT_HTTP_ERROR_FALLBACK;404`)
        return {
          notFound: !0,
        };
    }
    throw e;
  }
  render() {
    return this.state.notFound
      ? (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
          children: [
            (0, jsxRuntime.jsx)(`meta`, {
              name: `robots`,
              content: `noindex`,
            }),
            this.props.fallback,
          ],
        })
      : this.props.children;
  }
};
function NotFoundBoundary({ fallback, children, resetKey }) {
  return (0, jsxRuntime.jsx)(RootErrorBoundary, {
    pathname: usePathname(),
    resetKey,
    fallback,
    children,
  });
}
var ForbiddenBoundaryInner = class extends React.Component {
  constructor(e) {
    (super(e),
      (this.state = {
        forbidden: !1,
        ...boundaryResetState(e),
      }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = boundaryResetState(e);
    return t.forbidden && shouldResetBoundary(n, t)
      ? {
          forbidden: !1,
          ...n,
        }
      : {
          forbidden: t.forbidden,
          ...n,
        };
  }
  static getDerivedStateFromError(e) {
    if (e && typeof e == `object` && `digest` in e && String(e.digest) === `NEXT_HTTP_ERROR_FALLBACK;403`)
      return {
        forbidden: !0,
      };
    throw e;
  }
  render() {
    return this.state.forbidden
      ? (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
          children: [
            (0, jsxRuntime.jsx)(`meta`, {
              name: `robots`,
              content: `noindex`,
            }),
            this.props.fallback,
          ],
        })
      : this.props.children;
  }
};
function ForbiddenBoundary({ fallback, children, resetKey }) {
  return (0, jsxRuntime.jsx)(ForbiddenBoundaryInner, {
    pathname: usePathname(),
    resetKey,
    fallback,
    children,
  });
}
var UnauthorizedBoundaryInner = class extends React.Component {
  constructor(e) {
    (super(e),
      (this.state = {
        unauthorized: !1,
        ...boundaryResetState(e),
      }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = boundaryResetState(e);
    return t.unauthorized && shouldResetBoundary(n, t)
      ? {
          unauthorized: !1,
          ...n,
        }
      : {
          unauthorized: t.unauthorized,
          ...n,
        };
  }
  static getDerivedStateFromError(e) {
    if (e && typeof e == `object` && `digest` in e && String(e.digest) === `NEXT_HTTP_ERROR_FALLBACK;401`)
      return {
        unauthorized: !0,
      };
    throw e;
  }
  render() {
    return this.state.unauthorized
      ? (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
          children: [
            (0, jsxRuntime.jsx)(`meta`, {
              name: `robots`,
              content: `noindex`,
            }),
            this.props.fallback,
          ],
        })
      : this.props.children;
  }
};
function UnauthorizedBoundary({ fallback, children, resetKey }) {
  return (0, jsxRuntime.jsx)(UnauthorizedBoundaryInner, {
    pathname: usePathname(),
    resetKey,
    fallback,
    children,
  });
}
var DevRecoveryBoundary = class extends React.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          error: null,
          previousResetKey: e.resetKey,
        }));
    }
    static getDerivedStateFromProps(e, t) {
      return e.resetKey === t.previousResetKey
        ? null
        : {
            error: null,
            previousResetKey: e.resetKey,
          };
    }
    static getDerivedStateFromError(thrownValue) {
      if (isNavigationDigest(thrownValue)) throw thrownValue;
      return {
        error: {
          thrownValue: thrownValue,
        },
      };
    }
    handleDevErrorRecovery = () => {
      this.state.error &&
        this.setState({
          error: null,
          previousResetKey: this.props.resetKey,
        });
    };
    componentDidMount() {
      onDevRecovery(this.handleDevErrorRecovery);
    }
    componentWillUnmount() {
      offDevRecovery(this.handleDevErrorRecovery);
    }
    componentDidCatch() {
      this.props.onCatch?.(this.props.resetKey);
    }
    render() {
      return this.state.error ? null : this.props.children;
    }
  },
  SCROLL_INTENT_KEY = Symbol.for(`vinext.appRouterScrollIntent`);
function scrollIntent() {
  let e = globalThis;
  return (
    (e[SCROLL_INTENT_KEY] ??= {
      nextId: 0,
      pending: null,
    }),
    e[SCROLL_INTENT_KEY]
  );
}
function beginScrollIntent(hash) {
  let t = scrollIntent();
  t.nextId += 1;
  let pending = {
    commitId: null,
    hash: hash,
    headElements: typeof document > `u` ? null : new Set(document.head?.children ?? []),
    id: t.nextId,
    targetHoistedInHead: !1,
  };
  return ((t.pending = pending), pending);
}
function cancelScrollIntent() {
  let e = scrollIntent();
  ((e.nextId += 1), (e.pending = null));
}
function pendingScrollIntent() {
  return scrollIntent().pending;
}
function isCurrentScrollIntent(e) {
  return e != null && scrollIntent().nextId === e.id;
}
function commitScrollIntent(e, commitId) {
  let n = scrollIntent(),
    pending = n.pending;
  e == null ||
    pending === null ||
    (pending.id === e.id &&
      (n.pending = {
        ...pending,
        commitId: commitId,
      }));
}
function settleScrollIntent(e, commitId) {
  let n = scrollIntent(),
    pending = n.pending;
  e == null ||
    pending === null ||
    (pending.id === e.id &&
      pending.commitId === commitId &&
      (n.pending = {
        ...pending,
        targetHoistedInHead: !0,
      }));
}
function scrollIntentFor(e, t) {
  if (e == null) return null;
  let n = scrollIntent(),
    pending = n.pending;
  return pending === null || pending.id !== e.id || (t !== void 0 && pending.commitId !== t) ? null : ((n.pending = null), pending);
}
var scrollTargetModule = __export({
    AppRouterScrollCommitProvider: () => AppRouterScrollCommitProvider,
    AppRouterScrollTarget: () => AppRouterScrollTarget,
    AppRouterScrollTargetInner: () => AppRouterScrollTargetInner,
  }),
  ReactDOM = __toESM(requireReactDOM(), 1),
  ScrollCommitContext = React.createContext(null),
  DOM_INTERNALS_KEY = `__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE`,
  RECT_KEYS = [`bottom`, `height`, `left`, `right`, `top`, `width`, `x`, `y`];
function findDOMNodeOf() {
  let get = Reflect.get(ReactDOM, DOM_INTERNALS_KEY);
  if (typeof get != `object` || !get) return null;
  let t = Reflect.get(get, `findDOMNode`);
  return typeof t == `function` ? t : null;
}
function domNodeOf(e) {
  let domNode = findDOMNodeOf();
  if (!domNode) return null;
  let n = domNode(e);
  return n instanceof Element || n instanceof Text ? n : null;
}
function isStickyOrFixed(element) {
  let position = getComputedStyle(element).position;
  if (position === `fixed` || position === `sticky`) return !0;
  let boundingClientRect = element.getBoundingClientRect();
  return RECT_KEYS.every((rectKey) => boundingClientRect[rectKey] === 0);
}
function isInViewport(element, clientHeight) {
  let clientRects = element.getClientRects();
  if (clientRects.length === 0) return !1;
  let r = 1 / 0;
  for (let item of clientRects) item.top < r && (r = item.top);
  return r >= 0 && r <= clientHeight;
}
function hashTarget(hash) {
  let t = safeDecode(hash.startsWith(`#`) ? hash.slice(1) : hash);
  return t === `top` ? document.body : (document.getElementById(t) ?? document.getElementsByName(t)[0] ?? null);
}
function isInHead(e) {
  let t = e.ownerDocument?.head;
  return t != null && t.contains(e);
}
function scrollableElement(e) {
  if (!(e instanceof Element) || isInHead(e)) return null;
  let element = e;
  for (; !(element instanceof HTMLElement) || isStickyOrFixed(element); ) {
    if (element.nextElementSibling === null) return null;
    element = element.nextElementSibling;
  }
  return {
    kind: `element`,
    element: element,
  };
}
function scrollToTarget(element, hash) {
  if (hash !== null) {
    element.scrollIntoView({
      behavior: `auto`,
    });
    return;
  }
  let documentElement = document.documentElement,
    clientHeight = documentElement.clientHeight;
  isInViewport(element, clientHeight) ||
    ((documentElement.scrollTop = 0),
    isInViewport(element, clientHeight) ||
      element.scrollIntoView({
        behavior: `auto`,
        block: `start`,
        inline: `nearest`,
      }));
}
var AppRouterScrollTargetInner = class extends React.Component {
  scheduledCommitId = null;
  schedulePotentialScroll = () => {
    let commitId = this.props.commitId;
    ((this.scheduledCommitId = commitId),
      queueMicrotask(() => {
        this.scheduledCommitId === commitId && this.handlePotentialScroll();
      }));
  };
  handlePotentialScroll = () => {
    let e = pendingScrollIntent();
    if (e === null || this.props.commitId === null || e.commitId !== this.props.commitId) return;
    let t;
    if (((t = e.hash === null ? null : hashTarget(e.hash)), t === null)) {
      t = domNodeOf(this);
      let n = t instanceof Element ? t : t?.parentElement;
      if (t !== null && n != null && isInHead(t) && !e.headElements?.has(n)) {
        settleScrollIntent(e, this.props.commitId);
        return;
      }
    }
    let n = scrollableElement(t);
    if (n === null) return;
    let element = n.element,
      i = scrollIntentFor(e, this.props.commitId);
    i !== null && (scrollToTarget(element, i.hash), element.focus());
  };
  componentDidMount() {
    this.schedulePotentialScroll();
  }
  componentDidUpdate() {
    this.schedulePotentialScroll();
  }
  componentWillUnmount() {
    this.scheduledCommitId = null;
  }
  render() {
    return this.props.children;
  }
};
function AppRouterScrollCommitProvider({ children, commitId }) {
  return (0, jsxRuntime.jsx)(ScrollCommitContext.Provider, {
    value: commitId,
    children,
  });
}
function AppRouterScrollTarget({ children }) {
  return (0, jsxRuntime.jsx)(AppRouterScrollTargetInner, {
    commitId: React.useContext(ScrollCommitContext),
    children,
  });
}
var BFCACHE_SEGMENT_PREFIX = `slot:\0vinext_bfcache_segment_`;
function bfcacheSegmentKey(item) {
  let uriComponent = encodeURIComponent(item);
  return `${BFCACHE_SEGMENT_PREFIX}${uriComponent.length}_${uriComponent}_`;
}
function isBfcacheSegmentKey(item) {
  return item.startsWith(BFCACHE_SEGMENT_PREFIX);
}
function isBfcacheSegmentFor(e, item) {
  return isBfcacheSegmentKey(e) && e.startsWith(bfcacheSegmentKey(item));
}
var bfcacheModule = __export({
    BfcacheIdentityMapContext: () => BfcacheIdentityMapContext,
    BfcacheSegmentBoundary: () => BfcacheSegmentBoundary,
    Children: () => Children,
    ChildrenContext: () => ChildrenContext,
    ElementsContext: () => ElementsContext,
    ParallelSlot: () => ParallelSlot,
    ParallelSlotsContext: () => ParallelSlotsContext,
    Slot: () => Slot,
    UNMATCHED_SLOT: () => UNMATCHED_SLOT,
    getNonCacheComponentsSegmentKey: () => getNonCacheComponentsSegmentKey,
    mergeElements: () => mergeElements,
    resolveBfcacheSegmentStateKey: () => resolveBfcacheSegmentStateKey,
    stageBfcacheSlotEntryForRender: () => stageBfcacheSlotEntryForRender,
    updateBfcacheSlotEntryOrder: () => updateBfcacheSlotEntryOrder,
  }),
  EMPTY_ELEMENTS = Object.freeze({}),
  ElementsContext = React.createContext(EMPTY_ELEMENTS),
  ChildrenContext = React.createContext(null),
  ParallelSlotsContext = React.createContext(null),
  BfcacheIdMapContext = bfcacheIdMapContext(),
  BfcacheSegmentIdContext = bfcacheSegmentIdContext(),
  EMPTY_BFCACHE_MAP = Object.freeze({}),
  BFCACHE_ENTRIES_ENABLED = 3,
  BFCACHE_ENTRIES_DISABLED = 1,
  BfcacheIdentityMapContext = React.createContext(EMPTY_BFCACHE_MAP);
function bfcacheEnabled() {
  return !1;
}
function bfcacheEntryLimit() {
  return bfcacheEnabled() ? BFCACHE_ENTRIES_ENABLED : BFCACHE_ENTRIES_DISABLED;
}
function entryCount(e) {
  return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 1;
}
function updateBfcacheSlotEntryOrder(list, stateKey, n = bfcacheEntryLimit()) {
  let r = entryCount(n),
    i = [stateKey];
  for (let item of list) {
    if (i.length >= r) break;
    item !== stateKey && i.push(item);
  }
  return i;
}
function pruneEntries(i, a) {
  let set = new Set(a);
  for (let item of i.keys()) set.has(item) || i.delete(item);
}
function sameList(list, order) {
  if (list.length !== order.length) return !1;
  for (let j = 0; j < list.length; j++) if (list[j] !== order[j]) return !1;
  return !0;
}
function stageBfcacheSlotEntryForRender(current, list, n, r = bfcacheEntryLimit()) {
  let i = new Map(current);
  i.set(n.stateKey, n);
  let a = updateBfcacheSlotEntryOrder(list, n.stateKey, r);
  return (
    pruneEntries(i, a),
    {
      entries: a.map((item) => i.get(item)).filter((item) => item !== void 0),
      order: a,
      snapshots: i,
    }
  );
}
function isElementsMap(i) {
  if (typeof i != `object` || !i || Array.isArray(i)) return !1;
  let t = Object.values(i);
  return t.length > 0 && t.every((item) => item === `s` || item === `d`);
}
function isArtifactCompatibility(i) {
  return typeof i != `object` || !i || Array.isArray(i)
    ? !1
    : `schemaVersion` in i &&
        `appElementsSchemaVersion` in i &&
        `rscPayloadSchemaVersion` in i &&
        `graphVersion` in i &&
        `deploymentVersion` in i &&
        `rootBoundaryId` in i &&
        `renderEpoch` in i;
}
function isSlotBinding(e) {
  return typeof e != `object` || !e || Array.isArray(e) ? !1 : `ownerLayoutId` in e && `slotId` in e && `state` in e;
}
function isSlotBindingList(i) {
  return Array.isArray(i) && i.length > 0 && i.every(isSlotBinding);
}
function isSkippedLayoutIds(id, i) {
  return id === `__skippedLayoutIds` && Array.isArray(i) && i.every((item) => typeof item == `string`);
}
function isSegmentIdentities(kEY_BFCACHE_SEGMENTS, t) {
  return kEY_BFCACHE_SEGMENTS !== `__bfcacheSegmentIdentities` || typeof t != `object` || !t || Array.isArray(t)
    ? !1
    : Object.entries(t).every(([e, t]) => {
        let elementKey = AppElements.parseElementKey(e);
        return elementKey !== null && elementKey.kind !== `route` && typeof t == `string`;
      });
}
function isInterceptionMeta(i) {
  return typeof i != `object` || !i || Array.isArray(i)
    ? !1
    : `sourceMatchedUrl` in i &&
        typeof i.sourceMatchedUrl == `string` &&
        `sourceRouteId` in i &&
        typeof i.sourceRouteId == `string` &&
        `slotId` in i &&
        typeof i.slotId == `string` &&
        `targetMatchedUrl` in i &&
        typeof i.targetMatchedUrl == `string` &&
        `targetRouteId` in i &&
        typeof i.targetRouteId == `string`;
}
function isRuntimeCacheMeta(i) {
  return typeof i != `object` || !i || Array.isArray(i)
    ? !1
    : `kind` in i && i.kind === `runtime-cache-entry` && `decision` in i;
}
function isMetadataValue(id, i) {
  return isElementsMap(i) || isSegmentIdentities(id, i) || isArtifactCompatibility(i) || isRuntimeCacheMeta(i) || isInterceptionMeta(i) || isSkippedLayoutIds(id, i) || isSlotBindingList(i);
}
function BfcacheEntry({ entry, fallbackElements, fallbackSegmentId, fallbackStateKeyMap, SegmentContext }) {
  return (0, jsxRuntime.jsx)(BfcacheIdentityMapContext.Provider, {
    value: entry.stateKeyMap ?? fallbackStateKeyMap,
    children: (0, jsxRuntime.jsx)(ElementsContext.Provider, {
      value: entry.elements ?? fallbackElements,
      children: (0, jsxRuntime.jsx)(SegmentContext.Provider, {
        value: entry.segmentId ?? fallbackSegmentId,
        children: entry.content,
      }),
    }),
  });
}
function BfcacheSlot(e) {
  let ref = React.useRef(new Map()),
    [list, setList] = React.useState(() => [e.stateKey]),
    i = stageBfcacheSlotEntryForRender(ref.current, list, e),
    order = i.order,
    o = !sameList(list, order);
  return (
    React.useLayoutEffect(() => {
      ref.current = i.snapshots;
    }, [i.snapshots]),
    o && setList(order),
    i.entries
  );
}
function BfcacheEntries({ activeStateKey, content, elements, id: segmentId, SegmentContext, stateKeyMap }) {
  return (0, jsxRuntime.jsx)(jsxRuntime.Fragment, {
    children: BfcacheSlot({
      content,
      elements,
      segmentId: segmentId,
      stateKey: activeStateKey,
      stateKeyMap,
    }).map((item) =>
      (0, jsxRuntime.jsx)(
        React.Activity,
        {
          mode: item.stateKey === activeStateKey ? `visible` : `hidden`,
          children: (0, jsxRuntime.jsx)(BfcacheEntry, {
            entry: item,
            fallbackElements: elements,
            fallbackSegmentId: segmentId,
            fallbackStateKeyMap: stateKeyMap,
            SegmentContext,
          }),
        },
        item.stateKey,
      ),
    ),
  });
}
function BfcacheSegmentBoundary({ children, id: id, stateKey }) {
  let elements = React.useContext(ElementsContext),
    i = React.useContext(BfcacheIdentityMapContext),
    a = resolveBfcacheSegmentStateKey(id, i, React.useContext(BfcacheIdMapContext));
  return !BfcacheSegmentIdContext || a === void 0
    ? (0, jsxRuntime.jsx)(
        React.Fragment,
        {
          children,
        },
        stateKey,
      )
    : bfcacheEnabled()
      ? (0, jsxRuntime.jsx)(BfcacheEntries, {
          activeStateKey: a,
          content: children,
          elements: elements,
          id: id,
          SegmentContext: BfcacheSegmentIdContext,
          stateKeyMap: i,
        })
      : (0, jsxRuntime.jsx)(
          BfcacheSegmentIdContext.Provider,
          {
            value: id,
            children,
          },
          a,
        );
}
function getNonCacheComponentsSegmentKey(value, a) {
  let elementKey = AppElements.parseElementKey(value);
  return elementKey !== null && elementKey.kind !== `route` ? a : void 0;
}
function resolveBfcacheSegmentStateKey(id, i, n) {
  return i[id] ?? n?.[id];
}
function BfcacheSegment({ content, id: value }) {
  let SegmentContext = BfcacheSegmentIdContext,
    elements = React.useContext(ElementsContext),
    i = React.useContext(BfcacheIdentityMapContext),
    a = resolveBfcacheSegmentStateKey(value, i, React.useContext(BfcacheIdMapContext));
  return SegmentContext
    ? a === void 0
      ? (0, jsxRuntime.jsx)(SegmentContext.Provider, {
          value: value,
          children: content,
        })
      : bfcacheEnabled()
        ? (0, jsxRuntime.jsx)(BfcacheEntries, {
            activeStateKey: a,
            content,
            elements: elements,
            id: value,
            SegmentContext: SegmentContext,
            stateKeyMap: i,
          })
        : (0, jsxRuntime.jsx)(
            SegmentContext.Provider,
            {
              value: value,
              children: content,
            },
            getNonCacheComponentsSegmentKey(value, a),
          )
    : (0, jsxRuntime.jsx)(jsxRuntime.Fragment, {
        children: content,
      });
}
function mergeElements(elements, t, n = {}) {
  let r = typeof n == `boolean` ? n : (n.clearAbsentSlots ?? !1),
    i = typeof n == `boolean` ? !n : (n.preserveAbsentSlots ?? !0),
    a = typeof n == `boolean` ? [] : (n.preserveElementIds ?? []),
    o = typeof n == `boolean` ? [] : (n.preservePreviousSlotIds ?? []),
    s = {
      ...t,
    },
    set = new Set();
  for (let item of a)
    if (Object.hasOwn(elements, item)) {
      let n = elements[item];
      n !== void 0 && ((s[item] = n), set.add(item));
    }
  let setValue = new Set([...Object.keys(elements), ...Object.keys(t)].filter((item) => AppElements.isSlotId(item) && !isBfcacheSegmentKey(item)));
  if (r) for (let item of setValue) Object.hasOwn(t, item) || delete s[item];
  else if (i) {
    for (let item of setValue)
      if (!Object.hasOwn(s, item) && Object.hasOwn(elements, item)) {
        let n = elements[item];
        n !== void 0 && ((s[item] = n), set.add(item));
      }
  }
  for (let item of o) {
    if (!AppElements.isSlotId(item) || !Object.hasOwn(elements, item)) continue;
    let n = elements[item];
    if (n !== void 0 && n !== UNMATCHED_SLOT) {
      ((s[item] = n), set.add(item));
      for (let n of Object.keys(elements)) {
        if (!isBfcacheSegmentFor(n, item)) continue;
        let r = elements[n];
        (r !== void 0 && (s[n] = r), set.add(n));
      }
    }
  }
  if (set.size > 0) {
    let n = elements[KEY_BFCACHE_SEGMENTS],
      r = t[KEY_BFCACHE_SEGMENTS],
      i = isSegmentIdentities(KEY_BFCACHE_SEGMENTS, n),
      a = isSegmentIdentities(KEY_BFCACHE_SEGMENTS, r),
      o = i
        ? {
            ...n,
          }
        : {},
      l = a
        ? {
            ...r,
          }
        : {},
      setValue = new Set([...Object.keys(o), ...Object.keys(l)]),
      d = new Set(set);
    for (let item of d) for (let t of setValue) isBfcacheSegmentFor(t, item) && set.add(t);
    for (let item of set) {
      let t = o[item];
      t === void 0 ? delete l[item] : (l[item] = t);
    }
    (i || a) && (s[KEY_BFCACHE_SEGMENTS] = l);
  }
  return s;
}
function Slot({ id: id, children, parallelSlots }) {
  let context = React.useContext(ElementsContext);
  if (!Object.hasOwn(context, id)) return null;
  let i = context[id];
  if (isMetadataValue(id, i) || (i === UNMATCHED_SLOT && notFound(), i === null)) return null;
  let a = (0, jsxRuntime.jsx)(ParallelSlotsContext.Provider, {
    value: parallelSlots ?? null,
    children: (0, jsxRuntime.jsx)(ChildrenContext.Provider, {
      value: children ?? null,
      children: i,
    }),
  });
  return BfcacheIdMapContext && BfcacheSegmentIdContext
    ? (0, jsxRuntime.jsx)(BfcacheSegment, {
        id: id,
        content: a,
      })
    : a;
}
function Children() {
  return React.useContext(ChildrenContext);
}
function ParallelSlot({ name }) {
  return React.useContext(ParallelSlotsContext)?.[name] ?? null;
}
var RENDER_NAVIGATION = `navigation`,
  RENDER_PREFETCH_EMPTY = `prefetch-empty`,
  RENDER_PREFETCH_DYNAMIC_SHELL = `prefetch-dynamic-shell`,
  RENDER_PREFETCH_LOADING_SHELL = `prefetch-loading-shell`;
function renderModeOf(e) {
  switch (e) {
    case RENDER_PREFETCH_EMPTY:
      return RENDER_PREFETCH_EMPTY;
    case RENDER_PREFETCH_DYNAMIC_SHELL:
      return RENDER_PREFETCH_DYNAMIC_SHELL;
    case RENDER_PREFETCH_LOADING_SHELL:
      return RENDER_PREFETCH_LOADING_SHELL;
    default:
      return RENDER_NAVIGATION;
  }
}
var HEADER_DEPLOYMENT_ID = `x-deployment-id`;
function setDeploymentHeader(headers, t = void 0) {
  t && headers.set(HEADER_DEPLOYMENT_ID, t);
}
var RSC_QUERY = `_rsc`,
  HEADER_COMPATIBILITY_ID = `X-Vinext-RSC-Compatibility-Id`,
  RSC_CONTENT_TYPE = `text/x-component`;
[`RSC`, HEADER_ROUTER_STATE_TREE, HEADER_ROUTER_PREFETCH, HEADER_SEGMENT_PREFETCH, HEADER_NEXT_URL, HEADER_INTERCEPTION_CONTEXT, HEADER_MOUNTED_SLOTS, HEADER_RENDER_MODE].join(`, `);
var CACHE_BUSTER_BYTES = 12,
  _textEncoder = new TextEncoder();
function base64Url(e) {
  let t = ``;
  for (let item of e) t += String.fromCharCode(item);
  return btoa(t).replaceAll(`+`, `-`).replaceAll(`/`, `_`).replace(/=+$/, ``);
}
function orZero(e) {
  return e ?? `0`;
}
function nonEmpty(e) {
  return e && e.length > 0 ? e : null;
}
function clientCompatibilityId() {
  return nonEmpty(`2074e85b-f1c5-4247-a4b6-87a5fd03415b`);
}
function isCompatible(responseCompatibilityId, t = clientCompatibilityId()) {
  let n = nonEmpty(responseCompatibilityId),
    r = nonEmpty(t);
  return r === null || (n !== null && n === r);
}
function redirectUrl(responseUrl, currentHref, n) {
  if (!responseUrl) return currentHref;
  let url = new URL(responseUrl, n);
  stripRscQuery(url);
  let i = new URL(currentHref, n),
    a = stripRscSuffix(url.pathname);
  i.pathname.length > 1 && i.pathname.endsWith(`/`) && !a.endsWith(`/`) && (a += `/`);
  let o = a + url.search;
  return (i.hash && (o += i.hash), o);
}
function compatibilityCheck(e) {
  return isCompatible(e.responseCompatibilityId, e.clientCompatibilityId)
    ? {
        kind: `compatible`,
      }
    : {
        hardNavigationTarget: redirectUrl(e.responseUrl, e.currentHref, e.origin),
        kind: `hard-navigate`,
      };
}
function prefetchMode(e) {
  let renderMode = renderModeOf(e);
  return renderMode === `navigation` ? null : renderMode;
}
function cacheKeyHeaders(headers, t = {}) {
  let n = [
    headers.get(HEADER_ROUTER_PREFETCH),
    headers.get(HEADER_SEGMENT_PREFETCH),
    headers.get(HEADER_ROUTER_STATE_TREE),
    headers.get(HEADER_NEXT_URL),
    headers.get(HEADER_INTERCEPTION_CONTEXT),
    headers.get(HEADER_MOUNTED_SLOTS),
    ...(t.includeRenderModeHeader === !1 ? [] : [prefetchMode(headers.get(HEADER_RENDER_MODE))]),
  ];
  return n.every((item) => item === null) ? null : n.map(orZero).join(`,`);
}
async function sha256Short(e) {
  let digest = await globalThis.crypto.subtle.digest(`SHA-256`, _textEncoder.encode(e));
  return base64Url(new Uint8Array(digest).subarray(0, CACHE_BUSTER_BYTES));
}
function searchParts(url) {
  return (url.search.startsWith(`?`) ? url.search.slice(1) : url.search).split(`&`).filter((item) => item.length > 0 && !searchKey(item));
}
function searchKey(item) {
  let t = item.indexOf(`=`),
    n = t === -1 ? item : item.slice(0, t);
  try {
    return decodeURIComponent(n.replaceAll(`+`, ` `)) === RSC_QUERY;
  } catch {
    return n === RSC_QUERY;
  }
}
async function cacheBuster(headers) {
  let t = cacheKeyHeaders(headers);
  return t === null ? `` : sha256Short(t);
}
function setRscQuery(url, t) {
  let n = searchParts(url);
  (n.push(t.length > 0 ? `${RSC_QUERY}=${t}` : RSC_QUERY), (url.search = `?${n.join(`&`)}`));
}
function stripRscQuery(url) {
  let t = searchParts(url);
  url.search = t.length > 0 ? `?${t.join(`&`)}` : ``;
}
function stripRscSuffix(pathname) {
  return pathname.endsWith(`.rsc`) ? pathname.slice(0, -4) : pathname;
}
function rscHeaders(e = {}) {
  let headers = new Headers({
    Accept: RSC_CONTENT_TYPE,
    RSC: `1`,
  });
  (setDeploymentHeader(headers),
    e.prefetchRouterState &&
      (e.includePrefetchHeader !== !1 && headers.set(HEADER_ROUTER_PREFETCH, `1`),
      headers.set(HEADER_ROUTER_STATE_TREE, encodeURIComponent(JSON.stringify(e.prefetchRouterState)))),
    e.nextUrl && headers.set(HEADER_NEXT_URL, e.nextUrl),
    e.interceptionContext !== void 0 && e.interceptionContext !== null && headers.set(HEADER_INTERCEPTION_CONTEXT, e.interceptionContext),
    e.mountedSlotsHeader !== void 0 && e.mountedSlotsHeader !== null && headers.set(HEADER_MOUNTED_SLOTS, e.mountedSlotsHeader),
    e.clientReuseManifestHeader !== void 0 &&
      e.clientReuseManifestHeader !== null &&
      headers.set(HEADER_CLIENT_REUSE, e.clientReuseManifestHeader));
  let n = e.renderMode ?? `navigation`;
  return (n !== `navigation` && headers.set(HEADER_RENDER_MODE, n), headers);
}
function stripHash(e) {
  let t = e.indexOf(`#`);
  return t === -1 ? e : e.slice(0, t);
}
async function rscUrl(e, headers) {
  let url = new URL(stripHash(e), `http://vinext.local`);
  return (setRscQuery(url, await cacheBuster(headers)), `${url.pathname}${url.search}`);
}
var _routerHooks = null;
function routerHooksOrNull(e) {
  return Object.values(e).some((item) => typeof item == `function`) ? e : null;
}
function setRouterHooks(e) {
  return ((_routerHooks = e), _routerHooks);
}
function onTransitionStart(href, mode) {
  _routerHooks?.onRouterTransitionStart?.(href, mode);
}
setRouterHooks(routerHooksOrNull(__export({})));
function isIndex(traversalIndex) {
  return typeof traversalIndex == `number` && Number.isSafeInteger(traversalIndex) && traversalIndex >= 0;
}
var STATE_PREVIOUS_NEXT_URL = `__vinext_previousNextUrl`,
  STATE_HISTORY_INDEX = `__vinext_historyIndex`,
  STATE_BFCACHE_IDS = `__vinext_bfcacheIds`,
  STATE_BFCACHE_VERSION = `__vinext_bfcacheVersion`,
  BfcacheRestore = class {
    #e;
    #t = new Map();
    constructor(e) {
      this.#e = e.maxEntries;
    }
    clear() {
      this.#t.clear();
    }
    remember(e) {
      if (
        e.historyIndex === null ||
        (this.#t.delete(e.historyIndex),
        this.#t.set(e.historyIndex, {
          bfcacheVersion: e.bfcacheVersion,
          state: e.state,
        }),
        this.#t.size <= this.#e)
      )
        return;
      let value = this.#t.keys().next().value;
      typeof value == `number` && this.#t.delete(value);
    }
    resolveRestore(e) {
      let targetHistoryIndex = historyIndexOf(e.historyState);
      if (targetHistoryIndex === null)
        return {
          kind: `skip`,
          reason: `missing-history-index`,
          targetHistoryIndex: targetHistoryIndex,
        };
      let get = this.#t.get(targetHistoryIndex);
      return get
        ? e.guarded
          ? {
              kind: `skip`,
              reason: `guarded`,
              targetHistoryIndex: targetHistoryIndex,
            }
          : get.bfcacheVersion === e.currentBfcacheVersion
            ? {
                kind: `restore`,
                state: get.state,
                targetHistoryIndex: targetHistoryIndex,
              }
            : (this.#t.delete(targetHistoryIndex),
              {
                kind: `skip`,
                reason: `stale-bfcache-version`,
                targetHistoryIndex: targetHistoryIndex,
              })
        : {
            kind: `skip`,
            reason: `missing-snapshot`,
            targetHistoryIndex: targetHistoryIndex,
          };
    }
  },
  BfcacheVersions = class {
    #e;
    #t = 0;
    #n;
    constructor(e) {
      let bfcacheVersion = bfcacheVersionOf(e.initialHistoryState);
      ((this.#e = bfcacheVersion === null ? 0 : bfcacheVersion + 1),
        (this.#n = new BfcacheRestore({
          maxEntries: e.maxHistoryStateSnapshots,
        })));
    }
    get currentBfcacheVersion() {
      return this.#e;
    }
    beginCacheInvalidationGuard() {
      this.#t += 1;
      let e = !1;
      return () => {
        e || ((e = !0), (this.#t = Math.max(0, this.#t - 1)));
      };
    }
    isCacheInvalidationGuarded() {
      return this.#t > 0;
    }
    isCurrentBfcacheVersion(state) {
      return isBfcacheVersion(state, this.#e);
    }
    readCurrentBfcacheVersionHistoryIds(state) {
      if (this.isCacheInvalidationGuarded()) return null;
      let bfcacheIds = bfcacheIdsOf(state);
      return bfcacheIds === null ? null : this.isCurrentBfcacheVersion(state) ? bfcacheIds : null;
    }
    #r() {
      this.#e += 1;
    }
    invalidateClientState() {
      (this.#n.clear(), this.#r());
    }
    rememberHistoryStateSnapshot(e) {
      this.#n.remember({
        bfcacheVersion: this.#e,
        historyIndex: e.historyIndex,
        state: e.state,
      });
    }
    resolveHistoryStateSnapshotRestore(historyState) {
      return this.#n.resolveRestore({
        currentBfcacheVersion: this.#e,
        guarded: this.isCacheInvalidationGuarded(),
        historyState: historyState,
      });
    }
  };
function historyStateOf(e) {
  if (!e || typeof e != `object`) return {};
  let t = {};
  for (let [item, r] of Object.entries(e)) t[item] = r;
  return t;
}
function plainState(state) {
  return !state || typeof state != `object` || Array.isArray(state) ? null : state;
}
function withHistoryMetadata(e, t) {
  let historyState = historyStateOf(e),
    r = t.bfcacheIds !== void 0 && (t.bfcacheIds === null || Object.keys(t.bfcacheIds).length === 0);
  return (
    t.previousNextUrl === null ? delete historyState[STATE_PREVIOUS_NEXT_URL] : (historyState[STATE_PREVIOUS_NEXT_URL] = t.previousNextUrl),
    t.traversalIndex !== void 0 && (isIndex(t.traversalIndex) ? (historyState[STATE_HISTORY_INDEX] = t.traversalIndex) : delete historyState[STATE_HISTORY_INDEX]),
    t.bfcacheIds !== void 0 &&
      (r
        ? (delete historyState[STATE_BFCACHE_IDS], delete historyState[STATE_BFCACHE_VERSION])
        : (historyState[STATE_BFCACHE_IDS] = {
            ...t.bfcacheIds,
          })),
    t.bfcacheVersion !== void 0 &&
      (r ? delete historyState[STATE_BFCACHE_VERSION] : isIndex(t.bfcacheVersion) ? (historyState[STATE_BFCACHE_VERSION] = t.bfcacheVersion) : delete historyState[STATE_BFCACHE_VERSION]),
    Object.keys(historyState).length > 0 ? historyState : null
  );
}
function historyMetadataChanged(e, state) {
  let previousNextUrl = previousNextUrlOf(state),
    traversalIndex = historyIndexOf(state),
    i = bfcacheIdsOf(state),
    a = bfcacheVersionOf(state);
  return previousNextUrl === null && traversalIndex === null && i === null
    ? e
    : withHistoryMetadata(e, {
        bfcacheIds: i,
        bfcacheVersion: i === null ? void 0 : a,
        previousNextUrl: previousNextUrl,
        traversalIndex: traversalIndex,
      });
}
function previousNextUrlOf(state) {
  let t = plainState(state)?.[STATE_PREVIOUS_NEXT_URL];
  return typeof t == `string` ? t : null;
}
function isLayoutKey(item) {
  let elementKey = AppElements.parseElementKey(item);
  return elementKey?.kind === `layout` || elementKey?.kind === `page` || elementKey?.kind === `slot` || elementKey?.kind === `template`;
}
function bfcacheIdsOf(state) {
  let t = plainState(state)?.[STATE_BFCACHE_IDS];
  if (!t || typeof t != `object` || Array.isArray(t)) return null;
  let n = {};
  for (let [item, r] of Object.entries(t)) {
    if (!isLayoutKey(item) || typeof r != `string`) return null;
    n[item] = r;
  }
  return n;
}
function bfcacheVersionOf(state) {
  let traversalIndex = plainState(state)?.[STATE_BFCACHE_VERSION];
  return isIndex(traversalIndex) ? traversalIndex : null;
}
function isBfcacheVersion(state, t) {
  let bfcacheVersion = bfcacheVersionOf(state);
  return bfcacheVersion !== null && bfcacheVersion === t;
}
function historyMetadataOf(state) {
  let previousNextUrl = previousNextUrlOf(state),
    bfcacheIds = bfcacheIdsOf(state),
    bfcacheVersion = bfcacheVersionOf(state);
  return previousNextUrl === null && bfcacheIds === null
    ? null
    : withHistoryMetadata(null, {
        bfcacheIds: bfcacheIds,
        bfcacheVersion: bfcacheIds === null ? void 0 : bfcacheVersion,
        previousNextUrl: previousNextUrl,
      });
}
function historyIndexOf(historyState) {
  let traversalIndex = plainState(historyState)?.[STATE_HISTORY_INDEX];
  return isIndex(traversalIndex) ? traversalIndex : null;
}
function historyDirection(e) {
  let targetHistoryIndex = historyIndexOf(e.historyState),
    direction = `unknown`;
  return (
    e.currentHistoryIndex !== null &&
      targetHistoryIndex !== null &&
      (targetHistoryIndex < e.currentHistoryIndex ? (direction = `back`) : targetHistoryIndex > e.currentHistoryIndex && (direction = `forward`)),
    {
      direction: direction,
      historyState: e.historyState,
      targetHistoryIndex: targetHistoryIndex,
    }
  );
}
var BASE_BFCACHE_ID = `_b_0_`,
  _bfcacheIdCounter = 0;
function seeBfcacheId(item) {
  let t = /^_b_(\d+)_$/.exec(item);
  t && (_bfcacheIdCounter = Math.max(_bfcacheIdCounter, Number(t[1])));
}
function nextBfcacheId() {
  return ((_bfcacheIdCounter += 1), `_b_${_bfcacheIdCounter}_`);
}
function readMetadataSafe(elements) {
  try {
    return AppElements.readMetadata(elements);
  } catch {
    return null;
  }
}
function elementIds(elements, t) {
  let set = new Set(Object.keys(elements)),
    r = t === void 0 ? readMetadataSafe(elements) : t;
  for (let item of r?.layoutIds ?? []) set.add(item);
  for (let item of Object.keys(r?.bfcacheSegmentIdentities ?? {})) set.add(item);
  return Array.from(set).filter(isLayoutKey);
}
function baseBfcacheIds(elements) {
  let t = {};
  for (let item of elementIds(elements)) t[item] = `0`;
  return t;
}
function segmentIdentities(matrix) {
  return readMetadataSafe(matrix.elements)?.bfcacheSegmentIdentities ?? {};
}
function reusedElements(matrix) {
  let t = matrix.reuseCurrent === !1 ? {} : matrix.current;
  for (let item of Object.values(t)) seeBfcacheId(item);
  for (let item of Object.values(matrix.restored ?? {})) seeBfcacheId(item);
  let metadataSafe = readMetadataSafe(matrix.currentElements),
    r = readMetadataSafe(matrix.elements),
    i = {};
  for (let a of elementIds(matrix.elements, r)) {
    let o = metadataSafe?.bfcacheSegmentIdentities[a],
      s = r?.bfcacheSegmentIdentities[a],
      c = o !== void 0 && o === s ? t[a] : void 0,
      item = (s === void 0 ? void 0 : matrix.restored?.[a]) ?? c ?? nextBfcacheId();
    ((i[a] = item), seeBfcacheId(item));
  }
  return i;
}
function preservedElements(matrix) {
  let t = {},
    set = new Set(matrix.preservePreviousIds ?? []),
    setValue = new Set(matrix.preservedElementIds ?? []),
    i = [...setValue],
    a = segmentIdentities({
      elements: matrix.elements,
    });
  for (let item of elementIds(matrix.elements)) {
    let s = i.some((e) => isBfcacheSegmentFor(item, e)),
      c =
        (setValue.has(item) || s) && a[item] === void 0
          ? nextBfcacheId()
          : set.has(item) || s
            ? (matrix.previous[item] ?? matrix.next[item])
            : (matrix.next[item] ?? matrix.previous[item]);
    c !== void 0 && ((t[item] = c), seeBfcacheId(c));
  }
  return t;
}
function refreshKind(e) {
  return e === `none` ? `server-action` : `refresh`;
}
function isServerAction(e) {
  return e !== `none`;
}
function binarySearch(variantCacheKeys, cacheKey) {
  let index = 0,
    r = variantCacheKeys.length;
  for (; index < r; ) {
    let i = index + Math.floor((r - index) / 2);
    if (variantCacheKeys[i] === cacheKey)
      return {
        found: !0,
        index: i,
      };
    variantCacheKeys[i] < cacheKey ? (index = i + 1) : (r = i);
  }
  return {
    found: !1,
    index: index,
  };
}
var VARIANT_BUDGET = {
    maxDimensionCount: 8,
    maxDimensionNameLength: 64,
    maxDimensionValueLength: 256,
    maxEncodedLength: 1024,
    maxValuesPerDimension: 8,
    maxVariantsPerRoute: 64,
  },
  PRIVATE_SOURCES = new Set([`auth`, `cookie`, `draft-mode`, `header`, `session`]);
function breakerFallback(code, fields = {}, mode = `renderFresh`, scope = `affectedOutput`) {
  return {
    kind: `breakerFallback`,
    code: code,
    mode: mode,
    scope: scope,
    fields: fields,
  };
}
function sortedUnique(values) {
  return [...new Set(values)].sort();
}
function normalizeName(e) {
  return e.trim().toLowerCase();
}
function hashName(i) {
  return `h:${fnv1a(i)}`;
}
function stableKey(e) {
  return JSON.stringify(e);
}
function compareDimensions(e, t) {
  return e.source.localeCompare(t.source) || e.name.localeCompare(t.name) || e.privacy.localeCompare(t.privacy);
}
function identity(rootBoundaryId) {
  return rootBoundaryId;
}
function unhandledVariant(output) {
  throw Error(`Unhandled cache proof variant: ${String(output)}`);
}
function cacheProofKey(output) {
  switch (output.kind) {
    case `app-html`:
      return stableKey([output.kind, output.routeId, identity(output.rootBoundaryId), identity(output.renderEpoch)]);
    case `app-rsc`:
      return stableKey([output.kind, output.routeId, identity(output.rootBoundaryId), identity(output.renderEpoch), identity(output.mountedSlotsFingerprint)]);
    case `layout`:
      return stableKey([output.kind, output.routeId, output.layoutId, identity(output.rootBoundaryId)]);
    case `page`:
      return stableKey([output.kind, output.routeId, output.pageId, identity(output.rootBoundaryId)]);
    case `route-handler`:
      return stableKey([output.kind, output.routeId, output.routeHandlerId]);
    case `slot`:
      return stableKey([output.kind, output.routeId, output.slotId, identity(output.rootBoundaryId)]);
    case `template`:
      return stableKey([output.kind, output.routeId, output.templateId, identity(output.rootBoundaryId)]);
    default:
      return unhandledVariant(output);
  }
}
function checkBudgetField(budgetField, t) {
  return Number.isInteger(t) && t >= 0
    ? null
    : breakerFallback(`CP_INVALID_VARIANT_BUDGET`, {
        budgetField: budgetField,
      });
}
function checkBudget(budget) {
  return (
    checkBudgetField(`maxDimensionCount`, budget.maxDimensionCount) ??
    checkBudgetField(`maxDimensionNameLength`, budget.maxDimensionNameLength) ??
    checkBudgetField(`maxDimensionValueLength`, budget.maxDimensionValueLength) ??
    checkBudgetField(`maxEncodedLength`, budget.maxEncodedLength) ??
    checkBudgetField(`maxValuesPerDimension`, budget.maxValuesPerDimension) ??
    checkBudgetField(`maxVariantsPerRoute`, budget.maxVariantsPerRoute)
  );
}
function checkDimension(item, budget) {
  let n = normalizeName(item.name);
  if (n.length === 0)
    return breakerFallback(`CP_DIMENSION_NAME_MISSING`, {
      source: item.source,
    });
  if (n.length > budget.maxDimensionNameLength)
    return breakerFallback(`CP_DIMENSION_NAME_TOO_LONG`, {
      maxLength: budget.maxDimensionNameLength,
      nameHash: hashName(n),
      source: item.source,
    });
  if (item.privacy === `public` && PRIVATE_SOURCES.has(item.source))
    return breakerFallback(
      `CP_UNSAFE_PUBLIC_DIMENSION`,
      {
        name: n,
        source: item.source,
      },
      `privateUncacheable`,
    );
  let r = sortedUnique(item.values);
  if (r.length === 0)
    return breakerFallback(`CP_DIMENSION_VALUES_MISSING`, {
      name: n,
      source: item.source,
    });
  if (r.length > budget.maxValuesPerDimension)
    return breakerFallback(`CP_DIMENSION_VALUE_COUNT_EXCEEDED`, {
      maxValues: budget.maxValuesPerDimension,
      name: n,
      source: item.source,
      valueCount: r.length,
    });
  for (let i of r)
    if (i.length > budget.maxDimensionValueLength)
      return breakerFallback(`CP_DIMENSION_VALUE_TOO_LONG`, {
        maxLength: budget.maxDimensionValueLength,
        name: n,
        source: item.source,
        valueHash: hashName(i),
      });
  let i = r.map(hashName);
  return {
    encoded: stableKey([item.source, item.privacy, n, i]),
    name: n,
    privacy: item.privacy,
    source: item.source,
    valueCount: i.length,
    valueHashes: i,
  };
}
function isRejection(fallback) {
  return `code` in fallback;
}
function bucketFor(map, source, privacy) {
  let get = map.get(source),
    i = get ?? new Map();
  get || map.set(source, i);
  let a = i.get(privacy),
    o = a ?? new Map();
  return (a || i.set(privacy, o), o);
}
function groupDimensions(dimensions) {
  let map = new Map(),
    n = [];
  for (let item of dimensions) {
    let e = normalizeName(item.name),
      i = bucketFor(map, item.source, item.privacy),
      a = i.get(e);
    if (a) {
      a.values.push(...item.values);
      continue;
    }
    let o = {
      name: e,
      privacy: item.privacy,
      source: item.source,
      values: [...item.values],
    };
    (i.set(e, o), n.push(o));
  }
  return n;
}
function buildVariant(e) {
  let fallback = checkBudget(e.budget);
  if (fallback)
    return {
      kind: `breakerFallback`,
      fallback: fallback,
    };
  let n = groupDimensions(e.dimensions);
  if (n.length > e.budget.maxDimensionCount)
    return {
      kind: `breakerFallback`,
      fallback: breakerFallback(`CP_DIMENSION_COUNT_EXCEEDED`, {
        dimensionCount: n.length,
        maxDimensionCount: e.budget.maxDimensionCount,
        routeId: e.output.routeId,
      }),
    };
  let dimensions = [];
  for (let item of n) {
    let fallback = checkDimension(item, e.budget);
    if (isRejection(fallback))
      return {
        kind: `breakerFallback`,
        fallback: fallback,
      };
    dimensions.push(fallback);
  }
  dimensions.sort(compareDimensions);
  let i = [`schema:1`, cacheProofKey(e.output), ...dimensions.map((item) => item.encoded)].join(`|`);
  return i.length > e.budget.maxEncodedLength
    ? {
        kind: `breakerFallback`,
        fallback: breakerFallback(`CP_ENCODED_VARIANT_TOO_LONG`, {
          encodedHash: hashName(i),
          encodedLength: i.length,
          maxEncodedLength: e.budget.maxEncodedLength,
          routeId: e.output.routeId,
        }),
      }
    : {
        kind: `variant`,
        variant: {
          schemaVersion: 1,
          cacheKey: `cp1:${fnv1a(i)}`,
          output: e.output,
          dimensions: dimensions,
          encodedLength: i.length,
          budget: {
            ...e.budget,
          },
        },
      };
}
function routeBudgetOf(routeBudget) {
  return {
    routeId: routeBudget.routeId,
    variantCacheKeys: sortedUnique(routeBudget.variantCacheKeys),
  };
}
function variantCeilingExceeded(variant, existingVariantCount) {
  return breakerFallback(
    `CP_ROUTE_VARIANT_CEILING_EXCEEDED`,
    {
      existingVariantCount: existingVariantCount,
      maxVariantsPerRoute: variant.budget.maxVariantsPerRoute,
      routeId: variant.output.routeId,
    },
    `privateUncacheable`,
    `route`,
  );
}
function checkRouteBudget(e) {
  if (e.routeBudget && e.routeBudget.routeId !== e.variant.output.routeId)
    return {
      kind: `breakerFallback`,
      routeBudget: routeBudgetOf(e.routeBudget),
      fallback: breakerFallback(
        `CP_ROUTE_VARIANT_BUDGET_ROUTE_MISMATCH`,
        {
          budgetRouteId: e.routeBudget.routeId,
          routeId: e.variant.output.routeId,
        },
        `privateUncacheable`,
        `route`,
      ),
    };
  let routeBudget = routeBudgetOf(
      e.routeBudget ?? {
        routeId: e.variant.output.routeId,
        variantCacheKeys: [],
      },
    ),
    existingVariantCount = routeBudget.variantCacheKeys.length,
    r = binarySearch(routeBudget.variantCacheKeys, e.variant.cacheKey);
  return existingVariantCount > e.variant.budget.maxVariantsPerRoute
    ? {
        kind: `breakerFallback`,
        routeBudget: routeBudget,
        fallback: variantCeilingExceeded(e.variant, existingVariantCount),
      }
    : r.found
      ? {
          kind: `variant`,
          variant: e.variant,
          routeBudget: routeBudget,
          didConsumeRouteVariantBudget: !1,
        }
      : existingVariantCount >= e.variant.budget.maxVariantsPerRoute
        ? {
            kind: `breakerFallback`,
            routeBudget: routeBudget,
            fallback: variantCeilingExceeded(e.variant, existingVariantCount),
          }
        : {
            kind: `variant`,
            variant: e.variant,
            routeBudget: {
              routeId: routeBudget.routeId,
              variantCacheKeys: [
                ...routeBudget.variantCacheKeys.slice(0, r.index),
                e.variant.cacheKey,
                ...routeBudget.variantCacheKeys.slice(r.index),
              ],
            },
            didConsumeRouteVariantBudget: !0,
          };
}
function cacheVariant(e) {
  let variant = buildVariant({
    budget: e.budget,
    dimensions: e.dimensions,
    output: e.output,
  });
  return variant.kind === `breakerFallback`
    ? {
        kind: `breakerFallback`,
        routeBudget: e.routeBudget ? routeBudgetOf(e.routeBudget) : null,
        fallback: variant.fallback,
      }
    : checkRouteBudget({
        routeBudget: e.routeBudget,
        variant: variant.variant,
      });
}
function runtimeCacheEntry(output) {
  if (output === null)
    return {
      kind: `runtime-cache-entry`,
      decision: null,
    };
  switch (output.kind) {
    case `reuse`:
      return {
        kind: `runtime-cache-entry`,
        decision: {
          canReuse: !0,
          code: output.proof.code,
          kind: `reuse`,
          reuseClass: output.proof.reuseClass,
        },
      };
    case `fallback`:
      return {
        kind: `runtime-cache-entry`,
        decision: {
          canReuse: !1,
          code: output.fallback.code,
          kind: `reject`,
          mode: output.fallback.mode,
          scope: output.fallback.scope,
        },
      };
    default:
      return unhandledVariant(output);
  }
}
var HASH_ALGORITHM = `fnv1a64`,
  REUSE_LIMITS = {
    maxEntryCount: 64,
    maxEntryIdLength: 512,
    maxManifestBytes: 4096,
    maxPayloadHashLength: 16,
    maxVariantCacheKeyLength: 256,
  },
  _utf8 = new TextEncoder();
function byId(e, t) {
  return e.id < t.id ? -1 : +(e.id > t.id);
}
function uniqueById(entries) {
  let map = new Map();
  for (let item of entries) map.has(item.id) || map.set(item.id, item);
  return Array.from(map.values()).sort(byId);
}
function byteLength(e) {
  return _utf8.encode(e).length;
}
function hashString(i) {
  return fnv1a(i);
}
function reuseProof(e) {
  let replayWindow = e.replayWindow ?? {
    validFromVisibleCommitVersion: e.visibleCommitVersion,
    validUntilVisibleCommitVersion: e.visibleCommitVersion,
  };
  return {
    entries: uniqueById(e.entries),
    hashAlgorithm: HASH_ALGORITHM,
    replayWindow: replayWindow,
    schemaVersion: 1,
    visibleCommitVersion: e.visibleCommitVersion,
  };
}
function reuseProofKey(e) {
  return JSON.stringify(reuseProof(e));
}
function staticLayoutKey(layoutId) {
  return `static-layout:${hashString(layoutId)}`;
}
function artifactPairs(e) {
  return ARTIFACT_FIELDS.map((artifactField) => [artifactField, e.artifactCompatibility[artifactField]]);
}
function layoutHash(e) {
  return hashString(
    JSON.stringify({
      artifactCompatibilityPairs: artifactPairs(e),
      layoutId: e.layoutId,
      rootBoundaryId: e.rootBoundaryId,
      variantCacheKey: e.variantCacheKey,
    }),
  );
}
function staticLayoutCompatibility(e) {
  return {
    ...e.artifactCompatibility,
    graphVersion: `static-layout-graph:${hashString(
      JSON.stringify({
        layoutId: e.layoutId,
        rootBoundaryId: e.rootBoundaryId,
      }),
    )}`,
    renderEpoch: `static-layout:${hashString(
      JSON.stringify({
        layoutId: e.layoutId,
        rootBoundaryId: e.rootBoundaryId,
        variantCacheKey: e.variantCacheKey,
      }),
    )}`,
  };
}
function tightLimits(e) {
  return {
    ...e,
    maxEntryCount: Math.min(e.maxEntryCount, 8),
  };
}
function fitEntries(e) {
  let t = e.entries.slice(0, e.limits.maxEntryCount),
    n = 1,
    r = t.length,
    i = null;
  for (; n <= r; ) {
    let a = Math.floor((n + r) / 2),
      o = reuseProofKey({
        entries: t.slice(0, a),
        replayWindow: {
          validFromVisibleCommitVersion: e.visibleCommitVersion,
          validUntilVisibleCommitVersion: e.visibleCommitVersion,
        },
        visibleCommitVersion: e.visibleCommitVersion,
      });
    byteLength(o) <= e.limits.maxManifestBytes ? ((i = o), (n = a + 1)) : (r = a - 1);
  }
  return i;
}
function hasOwn(elements, layoutId) {
  return Object.hasOwn(elements, layoutId);
}
function staticLayoutEntry(e) {
  let routeId = staticLayoutKey(e.layoutId),
    output = {
      kind: `layout`,
      layoutId: e.layoutId,
      rootBoundaryId: e.artifactCompatibility.rootBoundaryId,
      routeId: routeId,
    },
    r = cacheVariant({
      budget: VARIANT_BUDGET,
      dimensions: [],
      output: output,
      routeBudget: {
        routeId: output.routeId,
        variantCacheKeys: [],
      },
    });
  if (r.kind !== `variant`) return null;
  let i = staticLayoutCompatibility({
    artifactCompatibility: e.artifactCompatibility,
    layoutId: e.layoutId,
    rootBoundaryId: output.rootBoundaryId,
    routeId: output.routeId,
    variantCacheKey: r.variant.cacheKey,
  });
  return {
    artifactCompatibility: i,
    id: e.layoutId,
    payloadHash: layoutHash({
      artifactCompatibility: i,
      layoutId: e.layoutId,
      rootBoundaryId: output.rootBoundaryId,
      routeId: output.routeId,
      variantCacheKey: r.variant.cacheKey,
    }),
    privacy: `public`,
    variantCacheKey: r.variant.cacheKey,
  };
}
function clientReuseManifest(navigationInitiationState, t = {}) {
  let limits = tightLimits(t.limits ?? REUSE_LIMITS),
    metadata = AppElements.readMetadata(navigationInitiationState.elements),
    i = [];
  for (let layoutId of metadata.layoutIds) {
    if (i.length >= limits.maxEntryCount) break;
    if (
      layoutId.length > limits.maxEntryIdLength ||
      metadata.layoutFlags[layoutId] !== `s` ||
      !hasOwn(navigationInitiationState.elements, layoutId) ||
      AppElements.parseElementKey(layoutId)?.kind !== `layout`
    )
      continue;
    let a = staticLayoutEntry({
      artifactCompatibility: metadata.artifactCompatibility,
      layoutId: layoutId,
    });
    a && i.push(a);
  }
  return i.length === 0
    ? null
    : fitEntries({
        entries: i,
        limits: limits,
        visibleCommitVersion: navigationInitiationState.visibleCommitVersion,
      });
}
var RESERVED_PATH_CHARS = /([/#?\\]|%(2f|23|3f|5c))/gi;
function escapeReserved(e) {
  return e.replace(RESERVED_PATH_CHARS, (e) => encodeURIComponent(e));
}
function normalizeSegment(item) {
  try {
    return escapeReserved(decodeURIComponent(item));
  } catch {
    return item;
  }
}
function normalizePath(i) {
  return i
    .split(`/`)
    .map((item) => normalizeSegment(item))
    .join(`/`);
}
function pathSegments(i) {
  return normalizePath(i).split(`/`).filter(Boolean);
}
function safeDecodeURI(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function objectFrom(e) {
  let create = Object.create(null);
  for (let [item, r] of e) create[item] = r;
  return create;
}
function decodeParams(params) {
  for (let item of Object.keys(params)) {
    let n = params[item];
    Array.isArray(n) ? (params[item] = n.map(safeDecodeURI)) : (params[item] = safeDecodeURI(n));
  }
}
function matchPattern(list, t) {
  let params = matchSegments(list, t);
  return (params && decodeParams(params), params);
}
function matchSegments(list, t) {
  let create = Object.create(null);
  function r(i, a) {
    if (a === t.length) return i === list.length;
    let o = t[a];
    if (o.startsWith(`:`) && (o.endsWith(`+`) || o.endsWith(`*`))) {
      let t = o.slice(1, -1),
        s = +!!o.endsWith(`+`);
      for (let o = i + s; o <= list.length; o++) {
        let s = list.slice(i, o);
        if ((s.length > 0 ? (create[t] = s) : delete create[t], r(o, a + 1))) return !0;
      }
      return (delete create[t], !1);
    }
    if (o.startsWith(`:`)) {
      if (i >= list.length) return !1;
      let t = o.slice(1);
      return ((create[t] = list[i]), r(i + 1, a + 1) ? !0 : (delete create[t], !1));
    }
    return i >= list.length || list[i] !== o ? !1 : r(i + 1, a + 1);
  }
  return r(0, 0) ? create : null;
}
function patternScore(list, sourcePatternParts) {
  let n = 0;
  for (let j = 0; j < sourcePatternParts.length; j++) {
    let i = sourcePatternParts[j],
      a = j === sourcePatternParts.length - 1;
    if (i.startsWith(`:`) && i.endsWith(`+`)) return a && list.length - n >= 1;
    if (i.startsWith(`:`) && i.endsWith(`*`)) return a;
    if (n >= list.length) return !1;
    if (i.startsWith(`:`)) {
      n++;
      continue;
    }
    if (list[n] !== i) return !1;
    n++;
  }
  return !0;
}
function matchesExactly(list, targetPatternParts) {
  function n(r, i) {
    if (i === targetPatternParts.length) return r === list.length;
    let a = targetPatternParts[i];
    if (a.startsWith(`:`) && (a.endsWith(`+`) || a.endsWith(`*`))) {
      let t = +!!a.endsWith(`+`);
      for (let a = r + t; a <= list.length; a++) if (n(a, i + 1)) return !0;
      return !1;
    }
    return a.startsWith(`:`)
      ? n(r, i + 1) || (r < list.length && n(r + 1, i + 1))
      : r >= list.length || list[r] !== a
        ? !1
        : n(r + 1, i + 1);
  }
  return n(0, 0);
}
function matchCurrentRoute(e) {
  if (e.routeManifest === null) return null;
  let t = stripBasePath(e.currentPathname, e.basePath),
    n = stripBasePath(e.targetPathname, e.basePath),
    list = pathSegments(t),
    i = pathSegments(n);
  for (let item of e.routeManifest.segmentGraph.interceptions.values())
    if (patternScore(list, item.sourcePatternParts) && matchPattern(i, item.targetPatternParts) !== null) return t;
  return null;
}
function matchTargetRoute(e) {
  if (e.routeManifest === null) return null;
  let t = stripBasePath(e.currentPathname, e.basePath),
    n = e.currentMatchedPathname ? stripBasePath(e.currentMatchedPathname, e.basePath) : null,
    r = stripBasePath(e.targetPathname, e.basePath),
    i = pathSegments(t),
    a = n ? pathSegments(n) : null,
    list = pathSegments(r);
  for (let item of e.routeManifest.segmentGraph.interceptions.values())
    if (matchesExactly(list, item.targetPatternParts)) {
      if (patternScore(i, item.sourcePatternParts)) return t;
      if (n !== null && a !== null && patternScore(a, item.sourcePatternParts)) return n;
    }
  return null;
}
var PAGE_REDIRECT_ID = `__next-page-redirect`;
function hasPageRedirect(e) {
  if (typeof e != `object` || !e || !(`getElementById` in e)) return !1;
  let { getElementById } = e;
  return typeof getElementById == `function` ? getElementById.call(e, PAGE_REDIRECT_ID) !== null : !1;
}
var NavigationTracker = class {
  #e = null;
  #t = 0;
  reset() {
    this.#e = null;
  }
  navigate(e, href, historyUpdateMode) {
    let r = this.#e;
    if (r?.href === href && r.historyUpdateMode === historyUpdateMode) return;
    let i = this.#t + 1;
    ((this.#t = i),
      (this.#e = {
        href: href,
        historyUpdateMode: historyUpdateMode,
        token: i,
      }));
    let a = () => {
      let r = this.#e;
      r?.href !== href ||
        r.historyUpdateMode !== historyUpdateMode ||
        r.token !== i ||
        (historyUpdateMode === `replace` ? e.location.replace(href) : e.location.assign(href));
    };
    if (typeof e.requestAnimationFrame == `function`) {
      e.requestAnimationFrame(() => {
        e.setTimeout(a, 0);
      });
      return;
    }
    e.setTimeout(a, 0);
  }
};
new TextEncoder();
var _textDecoder = new TextDecoder(),
  FOOTER_MARKER = 255,
  FOOTER_VERSION = 0,
  FOOTER_HEADER_BYTES = 2,
  FOOTER_LENGTH_BYTES = 4,
  FOOTER_MAX_BYTES = 256;
function isNonNegative(dynamicStaleTimeSeconds) {
  return typeof dynamicStaleTimeSeconds == `number` && Number.isFinite(dynamicStaleTimeSeconds) && dynamicStaleTimeSeconds >= 0;
}
function badFooter() {
  throw Error(`Invalid or truncated RSC completion metadata footer`);
}
function parseFooter(from) {
  if (from.byteLength > FOOTER_MAX_BYTES) throw Error(`RSC completion metadata exceeded its framing limit`);
  if (from.byteLength < 6 || from[0] !== FOOTER_MARKER || from[1] !== FOOTER_VERSION) return badFooter();
  let t = from.byteLength - FOOTER_LENGTH_BYTES;
  if (new DataView(from.buffer, from.byteOffset + t, FOOTER_LENGTH_BYTES).getUint32(0) !== t - FOOTER_HEADER_BYTES) return badFooter();
  try {
    let data = JSON.parse(_textDecoder.decode(from.subarray(FOOTER_HEADER_BYTES, t)));
    if (typeof data != `object` || !data) return badFooter();
    let r = data;
    if (!isNonNegative(r.dynamicStaleTimeSeconds)) return badFooter();
    let i = Object.hasOwn(r, `serverStaleTimeSeconds`),
      serverStaleTimeSeconds = r.serverStaleTimeSeconds;
    return i && serverStaleTimeSeconds !== null && !isNonNegative(serverStaleTimeSeconds)
      ? badFooter()
      : {
          dynamicStaleTimeSeconds: r.dynamicStaleTimeSeconds,
          ...(i
            ? {
                serverStaleTimeSeconds,
              }
            : {}),
        };
  } catch {
    return badFooter();
  }
}
function splitFooter(buffer) {
  let uint8Array = new Uint8Array(buffer),
    n = uint8Array.indexOf(FOOTER_MARKER);
  if (n === -1)
    return {
      buffer: buffer,
    };
  let uint8ArrayValue = new Uint8Array(uint8Array.byteLength);
  uint8ArrayValue.set(uint8Array.subarray(0, n));
  let i = n;
  for (let e = n; e < uint8Array.byteLength; e++) {
    let n = uint8Array[e];
    if (n !== FOOTER_MARKER) {
      uint8ArrayValue[i++] = n;
      continue;
    }
    let a = uint8Array[++e];
    if (a === void 0) throw Error(`Truncated RSC completion metadata escape sequence`);
    if (a === FOOTER_MARKER) {
      uint8ArrayValue[i++] = FOOTER_MARKER;
      continue;
    }
    if (a !== FOOTER_VERSION) throw Error(`Invalid RSC completion metadata escape sequence`);
    return {
      buffer: uint8ArrayValue.buffer.slice(0, i),
      metadata: parseFooter(uint8Array.subarray(e - 1)),
    };
  }
  return {
    buffer: uint8ArrayValue.buffer.slice(0, i),
  };
}
function stripFooterStream(body) {
  let t = !1,
    n;
  return body.pipeThrough(
    new TransformStream({
      transform(bytes, r) {
        let i = [],
          a = () => {
            i.length !== 0 && (r.enqueue(Uint8Array.from(i)), (i.length = 0));
          },
          o = 0;
        for (; o < bytes.byteLength; ) {
          if (n) {
            if ((n.push(bytes[o++]), n.length > FOOTER_MAX_BYTES)) {
              r.error(Error(`RSC completion metadata exceeded its framing limit`));
              return;
            }
            continue;
          }
          if (t) {
            let a = bytes[o++];
            if (((t = !1), a === FOOTER_MARKER)) {
              i.push(FOOTER_MARKER);
              continue;
            }
            if (a === FOOTER_VERSION) {
              n = [FOOTER_MARKER, FOOTER_VERSION];
              continue;
            }
            r.error(Error(`Invalid RSC completion metadata escape sequence`));
            return;
          }
          let s = bytes.indexOf(FOOTER_MARKER, o);
          if (s === -1) {
            (a(), r.enqueue(bytes.subarray(o)));
            return;
          }
          (s > o && (a(), r.enqueue(bytes.subarray(o, s))), (t = !0), (o = s + 1));
        }
        a();
      },
      flush(e) {
        if (t) {
          e.error(Error(`Truncated RSC completion metadata escape sequence`));
          return;
        }
        if (n) {
          let from = Uint8Array.from(n);
          try {
            parseFooter(from);
          } catch (error) {
            e.error(error);
          }
        }
      },
    }),
  );
}
function lacksCompletion(e) {
  return e.headers.get(`X-Vinext-Rsc-Completion-Metadata`) !== `1` || !e.body
    ? e
    : new Response(stripFooterStream(e.body), {
        headers: e.headers,
        status: e.status,
        statusText: e.statusText,
      });
}
var LEADING_IGNORED = `[\\u0000-\\u001F \\u200B\\uFEFF]*`,
  WHITESPACE = `[\\r\\n\\t]*`;
function schemePattern(e) {
  let t = e.split(``).join(WHITESPACE);
  return RegExp(`^${LEADING_IGNORED}${t}${WHITESPACE}:`, `i`);
}
var BLOCKED_SCHEMES = [schemePattern(`javascript`), schemePattern(`data`), schemePattern(`vbscript`)],
  BLOCKED_URL_MESSAGE = `Next.js has blocked a javascript: URL as a security precaution.`;
function isBlockedUrl(streamedRedirectTarget) {
  let t = `` + streamedRedirectTarget;
  return BLOCKED_SCHEMES.some((blockedScheme) => blockedScheme.test(t));
}
function reportBlockedUrl() {
  console.error(BLOCKED_URL_MESSAGE);
}
function assertSafeUrl(streamedRedirectTarget, t = Error) {
  if (isBlockedUrl(streamedRedirectTarget)) throw (reportBlockedUrl(), new t(BLOCKED_URL_MESSAGE));
}
var MAX_REDIRECT_DEPTH = 10;
function rejectBlockedRedirect(result, streamedRedirectTarget) {
  return streamedRedirectTarget === null || !isBlockedUrl(streamedRedirectTarget) ? !1 : (result.body?.cancel().catch(() => {}), reportBlockedUrl(), !0);
}
function normalizeFlightUrl(currentHref, t) {
  let url = new URL(currentHref, t);
  return (stripRscQuery(url), `${stripRscSuffix(url.pathname)}${url.search}${url.hash}`);
}
function pathSearchHash(streamedRedirectTarget, t) {
  let url = new URL(streamedRedirectTarget, t);
  return `${url.pathname}${url.search}${url.hash}`;
}
function classifyRedirect(e) {
  if (e.targetUrl.origin !== e.origin)
    return {
      href: e.targetUrl.href,
      kind: `terminal-hard-navigation`,
      reason: `externalRedirect`,
      redirectDepth: e.redirectDepth,
    };
  let redirectedHref = e.redirectedHref;
  if (redirectedHref === normalizeFlightUrl(e.currentHref, e.origin))
    return {
      href: redirectedHref,
      kind: `no-redirect`,
    };
  let n = e.maxRedirectDepth ?? MAX_REDIRECT_DEPTH;
  return e.redirectDepth >= n
    ? {
        href: redirectedHref,
        kind: `terminal-hard-navigation`,
        reason: `maxRedirectsExceeded`,
        redirectDepth: e.redirectDepth,
      }
    : {
        href: redirectedHref,
        historyUpdateMode: e.historyUpdateMode,
        kind: `follow`,
        previousNextUrl: e.requestPreviousNextUrl,
        redirectDepth: e.redirectDepth + 1,
      };
}
function classifyResponseRedirect(e) {
  let targetUrl = new URL(e.responseUrl, e.origin);
  return classifyRedirect({
    ...e,
    redirectedHref: redirectUrl(targetUrl.href, e.currentHref, e.origin),
    targetUrl: targetUrl,
  });
}
function classifyStreamedRedirect(e) {
  let targetUrl = new URL(e.streamedRedirectTarget, e.origin);
  return classifyRedirect({
    ...e,
    redirectedHref: pathSearchHash(e.streamedRedirectTarget, e.origin),
    targetUrl: targetUrl,
  });
}
var TRACE_CODES = {
    cacheProofRejected: `NC_CACHE_REJECT`,
    cacheReuseTokenRejected: `NC_CACHE_TOKEN_REJECT`,
    commitCurrent: `NC_COMMIT`,
    crossDocumentFlight: `NC_CROSS_DOC_FLIGHT`,
    fetchFresh: `NC_FETCH_FRESH`,
    invalidRscPayload: `NC_RSC_INVALID`,
    interceptedCommitCurrent: `NC_INTERCEPT_COMMIT`,
    interceptedRejectedIncompatibleRoot: `NC_INTERCEPT_REJECT_ROOT`,
    interceptedRejectedMissingProof: `NC_INTERCEPT_REJECT_MISSING_PROOF`,
    interceptedRejectedMissingSlotProof: `NC_INTERCEPT_REJECT_SLOT`,
    interceptedRejectedTargetMismatch: `NC_INTERCEPT_REJECT_TARGET`,
    interceptedRejectedUndeclaredTopology: `NC_INTERCEPT_REJECT_GRAPH`,
    interceptedRejectedUnknownSource: `NC_INTERCEPT_REJECT_SOURCE`,
    optimisticRouteShell: `NC_OPTIMISTIC_SHELL`,
    prefetchOnly: `NC_PREFETCH_ONLY`,
    prefetchResponseReuse: `NC_PREFETCH_REUSE`,
    proceedToCommit: `NC_RSC_PROCEED`,
    redirectFollow: `NC_RSC_REDIRECT_FOLLOW`,
    redirectTerminalDepth: `NC_RSC_REDIRECT_DEPTH`,
    redirectTerminalExternal: `NC_RSC_REDIRECT_EXTERNAL`,
    requestWork: `NC_REQUEST`,
    rootBoundaryChanged: `NC_ROOT`,
    rootBoundaryUnknown: `NC_ROOT_UNKNOWN`,
    rscCompatibilityMismatch: `NC_RSC_COMPAT_MISMATCH`,
    rscNavigationError: `NC_RSC_NAV_ERROR`,
    sameDocumentScroll: `NC_SAME_DOC_SCROLL`,
    samePageSearch: `NC_SAME_PAGE_SEARCH`,
    serverActionRedirectCompatibilityMismatch: `NC_SA_REDIRECT_COMPAT`,
    serverActionRscCompatibilityMismatch: `NC_SA_RSC_COMPAT`,
    staleOperation: `NC_STALE`,
    streamedRedirectLoop: `NC_RSC_STREAMED_REDIRECT_LOOP`,
    visitedResponseReuse: `NC_VISITED_REUSE`,
  },
  TRANSITION_CODES = {
    hardNavigate: `NT_HARD_NAVIGATE`,
    noCommit: `NT_NO_COMMIT`,
    visibleCommit: `NT_VISIBLE_COMMIT`,
  };
function tokenFields(e) {
  return {
    ...(e.activeNavigationId === void 0
      ? {}
      : {
          activeNavigationId: e.activeNavigationId,
        }),
    currentRootLayoutTreePath: e.currentRootLayoutTreePath,
    currentVisibleCommitVersion: e.currentVisibleCommitVersion,
    nextRootLayoutTreePath: e.nextRootLayoutTreePath,
    ...(e.startedNavigationId === void 0
      ? {}
      : {
          startedNavigationId: e.startedNavigationId,
        }),
    startedVisibleCommitVersion: e.startedVisibleCommitVersion,
  };
}
function traceEntry(code, t = {}) {
  return {
    code: code,
    fields: {
      ...t,
    },
  };
}
function trace(code, t = {}) {
  return {
    schemaVersion: 0,
    entries: [traceEntry(code, t)],
  };
}
function appendTrace(trace, code, n = {}) {
  return {
    schemaVersion: trace.schemaVersion,
    entries: [traceEntry(code, n), ...trace.entries],
  };
}
var TOKEN_DIMENSIONS = [`navigation`, `visibleCommit`, `graphVersion`, `cacheVariant`];
function tokenMatches(tokenDimension, token, n) {
  switch (tokenDimension) {
    case `navigation`:
      return token.navigationId === n.activeNavigationId
        ? {
            kind: `satisfied`,
          }
        : {
            kind: `mismatch`,
            reason: `staleNavigation`,
          };
    case `visibleCommit`:
      return token.baseVisibleCommitVersion === n.visibleCommitVersion
        ? {
            kind: `satisfied`,
          }
        : {
            kind: `mismatch`,
            reason: `staleVisibleCommit`,
          };
    case `graphVersion`:
      return token.graphVersion === null || n.graphVersion === null
        ? {
            kind: `absent`,
            missingReason: `graphVersionMissing`,
          }
        : token.graphVersion === n.graphVersion
          ? {
              kind: `satisfied`,
            }
          : {
              kind: `mismatch`,
              reason: `graphVersionMismatch`,
            };
    case `cacheVariant`: {
      let cacheVariantFingerprint = token.cacheVariantFingerprint,
        installedCacheVariantFingerprint = n.installedCacheVariantFingerprint;
      return cacheVariantFingerprint === void 0 || installedCacheVariantFingerprint === null
        ? {
            kind: `absent`,
            missingReason: `cacheVariantMissing`,
          }
        : cacheVariantFingerprint === installedCacheVariantFingerprint
          ? {
              kind: `satisfied`,
            }
          : {
              kind: `mismatch`,
              reason: `cacheVariantMismatch`,
            };
    }
    default:
      throw Error(`[vinext] Unknown operation-token dimension: ` + String(tokenDimension));
  }
}
function checkToken(token, t, n) {
  let set = new Set(n.require),
    i = new Set([...n.check, ...n.require]);
  for (let tokenDimension of TOKEN_DIMENSIONS) {
    if (!i.has(tokenDimension)) continue;
    let a = tokenMatches(tokenDimension, token, t);
    if (a.kind === `mismatch`)
      return {
        authorized: !1,
        reason: a.reason,
      };
    if (a.kind === `absent` && set.has(tokenDimension))
      return {
        authorized: !1,
        reason: a.missingReason,
      };
  }
  return {
    authorized: !0,
    token: token,
  };
}
function checkLiveToken(token, t) {
  return checkToken(
    token,
    {
      activeNavigationId: t.activeNavigationId,
      visibleCommitVersion: t.visibleCommitVersion,
      graphVersion: token.graphVersion,
      installedCacheVariantFingerprint: token.cacheVariantFingerprint ?? null,
    },
    {
      check: [`navigation`, `visibleCommit`],
      require: [`navigation`, `visibleCommit`],
    },
  );
}
function checkOwnToken(token, t) {
  return checkToken(
    token,
    {
      activeNavigationId: token.navigationId,
      visibleCommitVersion: token.baseVisibleCommitVersion,
      graphVersion: t.graphVersion,
      installedCacheVariantFingerprint: t.installedCacheVariantFingerprint,
    },
    {
      check: [`graphVersion`, `cacheVariant`],
      require: [],
    },
  );
}
function historyMode(effectiveHistoryUpdateMode, streamedRedirectType) {
  return effectiveHistoryUpdateMode === `push` || streamedRedirectType === `push` ? `push` : `replace`;
}
var ROUTE_SEPARATOR = `\0`,
  CACHE_PROOF_MISSING = `CP_CACHE_ENTRY_PROOF_MISSING`;
function workFields(e) {
  let t =
    e.work.kind === `traverseFlight`
      ? {
          traverseDirection: e.work.direction,
        }
      : {};
  return {
    kind: `requestWork`,
    token: e.state.nextOperationToken,
    work: e.work,
    trace: trace(TRACE_CODES.requestWork, {
      eventKind: e.eventKind,
      targetHref: workHref(e.work),
      ...t,
    }),
  };
}
function workHref(work) {
  switch (work.kind) {
    case `flight`:
    case `prefetch`:
      return work.href;
    case `traverseFlight`:
      return null;
    default:
      throw Error(`[vinext] Unknown requested navigation work: ` + String(work));
  }
}
function fetchFields(facts, t = {}) {
  return {
    fetchResultSource: facts.source,
    ...t,
  };
}
function hardNavigateResult(e) {
  return {
    discardBody: e.discardBody,
    kind: `hardNavigate`,
    ...(e.hardNavigationMode === void 0
      ? {}
      : {
          hardNavigationMode: e.hardNavigationMode,
        }),
    reason: e.reason,
    trace: trace(
      e.reasonCode,
      fetchFields(e.facts, {
        ...(e.redirectSignal === void 0
          ? {}
          : {
              redirectSignal: e.redirectSignal,
            }),
        redirectDepth: e.facts.redirectDepth,
        targetHref: e.url,
      }),
    ),
    url: e.url,
  };
}
function followRedirectResult(e) {
  return {
    discardBody: e.discardBody,
    kind: `followRedirect`,
    redirect: e.redirect,
    trace: trace(
      TRACE_CODES.redirectFollow,
      fetchFields(e.facts, {
        redirectDepth: e.redirect.redirectDepth,
        redirectSignal: e.redirectSignal,
        targetHref: e.redirect.href,
      }),
    ),
  };
}
function redirectReason(reason) {
  switch (reason) {
    case `externalRedirect`:
      return {
        hardNavigationReason: `externalRedirectTarget`,
        traceReasonCode: TRACE_CODES.redirectTerminalExternal,
      };
    case `maxRedirectsExceeded`:
      return {
        hardNavigationReason: `redirectDepthExhausted`,
        traceReasonCode: TRACE_CODES.redirectTerminalDepth,
      };
    default:
      throw Error(`[vinext] Unknown RSC redirect terminal reason: ` + String(reason));
  }
}
function classifyRscFetchResult(facts) {
  if (!facts.responseOk || !facts.isRscContentType || !facts.hasBody) {
    let url = redirectUrl(facts.responseUrl, facts.currentHref, facts.origin);
    return hardNavigateResult({
      discardBody: !1,
      facts: facts,
      reason: `invalidRscPayload`,
      reasonCode: TRACE_CODES.invalidRscPayload,
      url: url,
    });
  }
  let t = compatibilityCheck({
    clientCompatibilityId: facts.clientCompatibilityId,
    currentHref: facts.currentHref,
    origin: facts.origin,
    responseCompatibilityId: facts.compatibilityIdHeader,
    responseUrl: facts.responseUrl,
  });
  if (t.kind === `hard-navigate`)
    return hardNavigateResult({
      discardBody: !1,
      facts: facts,
      reason: `rscCompatibilityMismatch`,
      reasonCode: TRACE_CODES.rscCompatibilityMismatch,
      url: t.hardNavigationTarget,
    });
  if (facts.responseUrl !== null) {
    let t = classifyResponseRedirect({
      currentHref: facts.currentHref,
      historyUpdateMode: facts.effectiveHistoryUpdateMode,
      origin: facts.origin,
      redirectDepth: facts.redirectDepth,
      requestPreviousNextUrl: facts.requestPreviousNextUrl,
      responseUrl: facts.responseUrl,
    });
    if (t.kind === `terminal-hard-navigation`) {
      let n = redirectReason(t.reason);
      return hardNavigateResult({
        discardBody: !1,
        facts: facts,
        reason: n.hardNavigationReason,
        reasonCode: n.traceReasonCode,
        redirectSignal: `response-url`,
        url: t.href,
      });
    }
    if (t.kind === `follow`)
      return followRedirectResult({
        discardBody: !1,
        facts: facts,
        redirect: {
          href: t.href,
          historyUpdateMode: facts.effectiveHistoryUpdateMode,
          previousNextUrl: t.previousNextUrl,
          redirectDepth: t.redirectDepth,
        },
        redirectSignal: `response-url`,
      });
  }
  if (facts.streamedRedirectTarget !== null) {
    let historyUpdateMode = historyMode(facts.effectiveHistoryUpdateMode, facts.streamedRedirectType),
      n = classifyStreamedRedirect({
        currentHref: facts.currentHref,
        historyUpdateMode: historyUpdateMode,
        origin: facts.origin,
        redirectDepth: facts.redirectDepth,
        requestPreviousNextUrl: facts.requestPreviousNextUrl,
        streamedRedirectTarget: facts.streamedRedirectTarget,
      });
    if (n.kind === `terminal-hard-navigation`) {
      let r = redirectReason(n.reason);
      return hardNavigateResult({
        discardBody: !0,
        facts: facts,
        reason: r.hardNavigationReason,
        reasonCode: r.traceReasonCode,
        redirectSignal: `streamed-header`,
        hardNavigationMode: historyUpdateMode === `push` ? `assign` : `replace`,
        url: n.href,
      });
    }
    return n.kind === `follow`
      ? followRedirectResult({
          discardBody: !0,
          facts: facts,
          redirect: {
            href: n.href,
            historyUpdateMode: historyUpdateMode,
            previousNextUrl: n.previousNextUrl,
            redirectDepth: n.redirectDepth,
          },
          redirectSignal: `streamed-header`,
        })
      : hardNavigateResult({
          discardBody: !0,
          facts: facts,
          reason: `streamedRedirectLoop`,
          reasonCode: TRACE_CODES.streamedRedirectLoop,
          redirectSignal: `streamed-header`,
          url: n.href,
        });
  }
  return {
    discardBody: !1,
    kind: `proceedToCommit`,
    trace: trace(TRACE_CODES.proceedToCommit, fetchFields(facts)),
  };
}
function targetTrace(crossDocumentFlight, t) {
  return trace(crossDocumentFlight, {
    targetHref: t.targetHref,
  });
}
function classifyEarlyNavigationIntent(e) {
  let url, n;
  try {
    ((url = new URL(e.currentHref)), (n = new URL(e.targetHref, e.currentHref)));
  } catch {
    return {
      bypassNavigationCache: !1,
      kind: `flightNavigation`,
      trace: targetTrace(TRACE_CODES.crossDocumentFlight, e),
    };
  }
  let r = url.origin === n.origin && stripBasePath(url.pathname, e.basePath) === stripBasePath(n.pathname, e.basePath),
    i = url.searchParams.toString() === n.searchParams.toString();
  return r && i && n.hash !== ``
    ? {
        hash: n.hash,
        kind: `sameDocumentScroll`,
        mode: e.mode,
        scroll: e.scroll,
        trace: targetTrace(TRACE_CODES.sameDocumentScroll, e),
      }
    : r && !i
      ? {
          bypassNavigationCache: !0,
          kind: `flightNavigation`,
          trace: targetTrace(TRACE_CODES.samePageSearch, e),
        }
      : {
          bypassNavigationCache: !1,
          kind: `flightNavigation`,
          trace: targetTrace(TRACE_CODES.crossDocumentFlight, e),
        };
}
function classifyVisitedResponseCacheCandidate(e) {
  return e.candidate === `missing`
    ? {
        kind: `miss`,
      }
    : e.mountedSlotsMatch
      ? e.navigationKind === `refresh`
        ? {
            kind: `evict`,
            reason: `refresh`,
          }
        : e.fresh
          ? {
              kind: `reuse`,
            }
          : {
              kind: `evict`,
              reason: `stale`,
            }
      : {
          kind: `evict`,
          reason: `mountedSlotsMismatch`,
        };
}
function eventTrace(code, t, n = {}) {
  return trace(code, {
    eventKind: t.navigationKind,
    targetHref: t.targetHref,
    ...n,
  });
}
function fetchFresh(e, reason) {
  return {
    kind: `fetchFresh`,
    reason: reason,
    trace: eventTrace(TRACE_CODES.fetchFresh, e, {
      freshFetchReason: reason,
    }),
  };
}
function classifyNavigationReuse(e) {
  return e.navigationKind === `refresh`
    ? fetchFresh(e, `refresh`)
    : !e.bypassNavigationCache && e.visitedResponse.status === `available`
      ? {
          kind: `reuseVisitedResponse`,
          trace: eventTrace(TRACE_CODES.visitedResponseReuse, e),
        }
      : !e.bypassNavigationCache && e.prefetch.status === `available`
        ? {
            kind: `consumePrefetch`,
            trace: eventTrace(TRACE_CODES.prefetchResponseReuse, e),
          }
        : e.navigationKind === `navigate`
          ? e.optimisticRouteShell.status === `available`
            ? {
                kind: `attemptOptimisticRouteShell`,
                trace: eventTrace(TRACE_CODES.optimisticRouteShell, e),
              }
            : fetchFresh(e, e.bypassNavigationCache ? `cacheBypassed` : e.optimisticRouteShell.reason)
          : e.bypassNavigationCache
            ? fetchFresh(e, `cacheBypassed`)
            : fetchFresh(e, `cacheMiss`);
}
function classifyNavigationPrefetchProbe(e) {
  return e.visitedResponse.status === `available`
    ? {
        kind: `skip`,
        reason: `visitedResponseAvailable`,
      }
    : e.navigationKind === `refresh`
      ? {
          kind: `skip`,
          reason: `refresh`,
        }
      : e.bypassNavigationCache
        ? {
            kind: `skip`,
            reason: `cacheBypassed`,
          }
        : {
            kind: `probe`,
          };
}
function topologyOf(e) {
  return {
    layoutIds: e.layoutIds,
    rootBoundaryId: e.rootBoundaryId,
    rootLayoutTreePath: e.rootBoundaryId,
    slotBindings: e.slotBindings,
  };
}
function baseRouteId(routeId) {
  let t = routeId.indexOf(ROUTE_SEPARATOR);
  return t === -1 ? routeId : routeId.slice(0, t);
}
function routePath(routeId) {
  let t = baseRouteId(routeId);
  return t.startsWith(`route:/`) ? t.slice(6) : null;
}
function pathnameOf(sourceMatchedUrl) {
  try {
    return new URL(sourceMatchedUrl, `https://vinext.local`).pathname;
  } catch {
    let [t = ``] = sourceMatchedUrl.split(`#`),
      [n = ``] = t.split(`?`);
    return n === `` ? `/` : n;
  }
}
function urlSegments(sourceMatchedUrl) {
  return pathSegments(pathnameOf(sourceMatchedUrl));
}
function findRoute(routeManifest, matchedUrl) {
  let list = urlSegments(matchedUrl);
  for (let item of routeManifest.segmentGraph.routes.values()) if (matchPattern(list, item.patternParts) !== null) return item;
  return null;
}
function matchesRoute(get, matchedUrl) {
  return matchPattern(urlSegments(matchedUrl), get.patternParts) !== null;
}
function routeTopology(e) {
  let t = baseRouteId(e.routeId),
    get = e.routeManifest.segmentGraph.routes.get(t);
  if (get && matchesRoute(get, e.matchedUrl)) return get;
  let matchedUrl = get === void 0 ? routePath(e.routeId) : null;
  if (matchedUrl !== null) {
    let route = findRoute(e.routeManifest, matchedUrl);
    if (route !== null) return route;
  }
  return findRoute(e.routeManifest, e.matchedUrl);
}
function snapshotTopology(routeManifest, snapshot) {
  return snapshot.interception === null
    ? routeTopology({
        matchedUrl: snapshot.matchedUrl,
        routeId: snapshot.routeId,
        routeManifest: routeManifest,
      })
    : routeTopology({
        matchedUrl: snapshot.interception.sourceMatchedUrl,
        routeId: snapshot.interception.sourceRouteId,
        routeManifest: routeManifest,
      });
}
function slotTopology(routeManifest, t) {
  let n = [];
  for (let slotId of t.slotIds) {
    let i = routeManifest.segmentGraph.slotBindings.get(`${t.id}::${slotId}`);
    i &&
      n.push({
        ownerLayoutId: i.ownerLayoutId,
        slotId: i.slotId,
        state: i.state,
      });
  }
  return n.sort((a, b) => compareSlotIds(a.slotId, b.slotId));
}
function rootBoundary(routeManifest, t) {
  return t.rootBoundaryId === null ? null : (routeManifest.segmentGraph.rootBoundaries.get(t.rootBoundaryId)?.treePath ?? null);
}
function currentTopology(e) {
  let t = e.routeManifest === null ? null : snapshotTopology(e.routeManifest, e.snapshot);
  if (t === null || e.routeManifest === null)
    return {
      kind: `unknown`,
    };
  let n = e.slotBindingSource === `manifestTarget` && e.snapshot.interception === null;
  return {
    kind: `known`,
    topology: {
      layoutIds: t.layoutIds,
      rootBoundaryId: t.rootBoundaryId,
      rootLayoutTreePath: rootBoundary(e.routeManifest, t),
      slotBindings: n ? slotTopology(e.routeManifest, t) : e.snapshot.slotBindings,
    },
  };
}
function interceptionTopology(routeManifest, interception) {
  let list = urlSegments(interception.sourceMatchedUrl),
    r = urlSegments(interception.targetMatchedUrl),
    i = routeTopology({
      matchedUrl: interception.targetMatchedUrl,
      routeId: interception.targetRouteId,
      routeManifest: routeManifest,
    }),
    a = routeManifest.segmentGraph.interceptionsBySlotId.get(interception.slotId) ?? [];
  for (let item of a) {
    if (!patternScore(list, item.sourcePatternParts)) continue;
    let t = matchPattern(r, item.targetPatternParts),
      a = t === null && matchesExactly(r, item.targetPatternParts);
    if (!(t === null && !a) && !(!a && item.targetRouteId !== null && i?.id !== item.targetRouteId)) return item;
  }
  return null;
}
function withRootLayout(e) {
  return e.state.traceFields
    ? {
        ...e.state.traceFields,
        currentRootLayoutTreePath: e.currentRootLayoutTreePath,
        nextRootLayoutTreePath: e.nextRootLayoutTreePath,
      }
    : tokenFields({
        currentRootLayoutTreePath: e.currentRootLayoutTreePath,
        currentVisibleCommitVersion: e.state.visibleCommitVersion,
        nextRootLayoutTreePath: e.nextRootLayoutTreePath,
        startedVisibleCommitVersion: e.event.token.baseVisibleCommitVersion,
      });
}
function rootBoundaryRelation(rootBoundaryId, t) {
  return rootBoundaryId === null || t === null ? `rootBoundaryUnknown` : rootBoundaryId === t ? `currentRootBoundary` : `rootBoundaryChanged`;
}
function sameTopology(e, t) {
  return compareTopology(topologyOf(e), topologyOf(t));
}
function compareTopology(currentTopology, targetTopology) {
  if (rootBoundaryRelation(currentTopology.rootBoundaryId, targetTopology.rootBoundaryId) !== `currentRootBoundary`) return [];
  let n = [],
    r = Math.min(currentTopology.layoutIds.length, targetTopology.layoutIds.length);
  for (let i = 0; i < r; i++) {
    let r = currentTopology.layoutIds[i];
    if (r !== targetTopology.layoutIds[i]) break;
    n.push(r);
  }
  return n;
}
function resolveMountedParallelSlotPersistence(e, t) {
  return orderedSlots(e, sameTopology(e, t));
}
function orderedSlots(e, t) {
  if (t.length === 0) return [];
  let set = new Set(t),
    r = [],
    i = new Set();
  for (let mountedParallelSlot of e.mountedParallelSlots)
    mountedParallelSlot.ownerLayoutId !== null && set.has(mountedParallelSlot.ownerLayoutId) && (i.has(mountedParallelSlot.slotId) || (r.push(mountedParallelSlot.slotId), i.add(mountedParallelSlot.slotId)));
  return r;
}
function resolveCurrentRootBoundaryElementPersistence(e, t) {
  let n = sameTopology(e, t);
  return [...n, ...orderedSlots(e, n)];
}
function topologyChange(e) {
  return compareTopology(e.currentTopology, e.targetTopology);
}
function slotsToReset(e) {
  if (e.lane === `traverse`) return [];
  let preservedLayoutIds = compareTopology(e.currentTopology, e.targetTopology);
  return preservedLayoutIds.length === 0
    ? []
    : preservedLayouts({
        currentSlotBindings: e.currentTopology.slotBindings,
        preservedLayoutIds: preservedLayoutIds,
        targetSlotBindings: e.targetTopology.slotBindings,
      });
}
function preservedLayouts(e) {
  let set = new Set(e.preservedLayoutIds),
    setValue = new Set();
  for (let currentSlotBinding of e.currentSlotBindings) currentSlotBinding.state !== `unmatched` && setValue.add(currentSlotBinding.slotId);
  let r = [],
    i = new Set();
  for (let a of e.targetSlotBindings)
    a.ownerLayoutId !== null &&
      set.has(a.ownerLayoutId) &&
      a.state !== `active` &&
      setValue.has(a.slotId) &&
      (i.has(a.slotId) || (r.push(a.slotId), i.add(a.slotId)));
  return r.sort(compareSlotIds);
}
function interceptionSource(currentSnapshot) {
  return currentSnapshot.interception
    ? {
        matchedUrl: currentSnapshot.interception.sourceMatchedUrl,
        routeId: currentSnapshot.interception.sourceRouteId,
      }
    : {
        matchedUrl: routePath(currentSnapshot.routeId) ?? currentSnapshot.matchedUrl,
        routeId: currentSnapshot.routeId,
      };
}
function rejectInterception(e) {
  return {
    kind: `hardNavigate`,
    reason: `interceptionProofRejected`,
    token: e.event.token,
    trace: trace(e.reasonCode, e.traceFields),
    url: e.event.result.href,
  };
}
function acceptCacheDecision(cacheEntryReuseProof) {
  return cacheEntryReuseProof === void 0
    ? {
        kind: `accepted`,
        decision: null,
      }
    : cacheEntryReuseProof.decision === null
      ? {
          kind: `rejected`,
          decision: null,
        }
      : cacheEntryReuseProof.decision.canReuse
        ? {
            kind: `accepted`,
            decision: cacheEntryReuseProof.decision,
          }
        : {
            kind: `rejected`,
            decision: cacheEntryReuseProof.decision,
          };
}
function withCacheProof(traceFields, decision) {
  return decision === null
    ? {
        ...traceFields,
        cacheProofCode: CACHE_PROOF_MISSING,
      }
    : {
        ...traceFields,
        cacheProofCode: decision.code,
        cacheProofMode: decision.mode,
        cacheProofScope: decision.scope,
      };
}
function rejectCacheProof(e) {
  return {
    kind: `hardNavigate`,
    reason: `cacheProofRejected`,
    token: e.event.token,
    trace: trace(TRACE_CODES.cacheProofRejected, withCacheProof(e.traceFields, e.rejection.decision)),
    url: e.event.result.href,
  };
}
function rejectReuseToken(e) {
  return {
    kind: `hardNavigate`,
    reason: `cacheReuseTokenRejected`,
    token: e.event.token,
    trace: trace(TRACE_CODES.cacheReuseTokenRejected, {
      ...e.traceFields,
      cacheReuseTokenReason: e.reason,
    }),
    url: e.event.result.href,
  };
}
function withProofCode(i, decision) {
  return decision === null
    ? i
    : {
        ...i,
        cacheProofCode: decision.code,
        cacheProofReuseClass: decision.reuseClass,
      };
}
function reuseDecisionFields(decision) {
  return decision === null
    ? {}
    : {
        cacheEntryReuseDecision: decision,
      };
}
function checkInterception(e) {
  let interception = e.targetSnapshot.interception;
  if (!interception)
    return {
      kind: `rejected`,
      reasonCode: TRACE_CODES.interceptedRejectedMissingProof,
    };
  if (interception.targetMatchedUrl !== e.targetSnapshot.matchedUrl)
    return {
      kind: `rejected`,
      reasonCode: TRACE_CODES.interceptedRejectedTargetMismatch,
    };
  let n = interceptionSource(e.currentSnapshot);
  if (!e.restoredHistorySnapshot && (interception.sourceMatchedUrl !== n.matchedUrl || interception.sourceRouteId !== n.routeId))
    return {
      kind: `rejected`,
      reasonCode: TRACE_CODES.interceptedRejectedUnknownSource,
    };
  let r = e.routeManifest === null ? null : interceptionTopology(e.routeManifest, interception);
  if (e.routeManifest !== null && r === null)
    return {
      kind: `rejected`,
      reasonCode: TRACE_CODES.interceptedRejectedUndeclaredTopology,
    };
  let i = compareTopology(e.currentTopology, e.targetTopology);
  if (i.length === 0)
    return {
      kind: `rejected`,
      reasonCode: TRACE_CODES.interceptedRejectedIncompatibleRoot,
    };
  let a = new Set(i),
    o = e.targetTopology.slotBindings.find((slotBinding) => slotBinding.slotId === interception.slotId);
  return !o || o.state !== `active` || o.ownerLayoutId === null || !a.has(o.ownerLayoutId)
    ? {
        kind: `rejected`,
        reasonCode: TRACE_CODES.interceptedRejectedMissingSlotProof,
      }
    : r !== null && o.ownerLayoutId !== r.ownerLayoutId
      ? {
          kind: `rejected`,
          reasonCode: TRACE_CODES.interceptedRejectedUndeclaredTopology,
        }
      : {
          kind: `approved`,
          preserveElementIds: i,
          preservePreviousSlotIds: preservedLayouts({
            currentSlotBindings: e.currentTopology.slotBindings,
            preservedLayoutIds: i,
            targetSlotBindings: e.targetTopology.slotBindings,
          }).filter((item) => item !== interception.slotId),
        };
}
function planCommit(e) {
  let targetSnapshot = e.event.result.targetSnapshot,
    topology = currentTopology({
      routeManifest: e.routeManifest,
      slotBindingSource: `snapshot`,
      snapshot: e.state.visibleSnapshot,
    }),
    r = currentTopology({
      routeManifest: e.routeManifest,
      slotBindingSource: `manifestTarget`,
      snapshot: targetSnapshot,
    }),
    i = withRootLayout({
      currentRootLayoutTreePath: topology.kind === `known` ? topology.topology.rootLayoutTreePath : null,
      event: e.event,
      nextRootLayoutTreePath: r.kind === `known` ? r.topology.rootLayoutTreePath : null,
      state: e.state,
    });
  if (e.event.token.lane === `prefetch`)
    return {
      kind: `noCommit`,
      reason: `prefetchOnly`,
      token: e.event.token,
      trace: trace(TRACE_CODES.prefetchOnly, i),
    };
  let a = acceptCacheDecision(e.event.result.cacheEntryReuseProof);
  if (a.kind === `rejected`)
    return rejectCacheProof({
      event: e.event,
      rejection: a,
      traceFields: i,
    });
  let decision = a.decision;
  if (decision !== null) {
    let t = checkOwnToken(e.event.token, {
      graphVersion: e.routeManifest?.graphVersion ?? null,
      installedCacheVariantFingerprint: null,
    });
    if (!t.authorized)
      return rejectReuseToken({
        event: e.event,
        reason: t.reason,
        traceFields: i,
      });
  }
  let traceFields = withProofCode(i, decision),
    c = reuseDecisionFields(decision);
  if (targetSnapshot.interception !== null) {
    if (topology.kind === `unknown` || r.kind === `unknown`)
      return rejectInterception({
        event: e.event,
        reasonCode: TRACE_CODES.interceptedRejectedUndeclaredTopology,
        traceFields: traceFields,
      });
    let i = checkInterception({
      currentSnapshot: e.state.visibleSnapshot,
      currentTopology: topology.topology,
      restoredHistorySnapshot: e.event.result.restoredHistorySnapshot === !0,
      routeManifest: e.routeManifest,
      targetSnapshot,
      targetTopology: r.topology,
    });
    return i.kind === `rejected`
      ? rejectInterception({
          event: e.event,
          reasonCode: i.reasonCode,
          traceFields: traceFields,
        })
      : {
          kind: `proposeCommit`,
          proposal: {
            ...c,
            preserveAbsentSlots: !1,
            preserveElementIds: i.preserveElementIds,
            preservePreviousSlotIds: i.preservePreviousSlotIds,
            reason: `interceptedCurrentRootBoundary`,
            targetSnapshot,
          },
          token: e.event.token,
          trace: trace(TRACE_CODES.interceptedCommitCurrent, traceFields),
        };
  }
  let l =
    topology.kind === `unknown` || r.kind === `unknown`
      ? `rootBoundaryUnknown`
      : rootBoundaryRelation(topology.topology.rootBoundaryId, r.topology.rootBoundaryId);
  if (l === `rootBoundaryChanged`)
    return {
      kind: `hardNavigate`,
      reason: `rootBoundaryChanged`,
      token: e.event.token,
      trace: trace(TRACE_CODES.rootBoundaryChanged, traceFields),
      url: e.event.result.href,
    };
  if (l === `rootBoundaryUnknown`)
    return {
      kind: `proposeCommit`,
      proposal: {
        ...c,
        preserveAbsentSlots: !1,
        preserveElementIds: [],
        preservePreviousSlotIds: [],
        reason: `unprovenTopologyFallback`,
        targetSnapshot,
      },
      token: e.event.token,
      trace: trace(TRACE_CODES.rootBoundaryUnknown, traceFields),
    };
  if (topology.kind !== `known` || r.kind !== `known`)
    throw Error(`[vinext] Current-root navigation planning requires manifest topology`);
  return {
    kind: `proposeCommit`,
    proposal: {
      ...c,
      preserveAbsentSlots: !1,
      preserveElementIds: topologyChange({
        currentTopology: topology.topology,
        lane: e.event.token.lane,
        targetTopology: r.topology,
      }),
      preservePreviousSlotIds: slotsToReset({
        currentTopology: topology.topology,
        lane: e.event.token.lane,
        targetTopology: r.topology,
      }),
      reason: `currentRootBoundary`,
      targetSnapshot,
    },
    token: e.event.token,
    trace: trace(TRACE_CODES.commitCurrent, traceFields),
  };
}
function plan(e) {
  switch (e.event.kind) {
    case `navigate`:
      return workFields({
        eventKind: e.event.kind,
        state: e.state,
        work: {
          href: e.event.href,
          kind: `flight`,
          mode: e.event.mode,
        },
      });
    case `refresh`:
      return workFields({
        eventKind: e.event.kind,
        state: e.state,
        work: {
          href: e.state.visibleSnapshot.displayUrl,
          kind: `flight`,
          mode: `refresh`,
        },
      });
    case `traverse`:
      return workFields({
        eventKind: e.event.kind,
        state: e.state,
        work: {
          direction: e.event.direction,
          historyState: e.event.historyState,
          kind: `traverseFlight`,
        },
      });
    case `prefetch`:
      return workFields({
        eventKind: e.event.kind,
        state: e.state,
        work: {
          href: e.event.href,
          kind: `prefetch`,
        },
      });
    case `flightResponseArrived`:
      return planCommit({
        event: e.event,
        routeManifest: e.routeManifest,
        state: e.state,
      });
    default: {
      let event = e.event;
      throw Error(`[vinext] Unknown navigation event: ` + String(event));
    }
  }
}
function classifyServerActionResult(e) {
  if (
    e.clientCompatibilityId === null ||
    !e.isRscContentType ||
    compatibilityCheck({
      clientCompatibilityId: e.clientCompatibilityId,
      currentHref: e.currentHref,
      origin: e.origin,
      responseCompatibilityId: e.compatibilityIdHeader,
      responseUrl: e.responseUrl,
    }).kind === `compatible`
  )
    return {
      kind: `proceed`,
      trace: trace(TRACE_CODES.proceedToCommit, {}),
    };
  if (e.actionRedirectHref !== null)
    return {
      kind: `hardNavigate`,
      url: e.actionRedirectHref,
      historyMode: e.actionRedirectType === `push` ? `assign` : `replace`,
      clearClientNavigationCaches: !0,
      reason: `serverActionRedirectCompatibilityMismatch`,
      trace: trace(TRACE_CODES.serverActionRedirectCompatibilityMismatch, {
        targetHref: e.actionRedirectHref,
      }),
    };
  let currentHref = e.currentHref;
  return {
    kind: `hardNavigate`,
    url: currentHref,
    clearClientNavigationCaches: !1,
    reason: `serverActionRscCompatibilityMismatch`,
    trace: trace(TRACE_CODES.serverActionRscCompatibilityMismatch, {
      targetHref: currentHref,
    }),
  };
}
function classifyRscNavigationError(e) {
  return {
    kind: `hardNavigate`,
    url: e.currentHref,
    reason: `rscNavigationError`,
    trace: trace(TRACE_CODES.rscNavigationError, {
      targetHref: e.currentHref,
    }),
  };
}
var navigationPlanner = {
  classifyEarlyNavigationIntent,
  classifyNavigationPrefetchProbe,
  classifyNavigationReuse,
  classifyRscFetchResult,
  classifyRscNavigationError,
  classifyRootBoundaryTransition: rootBoundaryRelation,
  classifyServerActionResult,
  classifyVisitedResponseCacheCandidate,
  plan,
  resolveCurrentRootBoundaryElementPersistence,
  resolveMountedParallelSlotPersistence,
  resolveSameLayoutAncestorPersistence: sameTopology,
};
function isAbsoluteUrl(href) {
  return /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith(`//`);
}
function routeNode() {
  return {
    staticChildren: new Map(),
    dynamicChild: null,
    catchAllChild: null,
    optionalCatchAllChild: null,
    route: null,
  };
}
function routeTrie(e) {
  let t = routeNode();
  for (let route of e) {
    let patternParts = route.patternParts;
    if (patternParts.length === 0) {
      t.route === null && (t.route = route);
      continue;
    }
    let r = t;
    for (let k = 0; k < patternParts.length; k++) {
      let i = patternParts[k];
      if (i.endsWith(`+`) && i.startsWith(`:`)) {
        if (k !== patternParts.length - 1) break;
        let a = i.slice(1, -1);
        r.catchAllChild === null &&
          (r.catchAllChild = {
            paramName: a,
            route: route,
          });
        break;
      }
      if (i.endsWith(`*`) && i.startsWith(`:`)) {
        if (k !== patternParts.length - 1) break;
        let a = i.slice(1, -1);
        r.optionalCatchAllChild === null &&
          (r.optionalCatchAllChild = {
            paramName: a,
            route: route,
          });
        break;
      }
      if (i.startsWith(`:`)) {
        let a = i.slice(1);
        (r.dynamicChild === null &&
          (r.dynamicChild = {
            paramName: a,
            node: routeNode(),
          }),
          (r = r.dynamicChild.node),
          k === patternParts.length - 1 && r.route === null && (r.route = route));
        continue;
      }
      let a = r.staticChildren.get(i);
      (a || ((a = routeNode()), r.staticChildren.set(i, a)), (r = a), k === patternParts.length - 1 && r.route === null && (r.route = route));
    }
  }
  return t;
}
function matchRoute(e, a) {
  let n = walkTrie(e, a);
  return (n && decodeParams(n.params), n);
}
function walkTrie(e, a) {
  return walkSegments(e, a, 0, []);
}
function walkSegments(e, list, n, r) {
  if (n === list.length)
    return e.route === null
      ? e.optionalCatchAllChild === null
        ? null
        : {
            route: e.optionalCatchAllChild.route,
            params: objectFrom(r),
          }
      : {
          route: e.route,
          params: objectFrom(r),
        };
  let i = list[n],
    a = e.staticChildren.get(i);
  if (a) {
    let e = walkSegments(a, list, n + 1, r);
    if (e !== null) return e;
  }
  if (e.dynamicChild !== null) {
    r.push([e.dynamicChild.paramName, i]);
    let a = walkSegments(e.dynamicChild.node, list, n + 1, r);
    if (a !== null) return a;
    r.pop();
  }
  if (e.catchAllChild !== null) {
    let i = list.slice(n),
      a = objectFrom(r);
    return (
      (a[e.catchAllChild.paramName] = i),
      {
        route: e.catchAllChild.route,
        params: a,
      }
    );
  }
  if (e.optionalCatchAllChild !== null) {
    let i = objectFrom(r);
    return (
      (i[e.optionalCatchAllChild.paramName] = list.slice(n)),
      {
        route: e.optionalCatchAllChild.route,
        params: i,
      }
    );
  }
  return null;
}
function trieCache() {
  return new WeakMap();
}
function trieFor(e, t) {
  let get = e.get(t);
  return (get || ((get = routeTrie(t)), e.set(t, get)), get);
}
function matchHref(e, t, n) {
  let r = e.split(`?`)[0],
    i = r === `/` ? `/` : r.replace(/\/$/, ``);
  i = normalizePath(i);
  let a = i.split(`/`).filter(Boolean);
  return matchRoute(trieFor(n, t), a);
}
var SCHEME_RE = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
function hasScheme(a) {
  let t = a.charCodeAt(0);
  return ((t >= 65 && t <= 90) || (t >= 97 && t <= 122)) && SCHEME_RE.test(a);
}
function isExternalUrl(a) {
  return hasScheme(a) || a.startsWith(`//`);
}
function windowOrigin() {
  let { origin, href } = window.location;
  if (origin) return origin;
  try {
    return new URL(href).origin;
  } catch {
    return null;
  }
}
function sameOriginPath(href) {
  let t = windowOrigin();
  if (!t) return null;
  try {
    let n = href.startsWith(`//`) ? new URL(href, t) : new URL(href);
    if (n.origin === t) return n.pathname + n.search + n.hash;
  } catch {}
  return null;
}
function localHref(href, t) {
  let n = sameOriginPath(href);
  if (n == null || !t) return n;
  try {
    let url = new URL(n, `http://vinext.local`);
    return hasBasePath(url.pathname, t) ? stripBasePath(url.pathname, t) + url.search + url.hash : null;
  } catch {
    return n;
  }
}
function withBasePath(a, t) {
  return !t || !a.startsWith(`/`) || isExternalUrl(a) ? a : t + a;
}
function resolveHref(a, href, n = ``) {
  let r = href ?? window.location.href;
  if (!r || a.startsWith(`/`) || isExternalUrl(a)) return a;
  try {
    let url = new URL(a, r);
    return (n && url.pathname === n ? `` : n ? stripBasePath(url.pathname, n) : url.pathname) + url.search + url.hash;
  } catch {
    return a;
  }
}
function resolveHrefWithBase(a, href, n = ``) {
  let r = resolveHref(a, href, n);
  return n ? (r === `` ? n : r.startsWith(`?`) || r.startsWith(`#`) ? n + r : withBasePath(r, n)) : withBasePath(r, n);
}
function relativeHref(e, href, n = ``) {
  try {
    let url = new URL(href),
      i = new URL(e, href);
    return stripBasePath(url.pathname, n) === stripBasePath(i.pathname, n) && url.search === i.search && i.hash !== ``;
  } catch {
    return !1;
  }
}
var BOT_UA_PATTERN = String.raw`(?:^|[^\w-])[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|meta-externalagent|meta-externalfetcher|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight`,
  GOOGLEBOT_RE = /Googlebot(?!-)|Googlebot$/i,
  BOT_RE_CACHE = new Map();
function botRegExp(e) {
  let t = e || BOT_UA_PATTERN,
    get = BOT_RE_CACHE.get(t);
  if (get) return get;
  let regExp = new RegExp(t, `i`);
  return (BOT_RE_CACHE.set(t, regExp), regExp);
}
function isBot(e, t) {
  return e ? (GOOGLEBOT_RE.test(e) ? !0 : botRegExp(t).test(e)) : !1;
}
var ReadonlySearchParamsError = class extends Error {
    constructor() {
      super(
        "Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams",
      );
    }
  },
  ReadonlyURLSearchParams = class extends URLSearchParams {
    append() {
      throw new ReadonlySearchParamsError();
    }
    delete() {
      throw new ReadonlySearchParamsError();
    }
    set() {
      throw new ReadonlySearchParamsError();
    }
    sort() {
      throw new ReadonlySearchParamsError();
    }
  },
  prefetchFetchModule = __export({
    cancelAppPrefetchFetch: () => cancelAppPrefetchFetch,
    promoteAppPrefetchFetch: () => promoteAppPrefetchFetch,
    releaseAppPrefetchFetchSlot: () => releaseAppPrefetchFetchSlot,
    scheduleAppPrefetchFetch: () => scheduleAppPrefetchFetch,
  }),
  PREFETCH_SLOT_RELEASE_KEY = Symbol.for(`vinext.appPrefetchFetchSlotRelease`),
  MAX_PREFETCH_FETCHES = 4,
  PREFETCH_QUEUE = [],
  PREFETCH_CANCELLERS = new WeakMap(),
  _activePrefetches = 0,
  _prefetchDrainQueued = !1;
function drainPrefetchQueue() {
  for (_prefetchDrainQueued = !1; _activePrefetches < MAX_PREFETCH_FETCHES; ) {
    let e = PREFETCH_QUEUE.shift();
    if (!e) return;
    ((_activePrefetches += 1), e());
  }
}
function schedulePrefetchDrain() {
  _prefetchDrainQueued || ((_prefetchDrainQueued = !0), queueMicrotask(drainPrefetchQueue));
}
function releaseAppPrefetchFetchSlot(result) {
  let t = result[PREFETCH_SLOT_RELEASE_KEY];
  t !== void 0 && ((result[PREFETCH_SLOT_RELEASE_KEY] = void 0), t());
}
function scheduleAppPrefetchFetch(e, t) {
  let abortController = new AbortController();
  if (t === `high`) {
    let t = e(abortController.signal);
    return (
      PREFETCH_CANCELLERS.set(t, {
        cancel: () => abortController.abort(),
      }),
      t.then(
        (result) => {
          result[PREFETCH_SLOT_RELEASE_KEY] = () => PREFETCH_CANCELLERS.delete(t);
        },
        () => PREFETCH_CANCELLERS.delete(t),
      ),
      t
    );
  }
  let runner,
    i,
    a = !1,
    promise = new Promise((resolve, reject) => {
      ((i = reject),
        (runner = () => {
          a = !0;
          let r = !1,
            i = () => {
              r || ((r = !0), PREFETCH_CANCELLERS.delete(promise), --_activePrefetches, drainPrefetchQueue());
            };
          try {
            e(abortController.signal).then(
              (result) => {
                ((result[PREFETCH_SLOT_RELEASE_KEY] = i), resolve(result));
              },
              (result) => {
                (PREFETCH_CANCELLERS.delete(promise), i(), reject(result));
              },
            );
          } catch (error) {
            (PREFETCH_CANCELLERS.delete(promise), i(), reject(error));
          }
        }));
    });
  return (
    PREFETCH_QUEUE.push(runner),
    PREFETCH_CANCELLERS.set(promise, {
      runner: runner,
      cancel: () => {
        if (a) {
          abortController.abort();
          return;
        }
        let e = PREFETCH_QUEUE.indexOf(runner);
        e !== -1 && (PREFETCH_QUEUE.splice(e, 1), PREFETCH_CANCELLERS.delete(promise), abortController.abort(), i(abortController.signal.reason));
      },
    }),
    schedulePrefetchDrain(),
    promise
  );
}
function cancelAppPrefetchFetch(fetchPromise) {
  fetchPromise !== void 0 && PREFETCH_CANCELLERS.get(fetchPromise)?.cancel();
}
function promoteAppPrefetchFetch(fetchPromise) {
  if (fetchPromise === void 0) return;
  let t = PREFETCH_CANCELLERS.get(fetchPromise)?.runner;
  if (t === void 0) return;
  let n = PREFETCH_QUEUE.indexOf(t);
  n !== -1 && (PREFETCH_QUEUE.splice(n, 1), (_activePrefetches += 1), t());
}
var MODULE_PRELOAD = `modulepreload`,
  assetUrl = function (item) {
    return `/` + item;
  },
  _preloaded = {},
  preloadModules = function (e, t, n) {
    let resolve = Promise.resolve();
    if (t && t.length > 0) {
      let elementsByTagName = document.getElementsByTagName(`link`),
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((item) =>
            Promise.resolve(item).then(
              (result) => ({
                status: `fulfilled`,
                value: result,
              }),
              (result) => ({
                status: `rejected`,
                reason: result,
              }),
            ),
          ),
        );
      }
      resolve = o(
        t.map((item) => {
          if (((item = assetUrl(item, n)), item in _preloaded)) return;
          _preloaded[item] = !0;
          let r = item.endsWith(`.css`),
            i = r ? `[rel="stylesheet"]` : ``;
          if (n)
            for (let n = elementsByTagName.length - 1; n >= 0; n--) {
              let i = elementsByTagName[n];
              if (i.href === item && (!r || i.rel === `stylesheet`)) return;
            }
          else if (document.querySelector(`link[href="${item}"]${i}`)) return;
          let element = document.createElement(`link`);
          if (
            ((element.rel = r ? `stylesheet` : MODULE_PRELOAD),
            r || (element.as = `script`),
            (element.crossOrigin = ``),
            (element.href = item),
            a && element.setAttribute(`nonce`, a),
            document.head.appendChild(element),
            r)
          )
            return new Promise((resolve, reject) => {
              (element.addEventListener(`load`, resolve),
                element.addEventListener(`error`, () => reject(Error(`Unable to preload CSS for ${item}`))));
            });
        }),
      );
    }
    function i(reason) {
      let eventValue = new Event(`vite:preloadError`, {
        cancelable: !0,
      });
      if (((eventValue.payload = reason), window.dispatchEvent(eventValue), !eventValue.defaultPrevented)) throw reason;
    }
    return resolve.then((result) => {
      for (let item of result || []) item.status === `rejected` && i(item.reason);
      return e().catch(i);
    });
  };
function pagesRouteKind(a) {
  return null;
}
var PAGES_NAVIGATION_NOTIFY_KEY = Symbol.for(`vinext.navigation.pagesNavigationNotify`),
  PREFETCH_CACHE_TRIM_BYTES = 50 * 1024 * 1024 * 0.9;
function secondsSetting(e, t) {
  if (e === void 0 || e === ``) return t;
  let number = Number(e);
  return !Number.isFinite(number) || number < 0 ? t : number * 1e3;
}
var DYNAMIC_STALE_MS = secondsSetting(`0`, 3e4),
  STATIC_STALE_MS = secondsSetting(`300`, 3e4),
  PENDING_STALE_SECONDS = 30,
  PENDING_STALE_MS = PENDING_STALE_SECONDS * 1e3;
function parseLocalUrl(destination) {
  let url;
  try {
    url = new URL(destination, window.location.href);
  } catch {
    return null;
  }
  return matchCurrentRoute({
    basePath: ``,
    currentPathname: window.location.pathname,
    routeManifest: navigationRuntime()?.bootstrap.routeManifest ?? null,
    targetPathname: url.pathname,
  });
}
function currentPathSearch() {
  return window.location.pathname + window.location.search;
}
function prefetchRouterState(e) {
  let prefetchRouterState = navigationRuntime()?.functions.getPrefetchRouterState?.() ?? null;
  return rscHeaders({
    ...e,
    nextUrl: currentPathSearch(),
    includePrefetchHeader: e.prefetchKind !== `full`,
    prefetchRouterState: prefetchRouterState,
  });
}
function prefetchCache() {
  return (
    window.__VINEXT_RSC_PREFETCH_CACHE__ || (window.__VINEXT_RSC_PREFETCH_CACHE__ = new Map()),
    window.__VINEXT_RSC_PREFETCH_CACHE__
  );
}
function prefetchedUrls() {
  return (
    window.__VINEXT_RSC_PREFETCHED_URLS__ || (window.__VINEXT_RSC_PREFETCHED_URLS__ = new Set()),
    window.__VINEXT_RSC_PREFETCHED_URLS__
  );
}
function isSafeInteger(dynamicStaleTimeSeconds) {
  return typeof dynamicStaleTimeSeconds == `number` && Number.isFinite(dynamicStaleTimeSeconds) && Number.isInteger(dynamicStaleTimeSeconds) && dynamicStaleTimeSeconds >= 0;
}
function isTimestamp(expiresAt) {
  return typeof expiresAt == `number` && Number.isFinite(expiresAt) && expiresAt >= 0;
}
function parseSeconds(e) {
  if (e === null || e === ``) return;
  let number = Number(e);
  return isSafeInteger(number) ? number : void 0;
}
function serverStaleSeconds(serverStaleTime) {
  if (serverStaleTime !== void 0) return serverStaleTime.kind === `pending` ? PENDING_STALE_SECONDS : Math.max(serverStaleTime.seconds, PENDING_STALE_SECONDS);
}
function staleSeconds(snapshot) {
  let dynamicStaleTimeSeconds = snapshot.dynamicStaleTimeSeconds,
    n = serverStaleSeconds(snapshot.serverStaleTime);
  return isSafeInteger(dynamicStaleTimeSeconds) ? (n === void 0 ? dynamicStaleTimeSeconds : Math.min(dynamicStaleTimeSeconds, n)) : n;
}
function staleMs(snapshot, sTATIC_STALE_MS) {
  let n = staleSeconds(snapshot);
  return n === void 0 ? sTATIC_STALE_MS : n * 1e3;
}
function expiresAt(timestamp, snapshot, sTATIC_STALE_MS) {
  return isTimestamp(snapshot.expiresAt) ? snapshot.expiresAt : timestamp + staleMs(snapshot, sTATIC_STALE_MS);
}
function expiresAtFor(timestamp, snapshot, n, r) {
  if (isTimestamp(snapshot.expiresAt)) return snapshot.expiresAt;
  let i = serverStaleSeconds(snapshot.serverStaleTime);
  if (i !== void 0) return timestamp + i * 1e3;
  let a = isSafeInteger(snapshot.dynamicStaleTimeSeconds) ? snapshot.dynamicStaleTimeSeconds : void 0;
  return a === void 0 ? timestamp + Math.max(n, PENDING_STALE_MS) : r ? timestamp + a * 1e3 : timestamp + Math.max(a * 1e3, PENDING_STALE_MS);
}
function entryExpiry(entry) {
  return entry.expiresAt === void 0 ? (entry.snapshot ? expiresAt(entry.timestamp, entry.snapshot, STATIC_STALE_MS) : entry.timestamp + STATIC_STALE_MS) : entry.expiresAt;
}
function entryMountedSlots(entry) {
  return entry.mountedSlotsHeader === void 0 ? (entry.snapshot?.mountedSlotsHeader ?? null) : entry.mountedSlotsHeader;
}
function cacheUrl(rscUrl) {
  try {
    let url = new URL(rscUrl, `http://vinext.local`);
    return (stripRscQuery(url), `${url.pathname}${url.search}`);
  } catch {
    return null;
  }
}
function splitInterception(rscUrl) {
  let t = rscUrl.indexOf(`\0`);
  return t === -1
    ? {
        interceptionContext: null,
        rscUrl: rscUrl,
      }
    : {
        interceptionContext: rscUrl.slice(t + 1),
        rscUrl: rscUrl.slice(0, t),
      };
}
function sameMountedSlots(entry, mountedSlotsHeader) {
  return entryMountedSlots(entry) === mountedSlotsHeader ? !0 : (entry.snapshot?.mountedSlotsHeader ?? null) === mountedSlotsHeader;
}
function cacheEntriesFor(visibleRscUrl, interceptionContext, mountedSlotsHeader, r = []) {
  let i = prefetchCache(),
    a = [visibleRscUrl, ...r];
  for (let item of a) {
    let cacheKey = AppElements.encodeCacheKey(item, interceptionContext),
      a = i.get(cacheKey);
    if (a && a.cacheForNavigation !== !1 && sameMountedSlots(a, mountedSlotsHeader))
      return {
        cacheKey: cacheKey,
        entry: a,
      };
  }
  let set = new Set(a.map((item) => cacheUrl(item)).filter((item) => item !== null));
  if (set.size === 0) return null;
  for (let [cacheKey, entry] of i) {
    if (entry.cacheForNavigation === !1) continue;
    let i = splitInterception(cacheKey);
    if (i.interceptionContext !== interceptionContext) continue;
    let a = cacheUrl(i.rscUrl);
    if (!(a === null || !set.has(a)) && sameMountedSlots(entry, mountedSlotsHeader))
      return {
        cacheKey: cacheKey,
        entry: entry,
      };
  }
  return null;
}
function freshCacheEntry(visibleRscUrl, interceptionContext = null, a = null, r = {}) {
  let i = cacheEntriesFor(visibleRscUrl, interceptionContext, a, r.additionalRscUrls);
  return i === null
    ? !1
    : i.entry.pending !== void 0 || entryExpiry(i.entry) > Date.now()
      ? (touchEntry(prefetchCache(), i.cacheKey, i.entry), onEntryInvalidate(i.cacheKey, i.entry, r.onInvalidate), !0)
      : (dropEntry(prefetchCache(), prefetchedUrls(), i.cacheKey, i.entry, r.notifyInvalidation ?? !0), !1);
}
function entrySize(item) {
  return item.snapshot?.buffer.byteLength ?? item.size ?? 0;
}
var _sizedCache = null,
  _cacheSize = 0;
function cacheSize(e) {
  if (_sizedCache === e) return _cacheSize;
  let t = 0,
    set = new Set();
  for (let item of e.values()) set.has(item) || (set.add(item), (t += entrySize(item)));
  return ((_sizedCache = e), (_cacheSize = t), t);
}
function adjustCacheSize(e, t) {
  _sizedCache === e && (_cacheSize = Math.max(0, _cacheSize + t));
}
function touchEntry(e, cacheKey, entry) {
  if (e.get(cacheKey) === entry) {
    (e.delete(cacheKey), e.set(cacheKey, entry));
    for (let item of entry.cacheKeys ?? []) item === cacheKey || e.get(item) !== entry || (e.delete(item), e.set(item, entry));
  }
}
function trimPrefetchCache() {
  let e = prefetchCache(),
    t = cacheSize(e);
  if (t <= 52428800) return;
  let now = Date.now(),
    r = prefetchedUrls();
  for (let [item, i] of e) entryExpiry(i) <= now && dropEntry(e, r, item, i, !0);
  if (((t = cacheSize(e)), t <= 52428800)) return;
  let i = 0;
  for (; t > PREFETCH_CACHE_TRIM_BYTES && i < e.size; ) {
    let value = e.keys().next().value;
    if (value !== void 0) {
      let a = e.get(value);
      if (a) {
        let o = entrySize(a);
        if (a.pending !== void 0 && o === 0) {
          (touchEntry(e, value, a), (i += 1));
          continue;
        }
        ((t -= o), dropEntry(e, r, value, a, !0), (i = 0));
      } else (e.delete(value), r.delete(value), (i += 1));
    } else break;
  }
}
var PENDING_NAVIGATIONS = new Set();
function trackNavigation(destination) {
  let t = {
    destination: destination,
    cancelled: !1,
  };
  return (PENDING_NAVIGATIONS.add(t), t);
}
function cancelNavigations(e) {
  for (let pendingNavigation of PENDING_NAVIGATIONS) (e === null || pendingNavigation.destination === e) && (pendingNavigation.cancelled = !0);
}
function navigationDestination(href) {
  let a = href;
  if (isAbsoluteUrl(href)) {
    let n = localHref(href, ``);
    if (n == null) return null;
    a = n;
  }
  let hrefWithBase = resolveHrefWithBase(a, window.location.href, ``);
  try {
    let url = new URL(hrefWithBase, window.location.href);
    return `${url.pathname}${url.search}`;
  } catch {
    return hrefWithBase.split(`#`, 1)[0];
  }
}
function clearInvalidationTimer(e) {
  e.invalidationTimer !== void 0 && (clearTimeout(e.invalidationTimer), (e.invalidationTimer = void 0));
}
function safeCall(onInvalidateCallback) {
  try {
    onInvalidateCallback();
  } catch (error) {
    typeof reportError == `function` ? reportError(error) : console.error(error);
  }
}
function invalidateEntry(e) {
  clearInvalidationTimer(e);
  let onInvalidateCallbacks = e.onInvalidateCallbacks;
  if (((e.onInvalidateCallbacks = void 0), onInvalidateCallbacks !== void 0)) for (let onInvalidateCallback of onInvalidateCallbacks) safeCall(onInvalidateCallback);
}
var PENDING_INVALIDATIONS = new Set();
function runInvalidateCallbacks(entry) {
  let onInvalidateCallbacks = entry.onInvalidateCallbacks;
  if (onInvalidateCallbacks === void 0 || onInvalidateCallbacks.size === 0) return;
  let n = Math.max(0, entryExpiry(entry) - Date.now()),
    pendingInvalidation = {
      callbacks: onInvalidateCallbacks,
      timer: setTimeout(() => flushInvalidation(pendingInvalidation), n),
    };
  PENDING_INVALIDATIONS.add(pendingInvalidation);
}
function flushInvalidation(pendingInvalidation) {
  if (PENDING_INVALIDATIONS.delete(pendingInvalidation)) {
    clearTimeout(pendingInvalidation.timer);
    for (let callback of pendingInvalidation.callbacks) safeCall(callback);
  }
}
function dropEntry(e, t, cacheKey, r, i) {
  let a = r.cacheKeys ?? new Set([cacheKey]),
    o = !1;
  for (let item of a) e.get(item) === r && (e.delete(item), t.delete(item), (o = !0));
  o && (adjustCacheSize(e, -entrySize(r)), (r.cacheKeys = void 0), i ? invalidateEntry(r) : (clearInvalidationTimer(r), (r.onInvalidateCallbacks = void 0)));
}
function invalidatePrefetch(rscUrl, t = null) {
  let n = prefetchCache(),
    r = prefetchedUrls(),
    i = cacheUrl(rscUrl);
  if (i === null) return !1;
  let a = [];
  for (let [item, r] of n) {
    if (r.cacheForNavigation !== !1 || r.prefetchKind !== `navigation`) continue;
    let n = splitInterception(item);
    n.interceptionContext === t && cacheUrl(n.rscUrl) === i && a.push([item, r]);
  }
  for (let [item, t] of a) (cancelAppPrefetchFetch(t.fetchPromise), dropEntry(n, r, item, t, !0));
  return a.length > 0;
}
function dropPrefetch(cacheKey) {
  let t = prefetchCache(),
    get = t.get(cacheKey);
  get && dropEntry(t, prefetchedUrls(), cacheKey, get, !0);
}
function notifySeeded(cacheKey, entry) {
  if (entry.onInvalidateCallbacks === void 0 || entry.onInvalidateCallbacks.size === 0) return;
  clearInvalidationTimer(entry);
  let n = Math.max(0, entryExpiry(entry) - Date.now());
  entry.invalidationTimer = setTimeout(() => {
    dropPrefetch(cacheKey);
  }, n);
}
function addInvalidateCallback(entry, onInvalidate) {
  onInvalidate !== void 0 &&
    (entry.onInvalidateCallbacks === void 0 && (entry.onInvalidateCallbacks = new Set()), entry.onInvalidateCallbacks.add(onInvalidate));
}
function onEntryInvalidate(cacheKey, entry, onInvalidate) {
  onInvalidate !== void 0 && (addInvalidateCallback(entry, onInvalidate), entry.outcome === `cache-seeded` && notifySeeded(cacheKey, entry));
}
function onPrefetchInvalidate(cacheKey, onInvalidate) {
  if (onInvalidate === void 0) return;
  let get = prefetchCache().get(cacheKey);
  get && onEntryInvalidate(cacheKey, get, onInvalidate);
}
function clearPrefetchCache() {
  cancelNavigations(null);
  let e = prefetchCache(),
    t = prefetchedUrls();
  for (let [item, r] of e) dropEntry(e, t, item, r, !0);
  t.clear();
  for (let pendingInvalidation of PENDING_INVALIDATIONS) flushInvalidation(pendingInvalidation);
  navigationRuntime()?.functions.pingVisibleLinks?.();
}
function storePrefetch(visibleRscUrl, snapshot, n = null, mountedSlotsHeader = null, i = DYNAMIC_STALE_MS) {
  let a = AppElements.encodeCacheKey(visibleRscUrl, n),
    o = prefetchCache(),
    get = o.get(a);
  get && dropEntry(o, prefetchedUrls(), a, get, !1);
  let timestamp = Date.now(),
    entry = {
      cacheForNavigation: !0,
      cacheKeys: new Set([a]),
      expiresAt: expiresAt(timestamp, snapshot, i),
      mountedSlotsHeader: mountedSlotsHeader,
      outcome: `cache-seeded`,
      size: snapshot.buffer.byteLength,
      snapshot: snapshot,
      timestamp: timestamp,
    };
  (o.set(a, entry), adjustCacheSize(o, snapshot.buffer.byteLength), prefetchedUrls().add(a), notifySeeded(a, entry), trimPrefetchCache());
}
function lookupPrefetch(visibleRscUrl, snapshot, n = null) {
  let cacheKey = AppElements.encodeCacheKey(visibleRscUrl, n),
    i = prefetchCache(),
    a = i.get(cacheKey);
  a?.snapshot === snapshot && dropEntry(i, prefetchedUrls(), cacheKey, a, !1);
}
function snapshotResponse(result, buffer, n = null) {
  let seconds = parseSeconds(result.headers.get(HEADER_DYNAMIC_STALE_TIME)),
    i = result.headers.get(HEADER_RSC_COMPLETION),
    a =
      i === `1`
        ? splitFooter(buffer)
        : {
            buffer: buffer,
          },
    completedDynamicStaleTimeSeconds = i === `resolved` ? seconds : (a.metadata?.dynamicStaleTimeSeconds ?? seconds),
    dynamicStaleTimeSeconds = completedDynamicStaleTimeSeconds ?? seconds,
    c = serverStaleTime(result.headers),
    l =
      a.metadata !== void 0 && Object.hasOwn(a.metadata, `serverStaleTimeSeconds`)
        ? a.metadata?.serverStaleTimeSeconds === null
          ? void 0
          : {
              kind: `resolved`,
              seconds: a.metadata.serverStaleTimeSeconds,
            }
        : c;
  return {
    compatibilityIdHeader: result.headers.get(HEADER_COMPATIBILITY_ID),
    buffer: a.buffer,
    ...(completedDynamicStaleTimeSeconds === void 0
      ? {}
      : {
          completedDynamicStaleTimeSeconds: completedDynamicStaleTimeSeconds,
        }),
    contentType: result.headers.get(`content-type`) ?? `text/x-component`,
    ...(dynamicStaleTimeSeconds === void 0
      ? {}
      : {
          dynamicStaleTimeSeconds: dynamicStaleTimeSeconds,
        }),
    mountedSlotsHeader: result.headers.get(HEADER_MOUNTED_SLOTS),
    paramsHeader: result.headers.get(HEADER_PARAMS),
    renderedPathAndSearch: decodeRenderedPath(result.headers.get(HEADER_RENDERED_PATH)),
    ...(l === void 0
      ? {}
      : {
          serverStaleTime: l,
        }),
    url: n ?? result.url,
  };
}
function serverStaleTime(headers) {
  if (headers.get(`X-Vinext-Stale-Time-Pending`) === `1`)
    return {
      kind: `pending`,
    };
  let seconds = parseSeconds(headers.get(HEADER_NEXT_STALE_TIME));
  return seconds === void 0
    ? void 0
    : {
        kind: `resolved`,
        seconds: seconds,
      };
}
function decodeRenderedPath(e) {
  if (e === null || e === ``) return null;
  try {
    let uriComponent = decodeURIComponent(e);
    return uriComponent.startsWith(`/`) ? uriComponent : null;
  } catch {
    return null;
  }
}
async function readSnapshot(result) {
  try {
    return snapshotResponse(result, await result.arrayBuffer());
  } finally {
    releaseAppPrefetchFetchSlot(result);
  }
}
function responseFromSnapshot(snapshot, t = !0) {
  let headers = new Headers({
    "content-type": snapshot.contentType,
  });
  return (
    snapshot.mountedSlotsHeader != null && headers.set(HEADER_MOUNTED_SLOTS, snapshot.mountedSlotsHeader),
    snapshot.compatibilityIdHeader != null && headers.set(HEADER_COMPATIBILITY_ID, snapshot.compatibilityIdHeader),
    isSafeInteger(snapshot.dynamicStaleTimeSeconds) && headers.set(HEADER_DYNAMIC_STALE_TIME, String(snapshot.dynamicStaleTimeSeconds)),
    isSafeInteger(snapshot.completedDynamicStaleTimeSeconds) && headers.set(HEADER_RSC_COMPLETION, `resolved`),
    snapshot.serverStaleTime?.kind === `pending`
      ? headers.set(HEADER_STALE_TIME_PENDING, `1`)
      : snapshot.serverStaleTime !== void 0 && headers.set(HEADER_NEXT_STALE_TIME, String(snapshot.serverStaleTime.seconds)),
    snapshot.paramsHeader != null && headers.set(HEADER_PARAMS, snapshot.paramsHeader),
    snapshot.renderedPathAndSearch != null && headers.set(HEADER_RENDERED_PATH, encodeURIComponent(snapshot.renderedPathAndSearch)),
    new Response(t ? snapshot.buffer.slice(0) : snapshot.buffer, {
      status: 200,
      headers: headers,
    })
  );
}
async function prepareSnapshot(snapshot) {
  let t = navigationRuntime()?.functions.preparePrefetchResponse;
  if (!t) throw Error(`App Router prefetch preparation is unavailable`);
  return await t(responseFromSnapshot(snapshot));
}
function prefetchRsc(visibleRscUrl, fetchPromise, n = null, mountedSlotsHeader = null, i, a = {}) {
  let cacheKey = AppElements.encodeCacheKey(visibleRscUrl, n),
    s = prefetchCache(),
    c = prefetchedUrls(),
    timestamp = Date.now(),
    get = s.get(cacheKey);
  get && dropEntry(s, c, cacheKey, get, !1);
  let entry = {
    cacheForNavigation: a.cacheForNavigation ?? !0,
    cacheKeys: new Set([cacheKey]),
    mountedSlotsHeader: mountedSlotsHeader,
    optimisticRouteShell: a.optimisticRouteShell === !0,
    outcome: `pending`,
    prefetchKind: a.prefetchKind ?? (a.optimisticRouteShell === !0 ? `loading-shell` : `navigation`),
    searchAgnosticShell: a.searchAgnosticShell === !0,
    timestamp: timestamp,
  };
  (addInvalidateCallback(entry, i?.onInvalidate),
    (entry.fetchPromise = fetchPromise),
    (entry.pending = fetchPromise
      .then(async (result) => {
        if (result.ok) {
          let snapshot = await readSnapshot(result);
          if (s.get(cacheKey) !== entry) return;
          let n = entrySize(entry);
          if (
            ((entry.snapshot = snapshot),
            (entry.size = snapshot.buffer.byteLength),
            adjustCacheSize(s, entry.size - n),
            (entry.expiresAt = expiresAtFor(
              entry.timestamp,
              entry.snapshot,
              a.fallbackTtlMs ?? STATIC_STALE_MS,
              a.honorDynamicStaleTime !== !1 && a.searchAgnosticShell !== !0,
            )),
            a.prepareSnapshot)
          )
            try {
              let preparedElements = await a.prepareSnapshot(snapshot);
              if (s.get(cacheKey) !== entry) return;
              entry.preparedElements = preparedElements;
            } catch {}
          (seedNavigationCache(s, c, cacheKey, entry), trimPrefetchCache());
        } else (releaseAppPrefetchFetchSlot(result), dropEntry(s, c, cacheKey, entry, !1));
      })
      .catch(() => {
        dropEntry(s, c, cacheKey, entry, !1);
      })
      .finally(() => {
        s.get(cacheKey) === entry &&
          ((entry.pending = void 0), (entry.fetchPromise = void 0), entry.snapshot && ((entry.outcome = `cache-seeded`), notifySeeded(cacheKey, entry)));
      })),
    s.set(cacheKey, entry),
    trimPrefetchCache());
}
function seedNavigationCache(e, t, rscUrl, entry) {
  if (entry.cacheForNavigation === !1) return;
  let i = entry.snapshot?.renderedPathAndSearch;
  if (!i) return;
  let a = splitInterception(rscUrl),
    cacheKey = AppElements.encodeCacheKey(i, a.interceptionContext);
  if (cacheKey === rscUrl) return;
  let get = e.get(cacheKey);
  (get && get !== entry && dropEntry(e, t, cacheKey, get, !1), (entry.cacheKeys ??= new Set([rscUrl])), entry.cacheKeys.add(cacheKey), e.set(cacheKey, entry), t.add(cacheKey));
}
function cachedSnapshot(visibleRscUrl, interceptionContext = null, mountedSlotsHeader = null, r) {
  let i = cacheEntriesFor(visibleRscUrl, interceptionContext, mountedSlotsHeader, r?.additionalRscUrls);
  if (!i) return null;
  let { cacheKey, entry } = i;
  return entry.pending || entry.outcome !== `cache-seeded` || entry.cacheForNavigation === !1 || !entry.snapshot
    ? null
    : entryExpiry(entry) <= Date.now()
      ? (dropEntry(prefetchCache(), prefetchedUrls(), cacheKey, entry, !0), null)
      : entry.expiresAt !== void 0 || entry.snapshot.expiresAt !== void 0
        ? {
            ...entry.snapshot,
            expiresAt: entryExpiry(entry),
          }
        : entry.snapshot;
}
function cachedEntry(targetPathAndSearch, interceptionContext = null, mountedSlotsHeader = null, r) {
  let i = prefetchCache(),
    a = AppElements.encodeCacheKey(targetPathAndSearch, interceptionContext),
    get = i.get(a);
  get && get.cacheForNavigation !== !1 && !sameMountedSlots(get, mountedSlotsHeader) && dropEntry(i, prefetchedUrls(), a, get, !1);
  let cacheEntries = cacheEntriesFor(targetPathAndSearch, interceptionContext, mountedSlotsHeader, r?.additionalRscUrls);
  if (!cacheEntries) return null;
  let { cacheKey, entry } = cacheEntries;
  return consumeSeeded(cacheKey, entry, mountedSlotsHeader);
}
function consumeSeeded(cacheKey, entry, mountedSlotsHeader, r = !1) {
  let i = prefetchCache();
  if (entry.pending || entry.outcome !== `cache-seeded` || entry.cacheForNavigation === !1) return null;
  if (entry.snapshot) {
    if (!sameMountedSlots(entry, mountedSlotsHeader)) return null;
    if (!r && entryExpiry(entry) <= Date.now()) return (dropEntry(i, prefetchedUrls(), cacheKey, entry, !0), null);
    (runInvalidateCallbacks(entry), dropEntry(i, prefetchedUrls(), cacheKey, entry, !1));
    let snapshot = entry.snapshot;
    return entry.expiresAt !== void 0 || entry.snapshot.expiresAt !== void 0
      ? {
          ...snapshot,
          expiresAt: entryExpiry(entry),
          ...(entry.preparedElements
            ? {
                preparedElements: entry.preparedElements,
              }
            : {}),
        }
      : entry.preparedElements
        ? {
            ...snapshot,
            preparedElements: entry.preparedElements,
          }
        : snapshot;
  }
  return null;
}
async function awaitPrefetch(visibleRscUrl, interceptionContext = null, mountedSlotsHeader = null, r) {
  let i = prefetchCache(),
    a = cacheEntriesFor(visibleRscUrl, interceptionContext, mountedSlotsHeader, r?.additionalRscUrls);
  if (!a) return null;
  let { cacheKey, entry } = a;
  if (r?.shouldConsume?.() === !1) return null;
  let c = entry.pending !== void 0;
  return entry.pending !== void 0 &&
    (promoteAppPrefetchFetch(entry.fetchPromise), await entry.pending.catch(() => {}), i.get(cacheKey) !== entry || r?.shouldConsume?.() === !1)
    ? null
    : consumeSeeded(cacheKey, entry, mountedSlotsHeader, c);
}
var CLIENT_NAVIGATION_STATE = Symbol.for(`vinext.clientNavigationState`),
  MOUNTED_SLOTS_KEY = Symbol.for(`vinext.mountedSlotsHeader`);
function setMountedSlotsHeader(mountedSlots) {
  let t = window;
  t[MOUNTED_SLOTS_KEY] = mountedSlots;
}
function mountedSlotsHeaderValue() {
  return window[MOUNTED_SLOTS_KEY] ?? null;
}
function navigationState() {
  let e = window;
  return (
    (e[CLIENT_NAVIGATION_STATE] ??= {
      listeners: new Set(),
      cachedSearch: window.location.search,
      cachedReadonlySearchParams: new ReadonlyURLSearchParams(window.location.search),
      cachedPathname: stripBasePath(window.location.pathname, ``),
      clientParams: {},
      clientParamsJson: `{}`,
      pendingClientParams: null,
      pendingClientParamsJson: null,
      pendingPathname: null,
      pendingPathnameNavId: null,
      originalPushState: window.history.pushState.bind(window.history),
      originalReplaceState: window.history.replaceState.bind(window.history),
      patchInstalled: !1,
      hasPendingNavigationUpdate: !1,
      suppressUrlNotifyCount: 0,
      navigationSnapshotActiveCount: 0,
    }),
    e[CLIENT_NAVIGATION_STATE]
  );
}
function notifyNavigationListeners() {
  let e = navigationState();
  if (e) for (let listener of e.listeners) listener();
}
globalThis[PAGES_NAVIGATION_NOTIFY_KEY] = notifyNavigationListeners;
function refreshCachedLocation() {
  let e = navigationState();
  if (!e) return !1;
  let t = !1,
    cachedPathname = stripBasePath(window.location.pathname, ``);
  cachedPathname !== e.cachedPathname && ((e.cachedPathname = cachedPathname), (t = !0));
  let search = window.location.search;
  return (search !== e.cachedSearch && ((e.cachedSearch = search), (e.cachedReadonlySearchParams = new ReadonlyURLSearchParams(search)), (t = !0)), t);
}
function retainNavigationSnapshot() {
  let e = navigationState();
  e && e.navigationSnapshotActiveCount++;
}
var NAVIGATION_RENDER_CONTEXT = Symbol.for(`vinext.clientNavigationRenderContext`);
function navigationRenderContextB() {
  if (typeof React.createContext != `function`) return null;
  let e = globalThis;
  return (e[NAVIGATION_RENDER_CONTEXT] || (e[NAVIGATION_RENDER_CONTEXT] = React.createContext(null)), e[NAVIGATION_RENDER_CONTEXT] ?? null);
}
function navigationSnapshot(targetHref, params) {
  let origin = window.location.origin,
    url = new URL(targetHref, origin);
  return {
    pathname: stripBasePath(url.pathname, ``),
    searchParams: new ReadonlyURLSearchParams(url.search),
    params: params,
  };
}
function pathWithSearch(navigationSnapshot) {
  let t = navigationSnapshot.searchParams.toString();
  return t === `` ? navigationSnapshot.pathname : `${navigationSnapshot.pathname}?${t}`;
}
var _lastClientParams = `{}`;
function setClientParams(clientParams) {
  let t = navigationState();
  if (!t) {
    let stringify = JSON.stringify(clientParams);
    stringify !== _lastClientParams && (_lastClientParams = stringify);
    return;
  }
  let clientParamsJson = JSON.stringify(clientParams);
  clientParamsJson !== t.clientParamsJson &&
    ((t.clientParams = clientParams),
    (t.clientParamsJson = clientParamsJson),
    (t.pendingClientParams = null),
    (t.pendingClientParamsJson = null),
    notifyNavigationListeners());
}
function updateClientParams(pendingClientParams) {
  let t = navigationState();
  if (!t) return;
  let pendingClientParamsJson = JSON.stringify(pendingClientParams);
  pendingClientParamsJson !== t.clientParamsJson &&
    pendingClientParamsJson !== t.pendingClientParamsJson &&
    ((t.pendingClientParams = pendingClientParams), (t.pendingClientParamsJson = pendingClientParamsJson), (t.hasPendingNavigationUpdate = !0));
}
function setPendingPathname(pathname, pendingPathnameNavId) {
  let n = navigationState();
  n && ((n.pendingPathname = stripBasePath(pathname, ``)), (n.pendingPathnameNavId = pendingPathnameNavId));
}
function clearPendingPathname(e) {
  let t = navigationState();
  t &&
    (t.pendingPathnameNavId === null || t.pendingPathnameNavId === e) &&
    ((t.pendingPathname = null), (t.pendingPathnameNavId = null));
}
function withoutUrlNotify(e) {
  let t = navigationState();
  if (!t) return e();
  t.suppressUrlNotifyCount += 1;
  try {
    return e();
  } finally {
    --t.suppressUrlNotifyCount;
  }
}
function releaseNavigationSnapshot(e, t) {
  let n = navigationState();
  if (!n) return;
  (t?.releaseSnapshot ?? e !== void 0) && n.navigationSnapshotActiveCount > 0 && --n.navigationSnapshotActiveCount;
  let r = refreshCachedLocation(),
    i = !1;
  (n.pendingClientParams !== null &&
    n.pendingClientParamsJson !== null &&
    ((n.clientParams = n.pendingClientParams),
    (n.clientParamsJson = n.pendingClientParamsJson),
    (n.pendingClientParams = null),
    (n.pendingClientParamsJson = null),
    (i = !0)),
    (n.pendingPathnameNavId === null || (e !== void 0 && n.pendingPathnameNavId === e)) &&
      ((n.pendingPathname = null), (n.pendingPathnameNavId = null)));
  let a = r || n.hasPendingNavigationUpdate;
  ((n.hasPendingNavigationUpdate = !1), (r || i) && clearClientHydrationContext(), a && notifyNavigationListeners());
}
function pushHistoryState(e, t, targetHref) {
  withoutUrlNotify(() => {
    navigationState()?.originalPushState.call(window.history, e, t, targetHref);
  });
}
function replaceHistoryState(e, t, targetHref) {
  withoutUrlNotify(() => {
    navigationState()?.originalReplaceState.call(window.history, e, t, targetHref);
  });
}
function saveScrollPosition() {
  replaceHistoryState(
    {
      ...(window.history.state ?? {}),
      __vinext_scrollX: window.scrollX,
      __vinext_scrollY: window.scrollY,
    },
    ``,
  );
}
function commitHash(targetHref, mode, scroll) {
  let r = navigationRuntime()?.functions.commitHashNavigation;
  if (r) {
    r(targetHref, mode, scroll);
    return;
  }
  let i = historyMetadataOf(window.history.state);
  mode === `replace` ? replaceHistoryState(i, ``, targetHref) : pushHistoryState(i, ``, targetHref);
}
function scrollAfterNavigation(scrollIntent) {
  if (!(typeof document > `u`)) {
    if (scrollIntent.hash !== null) {
      scrollToHashNextFrame(scrollIntent.hash, () => isCurrentScrollIntent(scrollIntent));
      return;
    }
    scrollIntent.targetHoistedInHead || (document.documentElement.scrollTop = 0);
  }
}
function scrollWhenSettled(e) {
  queueMicrotask(() => {
    let t = pendingScrollIntent();
    if (t === null || t.id !== e.id) return;
    let scrollIntent = scrollIntentFor(e);
    scrollIntent && scrollAfterNavigation(scrollIntent);
  });
}
function restoreScroll(state) {
  if (state && typeof state == `object` && `__vinext_scrollY` in state) {
    let { __vinext_scrollX, __vinext_scrollY } = state;
    Promise.resolve().then(() => {
      let e = window.__VINEXT_RSC_PENDING__ ?? null;
      e ? e.then(() => waitFrames(__vinext_scrollX, __vinext_scrollY)) : waitFrames(__vinext_scrollX, __vinext_scrollY);
    });
  }
}
function hardNavigate(hrefWithBase, mode) {
  mode === `replace` ? window.location.replace(hrefWithBase) : window.location.assign(hrefWithBase);
}
function notifyLinkStart() {
  navigationRuntime()?.functions.notifyLinkNavigationStart?.();
}
function cancelOtherNavigations(href) {
  let t = navigationDestination(href);
  (t !== null && !relativeHref(href, window.location.href, ``) && cancelNavigations(t), notifyLinkStart());
}
function cancelCurrentNavigations() {
  let e = navigationDestination(window.location.href);
  (e !== null && cancelNavigations(e), notifyLinkStart());
}
async function navigate(href, mode, scroll, r = !1, i = `transition`) {
  cancelOtherNavigations(href);
  let a = href;
  if (isAbsoluteUrl(href)) {
    let n = localHref(href, ``);
    if (n == null) {
      onTransitionStart(href, mode);
      let n = navigationRuntime()?.functions.navigateExternal;
      if (n) {
        await n(href, mode);
        return;
      }
      (hardNavigate(href, mode), await new Promise(() => {}));
      return;
    }
    a = n;
  }
  let o = pagesRouteKind(a);
  if (o === `pages` || o === `document`) {
    let hrefWithBase = resolveHrefWithBase(a, window.location.href, ``);
    (onTransitionStart(hrefWithBase, mode), mode === `push` && saveScrollPosition(), hardNavigate(hrefWithBase, mode), await new Promise(() => {}));
    return;
  }
  let targetHref = resolveHrefWithBase(a, window.location.href, ``);
  (onTransitionStart(targetHref, mode), mode === `push` && saveScrollPosition());
  let classifyEarlyNavigationIntent = navigationPlanner.classifyEarlyNavigationIntent({
    basePath: ``,
    currentHref: window.location.href,
    mode: mode,
    scroll: scroll,
    targetHref: targetHref,
  });
  if (classifyEarlyNavigationIntent.kind === `sameDocumentScroll`) {
    (cancelScrollIntent(), commitHash(targetHref, classifyEarlyNavigationIntent.mode, classifyEarlyNavigationIntent.scroll), setPendingUrl(targetHref), releaseNavigationSnapshot(), classifyEarlyNavigationIntent.scroll && scrollToHash(classifyEarlyNavigationIntent.hash));
    return;
  }
  if (hasPageRedirect(typeof document > `u` ? void 0 : document)) {
    let e = navigationRuntime()?.functions.navigateExternal;
    if (e) {
      await e(targetHref, mode);
      return;
    }
    (hardNavigate(targetHref, mode), await new Promise(() => {}));
    return;
  }
  let l = targetHref.indexOf(`#`),
    u = l === -1 ? `` : targetHref.slice(l),
    d = scroll ? beginScrollIntent(u || null) : null;
  scroll || cancelScrollIntent();
  let f = navigationRuntime()?.functions.navigate;
  try {
    f
      ? await f(targetHref, 0, `navigate`, mode, void 0, r, void 0, d, i)
      : (mode === `replace` ? replaceHistoryState(null, ``, targetHref) : pushHistoryState(null, ``, targetHref), releaseNavigationSnapshot());
  } catch (error) {
    throw (d && scrollIntentFor(d), error);
  }
  d && scrollWhenSettled(d);
}
var _pendingTransitions = 0;
function beginTransition() {
  _pendingTransitions += 1;
  let e = !1;
  return () => {
    e || ((e = !0), (_pendingTransitions = Math.max(0, _pendingTransitions - 1)));
  };
}
function hasPendingTransition() {
  return _pendingTransitions > 0;
}
function afterMicrotask(e) {
  queueMicrotask(e);
}
var appRouter = {
  bfcacheId: `0`,
  push(href, t) {
    (assertSafeUrl(href), cancelOtherNavigations(href));
    let n = beginTransition();
    try {
      React.startTransition(() => {
        navigate(href, `push`, t?.scroll !== !1, !0);
      });
    } catch (error) {
      throw (n(), error);
    }
    afterMicrotask(n);
  },
  replace(href, t) {
    (assertSafeUrl(href), cancelOtherNavigations(href));
    let n = beginTransition();
    try {
      React.startTransition(() => {
        navigate(href, `replace`, t?.scroll !== !1, !0);
      });
    } catch (error) {
      throw (n(), error);
    }
    afterMicrotask(n);
  },
  back() {
    window.history.back();
  },
  forward() {
    window.history.forward();
  },
  refresh() {
    if ((navigationRuntime()?.functions.clearNavigationCaches?.(), hasPendingTransition())) return;
    let e = navigationRuntime()?.functions.navigate;
    e &&
      React.startTransition(() => {
        e(window.location.href, 0, `refresh`, void 0, void 0, !0);
      });
  },
  prefetch(streamedRedirectTarget, t) {
    if ((assertSafeUrl(streamedRedirectTarget), isBot(window.navigator?.userAgent ?? ``))) return;
    try {
      new URL(withBasePath(streamedRedirectTarget, ``), window.location.href);
    } catch {
      throw Error(`Cannot prefetch '${streamedRedirectTarget}' because it cannot be converted to a URL.`);
    }
    let href = isAbsoluteUrl(streamedRedirectTarget) ? localHref(streamedRedirectTarget, ``) : streamedRedirectTarget;
    if (href == null) return;
    let destination = navigationDestination(href);
    if (destination === null) return;
    let i = parseLocalUrl(destination),
      a = mountedSlotsHeaderValue(),
      headers = prefetchRouterState({
        fetchPriority: `low`,
        interceptionContext: i,
        mountedSlotsHeader: a || null,
      }),
      s = trackNavigation(destination);
    (async () => {
      let e = pagesRouteKind(destination);
      if (e === `pages` || e === `document`) return;
      let n = t?.kind === `full` ? `full` : `auto`,
        { resolveAutoAppRoutePrefetch, resolveFullAppRoutePrefetch } = await preloadModules(async () => {
          let { resolveAutoAppRoutePrefetch, resolveFullAppRoutePrefetch } = await import(
            `./app-route-prefetch-policy-Ca7YxPx6.js`
          );
          return {
            resolveAutoAppRoutePrefetch,
            resolveFullAppRoutePrefetch,
          };
        }, []),
        u = n === `full` ? resolveFullAppRoutePrefetch() : resolveAutoAppRoutePrefetch(destination),
        d = u.shouldPrefetch && u.cacheForNavigation;
      (d && n === `full` && headers.delete(HEADER_ROUTER_PREFETCH), d && n === `auto` && (headers.set(HEADER_ROUTER_PREFETCH, `1`), headers.set(HEADER_SEGMENT_PREFETCH, `1`)));
      let [visibleRscUrl, ...additionalRscUrls] = await Promise.all([rscUrl(destination, headers)]);
      if (s.cancelled) return;
      let cacheKey = AppElements.encodeCacheKey(visibleRscUrl, i),
        h = prefetchedUrls();
      if (d) {
        if (
          (invalidatePrefetch(visibleRscUrl, i),
          freshCacheEntry(visibleRscUrl, i, a, {
            additionalRscUrls: additionalRscUrls,
            onInvalidate: t?.onInvalidate,
          }))
        )
          return;
      } else if (h.has(cacheKey)) {
        onPrefetchInvalidate(cacheKey, t?.onInvalidate);
        return;
      }
      (h.add(cacheKey),
        prefetchRsc(
          visibleRscUrl,
          scheduleAppPrefetchFetch(
            (signal) =>
              fetch(visibleRscUrl, {
                headers: headers,
                credentials: `include`,
                priority: `low`,
                signal: signal,
              }),
            `low`,
          ),
          i,
          a,
          t,
          d
            ? {
                cacheForNavigation: !0,
                fallbackTtlMs: u.fallbackTtl === `dynamic` ? DYNAMIC_STALE_MS : STATIC_STALE_MS,
                honorDynamicStaleTime: u.honorDynamicStaleTime,
                optimisticRouteShell: !1,
                prefetchKind: `navigation`,
                prepareSnapshot,
              }
            : {
                cacheForNavigation: !1,
                optimisticRouteShell: !0,
                prefetchKind: `navigation`,
              },
        ));
    })()
      .catch((error) => {
        console.error(`[vinext] RSC prefetch setup error:`, error);
      })
      .finally(() => {
        PENDING_NAVIGATIONS.delete(s);
      });
  },
};
function bfcacheIdOr(e) {
  return !e || e === `0` ? BASE_BFCACHE_ID : e;
}
function useBfcacheId() {
  let e = bfcacheSegmentIdContext(),
    t = bfcacheIdMapContext();
  if (!e || !t || typeof React.useContext != `function`) return bfcacheIdOr(null);
  try {
    let context = React.useContext(e),
      r = React.useContext(t);
    return bfcacheIdOr(context === null ? null : r?.[context]);
  } catch {
    return bfcacheIdOr(null);
  }
}
var APP_ROUTER = appRouter;
function useRouter() {
  if (!AppRouterContext || typeof React.useContext != `function` || typeof React.useMemo != `function`)
    throw Error(`invariant expected app router to be mounted`);
  let context = React.useContext(AppRouterContext);
  if (context === null) throw Error(`invariant expected app router to be mounted`);
  let bfcacheId = useBfcacheId();
  return React.useMemo(
    () => ({
      ...context,
      bfcacheId: bfcacheId,
    }),
    [context, bfcacheId],
  );
}
{
  let e = navigationState();
  e &&
    !e.patchInstalled &&
    ((e.patchInstalled = !0),
    window.addEventListener(`popstate`, () => {
      cancelCurrentNavigations();
    }),
    window.addEventListener(`popstate`, (e) => {
      hasNavigate() || (releaseNavigationSnapshot(), restoreScroll(e.state));
    }),
    (window.history.pushState = function (t, n, r) {
      (e.originalPushState.call(window.history, historyMetadataChanged(t, window.history.state), n, r),
        e.suppressUrlNotifyCount === 0 && (notifyLinkStart(), releaseNavigationSnapshot()));
    }),
    (window.history.replaceState = function (t, n, r) {
      (e.originalReplaceState.call(window.history, historyMetadataChanged(t, window.history.state), n, r),
        e.suppressUrlNotifyCount === 0 && (notifyLinkStart(), releaseNavigationSnapshot()));
    }));
}
var _rscEncoder = new TextEncoder();
function base64Bytes(e) {
  let t = atob(e),
    uint8Array = new Uint8Array(t.length);
  for (let j = 0; j < t.length; j++) uint8Array[j] = t.charCodeAt(j);
  return uint8Array;
}
function rscChunkBytes(item) {
  return typeof item == `string` ? _rscEncoder.encode(item) : base64Bytes(item[1]);
}
function globalScope() {
  return globalThis;
}
function connectionClosedError() {
  return Error(
    `The connection to the page was unexpectedly closed, possibly due to the stop button being clicked, loss of Wi-Fi, or an unstable internet connection.`,
  );
}
function chunksStream(rsc) {
  return new ReadableStream({
    start(t) {
      for (let item of rsc) t.enqueue(rscChunkBytes(item));
      t.close();
    },
  });
}
function bootstrapChunks() {
  return navigationRuntime()?.bootstrap.rsc ?? null;
}
function bootstrapStream() {
  let e;
  return new ReadableStream({
    start(t) {
      let n = globalScope(),
        r = bootstrapChunks(),
        i = r?.rsc ?? n.__VINEXT_RSC_CHUNKS__ ?? [];
      for (let item of i) t.enqueue(rscChunkBytes(item));
      if (r?.done || n.__VINEXT_RSC_DONE__) {
        t.close();
        return;
      }
      let a = !1,
        o,
        s = () => {
          let e = o;
          ((o = void 0), e?.());
        },
        c = () => {
          a || ((a = !0), s(), t.close());
        },
        l = () => {
          typeof queueMicrotask == `function` ? queueMicrotask(c) : Promise.resolve().then(c);
        },
        u = () => {
          a || ((a = !0), s(), t.error(connectionClosedError()));
        };
      e = () => {
        a || ((a = !0), s());
      };
      let d = navigationRuntime() === null ? null : bootstrapRsc(),
        f = d?.rsc ?? (n.__VINEXT_RSC_CHUNKS__ ??= []);
      if (
        ((f.push = function (...e) {
          let r = Array.prototype.push.apply(this, e);
          if (a) return r;
          for (let item of e) t.enqueue(rscChunkBytes(item));
          return ((d?.done || n.__VINEXT_RSC_DONE__) && c(), r);
        }),
        d)
      ) {
        let e = !!d.done;
        Object.defineProperty(d, `done`, {
          configurable: !0,
          enumerable: !0,
          get() {
            return e;
          },
          set(t) {
            ((e = !!t), e && l());
          },
        });
      } else {
        let e = !!n.__VINEXT_RSC_DONE__;
        Object.defineProperty(n, `__VINEXT_RSC_DONE__`, {
          configurable: !0,
          enumerable: !0,
          get() {
            return e;
          },
          set(t) {
            ((e = !!t), e && l());
          },
        });
      }
      if (typeof document < `u`)
        if (document.readyState === `loading`)
          (document.addEventListener(`DOMContentLoaded`, u),
            (o = () => document.removeEventListener(`DOMContentLoaded`, u)));
        else {
          let timer = setTimeout(u);
          o = () => clearTimeout(timer);
        }
    },
    cancel() {
      e?.();
    },
  });
}
var COMMITTED_CACHE_ORIGIN = {
    origin: `committed-cache`,
  },
  FRESH_ORIGIN = {
    origin: `fresh`,
  },
  VISITED_CACHE_ORIGIN = {
    origin: `visited-cache`,
  };
function operationFields(e) {
  return {
    id: e.id,
    lane: e.lane,
    ...(e.navigationCommitKind === void 0
      ? {}
      : {
          navigationCommitKind: e.navigationCommitKind,
        }),
    ...(e.navigationId === void 0
      ? {}
      : {
          navigationId: e.navigationId,
        }),
    startedVisibleCommitVersion: e.startedVisibleCommitVersion,
    state: `pending`,
  };
}
function hasNoSkippedLayouts(a) {
  return a.skippedLayoutIds.length === 0;
}
function hasReuseProof(metadata) {
  return metadata.cacheEntryReuseProof !== void 0 && hasNoSkippedLayouts(metadata);
}
function isCachedOrigin(payloadOrigin) {
  switch (payloadOrigin.origin) {
    case `committed-cache`:
    case `fresh`:
      return !1;
    case `visited-cache`:
      return !0;
    default:
      throw Error(`[vinext] Unknown App Router payload origin: ` + String(payloadOrigin));
  }
}
function isRouteLike(pathname) {
  return isRoutePattern(normalizePath(pathname));
}
function commitRouteId(e) {
  if (e.interception !== null) return e.routeId;
  let elementKey = AppElements.parseElementKey(e.routeId);
  return elementKey?.kind !== `route` || elementKey.interceptionContext === null ? e.routeId : AppElements.encodeRouteId(elementKey.path, null);
}
function pathWithoutBase(previousNextUrl, t = ``) {
  return previousNextUrl === null ? null : stripBasePath(new URL(previousNextUrl, `http://localhost`).pathname, t);
}
function classifyCommit(e) {
  let traceFields = commitTokenFields(e),
    targetSnapshot = actionTarget(e.pending),
    token = commitProof({
      pending: e.pending,
      routeManifest: e.routeManifest ?? null,
      startedNavigationId: e.startedNavigationId,
      targetSnapshot: targetSnapshot,
    });
  if (
    e.pending.action.operation.navigationCommitKind === `detached` &&
    e.currentState.activeOperation?.navigationId === e.startedNavigationId &&
    e.currentState.activeOperation.navigationCommitKind === `authoritative`
  )
    return {
      disposition: `skip`,
      preserveElementIds: [],
      trace: trace(TRACE_CODES.staleOperation, traceFields),
    };
  let i =
      e.currentState.activeOperation?.navigationId === e.startedNavigationId &&
      e.currentState.activeOperation.navigationCommitKind === `detached` &&
      e.pending.action.operation.navigationCommitKind === `authoritative`
        ? e.pending.action.operation.startedVisibleCommitVersion
        : e.currentState.visibleCommitVersion,
    a = checkLiveToken(token, {
      activeNavigationId: e.activeNavigationId,
      visibleCommitVersion: i,
    });
  if (!a.authorized)
    return {
      disposition: `skip`,
      preserveElementIds: [],
      trace: trace(TRACE_CODES.staleOperation, traceFields),
    };
  let decision = dispositionOf(
    checkReuse({
      currentState: e.currentState,
      pending: e.pending,
      routeManifest: e.routeManifest ?? null,
      targetHref: e.targetHref,
      targetSnapshot: targetSnapshot,
      token: a.token,
      traceFields: traceFields,
    }),
  );
  return reconcileSkipped({
    currentState: e.currentState,
    decision: decision,
    pending: e.pending,
  });
}
function commitTokenFields(e) {
  return {
    ...tokenFields({
      activeNavigationId: e.activeNavigationId,
      currentRootLayoutTreePath: e.currentState.rootLayoutTreePath,
      currentVisibleCommitVersion: e.currentState.visibleCommitVersion,
      nextRootLayoutTreePath: e.pending.rootLayoutTreePath,
      startedNavigationId: e.startedNavigationId,
      startedVisibleCommitVersion: e.pending.action.operation.startedVisibleCommitVersion,
    }),
    ...(e.targetHref === void 0
      ? {}
      : {
          targetHref: e.targetHref,
        }),
  };
}
function mountedSlotTopology(elements) {
  let t = [];
  for (let slotId of mountedSlotIds(elements)) {
    let elementKey = AppElements.parseElementKey(slotId);
    elementKey?.kind === `slot` &&
      t.push({
        ownerLayoutId: AppElements.encodeLayoutId(elementKey.treePath),
        slotId: slotId,
      });
  }
  return t;
}
function snapshotTarget(currentState) {
  let displayUrl = pathWithSearch(currentState.navigationSnapshot),
    matchedUrl = currentState.interception?.targetMatchedUrl ?? isRouteLike(currentState.navigationSnapshot.pathname);
  return {
    displayUrl: displayUrl,
    interception: currentState.interception,
    interceptionContext: currentState.interceptionContext,
    layoutIds: currentState.layoutIds,
    matchedUrl: matchedUrl,
    mountedParallelSlots: mountedSlotTopology(currentState.elements),
    rootBoundaryId: currentState.rootLayoutTreePath,
    routeId: commitRouteId({
      interception: currentState.interception,
      routeId: currentState.routeId,
    }),
    slotBindings: currentState.slotBindings,
  };
}
function actionTarget(pending) {
  let displayUrl = pathWithSearch(pending.action.navigationSnapshot),
    matchedUrl = pending.action.interception?.targetMatchedUrl ?? isRouteLike(pending.action.navigationSnapshot.pathname);
  return {
    displayUrl: displayUrl,
    interception: pending.action.interception,
    interceptionContext: pending.action.interceptionContext,
    layoutIds: pending.action.layoutIds,
    matchedUrl: matchedUrl,
    mountedParallelSlots: mountedSlotTopology(pending.action.elements),
    rootBoundaryId: pending.rootLayoutTreePath,
    routeId: commitRouteId({
      interception: pending.action.interception,
      routeId: pending.routeId,
    }),
    slotBindings: pending.action.slotBindings,
  };
}
function commitProof(e) {
  return {
    baseVisibleCommitVersion: e.pending.action.operation.startedVisibleCommitVersion,
    deploymentVersion: null,
    graphVersion: e.routeManifest?.graphVersion ?? null,
    lane: e.pending.action.operation.lane,
    navigationId: e.startedNavigationId,
    operationId: e.pending.action.operation.id,
    targetSnapshotFingerprint: commitKey(e.targetSnapshot),
  };
}
function commitKey(targetSnapshot) {
  return `${targetSnapshot.routeId}|root:${targetSnapshot.rootBoundaryId ?? `unknown`}`;
}
function checkReuse(e) {
  let cacheEntryReuseProof = e.pending.cacheEntryReuseProof;
  return navigationPlanner.plan({
    routeManifest: e.routeManifest,
    state: {
      nextOperationToken: e.token,
      traceFields: e.traceFields,
      visibleCommitVersion: e.currentState.visibleCommitVersion,
      visibleSnapshot: snapshotTarget(e.currentState),
    },
    event: {
      kind: `flightResponseArrived`,
      result: {
        ...(cacheEntryReuseProof
          ? {
              cacheEntryReuseProof,
            }
          : {}),
        ...(e.pending.restoredHistorySnapshot
          ? {
              restoredHistorySnapshot: !0,
            }
          : {}),
        href: e.targetHref ?? e.targetSnapshot.displayUrl,
        targetSnapshot: e.targetSnapshot,
      },
      token: e.token,
    },
  });
}
function dispositionOf(e) {
  switch (e.kind) {
    case `proposeCommit`:
      return {
        disposition: `dispatch`,
        preserveAbsentSlots: e.proposal.preserveAbsentSlots,
        preserveElementIds: e.proposal.preserveElementIds,
        preservePreviousSlotIds: e.proposal.preservePreviousSlotIds,
        trace: e.trace,
      };
    case `hardNavigate`:
      return {
        disposition: `hard-navigate`,
        preserveElementIds: [],
        trace: e.trace,
      };
    case `noCommit`:
      return {
        disposition: `skip`,
        preserveElementIds: [],
        trace: e.trace,
      };
    case `requestWork`:
      throw Error(
        `[vinext] Root-boundary commit planning returned requestWork (${e.work.kind}); flightResponseArrived should never request work`,
      );
    default:
      throw Error(`[vinext] Unknown navigation decision: ` + String(e));
  }
}
function reconcileSkipped(e) {
  if (e.decision.disposition !== `dispatch` || e.pending.skippedLayoutIds.length === 0) return e.decision;
  let set = new Set(e.currentState.layoutIds),
    setValue = new Set(e.pending.action.layoutIds),
    preserveElementIds = [...e.decision.preserveElementIds],
    i = new Set(preserveElementIds),
    a = [];
  for (let skippedLayoutId of e.pending.skippedLayoutIds)
    i.has(skippedLayoutId) ||
      (AppElements.parseElementKey(skippedLayoutId)?.kind === `layout` &&
        (!set.has(skippedLayoutId) || !setValue.has(skippedLayoutId) || (Object.hasOwn(e.currentState.elements, skippedLayoutId) && (preserveElementIds.push(skippedLayoutId), i.add(skippedLayoutId), a.push(skippedLayoutId)))));
  if (a.length === 0) return e.decision;
  let preservePreviousSlotIds = preservedSlots({
    currentSlotBindings: e.currentState.slotBindings,
    preservePreviousSlotIds: e.decision.preservePreviousSlotIds,
    skippedLayoutIds: a,
    targetSlotBindings: e.pending.action.slotBindings,
  });
  return {
    ...e.decision,
    preserveElementIds: preserveElementIds,
    preservePreviousSlotIds: preservePreviousSlotIds,
  };
}
function preservedSlots(e) {
  let t = preservedLayouts({
    currentSlotBindings: e.currentSlotBindings,
    preservedLayoutIds: e.skippedLayoutIds,
    targetSlotBindings: e.targetSlotBindings,
  });
  if (t.length === 0) return e.preservePreviousSlotIds;
  let n = [...e.preservePreviousSlotIds],
    set = new Set(n);
  for (let item of t) set.has(item) || (n.push(item), set.add(item));
  return n;
}
function buildCommit(e) {
  let nextElements = e.nextElements,
    metadata = AppElements.readMetadata(nextElements),
    cacheEntryReuseProof = metadata.cacheEntryReuseProof ?? (isCachedOrigin(e.payloadOrigin) ? runtimeCacheEntry(null) : void 0),
    i = e.previousNextUrl === void 0 ? e.currentState.previousNextUrl : e.previousNextUrl,
    a = metadata.interception === null ? null : i;
  return {
    action: {
      bfcacheIds: reusedElements({
        current: e.currentState.bfcacheIds,
        currentElements: e.currentState.elements,
        elements: nextElements,
        restored: e.restoredBfcacheIds,
        reuseCurrent: e.reuseCurrentBfcacheIds,
      }),
      ...(cacheEntryReuseProof
        ? {
            cacheEntryReuseProof: cacheEntryReuseProof,
          }
        : {}),
      elements: nextElements,
      interception: metadata.interception,
      interceptionContext: metadata.interceptionContext,
      layoutIds: metadata.layoutIds,
      layoutFlags: metadata.layoutFlags,
      slotBindings: metadata.slotBindings,
      navigationSnapshot: e.navigationSnapshot,
      operation: operationFields({
        id: e.renderId,
        lane: e.operationLane,
        navigationCommitKind: e.navigationCommitKind,
        navigationId: e.navigationId,
        startedVisibleCommitVersion: e.currentState.visibleCommitVersion,
      }),
      previousNextUrl: a,
      renderId: e.renderId,
      rootLayoutTreePath: metadata.rootLayoutTreePath,
      reuseCurrentBfcacheIds: e.reuseCurrentBfcacheIds ?? !0,
      routeId: metadata.routeId,
      skippedLayoutIds: metadata.skippedLayoutIds,
      type: e.type,
    },
    ...(cacheEntryReuseProof
      ? {
          cacheEntryReuseProof: cacheEntryReuseProof,
        }
      : {}),
    interception: metadata.interception,
    interceptionContext: metadata.interceptionContext,
    previousNextUrl: a,
    rootLayoutTreePath: metadata.rootLayoutTreePath,
    routeId: metadata.routeId,
    skippedLayoutIds: metadata.skippedLayoutIds,
  };
}
async function buildCommitAsync(e) {
  return buildCommit({
    ...e,
    nextElements: await e.nextElements,
  });
}
var APPROVED_COMMIT = Symbol(`ApprovedVisibleCommit`);
function applyApprovedCommit(matrix, approvedCommit) {
  return (assertApproved(approvedCommit), applyAction(matrix, approvedCommit));
}
function assertApproved(approvedCommit) {
  if (approvedCommit[APPROVED_COMMIT] !== !0) throw Error(`[vinext] Visible router state mutation requires ApprovedVisibleCommit`);
}
function operationOf(operation, visibleCommitVersion) {
  return {
    id: operation.id,
    lane: operation.lane,
    ...(operation.navigationCommitKind === void 0
      ? {}
      : {
          navigationCommitKind: operation.navigationCommitKind,
        }),
    ...(operation.navigationId === void 0
      ? {}
      : {
          navigationId: operation.navigationId,
        }),
    startedVisibleCommitVersion: operation.startedVisibleCommitVersion,
    state: `committed`,
    visibleCommitVersion: visibleCommitVersion,
  };
}
function nextVisibleState(matrix, t, operation) {
  let visibleCommitVersion = matrix.visibleCommitVersion + 1;
  return {
    ...t,
    activeOperation: operationOf(operation, visibleCommitVersion),
    visibleCommitVersion: visibleCommitVersion,
  };
}
function removeSlots(e, t, layoutIds, r) {
  if (r.length === 0) return t;
  let i = new Set(r),
    a = new Map();
  for (let item of e) i.has(item.slotId) && a.set(item.slotId, item);
  let o = [],
    set = new Set();
  for (let item of t) {
    let get = a.get(item.slotId);
    (o.push(get ?? item), set.add(item.slotId));
  }
  for (let item of r) {
    if (set.has(item)) continue;
    let get = a.get(item);
    get && o.push(get);
  }
  return slotBindings(o, {
    layoutIds: layoutIds,
  });
}
function applyAction(matrix, approvedCommit) {
  let { action } = approvedCommit;
  switch (action.type) {
    case `traverse`:
    case `navigate`:
    case `replace`: {
      let r =
          action.reuseCurrentBfcacheIds && action.operation.lane !== `refresh`
            ? approvedCommit.decision.preserveElementIds.filter((preserveElementId) => {
                let r = matrix.bfcacheIds[preserveElementId];
                return r !== void 0 && action.bfcacheIds[preserveElementId] === r;
              })
            : [],
        i = new Set(r),
        a = action.reuseCurrentBfcacheIds
          ? approvedCommit.decision.preservePreviousSlotIds.filter((preservePreviousSlotId) => {
              let t = action.slotBindings.find((slotBinding) => slotBinding.slotId === preservePreviousSlotId);
              return t?.ownerLayoutId !== null && t?.ownerLayoutId !== void 0 && i.has(t.ownerLayoutId);
            })
          : [],
        o = segmentIdentities({
          elements: matrix.elements,
        }),
        preservePreviousIds = a.filter((item) => o[item] !== void 0),
        c =
          action.operation.lane === `hmr`
            ? r.filter((item) => a.some((t) => action.slotBindings.find((slotBinding) => slotBinding.slotId === t)?.ownerLayoutId === item))
            : [],
        l =
          action.operation.lane === `hmr` && matrix.routeId === action.routeId && Object.hasOwn(matrix.elements, matrix.routeId)
            ? [matrix.routeId, ...c]
            : c,
        u = l.length > 1 ? [...new Set(l)] : l,
        preserveElementIds = action.operation.lane === `hmr` ? u : r,
        elements = mergeElements(matrix.elements, action.elements, {
          clearAbsentSlots: action.type === `traverse` || !action.reuseCurrentBfcacheIds,
          preserveAbsentSlots: action.reuseCurrentBfcacheIds && approvedCommit.decision.preserveAbsentSlots,
          preserveElementIds: preserveElementIds,
          preservePreviousSlotIds: a,
        });
      return nextVisibleState(
        matrix,
        {
          bfcacheIds: preservedElements({
            elements: elements,
            next: action.bfcacheIds,
            previous: action.reuseCurrentBfcacheIds ? matrix.bfcacheIds : {},
            preservedElementIds: a,
            preservePreviousIds: preservePreviousIds,
          }),
          elements: elements,
          interception: action.interception,
          interceptionContext: action.interceptionContext,
          layoutFlags: withoutKeys(matrix.layoutFlags, action.layoutFlags, preserveElementIds),
          layoutIds: action.layoutIds,
          navigationSnapshot: action.navigationSnapshot,
          previousNextUrl: action.previousNextUrl,
          renderId: action.renderId,
          rootLayoutTreePath: action.rootLayoutTreePath,
          routeId: action.routeId,
          slotBindings: removeSlots(matrix.slotBindings, action.slotBindings, action.layoutIds, a),
        },
        action.operation,
      );
    }
    default: {
      let type = action.type;
      throw Error(`[vinext] Unknown router action: ` + String(type));
    }
  }
}
function decideCommit(e) {
  let t = classifyCommit(e);
  switch (t.disposition) {
    case `skip`:
      return {
        disposition: `no-commit`,
        trace: t.trace,
      };
    case `hard-navigate`:
      return {
        disposition: `hard-navigate`,
        trace: t.trace,
      };
    case `dispatch`:
      return commitCurrent(t.trace, t.preserveElementIds, t.preserveAbsentSlots, t.preservePreviousSlotIds);
    default:
      throw Error(`[vinext] Unknown navigation commit disposition: ` + String(t));
  }
}
function commitCurrent(e = trace(TRACE_CODES.commitCurrent), preserveElementIds = [], preserveAbsentSlots = !1, preservePreviousSlotIds = []) {
  return {
    disposition: `commit`,
    preserveAbsentSlots: preserveAbsentSlots,
    preserveElementIds: [...preserveElementIds],
    preservePreviousSlotIds: [...preservePreviousSlotIds],
    trace: e,
  };
}
function withoutKeys(layoutFlags, t, preserveElementIds) {
  let r = {
    ...t,
  };
  for (let item of preserveElementIds) {
    if (Object.hasOwn(r, item)) continue;
    let n = layoutFlags[item];
    n && (r[item] = n);
  }
  return r;
}
function approveCommit(e) {
  return {
    [APPROVED_COMMIT]: !0,
    action: e.pending.action,
    decision: e.decision,
    interception: e.pending.interception,
    interceptionContext: e.pending.interceptionContext,
    previousNextUrl: e.pending.previousNextUrl,
    rootLayoutTreePath: e.pending.rootLayoutTreePath,
    routeId: e.pending.routeId,
  };
}
function commitTraceFields(pending) {
  return {
    operationLane: pending.action.operation.lane,
    pendingOperationId: pending.action.operation.id,
    startedVisibleCommitVersion: pending.action.operation.startedVisibleCommitVersion,
  };
}
function traceCommit(trace, code, pending) {
  return appendTrace(trace, code, commitTraceFields(pending));
}
function tracedDecision(e, pending) {
  switch (e.disposition) {
    case `commit`:
      return {
        ...e,
        trace: traceCommit(e.trace, TRANSITION_CODES.visibleCommit, pending),
      };
    case `hard-navigate`:
      return {
        ...e,
        trace: traceCommit(e.trace, TRANSITION_CODES.hardNavigate, pending),
      };
    case `no-commit`:
      return {
        ...e,
        trace: traceCommit(e.trace, TRANSITION_CODES.noCommit, pending),
      };
    default:
      throw Error(`[vinext] Unknown commit decision: ` + String(e));
  }
}
function commitPending(e) {
  let { currentState, pending } = e;
  if (pending.action.operation.lane !== `hmr`)
    throw Error(`[vinext] HMR visible commit approval requires an HMR pending operation`);
  let decision = tracedDecision(
    decideCommit({
      activeNavigationId: pending.action.operation.id,
      currentState,
      pending,
      routeManifest: e.routeManifest,
      startedNavigationId: pending.action.operation.id,
      targetHref: e.targetHref,
    }),
    pending,
  );
  return decision.disposition === `commit`
    ? {
        approvedCommit: approveCommit({
          decision: decision,
          pending,
        }),
        decision: decision,
      }
    : {
        approvedCommit: null,
        decision: decision,
      };
}
function planNavigationCommit(e) {
  let decision = tracedDecision(
    decideCommit({
      activeNavigationId: e.activeNavigationId,
      currentState: e.currentState,
      pending: e.pending,
      routeManifest: e.routeManifest ?? null,
      startedNavigationId: e.startedNavigationId,
      targetHref: e.targetHref,
    }),
    e.pending,
  );
  switch (decision.disposition) {
    case `commit`:
      return {
        approvedCommit: approveCommit({
          decision: decision,
          pending: e.pending,
        }),
        decision: decision,
      };
    case `hard-navigate`:
    case `no-commit`:
      return {
        approvedCommit: null,
        decision: decision,
      };
    default:
      throw Error(`[vinext] Unknown commit decision: ` + String(decision));
  }
}
async function commitNavigation(e) {
  let pending = await buildCommitAsync({
      currentState: e.currentState,
      navigationCommitKind: void 0,
      navigationId: e.startedNavigationId,
      nextElements: e.nextElements,
      navigationSnapshot: e.navigationSnapshot,
      operationLane: e.operationLane,
      payloadOrigin: e.payloadOrigin,
      previousNextUrl: e.previousNextUrl,
      renderId: e.renderId,
      type: e.type,
    }),
    currentState = e.getCurrentStateForApproval?.() ?? e.currentState,
    r = planNavigationCommit({
      activeNavigationId: e.getActiveNavigationId?.() ?? e.activeNavigationId,
      currentState: currentState,
      pending: pending,
      routeManifest: e.routeManifest ?? null,
      startedNavigationId: e.startedNavigationId,
      targetHref: e.targetHref,
    });
  return {
    approvedCommit: r.approvedCommit,
    decision: r.decision,
    pending: pending,
    trace: r.decision.trace,
  };
}
var HARD_NAVIGATION_KEY = `__vinext_hard_navigation_target__`;
function absoluteHref(href) {
  try {
    return new URL(href, window.location.href).href;
  } catch {
    return href;
  }
}
function savedHardTarget() {
  try {
    return window.sessionStorage.getItem(HARD_NAVIGATION_KEY);
  } catch {
    return null;
  }
}
function saveHardTarget(e) {
  try {
    return (window.sessionStorage.setItem(HARD_NAVIGATION_KEY, e), window.sessionStorage.getItem(HARD_NAVIGATION_KEY) === e);
  } catch {
    return !1;
  }
}
function clearHardTarget() {
  try {
    window.sessionStorage.removeItem(HARD_NAVIGATION_KEY);
  } catch {}
}
function hardNavigateOnce(href, t = `assign`) {
  let n = absoluteHref(href),
    r = absoluteHref(window.location.href);
  return savedHardTarget() === n && r === n
    ? (clearHardTarget(),
      console.error(
        `[vinext] Prevented repeated hard navigation to ${n}; leaving the current document in place to avoid a reload loop.`,
      ),
      !1)
    : !saveHardTarget(n) && r === n
      ? (console.error(
          `[vinext] Hard navigation to ${n} requires a reload-loop guard, but sessionStorage is unavailable; leaving the current document in place.`,
        ),
        !1)
      : (t === `replace` ? window.location.replace(href) : window.location.assign(href), !0);
}
function targetParams(e, t) {
  let n = stripBasePath(e.pathname, t),
    r = new URLSearchParams(e.search).toString();
  return r === `` ? n : `${n}?${r}`;
}
function targetParamsFor(e, navigationSnapshot, targetHref) {
  try {
    let href = window.location.href;
    return targetParams(new URL(targetHref, href), e) === pathWithSearch(navigationSnapshot);
  } catch {
    return !1;
  }
}
function createNavigationController(e = {}) {
  let t = e.basePath ?? ``,
    n = e.commitClientNavigationState ?? releaseNavigationSnapshot,
    performHardNavigation = e.performHardNavigation ?? hardNavigateOnce,
    i = e.getRouteManifest ?? (() => null),
    a = e.syncHistoryStatePreviousNextUrl ?? (() => {}),
    o = 0,
    activeNavigationId = 0,
    c = null,
    u = null,
    d = 0,
    map = new Map(),
    mapValue = new Map(),
    m = new Map(),
    h = null,
    g = null,
    _ = null,
    v = null,
    y = null,
    b = !1;
  function x() {
    if (!h) throw Error(`[vinext] Browser router state setter is not initialized`);
    return h;
  }
  function getCurrentStateForApproval() {
    if (!g) throw Error(`[vinext] Browser router state is not initialized`);
    return g.current;
  }
  function waitForBrowserRouterStateReady() {
    return g || b
      ? Promise.resolve()
      : ((y ||= new Promise((resolve) => {
          v = resolve;
        })),
        y);
  }
  function ee() {
    b = !0;
    let e = v;
    ((v = null), (y = null), e?.());
  }
  function beginNavigation() {
    return ((d += 1), (activeNavigationId += 1), (c = activeNavigationId), (u = null), activeNavigationId);
  }
  function getActiveNavigationId() {
    return activeNavigationId;
  }
  function w() {
    return ((o += 1), o);
  }
  function hasBrowserRouterState() {
    return g !== null;
  }
  function isCurrentNavigation(e) {
    return e === activeNavigationId;
  }
  function beginPendingBrowserRouterState() {
    let e = x();
    _ && !_.settled && ((_.settled = !0), _.resolve(getCurrentStateForApproval()));
    let resolve,
      promise = new Promise((e) => {
        resolve = e;
      });
    if (!resolve) throw Error(`[vinext] Failed to initialize browser router promise`);
    let r = {
      promise: promise,
      resolve: resolve,
      settled: !1,
    };
    return ((_ = r), e(promise), r);
  }
  function O(pendingRouterState) {
    !pendingRouterState || pendingRouterState.settled || ((pendingRouterState.settled = !0), pendingRouterState.resolve(getCurrentStateForApproval()), _ === pendingRouterState && (_ = null));
  }
  function k(e, pendingRouterState) {
    (O(pendingRouterState), isCurrentNavigation(e) && ((c = null), (u = null), clearPendingPathname(e)));
  }
  function A(renderId, t) {
    t && m.set(renderId, t);
  }
  function j(renderId) {
    for (let [item, r] of m)
      item > renderId ||
        (m.delete(item),
        item === renderId
          ? r()
          : n(void 0, {
              releaseSnapshot: !0,
            }));
  }
  function M(renderId, t) {
    for (let [item, r] of map) {
      if (item > renderId) continue;
      map.delete(item);
      let i = t && item === renderId;
      (i && r.committedState !== null && r.onCommittedState?.(r.committedState), r.resolve(i));
    }
  }
  function clearCommittedNavigationFailureTargets(renderId) {
    for (let [item, a] of mapValue) item > renderId || (mapValue.delete(item), setPendingUrl(a));
  }
  async function hmrReplaceTree(nextElements, navigationSnapshot) {
    let i = ++d,
      a = u === `navigation`;
    if (!hasBrowserRouterState()) return;
    let pending = await buildCommitAsync({
      currentState: getCurrentStateForApproval(),
      nextElements: nextElements,
      navigationSnapshot: navigationSnapshot,
      operationLane: `hmr`,
      payloadOrigin: FRESH_ORIGIN,
      renderId: w(),
      type: `replace`,
    });
    if (i !== d || a || !hasBrowserRouterState()) return;
    let s = commitPending({
      currentState: getCurrentStateForApproval(),
      pending: pending,
      routeManifest: e.getRouteManifest?.() ?? null,
      targetHref: pathWithSearch(navigationSnapshot),
    });
    s.approvedCommit ? F(s.approvedCommit) : s.decision.disposition === `hard-navigate` && performHardNavigation(pathWithSearch(navigationSnapshot));
  }
  function NavigationCommitSignal({ renderId, children }) {
    return (
      (0, React.useInsertionEffect)(() => {
        clearCommittedNavigationFailureTargets(renderId);
      }, [renderId]),
      (0, React.useLayoutEffect)(
        () => (
          j(renderId),
          M(renderId, !0),
          () => {
            M(renderId, !1);
          }
        ),
        [renderId],
      ),
      children
    );
  }
  function ie(renderId, approvedCommit, pendingRouterState, r) {
    let i = x(),
      a = map.get(renderId),
      o = (committedState) => (a && (a.committedState = committedState), committedState);
    if (pendingRouterState) {
      if (pendingRouterState.settled) return;
      let e = o(applyApprovedCommit(getCurrentStateForApproval(), approvedCommit));
      ((pendingRouterState.settled = !0),
        pendingRouterState.resolve(e),
        _ === pendingRouterState && (_ = null),
        r === `synchronous` &&
          (0, ReactDOM.flushSync)(() => {
            i(e);
          }));
      return;
    }
    if (r === `synchronous`) {
      (0, ReactDOM.flushSync)(() => {
        i(o(applyApprovedCommit(getCurrentStateForApproval(), approvedCommit)));
      });
      return;
    }
    (0, React.startTransition)(() => {
      i(o(applyApprovedCommit(getCurrentStateForApproval(), approvedCommit)));
    });
  }
  function F(approvedCommit) {
    x()(applyApprovedCommit(getCurrentStateForApproval(), approvedCommit));
  }
  function ae(e) {
    let operation = {
      id: e.renderId,
      lane: `traverse`,
      startedVisibleCommitVersion: e.currentState.visibleCommitVersion,
      state: `pending`,
    };
    return {
      action: {
        bfcacheIds: e.restoredState.bfcacheIds,
        elements: e.restoredState.elements,
        interception: e.restoredState.interception,
        interceptionContext: e.restoredState.interceptionContext,
        layoutFlags: e.restoredState.layoutFlags,
        layoutIds: e.restoredState.layoutIds,
        navigationSnapshot: e.restoredState.navigationSnapshot,
        operation: operation,
        previousNextUrl: e.restoredState.previousNextUrl,
        renderId: e.renderId,
        rootLayoutTreePath: e.restoredState.rootLayoutTreePath,
        reuseCurrentBfcacheIds: !1,
        routeId: e.restoredState.routeId,
        skippedLayoutIds: [],
        slotBindings: e.restoredState.slotBindings,
        type: `traverse`,
      },
      interception: e.restoredState.interception,
      interceptionContext: e.restoredState.interceptionContext,
      previousNextUrl: e.restoredState.previousNextUrl,
      rootLayoutTreePath: e.restoredState.rootLayoutTreePath,
      routeId: e.restoredState.routeId,
      restoredHistorySnapshot: !0,
      skippedLayoutIds: [],
    };
  }
  function restoreHistorySnapshotVisibleState(props) {
    if (!targetParamsFor(t, props.state.navigationSnapshot, props.targetHref)) return !1;
    let currentState = getCurrentStateForApproval(),
      pending = ae({
        currentState: currentState,
        renderId: w(),
        restoredState: props.state,
      }),
      a = planNavigationCommit({
        activeNavigationId: activeNavigationId,
        currentState: currentState,
        pending: pending,
        routeManifest: i(),
        startedNavigationId: props.navId,
        targetHref: props.targetHref,
      });
    return a.approvedCommit === null ? !1 : (props.beforeCommit?.(), F(a.approvedCommit), !0);
  }
  function oe(e) {
    isServerAction(e?.revalidation ?? `none`) && e?.onDiscardedRevalidation?.();
  }
  function se(targetHref) {
    try {
      let url = new URL(window.location.href),
        urlValue = new URL(targetHref, url.href);
      return urlValue.origin === url.origin && urlValue.pathname === url.pathname && urlValue.search !== url.search && urlValue.hash !== ``;
    } catch {
      return !1;
    }
  }
  function ce(e) {
    return e.actionType === `traverse` || e.historyUpdateMode === void 0 || e.scrollIntent?.hash == null
      ? !1
      : se(e.targetHref);
  }
  async function renderNavigationPayload(e) {
    e.navId === c && (u = e.operationLane);
    let renderId = w(),
      a = pendingUrlFor(e.targetHref);
    a && mapValue.set(renderId, a);
    let o,
      promise = new Promise((resolve) => {
        ((o = resolve),
          map.set(renderId, {
            committedState: null,
            onCommittedState: e.onCommittedState,
            resolve: resolve,
          }));
      }),
      d = !1;
    try {
      let n = {
          currentState: e.navigationInitiationState,
          navigationCommitKind: e.navigationCommitKind,
          navigationId: e.navId,
          navigationSnapshot: e.navigationSnapshot,
          operationLane: e.operationLane,
          payloadOrigin: e.payloadOrigin,
          previousNextUrl: e.previousNextUrl,
          renderId: renderId,
          restoredBfcacheIds: e.restoredBfcacheIds,
          reuseCurrentBfcacheIds: e.reuseCurrentBfcacheIds,
          type: e.actionType,
        },
        pending =
          e.nextElements instanceof Promise
            ? await buildCommitAsync({
                ...n,
                nextElements: e.nextElements,
              })
            : buildCommit({
                ...n,
                nextElements: e.nextElements,
              }),
        l = planNavigationCommit({
          activeNavigationId: activeNavigationId,
          currentState: getCurrentStateForApproval(),
          pending: pending,
          routeManifest: i(),
          startedNavigationId: e.navId,
          targetHref: e.targetHref,
        });
      if (l.decision.disposition === `no-commit`)
        return (
          O(e.pendingRouterState),
          mapValue.delete(renderId),
          a && setPendingUrl(a),
          map.delete(renderId),
          o?.(!1),
          scrollIntentFor(e.scrollIntent ?? null),
          `no-commit`
        );
      if (l.decision.disposition === `hard-navigate`)
        return (
          O(e.pendingRouterState),
          mapValue.delete(renderId),
          map.delete(renderId),
          scrollIntentFor(e.scrollIntent ?? null),
          performHardNavigation(e.targetHref) ? `hard-navigate` : (a && setPendingUrl(a), `no-commit`)
        );
      let approvedCommit = l.approvedCommit;
      if (approvedCommit === null) throw Error(`[vinext] Commit decision did not approve a visible commit`);
      (A(
        renderId,
        e.createNavigationCommitEffect({
          bfcacheIds: approvedCommit.action.bfcacheIds,
          href: e.targetHref,
          historyUpdateMode: e.historyUpdateMode,
          navId: e.navId,
          params: e.params,
          previousNextUrl: approvedCommit.previousNextUrl,
          targetHistoryIndex: e.targetHistoryIndex,
        }),
      ),
        commitScrollIntent(e.scrollIntent, renderId),
        retainNavigationSnapshot(),
        (d = !0),
        ie(renderId, approvedCommit, e.pendingRouterState, ce(e) ? `synchronous` : (e.visibleCommitMode ?? `transition`)));
    } catch (error) {
      throw (mapValue.delete(renderId), m.delete(renderId), map.delete(renderId), d && n(e.navId), O(e.pendingRouterState), o?.(!1), error);
    }
    return promise.then((result) => (result ? `committed` : `no-commit`));
  }
  async function commitSameUrlNavigatePayload(nextElements, navigationSnapshot, n, o, c) {
    let currentState = o ?? getCurrentStateForApproval(),
      startedNavigationId = c?.startedNavigationId ?? activeNavigationId,
      targetHref = c?.targetHref ?? window.location.href,
      {
        approvedCommit,
        decision,
        pending,
        trace,
      } = await commitNavigation({
        activeNavigationId: activeNavigationId,
        currentState: currentState,
        getActiveNavigationId: () => activeNavigationId,
        getCurrentStateForApproval: getCurrentStateForApproval,
        navigationSnapshot: navigationSnapshot,
        nextElements: nextElements,
        renderId: w(),
        operationLane: refreshKind(c?.revalidation ?? `none`),
        payloadOrigin: FRESH_ORIGIN,
        startedNavigationId: startedNavigationId,
        routeManifest: i(),
        targetHref: targetHref,
        type: `navigate`,
      });
    if (decision.disposition === `hard-navigate`) {
      performHardNavigation(targetHref);
      return;
    }
    if (approvedCommit) {
      let e = planNavigationCommit({
        activeNavigationId: activeNavigationId,
        currentState: getCurrentStateForApproval(),
        pending,
        routeManifest: i(),
        startedNavigationId: startedNavigationId,
        targetHref: targetHref,
      });
      if (e.decision.disposition === `hard-navigate`) {
        performHardNavigation(targetHref);
        return;
      }
      if (e.approvedCommit) {
        let approvedCommit = e.approvedCommit;
        ((0, React.startTransition)(() => {
          F(approvedCommit);
        }),
          a(approvedCommit.previousNextUrl, approvedCommit.action.bfcacheIds));
      } else oe(c);
    } else decision.disposition === `no-commit` && oe(c);
    if (n) {
      if (!n.ok) throw n.data;
      return n.data;
    }
  }
  function attachBrowserRouterState(e, t) {
    return (
      (h = e),
      (g = t),
      ee(),
      () => {
        (h === e && (h = null), g === t && ((g = null), (b = !1)));
      }
    );
  }
  return {
    beginNavigation: beginNavigation,
    getActiveNavigationId: getActiveNavigationId,
    hasBrowserRouterState: hasBrowserRouterState,
    getBrowserRouterState: getCurrentStateForApproval,
    isCurrentNavigation: isCurrentNavigation,
    performHardNavigation: performHardNavigation,
    waitForBrowserRouterStateReady: waitForBrowserRouterStateReady,
    attachBrowserRouterState: attachBrowserRouterState,
    beginPendingBrowserRouterState: beginPendingBrowserRouterState,
    finalizeNavigation: k,
    restoreHistorySnapshotVisibleState: restoreHistorySnapshotVisibleState,
    renderNavigationPayload: renderNavigationPayload,
    commitSameUrlNavigatePayload: commitSameUrlNavigatePayload,
    hmrReplaceTree: hmrReplaceTree,
    drainPrePaintEffects: j,
    clearCommittedNavigationFailureTargets: clearCommittedNavigationFailureTargets,
    NavigationCommitSignal: NavigationCommitSignal,
  };
}
var FORM_STATE_KEY = `__VINEXT_RSC_FORM_STATE__`;
function takeFormState(e) {
  let t = e.__VINEXT_RSC_FORM_STATE__ ?? null;
  return (delete e[FORM_STATE_KEY], t);
}
function hydrateOptions(e) {
  let t = {
    formState: e.formState,
    ...(e.onRecoverableError
      ? {
          onRecoverableError: e.onRecoverableError,
        }
      : {}),
    onUncaughtError: e.onUncaughtError,
  };
  return e.onCaughtError
    ? {
        ...t,
        onCaughtError: e.onCaughtError,
      }
    : t;
}
function hydrateApp(e) {
  let t;
  if (
    (e.startTransition(() => {
      t = e.hydrateRoot(e.container, e.children, e.options);
    }),
    t === void 0)
  )
    throw Error(`[vinext] React.startTransition did not synchronously start hydration`);
  return t;
}
function pathSearchHashOf(e) {
  let url = new URL(e);
  return `${url.pathname}${url.search}${url.hash}`;
}
function plainParams(e) {
  if (!e || typeof e != `object`) return e;
  let t = {};
  for (let [item, r] of Object.entries(e)) item === `__vinext_scrollX` || item === `__vinext_scrollY` || (t[item] = r);
  return Object.keys(t).length > 0 ? t : null;
}
var HistoryController = class {
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  constructor(e) {
    ((this.#t = e.readHistoryState),
      (this.#n = e.readCurrentHref),
      (this.#r = e.pushHistoryState),
      (this.#i = e.replaceHistoryState),
      (this.#a = e.readVisibleNavigationMetadata),
      (this.#e = new BfcacheVersions({
        initialHistoryState: e.initialHistoryState,
        maxHistoryStateSnapshots: e.maxHistoryStateSnapshots,
      })),
      (this.#o = historyIndexOf(e.initialHistoryState) ?? 0),
      (this.#s = this.#o));
  }
  get currentHistoryTraversalIndex() {
    return this.#o;
  }
  allocateNavigationHistoryTraversalIndex(historyUpdateMode) {
    switch (historyUpdateMode) {
      case `push`:
        return this.#s + 1;
      case `replace`:
        return this.#o;
      case void 0:
        return null;
      default:
        throw Error(`[vinext] Unknown history update mode: ` + String(historyUpdateMode));
    }
  }
  commitHistoryTraversalIndex(a) {
    ((this.#o = a), a !== null && (this.#s = Math.max(this.#s, a)));
  }
  commitTraversalIndexFromHistoryState(historyState) {
    this.commitHistoryTraversalIndex(historyIndexOf(historyState));
  }
  resolveTraversalIntent(historyState) {
    return historyDirection({
      currentHistoryIndex: this.#o,
      historyState: historyState,
    });
  }
  readCurrentBfcacheVersionHistoryIds(e) {
    return this.#e.readCurrentBfcacheVersionHistoryIds(e);
  }
  isCacheInvalidationGuarded() {
    return this.#e.isCacheInvalidationGuarded();
  }
  isCurrentBfcacheVersion(e) {
    return this.#e.isCurrentBfcacheVersion(e);
  }
  beginCacheInvalidationGuard() {
    return this.#e.beginCacheInvalidationGuard();
  }
  invalidateRestorableClientState() {
    this.#e.invalidateClientState();
  }
  rememberHistoryStateSnapshot(state) {
    this.#e.rememberHistoryStateSnapshot({
      historyIndex: this.#o,
      state: state,
    });
  }
  commitHashOnlyNavigation(e, historyUpdateMode, n) {
    let traversalIndex = this.allocateNavigationHistoryTraversalIndex(historyUpdateMode),
      i = this.#t(),
      a = this.#a(),
      previousNextUrl = a ? a.previousNextUrl : previousNextUrlOf(i),
      bfcacheIds = a ? a.bfcacheIds : this.#e.readCurrentBfcacheVersionHistoryIds(i),
      c = withHistoryMetadata(this.#c(historyUpdateMode, n), {
        bfcacheIds: bfcacheIds,
        bfcacheVersion: bfcacheIds === null ? void 0 : this.#e.currentBfcacheVersion,
        previousNextUrl: previousNextUrl,
        traversalIndex: traversalIndex,
      });
    (historyUpdateMode === `replace` ? this.#i(c, e) : this.#r(c, e), this.commitHistoryTraversalIndex(traversalIndex));
  }
  #c(historyUpdateMode, t) {
    if (historyUpdateMode !== `replace`) return null;
    let n = this.#t();
    return t ? plainParams(n) : n;
  }
  commitNavigationHistory(e) {
    let t = this.#n(),
      origin = new URL(t).origin,
      href = new URL(e.href, origin).href,
      i = e.historyUpdateMode === `replace`,
      a =
        e.targetHistoryIndex === void 0
          ? this.allocateNavigationHistoryTraversalIndex(e.historyUpdateMode)
          : e.targetHistoryIndex,
      o = withHistoryMetadata(i ? this.#t() : null, {
        bfcacheIds: e.bfcacheIds,
        bfcacheVersion: this.#e.currentBfcacheVersion,
        previousNextUrl: e.previousNextUrl,
        traversalIndex: a,
      }),
      s = !1;
    (e.historyUpdateMode === `replace` && t !== href
      ? (e.stageClientParams(), this.#i(o, e.href), (s = !0), this.commitHistoryTraversalIndex(a))
      : e.historyUpdateMode === `push` &&
        t !== href &&
        (e.stageClientParams(), this.#r(o, e.href), (s = !0), this.commitHistoryTraversalIndex(a)),
      s ||
        (this.syncCurrentHistoryStatePreviousNextUrl(e.previousNextUrl, e.bfcacheIds),
        e.stageClientParams(),
        e.targetHistoryIndex !== void 0 && this.commitHistoryTraversalIndex(e.targetHistoryIndex)));
  }
  syncCurrentHistoryStatePreviousNextUrl(previousNextUrl, bfcacheIds) {
    if (this.#l(this.#t(), previousNextUrl, bfcacheIds)) return;
    let n = withHistoryMetadata(this.#t(), {
      bfcacheIds: bfcacheIds,
      bfcacheVersion: bfcacheIds === void 0 ? void 0 : this.#e.currentBfcacheVersion,
      previousNextUrl: previousNextUrl,
    });
    (this.#i(n), !this.#l(this.#t(), previousNextUrl, bfcacheIds) && this.#i(n));
  }
  #l(state, previousNextUrl, bfcacheIds) {
    return previousNextUrlOf(state) === previousNextUrl && (bfcacheIds === void 0 || (sameParams(bfcacheIdsOf(state), bfcacheIds) && this.#e.isCurrentBfcacheVersion(state)));
  }
  writeBootstrapHistoryMetadata() {
    this.#i(
      withHistoryMetadata(this.#t(), {
        previousNextUrl: null,
        traversalIndex: this.#o,
      }),
      pathSearchHashOf(this.#n()),
    );
  }
  writeHydratedHistoryMetadata(e) {
    this.#i(
      withHistoryMetadata(this.#t(), {
        bfcacheIds: e.bfcacheIds,
        bfcacheVersion: this.#e.currentBfcacheVersion,
        previousNextUrl: e.previousNextUrl,
        traversalIndex: this.#o,
      }),
    );
  }
  restoreHistorySnapshot(e) {
    let historyStateSnapshotRestore = this.#e.resolveHistoryStateSnapshotRestore(e.historyState);
    return historyStateSnapshotRestore.kind === `skip`
      ? !1
      : e.approveVisibleRestore({
          state: historyStateSnapshotRestore.state,
          beforeCommit: () => {
            (this.commitHistoryTraversalIndex(historyStateSnapshotRestore.targetHistoryIndex),
              e.stageClientParams(historyStateSnapshotRestore.state.navigationSnapshot.params));
          },
        });
  }
};
function sameParams(e, bfcacheIds) {
  if (e === bfcacheIds) return !0;
  if (e === null || bfcacheIds === null) return !1;
  let n = Object.entries(e),
    r = Object.entries(bfcacheIds);
  return n.length === r.length ? n.every(([e, n]) => bfcacheIds[e] === n) : !1;
}
var TRAVERSE_CACHE_MS = 30 * 6e4;
function visitedEntry(matrix) {
  return {
    createdAt: matrix.now,
    ...(matrix.elements
      ? {
          elements: matrix.elements,
        }
      : {}),
    expiresAt: expiresAt(matrix.now, matrix.response, matrix.fallbackTtlMs ?? 3e5),
    mountedSlotsHeader: matrix.mountedSlotsHeader ?? null,
    params: matrix.params,
    response: matrix.response,
  };
}
function canUseVisited(entry, t) {
  return t.navigationKind === `refresh`
    ? !1
    : t.navigationKind === `traverse`
      ? t.now - entry.createdAt < TRAVERSE_CACHE_MS
      : entry.expiresAt > t.now;
}
function visitedUrl(rscUrl) {
  try {
    let url = new URL(rscUrl, `http://vinext.local`);
    return (stripRscQuery(url), `${url.pathname}${url.search}`);
  } catch {
    return null;
  }
}
function splitVisitedKey(rscUrl) {
  let t = rscUrl.indexOf(`\0`);
  return t === -1
    ? {
        interceptionContext: null,
        rscUrl: rscUrl,
      }
    : {
        interceptionContext: rscUrl.slice(t + 1),
        rscUrl: rscUrl.slice(0, t),
      };
}
function findVisited(vISITED_CACHE, rscUrl, interceptionContext) {
  let cacheKey = AppElements.encodeCacheKey(rscUrl, interceptionContext),
    i = vISITED_CACHE.get(cacheKey);
  if (i)
    return {
      cacheKey: cacheKey,
      entry: i,
    };
  let a = visitedUrl(rscUrl);
  if (a === null) return null;
  for (let [cacheKey, entry] of vISITED_CACHE) {
    let e = splitVisitedKey(cacheKey);
    if (e.interceptionContext === interceptionContext && visitedUrl(e.rscUrl) === a)
      return {
        cacheKey: cacheKey,
        entry: entry,
      };
  }
  return null;
}
function dropVisited(vISITED_CACHE, visibleRscUrl, interceptionContext) {
  let visited = findVisited(vISITED_CACHE, visibleRscUrl, interceptionContext);
  return visited ? vISITED_CACHE.delete(visited.cacheKey) : !1;
}
function hasScrollState(state) {
  return !!(state && typeof state == `object` && `__vinext_scrollY` in state);
}
function restoreTraverseScroll(e, state) {
  let activeNavigationId = e.getActiveNavigationId();
  (e.markScrollRestoreConsumed(activeNavigationId),
    e.restorePopstateScrollPosition(state, {
      shouldContinue: () => e.isCurrentNavigation(activeNavigationId),
    }));
}
function nextFrame(e) {
  if (typeof window.requestAnimationFrame == `function`) {
    window.requestAnimationFrame(e);
    return;
  }
  queueMicrotask(e);
}
function traverseInfo(state) {
  return {
    direction: `unknown`,
    historyState: state,
    targetHistoryIndex: historyIndexOf(state),
  };
}
function transitionStartHandler(e) {
  return (t) => {
    e.notifyAppRouterTransitionStart(window.location.href);
    let VINEXT_RSC_PENDING__ =
        e.getNavigate()?.(window.location.href, 0, `traverse`, void 0, void 0, !1, traverseInfo(t.state)) ?? Promise.resolve(),
      activeNavigationId = e.getActiveNavigationId();
    e.setPendingNavigation(VINEXT_RSC_PENDING__);
    let i = hasScrollState(t.state),
      a = () => e.isCurrentNavigation(activeNavigationId) && !e.shouldSkipScrollRestore(activeNavigationId);
    (i &&
      nextFrame(() => {
        a() &&
          e.restorePopstateScrollPosition(t.state, {
            shouldContinue: a,
          });
      }),
      VINEXT_RSC_PENDING__.finally(() => {
        (a() && !i && e.restorePopstateScrollPosition(t.state),
          e.getPendingNavigation() === VINEXT_RSC_PENDING__ && e.setPendingNavigation(null));
      }));
  };
}
function hasErrorBoundaryProps(e) {
  if (!isPlainObject(e.errorBoundary)) return !1;
  let props = e.errorBoundary.props;
  return isPlainObject(props) && props.isImplicitRootErrorBoundary === !0;
}
function logCaughtError(thrownValue, t) {
  (console.error(thrownValue),
    t?.componentStack &&
      console.error(
        `The above error occurred in a React component:
` + t.componentStack,
      ));
}
function reportUncaught(e) {
  if (typeof globalThis.reportError == `function`) {
    globalThis.reportError(e);
    return;
  }
  console.error(e);
}
function uncaughtErrorHandler() {
  return (e) => {
    reportUncaught(e);
  };
}
function caughtErrorHandler(onUncaughtError) {
  return (thrownValue, n) => {
    if (!isNavigationDigest(thrownValue)) {
      if (hasErrorBoundaryProps(n)) {
        onUncaughtError(thrownValue, n);
        return;
      }
      logCaughtError(thrownValue, n);
    }
  };
}
function reportRecoverable(e) {
  reportUncaught(e instanceof Error && e.cause !== void 0 ? e.cause : e);
}
function commitGate() {
  let e = `pending`,
    t = null,
    n = null,
    r = () => {
      if ((e !== `committed` && e !== `complete`) || t === null) return;
      let r = t;
      ((t = null), (n = r()));
    };
  return {
    commit() {
      e === `pending` && ((e = `committed`), r());
    },
    complete() {
      e === `committed` && (e = `complete`);
    },
    fail() {
      e === `complete` || e === `invalidated` || ((e = `invalidated`), (t = null), n?.(), (n = null));
    },
    invalidate() {
      e !== `invalidated` && ((e = `invalidated`), (t = null), n?.(), (n = null));
    },
    publish(n) {
      e !== `invalidated` && ((t = n), r());
    },
  };
}
function navigationCacheKey(e) {
  return e.navigationKind !== `navigate` || e.bypassNavigationCache
    ? null
    : (e.peek ?? cachedSnapshot)(e.targetPathAndSearch, e.interceptionContext, e.mountedSlotsHeader, {
        additionalRscUrls: e.additionalRscUrls,
      });
}
function normalizedResponseUrl(responseUrl, t) {
  if (!responseUrl) return null;
  try {
    let url = new URL(responseUrl, t);
    return (stripRscQuery(url), `${url.pathname}${url.search}`);
  } catch {
    return null;
  }
}
function sameOrigin(responseUrl, t) {
  try {
    return new URL(responseUrl, t).origin === new URL(t).origin;
  } catch {
    return !1;
  }
}
function sameOriginHref(responseUrl, t) {
  try {
    let url = new URL(responseUrl, t);
    if (url.origin === new URL(t).origin) return `${url.pathname}${url.search}`;
  } catch {}
  return responseUrl;
}
function responseRedirected(e) {
  let t = normalizedResponseUrl(e.responseUrl, e.origin);
  return t !== null && sameOrigin(e.responseUrl, e.origin) && e.additionalRscUrls.some((additionalRscUrl) => normalizedResponseUrl(additionalRscUrl, e.origin) === t)
    ? e.visibleRscUrl
    : sameOriginHref(e.responseUrl, e.origin);
}
function withoutPrepared(snapshot, url) {
  let { expiresAt, preparedElements, ...i } = snapshot;
  return {
    expiresAt,
    preparedElements,
    snapshot: {
      ...i,
      url: url,
    },
  };
}
function withExpiry(response, expiresAt) {
  return expiresAt === void 0
    ? response
    : {
        ...response,
        expiresAt: expiresAt,
      };
}
var ROUTE_TRIE_CACHE = new WeakMap(),
  NEVER = new Promise(() => {});
function routeKey(e) {
  return `${e.routeId}\0${e.interceptionContext ?? ``}\0${e.mountedSlotsHeader ?? ``}`;
}
function cacheEntryKey(e) {
  return `${e.cacheKey}\0${e.interceptionContext ?? ``}\0${e.mountedSlotsHeader ?? ``}`;
}
function trieNode() {
  return {
    catchAllChild: null,
    dynamicChild: null,
    optionalCatchAllChild: null,
    route: null,
    staticChildren: new Map(),
  };
}
function buildRouteTrie(routeManifest) {
  let t = trieNode();
  for (let route of routeManifest.segmentGraph.routes.values()) {
    let e = t,
      patternParts = route.patternParts;
    if (patternParts.length === 0) {
      e.route ??= route;
      continue;
    }
    for (let [item, i] of patternParts.entries()) {
      let a = item === patternParts.length - 1;
      if (i.startsWith(`:`) && i.endsWith(`+`)) {
        a &&
          e.catchAllChild === null &&
          (e.catchAllChild = {
            paramName: i.slice(1, -1),
            route: route,
          });
        break;
      }
      if (i.startsWith(`:`) && i.endsWith(`*`)) {
        a &&
          e.optionalCatchAllChild === null &&
          (e.optionalCatchAllChild = {
            paramName: i.slice(1, -1),
            route: route,
          });
        break;
      }
      if (i.startsWith(`:`)) {
        let paramName = i.slice(1);
        (e.dynamicChild === null
          ? (e.dynamicChild = {
              node: trieNode(),
              paramName: paramName,
            })
          : e.dynamicChild.paramName,
          (e = e.dynamicChild.node),
          a && (e.route ??= route));
        continue;
      }
      let get = e.staticChildren.get(i);
      (get === void 0 && ((get = trieNode()), e.staticChildren.set(i, get)), (e = get), a && (e.route ??= route));
    }
  }
  return t;
}
function routeTrieFor(routeManifest) {
  let get = ROUTE_TRIE_CACHE.get(routeManifest);
  if (get) return get;
  let routeTrie = buildRouteTrie(routeManifest);
  return (ROUTE_TRIE_CACHE.set(routeManifest, routeTrie), routeTrie);
}
function matchTrie(e, list, n, r) {
  if (n === list.length)
    return e.route === null
      ? e.optionalCatchAllChild === null
        ? null
        : {
            route: e.optionalCatchAllChild.route,
            params: objectFrom(r),
          }
      : {
          route: e.route,
          params: objectFrom(r),
        };
  let i = list[n],
    a = e.staticChildren.get(i);
  if (a !== void 0) return matchTrie(a, list, n + 1, r);
  if (e.dynamicChild !== null) {
    r.push([e.dynamicChild.paramName, i]);
    let a = matchTrie(e.dynamicChild.node, list, n + 1, r);
    if (a !== null) return a;
    r.pop();
  }
  if (e.catchAllChild !== null) {
    let i = objectFrom(r);
    return (
      (i[e.catchAllChild.paramName] = list.slice(n)),
      {
        route: e.catchAllChild.route,
        params: i,
      }
    );
  }
  if (e.optionalCatchAllChild !== null) {
    let i = objectFrom(r);
    return (
      (i[e.optionalCatchAllChild.paramName] = list.slice(n)),
      {
        route: e.optionalCatchAllChild.route,
        params: i,
      }
    );
  }
  return null;
}
function parseHref(href, basePath) {
  let url;
  try {
    url = new URL(href, `https://vinext.local`);
  } catch {
    return null;
  }
  stripRscQuery(url);
  let r = stripBasePath(stripRscSuffix(url.pathname), basePath);
  return pathSegments(r === `` ? `/` : r);
}
function matchManifest(e) {
  let href = parseHref(e.href, e.basePath);
  if (href === null) return null;
  let n = matchTrie(routeTrieFor(e.routeManifest), href, 0, []);
  return n === null ? null : (decodeParams(n.params), n);
}
function assignInto(e, i) {
  for (let [item, r] of Object.entries(i)) e[item] = r;
}
function routeParams(e) {
  let t = {
    ...e.match.params,
  };
  for (let item of e.routeManifest.segmentGraph.slotBindings.values()) {
    if (item.routeId !== e.match.route.id || item.state !== `active`) continue;
    let slotPatternParts = item.slotPatternParts;
    if (!slotPatternParts) continue;
    let i = matchPattern(e.urlParts, slotPatternParts);
    i && assignInto(t, i);
  }
  return t;
}
function containsPromise(e, t = 0) {
  if (t > 100) return !1;
  if (Array.isArray(e)) return e.some((item) => containsPromise(item, t + 1));
  if (!(0, React.isValidElement)(e)) return !1;
  let get = Reflect.get(e, `props`);
  return e.type === React.Suspense && isPlainObject(get) && Reflect.get(get, `fallback`) != null
    ? !0
    : isPlainObject(get)
      ? containsPromise(Reflect.get(get, `children`), t + 1)
      : !1;
}
function pageElementIds(elements, route) {
  let set = new Set();
  route.pageId && Object.hasOwn(elements, route.pageId) && set.add(route.pageId);
  for (let slotId of route.slotIds) {
    let elementKey = AppElements.parseElementKey(slotId);
    elementKey?.kind === `slot` && elementKey.name === `children` && Object.hasOwn(elements, slotId) && set.add(slotId);
  }
  for (let item of Object.keys(elements)) AppElements.parseElementKey(item)?.kind === `page` && set.add(item);
  return Array.from(set).sort();
}
function Suspend() {
  throw NEVER;
}
function optimisticElements(matrix) {
  let t = matchManifest({
    basePath: matrix.basePath,
    href: matrix.href,
    routeManifest: matrix.routeManifest,
  });
  if (t === null || (!matrix.allowLoadingShell && !t.route.isDynamic) || matrix.interceptionContext !== null) return null;
  let metadata = AppElements.readMetadata(matrix.elements);
  if (metadata.interception !== null || metadata.interceptionContext !== null) return null;
  let r = matrix.elements[metadata.routeId];
  if (
    (!matrix.allowLoadingShell && !containsPromise(r)) ||
    (matrix.allowLoadingShell && matrix.elements.__prefetchLoadingShell !== `LoadingBoundary`) ||
    (matrix.allowLoadingShell && r == null)
  )
    return null;
  let i = pageElementIds(matrix.elements, t.route);
  return i.length === 0
    ? null
    : {
        elements: matrix.elements,
        mountedSlotsHeader: matrix.mountedSlotsHeader,
        pageElementIds: i,
        routeId: t.route.id,
      };
}
function withSuspendedPages(template) {
  let t = {
    ...template.elements,
  };
  for (let pageElementId of template.pageElementIds) t[pageElementId] = (0, React.createElement)(Suspend);
  return t;
}
function optimisticNavigation(e) {
  if (e.interceptionContext !== null) return null;
  let urlParts = parseHref(e.href, e.basePath);
  if (urlParts === null) return null;
  let match = matchManifest({
    basePath: e.basePath,
    href: e.href,
    routeManifest: e.routeManifest,
  });
  if (match === null) return null;
  let template = e.templates.get(
    routeKey({
      interceptionContext: e.interceptionContext,
      mountedSlotsHeader: e.mountedSlotsHeader,
      routeId: match.route.id,
    }),
  );
  return template === void 0 || template.mountedSlotsHeader !== e.mountedSlotsHeader
    ? null
    : {
        elements: withSuspendedPages(template),
        params: routeParams({
          match: match,
          routeManifest: e.routeManifest,
          urlParts: urlParts,
        }),
        template: template,
      };
}
var WHITESPACE_RE = /[\t\n\f\r ]+/;
function hasToken(e, t) {
  return e === null ? !1 : e.split(WHITESPACE_RE).some((item) => item.length > 0 && item.toLowerCase() === t.toLowerCase());
}
function mediaMatches(e, attribute) {
  for (let item of e.split(/\s+/)) {
    if (item === attribute) return !0;
    try {
      let url = new URL(item, window.location.href),
        urlValue = new URL(attribute, window.location.href);
      if (url.href === urlValue.href) return !0;
    } catch {}
  }
  return !1;
}
function isStylesheetLink(item) {
  return (
    hasToken(item.getAttribute(`rel`), `stylesheet`) &&
    item.hasAttribute(`href`) &&
    (item.hasAttribute(`data-precedence`) || item.hasAttribute(`precedence`))
  );
}
function inlineStyles() {
  let elements = document.head.querySelectorAll(`style[data-vinext-inline-css][data-href]`);
  if (elements.length === 0) return;
  let t = document.head.querySelectorAll(`link[rel][href]`);
  for (let item of t) {
    if (!isStylesheetLink(item)) continue;
    let attribute = item.getAttribute(`href`);
    if (attribute)
      for (let element of elements) {
        let e = element.getAttribute(`data-href`);
        if (e && mediaMatches(e, attribute)) {
          item.remove();
          break;
        }
      }
  }
}
var ReactDOMClient = requireReactDOMClient();
function asCached(e) {
  return e;
}
function memoize(e, t) {
  let n = t?.keyFn ?? ((...e) => e[0]),
    r = t?.cache ?? new Map();
  return asCached(function (...t) {
    let i = n(...t),
      a = r.get(i);
    if (a !== void 0) return a;
    let o = e.apply(this, t);
    return (r.set(i, o), o);
  });
}
function stripCacheSuffix(e) {
  return e.split(`$$cache=`)[0];
}
function installRscRequire() {
  globalThis.__vite_rsc_require__ = (e) =>
    e.startsWith(`$$server:`)
      ? ((e = e.slice(9)), globalThis.__vite_rsc_server_require__(e))
      : globalThis.__vite_rsc_client_require__(e);
}
var _rscRequireInstalled = !1;
function setupRscClient(e) {
  if (_rscRequireInstalled) return;
  _rscRequireInstalled = !0;
  let vite_rsc_client_require__ = memoize((t) => e.load(stripCacheSuffix(t)));
  ((globalThis.__vite_rsc_client_require__ = vite_rsc_client_require__), installRscRequire());
}
var reactServerDomClient = __commonJS((e) => {
    var t = requireReactDOM(),
      n = {
        stream: !0,
      },
      hasOwnProperty = Object.prototype.hasOwnProperty;
    function a(bundlerConfig, list) {
      if (bundlerConfig) {
        var n = bundlerConfig[list[0]];
        if ((bundlerConfig = n && n[list[2]])) n = bundlerConfig.name;
        else {
          if (((bundlerConfig = n && n[`*`]), !bundlerConfig))
            throw Error(
              `Could not find the module "` +
                list[0] +
                `" in the React Server Consumer Manifest. This is probably a bug in the React Server Components bundler.`,
            );
          n = list[2];
        }
        return list.length === 4 ? [bundlerConfig.id, bundlerConfig.chunks, n, 1] : [bundlerConfig.id, bundlerConfig.chunks, n];
      }
      return list;
    }
    function o(serverReferenceConfig, id) {
      var n = ``,
        r = serverReferenceConfig[id];
      if (r) n = r.name;
      else {
        var i = id.lastIndexOf(`#`);
        if ((i !== -1 && ((n = id.slice(i + 1)), (r = serverReferenceConfig[id.slice(0, i)])), !r))
          throw Error(
            `Could not find the module "` +
              id +
              `" in the React Server Manifest. This is probably a bug in the React Server Components bundler.`,
          );
      }
      return r.async ? [r.id, r.chunks, n, 1] : [r.id, r.chunks, n];
    }
    var map = new Map();
    function c(e) {
      var vite_rsc_require__ = __vite_rsc_require__(e);
      return typeof vite_rsc_require__.then != `function` || vite_rsc_require__.status === `fulfilled`
        ? null
        : (vite_rsc_require__.then(
            function (result) {
              ((vite_rsc_require__.status = `fulfilled`), (vite_rsc_require__.value = result));
            },
            function (result) {
              ((vite_rsc_require__.status = `rejected`), (vite_rsc_require__.reason = result));
            },
          ),
          vite_rsc_require__);
    }
    function l() {}
    function u(list) {
      for (var t = list[1], n = [], j = 0; j < t.length; ) {
        var i = t[j++],
          a = t[j++],
          get = map.get(i);
        get === void 0
          ? (mapValue.set(i, a),
            (a = __webpack_chunk_load__(i)),
            n.push(a),
            (get = map.set.bind(map, i, null)),
            a.then(get, l),
            map.set(i, a))
          : get !== null && n.push(get);
      }
      return list.length === 4
        ? n.length === 0
          ? c(list[0])
          : Promise.all(n).then(function () {
              return c(list[0]);
            })
        : 0 < n.length
          ? Promise.all(n)
          : null;
    }
    function d(i) {
      var vite_rsc_require__ = __vite_rsc_require__(i[0]);
      if (i.length === 4 && typeof vite_rsc_require__.then == `function`)
        if (vite_rsc_require__.status === `fulfilled`) vite_rsc_require__ = vite_rsc_require__.value;
        else throw vite_rsc_require__.reason;
      if (i[2] === `*`) return vite_rsc_require__;
      if (i[2] === ``) return vite_rsc_require__.__esModule ? vite_rsc_require__.default : vite_rsc_require__;
      if (hasOwnProperty.call(vite_rsc_require__, i[2])) return vite_rsc_require__[i[2]];
    }
    var mapValue = new Map(),
      p = {}.u;
    ({}).u = function (e) {
      var get = mapValue.get(e);
      return get === void 0 ? p(e) : get;
    };
    var __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      $$typeof = Symbol.for(`react.transitional.element`),
      g = Symbol.for(`react.lazy`),
      asyncIterator = Symbol.asyncIterator;
    Array.isArray;
    var weakMap = new WeakMap();
    function y(a, id, bound) {
      weakMap.has(a) ||
        weakMap.set(a, {
          id: id,
          originalBind: a.bind,
          bound: bound,
        });
    }
    function b(e, callServer) {
      function a() {
        var e = Array.prototype.slice.call(arguments);
        return bound
          ? bound.status === `fulfilled`
            ? callServer(id, bound.value.concat(e))
            : Promise.resolve(bound).then(function (result) {
                return callServer(id, result.concat(e));
              })
          : callServer(id, e);
      }
      var id = e.id,
        bound = e.bound;
      return (y(a, id, bound), a);
    }
    function x(e, value, reason) {
      ((this.status = e), (this.value = value), (this.reason = reason));
    }
    ((x.prototype = Object.create(Promise.prototype)),
      (x.prototype.then = function (e, t) {
        switch (this.status) {
          case `resolved_model`:
            A(this);
            break;
          case `resolved_module`:
            j(this);
        }
        switch (this.status) {
          case `fulfilled`:
            typeof e == `function` && e(this.value);
            break;
          case `pending`:
          case `blocked`:
            (typeof e == `function` && (this.value === null && (this.value = []), this.value.push(e)),
              typeof t == `function` && (this.reason === null && (this.reason = []), this.reason.push(t)));
            break;
          case `halted`:
            break;
          default:
            typeof t == `function` && t(this.reason);
        }
      }));
    function _init(chunk) {
      switch (chunk.status) {
        case `resolved_model`:
          A(chunk);
          break;
        case `resolved_module`:
          j(chunk);
      }
      switch (chunk.status) {
        case `fulfilled`:
          return chunk.value;
        case `pending`:
        case `blocked`:
        case `halted`:
          throw chunk;
        default:
          throw chunk.reason;
      }
    }
    function C(list, value, n) {
      for (var j = 0; j < list.length; j++) {
        var i = list[j];
        typeof i == `function` ? i(value) : P(i, value, n);
      }
    }
    function ee(list, reason) {
      for (var j = 0; j < list.length; j++) {
        var i = list[j];
        typeof i == `function` ? i(reason) : ie(i, reason);
      }
    }
    function te(e, i) {
      var chunk = i.handler.chunk;
      if (chunk === null) return null;
      if (chunk === e) return i.handler;
      if (((i = chunk.value), i !== null))
        for (chunk = 0; chunk < i.length; chunk++) {
          var r = i[chunk];
          if (typeof r != `function` && ((r = te(e, r)), r !== null)) return r;
        }
      return null;
    }
    function ne(chunk, value, reason) {
      switch (chunk.status) {
        case `fulfilled`:
          C(value, chunk.value, chunk);
          break;
        case `blocked`:
          for (var j = 0; j < value.length; j++) {
            var i = value[j];
            if (typeof i != `function`) {
              var a = te(chunk, i);
              if (a !== null)
                switch (
                  (P(i, a.value, chunk),
                  value.splice(j, 1),
                  j--,
                  reason !== null && ((i = reason.indexOf(i)), i !== -1 && reason.splice(i, 1)),
                  chunk.status)
                ) {
                  case `fulfilled`:
                    C(value, chunk.value, chunk);
                    return;
                  case `rejected`:
                    reason !== null && ee(reason, chunk.reason);
                    return;
                }
            }
          }
        case `pending`:
          if (chunk.value) for (j = 0; j < value.length; j++) chunk.value.push(value[j]);
          else chunk.value = value;
          if (chunk.reason) {
            if (reason) for (value = 0; value < reason.length; value++) chunk.reason.push(reason[value]);
          } else chunk.reason = reason;
          break;
        case `rejected`:
          reason && ee(reason, chunk.reason);
      }
    }
    function w(props, chunk, reason) {
      chunk.status !== `pending` && chunk.status !== `blocked`
        ? chunk.reason.error(reason)
        : ((props = chunk.reason), (chunk.status = `rejected`), (chunk.reason = reason), props !== null && ee(props, reason));
    }
    function T(props, t, n) {
      return new x(`resolved_model`, (n ? `{"done":true,"value":` : `{"done":false,"value":`) + t + `}`, props);
    }
    function E(props, chunk, n, r) {
      D(props, chunk, (r ? `{"done":true,"value":` : `{"done":false,"value":`) + n + `}`);
    }
    function D(props, chunk, value) {
      if (chunk.status !== `pending`) chunk.reason.enqueueModel(value);
      else {
        var r = chunk.value,
          reason = chunk.reason;
        ((chunk.status = `resolved_model`), (chunk.value = value), (chunk.reason = props), r !== null && (A(chunk), ne(chunk, r, reason)));
      }
    }
    function O(props, i, value) {
      if (i.status === `pending` || i.status === `blocked`) {
        props = i.value;
        var reason = i.reason;
        ((i.status = `resolved_module`), (i.value = value), (i.reason = null), props !== null && (j(i), ne(i, props, reason)));
      }
    }
    var k = null;
    function A(chunk) {
      var t = k;
      k = null;
      var value = chunk.value,
        reason = chunk.reason;
      ((chunk.status = `blocked`), (chunk.value = null), (chunk.reason = null));
      try {
        var i = JSON.parse(value, reason._fromJSON),
          a = chunk.value;
        if (a !== null)
          for (chunk.value = null, chunk.reason = null, value = 0; value < a.length; value++) {
            var o = a[value];
            typeof o == `function` ? o(i) : P(o, i, chunk);
          }
        if (k !== null) {
          if (k.errored) throw k.reason;
          if (0 < k.deps) {
            ((k.value = i), (k.chunk = chunk));
            return;
          }
        }
        ((chunk.status = `fulfilled`), (chunk.value = i));
      } catch (error) {
        ((chunk.status = `rejected`), (chunk.reason = error));
      } finally {
        k = t;
      }
    }
    function j(a) {
      try {
        var value = d(a.value);
        ((a.status = `fulfilled`), (a.value = value));
      } catch (error) {
        ((a.status = `rejected`), (a.reason = error));
      }
    }
    function M(props, closedReason) {
      ((props._closed = !0),
        (props._closedReason = closedReason),
        props._chunks.forEach(function (chunk) {
          chunk.status === `pending` ? w(props, chunk, closedReason) : chunk.status === `fulfilled` && chunk.reason !== null && chunk.reason.error(closedReason);
        }));
    }
    function re(_payload) {
      return {
        $$typeof: g,
        _payload: _payload,
        _init: _init,
      };
    }
    function N(props, parentObject) {
      var _chunks = props._chunks,
        get = _chunks.get(parentObject);
      return (
        get || ((get = props._closed ? new x(`rejected`, null, props._closedReason) : new x(`pending`, null, null)), _chunks.set(parentObject, get)),
        get
      );
    }
    function P(i, value) {
      var response = i.response,
        handler = i.handler,
        parentObject = i.parentObject,
        key = i.key,
        map = i.map,
        path = i.path;
      try {
        for (var k = 1; k < path.length; k++) {
          for (; typeof value == `object` && value && value.$$typeof === g; ) {
            var _payload = value._payload;
            if (_payload === handler.chunk) value = handler.value;
            else {
              switch (_payload.status) {
                case `resolved_model`:
                  A(_payload);
                  break;
                case `resolved_module`:
                  j(_payload);
              }
              switch (_payload.status) {
                case `fulfilled`:
                  value = _payload.value;
                  continue;
                case `blocked`:
                  var d = te(_payload, i);
                  if (d !== null) {
                    value = d.value;
                    continue;
                  }
                case `pending`:
                  (path.splice(0, k - 1),
                    _payload.value === null ? (_payload.value = [i]) : _payload.value.push(i),
                    _payload.reason === null ? (_payload.reason = [i]) : _payload.reason.push(i));
                  return;
                case `halted`:
                  return;
                default:
                  ie(i, _payload.reason);
                  return;
              }
            }
          }
          var f = path[k];
          if (typeof value == `object` && value && hasOwnProperty.call(value, f)) value = value[f];
          else throw Error(`Invalid reference.`);
        }
        for (; typeof value == `object` && value && value.$$typeof === g; ) {
          var _payloadValue = value._payload;
          if (_payloadValue === handler.chunk) value = handler.value;
          else {
            switch (_payloadValue.status) {
              case `resolved_model`:
                A(_payloadValue);
                break;
              case `resolved_module`:
                j(_payloadValue);
            }
            switch (_payloadValue.status) {
              case `fulfilled`:
                value = _payloadValue.value;
                continue;
            }
            break;
          }
        }
        var props = map(response, value, parentObject, key);
        if (
          (key !== `__proto__` && (parentObject[key] = props),
          key === `` && handler.value === null && (handler.value = props),
          parentObject[0] === $$typeof && typeof handler.value == `object` && handler.value !== null && handler.value.$$typeof === $$typeof)
        ) {
          var _ = handler.value;
          switch (key) {
            case `3`:
              _.props = props;
          }
        }
      } catch (error) {
        ie(i, error);
        return;
      }
      (handler.deps--,
        handler.deps === 0 &&
          ((i = handler.chunk),
          i !== null &&
            i.status === `blocked` &&
            ((value = i.value),
            (i.status = `fulfilled`),
            (i.value = handler.value),
            (i.reason = handler.reason),
            value !== null && C(value, handler.value, i))));
    }
    function ie(i, reason) {
      var handler = i.handler;
      ((i = i.response),
        handler.errored ||
          ((handler.errored = !0),
          (handler.value = null),
          (handler.reason = reason),
          (handler = handler.chunk),
          handler !== null && handler.status === `blocked` && w(i, handler, reason)));
    }
    function F(props, parentObject, key, response, i, a) {
      if (k) {
        var handler = k;
        handler.deps++;
      } else
        handler = k = {
          parent: null,
          chunk: null,
          value: null,
          reason: null,
          deps: 1,
          errored: !1,
        };
      return (
        (parentObject = {
          response: response,
          handler: handler,
          parentObject: parentObject,
          key: key,
          map: i,
          path: a,
        }),
        props.value === null ? (props.value = [parentObject]) : props.value.push(parentObject),
        props.reason === null ? (props.reason = [parentObject]) : props.reason.push(parentObject),
        null
      );
    }
    function i(props, t, n, r) {
      if (!props._serverReferenceConfig) return b(t, props._callServer);
      var i = o(props._serverReferenceConfig, t.id),
        a = u(i);
      if (a) t.bound && (a = Promise.all([a, t.bound]));
      else if (t.bound) a = Promise.resolve(t.bound);
      else return ((a = d(i)), y(a, t.id, t.bound), a);
      if (k) {
        var s = k;
        s.deps++;
      } else
        s = k = {
          parent: null,
          chunk: null,
          value: null,
          reason: null,
          deps: 1,
          errored: !1,
        };
      return (
        a.then(
          function () {
            var value = d(i);
            if (t.bound) {
              var a = t.bound.value.slice(0);
              (a.unshift(null), (value = value.bind.apply(value, a)));
            }
            if (
              (y(value, t.id, t.bound),
              r !== `__proto__` && (n[r] = value),
              r === `` && s.value === null && (s.value = value),
              n[0] === $$typeof && typeof s.value == `object` && s.value !== null && s.value.$$typeof === $$typeof)
            )
              switch (((a = s.value), r)) {
                case `3`:
                  a.props = value;
              }
            (s.deps--,
              s.deps === 0 &&
                ((value = s.chunk),
                value !== null &&
                  value.status === `blocked` &&
                  ((a = value.value),
                  (value.status = `fulfilled`),
                  (value.value = s.value),
                  (value.reason = null),
                  a !== null && C(a, s.value, value))));
          },
          function (result) {
            if (!s.errored) {
              ((s.errored = !0), (s.value = null), (s.reason = result));
              var chunk = s.chunk;
              chunk !== null && chunk.status === `blocked` && w(props, chunk, result);
            }
          },
        ),
        null
      );
    }
    function I(props, chunk, parentObject, key, i) {
      chunk = chunk.split(`:`);
      var a = parseInt(chunk[0], 16);
      switch (((a = N(props, a)), a.status)) {
        case `resolved_model`:
          A(a);
          break;
        case `resolved_module`:
          j(a);
      }
      switch (a.status) {
        case `fulfilled`:
          a = a.value;
          for (var index = 1; index < chunk.length; index++) {
            for (; typeof a == `object` && a && a.$$typeof === g; ) {
              switch (((a = a._payload), a.status)) {
                case `resolved_model`:
                  A(a);
                  break;
                case `resolved_module`:
                  j(a);
              }
              switch (a.status) {
                case `fulfilled`:
                  a = a.value;
                  break;
                case `blocked`:
                case `pending`:
                  return F(a, parentObject, key, props, i, chunk.slice(index - 1));
                case `halted`:
                  return (
                    k
                      ? ((props = k), props.deps++)
                      : (k = {
                          parent: null,
                          chunk: null,
                          value: null,
                          reason: null,
                          deps: 1,
                          errored: !1,
                        }),
                    null
                  );
                default:
                  return (
                    k
                      ? ((k.errored = !0), (k.value = null), (k.reason = a.reason))
                      : (k = {
                          parent: null,
                          chunk: null,
                          value: null,
                          reason: a.reason,
                          deps: 0,
                          errored: !0,
                        }),
                    null
                  );
              }
            }
            a = a[chunk[index]];
          }
          for (; typeof a == `object` && a && a.$$typeof === g; ) {
            switch (((chunk = a._payload), chunk.status)) {
              case `resolved_model`:
                A(chunk);
                break;
              case `resolved_module`:
                j(chunk);
            }
            switch (chunk.status) {
              case `fulfilled`:
                a = chunk.value;
                continue;
            }
            break;
          }
          return i(props, a, parentObject, key);
        case `pending`:
        case `blocked`:
          return F(a, parentObject, key, props, i, chunk);
        case `halted`:
          return (
            k
              ? ((props = k), props.deps++)
              : (k = {
                  parent: null,
                  chunk: null,
                  value: null,
                  reason: null,
                  deps: 1,
                  errored: !1,
                }),
            null
          );
        default:
          return (
            k
              ? ((k.errored = !0), (k.value = null), (k.reason = a.reason))
              : (k = {
                  parent: null,
                  chunk: null,
                  value: null,
                  reason: a.reason,
                  deps: 0,
                  errored: !0,
                }),
            null
          );
      }
    }
    function oe(e, t) {
      return new Map(t);
    }
    function se(e, t) {
      return new Set(t);
    }
    function ce(e, t) {
      return new Blob(t.slice(1), {
        type: t[0],
      });
    }
    function le(e, list) {
      e = new FormData();
      for (var j = 0; j < list.length; j++) e.append(list[j][0], list[j][1]);
      return e;
    }
    function ue(e, t) {
      return t[Symbol.iterator]();
    }
    function de(e, t) {
      return t;
    }
    function fe(props, parentObject, value, chunk) {
      if (chunk[0] === `$`) {
        if (chunk === `$`)
          return (
            k !== null &&
              value === `0` &&
              (k = {
                parent: k,
                chunk: null,
                value: null,
                reason: null,
                deps: 0,
                errored: !1,
              }),
            $$typeof
          );
        switch (chunk[1]) {
          case `$`:
            return chunk.slice(1);
          case `L`:
            return ((parentObject = parseInt(chunk.slice(2), 16)), (props = N(props, parentObject)), re(props));
          case `@`:
            return ((parentObject = parseInt(chunk.slice(2), 16)), N(props, parentObject));
          case `S`:
            return Symbol.for(chunk.slice(2));
          case `h`:
            return ((chunk = chunk.slice(2)), I(props, chunk, parentObject, value, i));
          case `T`:
            if (((parentObject = `$` + chunk.slice(2)), (props = props._tempRefs), props == null))
              throw Error(
                `Missing a temporary reference set but the RSC response returned a temporary reference. Pass a temporaryReference option with the set that was used with the reply.`,
              );
            return props.get(parentObject);
          case `Q`:
            return ((chunk = chunk.slice(2)), I(props, chunk, parentObject, value, oe));
          case `W`:
            return ((chunk = chunk.slice(2)), I(props, chunk, parentObject, value, se));
          case `B`:
            return ((chunk = chunk.slice(2)), I(props, chunk, parentObject, value, ce));
          case `K`:
            return ((chunk = chunk.slice(2)), I(props, chunk, parentObject, value, le));
          case `Z`:
            return xe();
          case `i`:
            return ((chunk = chunk.slice(2)), I(props, chunk, parentObject, value, ue));
          case `I`:
            return 1 / 0;
          case `-`:
            return chunk === `$-0` ? -0 : -1 / 0;
          case `N`:
            return NaN;
          case `u`:
            return;
          case `D`:
            return new Date(Date.parse(chunk.slice(2)));
          case `n`:
            return BigInt(chunk.slice(2));
          default:
            return ((chunk = chunk.slice(1)), I(props, chunk, parentObject, value, de));
        }
      }
      return chunk;
    }
    function pe() {
      throw Error(
        `Trying to call a function from "use server" but the callServer option was not implemented in your router runtime.`,
      );
    }
    function L(bundlerConfig, serverReferenceConfig, moduleLoading, r, i, a, tempRefs) {
      var chunks = new Map();
      ((this._bundlerConfig = bundlerConfig),
        (this._serverReferenceConfig = serverReferenceConfig),
        (this._moduleLoading = moduleLoading),
        (this._callServer = r === void 0 ? pe : r),
        (this._encodeFormAction = i),
        (this._nonce = a),
        (this._chunks = chunks),
        (this._stringDecoder = new TextDecoder()),
        (this._fromJSON = null),
        (this._closed = !1),
        (this._closedReason = null),
        (this._tempRefs = tempRefs),
        (this._fromJSON = we(this)));
    }
    function me(props, rowID, i) {
      props = props._chunks;
      var get = props.get(rowID);
      get && get.status !== `pending` ? get.reason.enqueueValue(i) : ((i = new x(`fulfilled`, i, null)), props.set(rowID, i));
    }
    function he(props, rowID, list) {
      var _chunks = props._chunks,
        i = _chunks.get(rowID);
      list = JSON.parse(list, props._fromJSON);
      var value = a(props._bundlerConfig, list);
      if ((list = u(value))) {
        if (i) {
          var chunk = i;
          chunk.status = `blocked`;
        } else ((chunk = new x(`blocked`, null, null)), _chunks.set(rowID, chunk));
        list.then(
          function () {
            return O(props, chunk, value);
          },
          function (result) {
            return w(props, chunk, result);
          },
        );
      } else i ? O(props, i, value) : ((i = new x(`resolved_module`, value, null)), _chunks.set(rowID, i));
    }
    function ge(props, rowID, value, reason) {
      props = props._chunks;
      var i = props.get(rowID);
      i
        ? i.status === `pending` &&
          ((rowID = i.value), (i.status = `fulfilled`), (i.value = value), (i.reason = reason), rowID !== null && C(rowID, i.value, i))
        : ((value = new x(`fulfilled`, value, reason)), props.set(rowID, value));
    }
    function _e(props, rowID, type) {
      var r = null,
        i = !1;
      type = new ReadableStream({
        type: type,
        start: function (e) {
          r = e;
        },
      });
      var a = null;
      ge(props, rowID, type, {
        enqueueValue: function (e) {
          a === null
            ? r.enqueue(e)
            : a.then(function () {
                r.enqueue(e);
              });
        },
        enqueueModel: function (value) {
          if (a === null) {
            var chunk = new x(`resolved_model`, value, props);
            (A(chunk),
              chunk.status === `fulfilled`
                ? r.enqueue(chunk.value)
                : (chunk.then(
                    function (result) {
                      return r.enqueue(result);
                    },
                    function (result) {
                      return r.error(result);
                    },
                  ),
                  (a = chunk)));
          } else {
            chunk = a;
            var i = new x(`pending`, null, null);
            (i.then(
              function (result) {
                return r.enqueue(result);
              },
              function (result) {
                return r.error(result);
              },
            ),
              (a = i),
              chunk.then(function () {
                (a === i && (a = null), D(props, i, value));
              }));
          }
        },
        close: function () {
          if (!i)
            if (((i = !0), a === null)) r.close();
            else {
              var e = a;
              ((a = null),
                e.then(function () {
                  return r.close();
                }));
            }
        },
        error: function (e) {
          if (!i)
            if (((i = !0), a === null)) r.error(e);
            else {
              var t = a;
              ((a = null),
                t.then(function () {
                  return r.error(e);
                }));
            }
        },
      });
    }
    function ve() {
      return this;
    }
    function ye(next) {
      return (
        (next = {
          next: next,
        }),
        (next[asyncIterator] = ve),
        next
      );
    }
    function be(props, rowID, n) {
      var list = [],
        i = !1,
        a = 0,
        o = {};
      ((o[asyncIterator] = function () {
        var e = 0;
        return ye(function (t) {
          if (t !== void 0)
            throw Error(`Values cannot be passed to next() of AsyncIterables passed to Client Components.`);
          if (e === list.length) {
            if (i)
              return new x(
                `fulfilled`,
                {
                  done: !0,
                  value: void 0,
                },
                null,
              );
            list[e] = new x(`pending`, null, null);
          }
          return list[e++];
        });
      }),
        ge(props, rowID, n ? o[asyncIterator]() : o, {
          enqueueValue: function (value) {
            if (a === list.length)
              list[a] = new x(
                `fulfilled`,
                {
                  done: !1,
                  value: value,
                },
                null,
              );
            else {
              var chunk = list[a],
                n = chunk.value,
                reason = chunk.reason;
              ((chunk.status = `fulfilled`),
                (chunk.value = {
                  done: !1,
                  value: value,
                }),
                (chunk.reason = null),
                n !== null && ne(chunk, n, reason));
            }
            a++;
          },
          enqueueModel: function (t) {
            (a === list.length ? (list[a] = T(props, t, !1)) : E(props, list[a], t, !1), a++);
          },
          close: function (t) {
            if (!i)
              for (i = !0, a === list.length ? (list[a] = T(props, t, !0)) : E(props, list[a], t, !0), a++; a < list.length; )
                E(props, list[a++], `"$undefined"`, !0);
          },
          error: function (reason) {
            if (!i)
              for (i = !0, a === list.length && (list[a] = new x(`pending`, null, null)); a < list.length; ) w(props, list[a++], reason);
          },
        }));
    }
    function xe() {
      var error = Error(
        `An error occurred in the Server Components render. The specific message is omitted in production builds to avoid leaking sensitive details. A digest property is included on this error instance which may provide additional details about the nature of the error.`,
      );
      return ((error.stack = `Error: ` + error.message), error);
    }
    function Se(list, rowLength) {
      for (var n = list.length, r = rowLength.length, i = 0; i < n; i++) r += list[i].byteLength;
      r = new Uint8Array(r);
      for (var a = (i = 0); a < n; a++) {
        var bytes = list[a];
        (r.set(bytes, i), (i += bytes.byteLength));
      }
      return (r.set(rowLength, i), r);
    }
    function R(props, rowID, bytes, rowLength, i, a) {
      ((bytes = bytes.length === 0 && rowLength.byteOffset % a === 0 ? rowLength : Se(bytes, rowLength)),
        (i = new i(bytes.buffer, bytes.byteOffset, bytes.byteLength / a)),
        me(props, rowID, i));
    }
    function Ce(props, reason, rowID, i, a, rowLength) {
      switch (i) {
        case 65:
          me(props, rowID, Se(a, rowLength).buffer);
          return;
        case 79:
          R(props, rowID, a, rowLength, Int8Array, 1);
          return;
        case 111:
          me(props, rowID, a.length === 0 ? rowLength : Se(a, rowLength));
          return;
        case 85:
          R(props, rowID, a, rowLength, Uint8ClampedArray, 1);
          return;
        case 83:
          R(props, rowID, a, rowLength, Int16Array, 2);
          return;
        case 115:
          R(props, rowID, a, rowLength, Uint16Array, 2);
          return;
        case 76:
          R(props, rowID, a, rowLength, Int32Array, 4);
          return;
        case 108:
          R(props, rowID, a, rowLength, Uint32Array, 4);
          return;
        case 71:
          R(props, rowID, a, rowLength, Float32Array, 4);
          return;
        case 103:
          R(props, rowID, a, rowLength, Float64Array, 8);
          return;
        case 77:
          R(props, rowID, a, rowLength, BigInt64Array, 8);
          return;
        case 109:
          R(props, rowID, a, rowLength, BigUint64Array, 8);
          return;
        case 86:
          R(props, rowID, a, rowLength, DataView, 1);
          return;
      }
      reason = props._stringDecoder;
      for (var s = ``, j = 0; j < a.length; j++) s += reason.decode(a[j], n);
      switch (((a = s += reason.decode(rowLength)), i)) {
        case 73:
          he(props, rowID, a);
          break;
        case 72:
          switch (((rowID = a[0]), (a = a.slice(1)), (props = JSON.parse(a, props._fromJSON)), (a = __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.d), rowID)) {
            case `D`:
              a.D(props);
              break;
            case `C`:
              typeof props == `string` ? a.C(props) : a.C(props[0], props[1]);
              break;
            case `L`:
              ((rowID = props[0]), (i = props[1]), props.length === 3 ? a.L(rowID, i, props[2]) : a.L(rowID, i));
              break;
            case `m`:
              typeof props == `string` ? a.m(props) : a.m(props[0], props[1]);
              break;
            case `X`:
              typeof props == `string` ? a.X(props) : a.X(props[0], props[1]);
              break;
            case `S`:
              typeof props == `string` ? a.S(props) : a.S(props[0], props[1] === 0 ? void 0 : props[1], props.length === 3 ? props[2] : void 0);
              break;
            case `M`:
              typeof props == `string` ? a.M(props) : a.M(props[0], props[1]);
          }
          break;
        case 69:
          ((i = props._chunks),
            (rowLength = i.get(rowID)),
            (a = JSON.parse(a)),
            (reason = xe()),
            (reason.digest = a.digest),
            rowLength ? w(props, rowLength, reason) : ((props = new x(`rejected`, null, reason)), i.set(rowID, props)));
          break;
        case 84:
          ((props = props._chunks),
            (i = props.get(rowID)) && i.status !== `pending`
              ? i.reason.enqueueValue(a)
              : ((a = new x(`fulfilled`, a, null)), props.set(rowID, a)));
          break;
        case 78:
        case 68:
        case 74:
        case 87:
          throw Error(
            `Failed to read a RSC payload created by a development version of React on the server while using a production version on the client. Always use matching versions on the server and the client.`,
          );
        case 82:
          _e(props, rowID, void 0);
          break;
        case 114:
          _e(props, rowID, `bytes`);
          break;
        case 88:
          be(props, rowID, !1);
          break;
        case 120:
          be(props, rowID, !0);
          break;
        case 67:
          (rowID = props._chunks.get(rowID)) && rowID.status === `fulfilled` && rowID.reason.close(a === `` ? `"$undefined"` : a);
          break;
        default:
          ((i = props._chunks), (rowLength = i.get(rowID)) ? D(props, rowLength, a) : ((props = new x(`resolved_model`, a, props)), i.set(rowID, props)));
      }
    }
    function we(props) {
      return function (value, n) {
        if (value !== `__proto__`) {
          if (typeof n == `string`) return fe(props, this, value, n);
          if (typeof n == `object` && n) {
            if (n[0] === $$typeof) {
              if (
                ((value = {
                  $$typeof: $$typeof,
                  type: n[1],
                  key: n[2],
                  ref: null,
                  props: n[3],
                }),
                k !== null)
              ) {
                if (((n = k), (k = n.parent), n.errored)) ((value = new x(`rejected`, null, n.reason)), (value = re(value)));
                else if (0 < n.deps) {
                  var chunk = new x(`blocked`, null, null);
                  ((n.value = value), (n.chunk = chunk), (value = re(chunk)));
                }
              }
            } else value = n;
            return value;
          }
          return n;
        }
      };
    }
    function Te(props) {
      M(props, Error(`Connection closed.`));
    }
    function Ee(props) {
      return new L(
        null,
        null,
        null,
        props && props.callServer ? props.callServer : void 0,
        void 0,
        void 0,
        props && props.temporaryReferences ? props.temporaryReferences : void 0,
      );
    }
    function De(props, body, n) {
      function r(rowID) {
        var value = rowID.value;
        if (rowID.done) return n();
        var c = 0,
          rowState = a._rowState;
        rowID = a._rowID;
        for (var rowTag = a._rowTag, rowLength = a._rowLength, _buffer = a._buffer, p = value.length; c < p; ) {
          var m = -1;
          switch (rowState) {
            case 0:
              ((m = value[c++]), m === 58 ? (rowState = 1) : (rowID = (rowID << 4) | (96 < m ? m - 87 : m - 48)));
              continue;
            case 1:
              ((rowState = value[c]),
                rowState === 84 ||
                rowState === 65 ||
                rowState === 79 ||
                rowState === 111 ||
                rowState === 85 ||
                rowState === 83 ||
                rowState === 115 ||
                rowState === 76 ||
                rowState === 108 ||
                rowState === 71 ||
                rowState === 103 ||
                rowState === 77 ||
                rowState === 109 ||
                rowState === 86
                  ? ((rowTag = rowState), (rowState = 2), c++)
                  : (64 < rowState && 91 > rowState) || rowState === 35 || rowState === 114 || rowState === 120
                    ? ((rowTag = rowState), (rowState = 3), c++)
                    : ((rowTag = 0), (rowState = 3)));
              continue;
            case 2:
              ((m = value[c++]), m === 44 ? (rowState = 4) : (rowLength = (rowLength << 4) | (96 < m ? m - 87 : m - 48)));
              continue;
            case 3:
              m = value.indexOf(10, c);
              break;
            case 4:
              ((m = c + rowLength), m > value.length && (m = -1));
          }
          var h = value.byteOffset + c;
          if (-1 < m)
            ((rowLength = new Uint8Array(value.buffer, h, m - c)),
              Ce(props, a, rowID, rowTag, _buffer, rowLength),
              (c = m),
              rowState === 3 && c++,
              (rowLength = rowID = rowTag = rowState = 0),
              (_buffer.length = 0));
          else {
            ((value = new Uint8Array(value.buffer, h, value.byteLength - c)), _buffer.push(value), (rowLength -= value.byteLength));
            break;
          }
        }
        return ((a._rowState = rowState), (a._rowID = rowID), (a._rowTag = rowTag), (a._rowLength = rowLength), reader.read().then(r).catch(i));
      }
      function i(closedReason) {
        M(props, closedReason);
      }
      var a = {
          _rowState: 0,
          _rowID: 0,
          _rowTag: 0,
          _rowLength: 0,
          _buffer: [],
        },
        reader = body.getReader();
      reader.read().then(r).catch(i);
    }
    ((e.createFromFetch = function (e, t) {
      var props = Ee(t);
      return (
        e.then(
          function (result) {
            De(props, result.body, Te.bind(null, props));
          },
          function (result) {
            M(props, result);
          },
        ),
        N(props, 0)
      );
    }),
      (e.createFromReadableStream = function (body, props) {
        return ((props = Ee(props)), De(props, body, Te.bind(null, props)), N(props, 0));
      }));
  }),
  ReactServerDOM = __toESM(
    __commonJS((e, t) => {
      t.exports = reactServerDomClient();
    })(),
    1,
  );
function createFromStream(a, t = {}) {
  return ReactServerDOM.createFromReadableStream(a, {
    callServer,
    findSourceMapURL,
    ...t,
  });
}
function createFromFetch(e, t = {}) {
  return ReactServerDOM.createFromFetch(e, {
    callServer,
    findSourceMapURL,
    ...t,
  });
}
function callServer(...e) {
  return globalThis.__viteRscCallServer(...e);
}
function findSourceMapURL(e, t) {
  let url = new URL(`/__vite_rsc_findSourceMapURL`, import.meta.url);
  return (url.searchParams.set(`filename`, e), url.searchParams.set(`environmentName`, t), url.toString());
}
var CLIENT_REFERENCES = {
  "0b874ad30386": async () => {
    let e = await preloadModules(() => Promise.resolve().then(() => globalErrorModule), void 0);
    return {
      get default() {
        return e.default;
      },
    };
  },
  "15c18cfaeeff": async () => {
    let e = await preloadModules(() => import(`./layout-segment-context-Cw6iy1xX.js?release=c447658da815`), __vite__mapDeps([0, 1, 2]));
    return {
      get LayoutSegmentProvider() {
        return e.LayoutSegmentProvider;
      },
    };
  },
  "1df6d76ff18f": async () => {
    let e = await preloadModules(() => import(`./download-button-Ctt4MlQG.js?release=c447658da815`), __vite__mapDeps([3, 1, 4, 2]));
    return {
      get DownloadHero() {
        return e.DownloadHero;
      },
    };
  },
  "30934c8d0d08": async () => {
    let e = await preloadModules(() => import(`./patch-notes-CRCSZuih.js?release=c447658da815`).then((result) => result.n), __vite__mapDeps([5, 1, 2]));
    return {
      get PatchNotes() {
        return e.PatchNotes;
      },
    };
  },
  "3e8f86d1a7bb": async () => {
    let e = await preloadModules(() => import(`./leaderboard-guard-D2sYZR6g.js`), __vite__mapDeps([6, 1, 7, 2]));
    return {
      get LeaderboardGuard() {
        return e.LeaderboardGuard;
      },
    };
  },
  "593f344dc510": async () => {
    let e = await preloadModules(() => Promise.resolve().then(() => errorBoundaryModule), void 0);
    return {
      get ErrorBoundary() {
        return e.ErrorBoundary;
      },
      get ForbiddenBoundary() {
        return e.ForbiddenBoundary;
      },
      get GlobalErrorBoundary() {
        return e.GlobalErrorBoundary;
      },
      get NotFoundBoundary() {
        return e.NotFoundBoundary;
      },
      get RedirectBoundary() {
        return e.RedirectBoundary;
      },
      get SerializedErrorBoundary() {
        return e.SerializedErrorBoundary;
      },
      get UnauthorizedBoundary() {
        return e.UnauthorizedBoundary;
      },
    };
  },
  "5f12b5254b1e": async () => {
    let e = await preloadModules(() => import(`./shop-board-v6fEYrdS.js`), __vite__mapDeps([8, 1, 9, 10, 11, 7, 2, 12]));
    return {
      get ShopBoard() {
        return e.ShopBoard;
      },
    };
  },
  "89c3cac48cb5": async () => {
    let e = await preloadModules(() => import(`./streamed-icons-CH8wRzjK.js?release=c447658da815`), __vite__mapDeps([13, 1, 2]));
    return {
      get StreamedIconsInsertion() {
        return e.StreamedIconsInsertion;
      },
    };
  },
  "8c0f216c4604": async () => {
    let e = await preloadModules(() => Promise.resolve().then(() => bfcacheModule), void 0);
    return {
      get BfcacheSegmentBoundary() {
        return e.BfcacheSegmentBoundary;
      },
      get Children() {
        return e.Children;
      },
      get ParallelSlot() {
        return e.ParallelSlot;
      },
      get Slot() {
        return e.Slot;
      },
    };
  },
  "9276801271d6": async () => {
    let e = await preloadModules(() => Promise.resolve().then(() => scrollTargetModule), void 0);
    return {
      get AppRouterScrollTarget() {
        return e.AppRouterScrollTarget;
      },
    };
  },
  bad85346fc72: async () => (await preloadModules(() => Promise.resolve().then(() => prefetchFetchModule), void 0), {}),
  e988af9e0617: async () => {
    let e = await preloadModules(
      () => import(`./game-client-lLy7DYzG.js?release=c447658da815`),
      __vite__mapDeps([14, 1, 4, 9, 10, 11, 15, 5, 2, 16, 17, 18, 19, 20, 21, 22, 23, 24, 7, 25]),
    );
    return {
      get default() {
        return e.default;
      },
    };
  },
  f5f0345f75cf: async () => {
    let e = await preloadModules(() => import(`./moderation-console-DI8LkB33.js?release=c447658da815`), __vite__mapDeps([26, 1, 22, 7, 2]));
    return {
      get ModerationConsole() {
        return e.ModerationConsole;
      },
    };
  },
};
setupClientReferences();
function setupClientReferences() {
  setupRscClient({
    load: async (e) => {
      {
        let t = CLIENT_REFERENCES[e];
        if (!t) throw Error(`client reference not found '${e}'`);
        return t();
      }
    },
  });
}
function navigationLane(navigationKind) {
  return navigationKind === `traverse` ? `traverse` : `navigate`;
}
function renderModeFor(navigationKind) {
  switch (navigationKind) {
    case `navigate`:
      return `navigation`;
    case `refresh`:
      return `refresh`;
    case `traverse`:
      return `traverse`;
    default:
      throw Error(`[vinext] Unknown navigation kind: ` + String(navigationKind));
  }
}
var VISITED_CACHE_LIMIT = 50,
  CLIENT_COMPATIBILITY_ID = clientCompatibilityId(),
  PREFETCH_JOBS = new Map(),
  PREFETCHED = new Set(),
  OPTIMISTIC_ROUTES = new Map();
function hasRscRoot() {
  return window.__VINEXT_RSC_ROOT__ || window.__VINEXT_RSC_BOOTSTRAP_STATE__
    ? !1
    : ((window.__VINEXT_RSC_BOOTSTRAP_STATE__ = `starting`), !0);
}
function markHydrated() {
  window.__VINEXT_RSC_BOOTSTRAP_STATE__ = `hydrated`;
}
function routeManifest() {
  return navigationRuntime()?.bootstrap.routeManifest ?? null;
}
var historyController = new HistoryController({
    initialHistoryState: window.history.state,
    maxHistoryStateSnapshots: 50,
    readHistoryState: () => window.history.state,
    readCurrentHref: () => window.location.href,
    pushHistoryState: (e, targetHref) => pushHistoryState(e, ``, targetHref),
    replaceHistoryState: (e, targetHref) => replaceHistoryState(e, ``, targetHref),
    readVisibleNavigationMetadata: () => {
      if (!hasBrowserRouterState()) return null;
      let e = browserRouterState();
      return {
        bfcacheIds: e.bfcacheIds,
        previousNextUrl: e.previousNextUrl,
      };
    },
  }),
  navigationController = createNavigationController({
    basePath: ``,
    getRouteManifest: routeManifest,
    syncHistoryStatePreviousNextUrl: (previousNextUrl, bfcacheIds) => historyController.syncCurrentHistoryStatePreviousNextUrl(previousNextUrl, bfcacheIds),
  }),
  NO_SETTLED_HOOKS = {
    markNavigationSettled() {},
    markNavigationStart() {},
    schedule() {},
  },
  NavigationCommitSignal = navigationController.NavigationCommitSignal,
  ACTION_FALLBACK_ATTR = `data-vinext-action-http-fallback`;
function setRobotsFallback(e) {
  if ((document.head.querySelectorAll(`meta[${ACTION_FALLBACK_ATTR}="robots"]`).forEach((item) => item.remove()), e !== 404)) return;
  let element = document.createElement(`meta`);
  ((element.name = `robots`), (element.content = `noindex`), element.setAttribute(ACTION_FALLBACK_ATTR, `robots`), document.head.appendChild(element));
}
var BfcacheIdMapContextValue = bfcacheIdMapContext();
function parseParamsHeader(e) {
  if (!e) return null;
  try {
    return JSON.parse(decodeURIComponent(e));
  } catch {
    return null;
  }
}
function isPromise(a) {
  return a instanceof Promise;
}
var _clientParams = {},
  VISITED_CACHE = new Map(),
  _cacheGeneration = 0,
  _lastCommit = null,
  navigationTracker = new NavigationTracker(),
  NEVER_RESOLVES = new Promise(() => {}),
  GlobalErrorFallback = _default,
  _skipScrollRestoreId = null;
function restoreHistoryEntry(state, navId, n) {
  let r = !1;
  return (
    (0, ReactDOM.flushSync)(() => {
      r = historyController.restoreHistorySnapshot({
        historyState: state,
        stageClientParams,
        approveVisibleRestore: ({ state, beforeCommit }) =>
          navigationController.restoreHistorySnapshotVisibleState({
            beforeCommit: () => {
              (n?.(), beforeCommit());
            },
            navId: navId,
            state,
            targetHref: window.location.href,
          }),
      });
    }),
    r
      ? (releaseNavigationSnapshot(navId, {
          releaseSnapshot: !1,
        }),
        !0)
      : !1
  );
}
function browserRouterState() {
  return navigationController.getBrowserRouterState();
}
function hasBrowserRouterState() {
  return navigationController.hasBrowserRouterState();
}
function browserRouterReady() {
  return navigationController.waitForBrowserRouterStateReady();
}
function beginPendingState() {
  return navigationController.beginPendingBrowserRouterState();
}
function setParams(clientParams) {
  ((_clientParams = clientParams), setClientParams(clientParams));
}
function stageClientParams(params) {
  ((_clientParams = params), updateClientParams(params));
}
function clearVisited() {
  VISITED_CACHE.clear();
}
function clearPrefetches() {
  (clearPrefetchCache(), PREFETCH_JOBS.clear(), PREFETCHED.clear(), OPTIMISTIC_ROUTES.clear());
}
function clearNavigationCaches() {
  ((_cacheGeneration += 1), clearVisited(), clearPrefetches(), historyController.invalidateRestorableClientState());
}
function isSeededEntry(entry) {
  return entry.outcome === `cache-seeded` && entry.pending === void 0 && entry.snapshot !== void 0;
}
function splitCacheKey(cacheKey) {
  let t = cacheKey.indexOf(`\0`);
  return t === -1
    ? {
        interceptionContext: null,
        rscUrl: cacheKey,
      }
    : {
        interceptionContext: cacheKey.slice(t + 1),
        rscUrl: cacheKey.slice(0, t),
      };
}
async function useSeededEntry(e) {
  let t = splitCacheKey(e.cacheKey);
  if (
    t.interceptionContext !== e.interceptionContext ||
    entryMountedSlots(e.entry) !== e.mountedSlotsHeader ||
    e.interceptionContext !== null
  )
    return !1;
  let elements = await decodeElements(createFromFetch(Promise.resolve(responseFromSnapshot(e.entry.snapshot)))),
    r = optimisticElements({
      allowLoadingShell: e.entry.optimisticRouteShell === !0,
      basePath: ``,
      elements: elements,
      href: e.entry.snapshot.url || t.rscUrl,
      interceptionContext: e.interceptionContext,
      mountedSlotsHeader: e.mountedSlotsHeader,
      routeManifest: e.routeManifest,
    });
  return r === null
    ? !1
    : (PREFETCH_JOBS.set(
        routeKey({
          interceptionContext: e.interceptionContext,
          mountedSlotsHeader: e.mountedSlotsHeader,
          routeId: r.routeId,
        }),
        r,
      ),
      !0);
}
async function prefetchOptimistic(e) {
  if (e.routeManifest === null) return;
  let t = [...OPTIMISTIC_ROUTES.values()];
  for (let [cacheKey, entry] of prefetchCache()) {
    let i = cacheEntryKey({
      cacheKey: cacheKey,
      interceptionContext: e.interceptionContext,
      mountedSlotsHeader: e.mountedSlotsHeader,
    });
    if (PREFETCHED.has(i) || OPTIMISTIC_ROUTES.has(i) || !isSeededEntry(entry) || entry.prefetchKind === `route-tree`) continue;
    let a = useSeededEntry({
      cacheKey: cacheKey,
      entry: entry,
      interceptionContext: e.interceptionContext,
      mountedSlotsHeader: e.mountedSlotsHeader,
      routeManifest: e.routeManifest,
    })
      .then((result) => {
        result && PREFETCHED.add(i);
      })
      .finally(() => {
        OPTIMISTIC_ROUTES.delete(i);
      });
    (OPTIMISTIC_ROUTES.set(i, a), t.push(a));
  }
  t.length !== 0 && (await Promise.allSettled(t));
}
function createNavigationCommitEffect(e) {
  let {
    bfcacheIds,
    href,
    historyUpdateMode,
    navId,
    params,
    previousNextUrl,
    targetHistoryIndex,
  } = e;
  return () => {
    if (!navigationController.isCurrentNavigation(navId)) {
      releaseNavigationSnapshot(void 0, {
        releaseSnapshot: !0,
      });
      return;
    }
    (historyController.commitNavigationHistory({
      bfcacheIds,
      href,
      historyUpdateMode,
      previousNextUrl,
      stageClientParams: () => stageClientParams(params),
      targetHistoryIndex,
    }),
      setPendingUrl(href),
      releaseNavigationSnapshot(navId));
  };
}
async function renderPayload(e) {
  return (
    setRobotsFallback(null),
    navigationController.renderNavigationPayload({
      actionType: e.actionType ?? `navigate`,
      createNavigationCommitEffect,
      historyUpdateMode: e.historyUpdateMode,
      navigationCommitKind: e.navigationCommitKind,
      navigationInitiationState: e.navigationInitiationState,
      navigationSnapshot: e.navigationSnapshot,
      navId: e.navId,
      nextElements: e.payload,
      onCommittedState: e.onCommittedState,
      operationLane: e.operationLane ?? `navigation`,
      params: e.params,
      payloadOrigin: e.payloadOrigin,
      pendingRouterState: e.pendingRouterState,
      previousNextUrl: e.previousNextUrl,
      restoredBfcacheIds: e.restoredBfcacheIds ?? null,
      reuseCurrentBfcacheIds: e.reuseCurrentBfcacheIds ?? !0,
      scrollIntent: e.scrollIntent ?? null,
      targetHistoryIndex: e.traversalIntent?.targetHistoryIndex,
      targetHref: e.targetHref,
      visibleCommitMode: e.visibleCommitMode ?? `transition`,
    })
  );
}
function trimVisited() {
  for (; VISITED_CACHE.size >= VISITED_CACHE_LIMIT; ) {
    let value = VISITED_CACHE.keys().next().value;
    if (value === void 0) return;
    VISITED_CACHE.delete(value);
  }
}
function storeVisited(visibleRscUrl, interceptionContext, mountedSlotsHeader, navigationKind) {
  let i = AppElements.encodeCacheKey(visibleRscUrl, interceptionContext),
    a = findVisited(VISITED_CACHE, visibleRscUrl, interceptionContext);
  return a
    ? {
        cacheKey: a.cacheKey,
        entry: a.entry,
        facts: {
          candidate: `present`,
          fresh: canUseVisited(a.entry, {
            navigationKind: navigationKind,
            now: Date.now(),
          }),
          mountedSlotsMatch: a.entry.elements !== void 0 || a.entry.mountedSlotsHeader === mountedSlotsHeader,
          navigationKind: navigationKind,
        },
      }
    : {
        cacheKey: i,
        entry: null,
        facts: {
          candidate: `missing`,
          navigationKind: navigationKind,
        },
      };
}
function takeVisited(e, t) {
  return e.entry === null
    ? null
    : t.kind === `reuse`
      ? (VISITED_CACHE.delete(e.cacheKey), VISITED_CACHE.set(e.cacheKey, e.entry), e.entry)
      : (VISITED_CACHE.delete(e.cacheKey), null);
}
function forgetVisited(visibleRscUrl, interceptionContext) {
  dropVisited(VISITED_CACHE, visibleRscUrl, interceptionContext);
}
function cacheNavigation(visibleRscUrl, t, response, params, i = DYNAMIC_STALE_MS, a = response.mountedSlotsHeader ?? null, elements, s = !0, snapshot = response) {
  let cacheKey = AppElements.encodeCacheKey(visibleRscUrl, t);
  (VISITED_CACHE.delete(cacheKey), trimVisited());
  let u = visitedEntry({
    fallbackTtlMs: i,
    elements: elements,
    now: Date.now(),
    mountedSlotsHeader: a,
    params: params,
    response: response,
  });
  return (
    VISITED_CACHE.set(cacheKey, u),
    s && storePrefetch(visibleRscUrl, snapshot, t, a, i),
    () => {
      (VISITED_CACHE.get(cacheKey) === u && VISITED_CACHE.delete(cacheKey), s && lookupPrefetch(visibleRscUrl, snapshot, t));
    }
  );
}
function fullUrl(navigationSnapshot) {
  return `${window.location.origin}${pathWithSearch(navigationSnapshot)}`;
}
function isCurrentPage() {
  let elementKey = AppElements.parseElementKey(browserRouterState().routeId);
  return elementKey?.kind === `route` ? elementKey.path : null;
}
function interceptionFor(navigationKind, pathname, previousNextUrl, r) {
  if (previousNextUrl !== void 0)
    return {
      interceptionContext: pathWithoutBase(previousNextUrl, ``),
      previousNextUrl: previousNextUrl,
    };
  switch (navigationKind) {
    case `navigate`: {
      let previousNextUrl = browserRouterState().previousNextUrl;
      if (previousNextUrl !== null)
        return {
          interceptionContext: pathWithoutBase(previousNextUrl, ``),
          previousNextUrl,
        };
      let interceptionContext = matchCurrentRoute({
        basePath: ``,
        currentPathname: window.location.pathname,
        routeManifest: routeManifest(),
        targetPathname: pathname,
      });
      if (interceptionContext !== null)
        return {
          interceptionContext: interceptionContext,
          previousNextUrl: window.location.pathname + window.location.search,
        };
      let r = matchTargetRoute({
        basePath: ``,
        currentMatchedPathname: isCurrentPage(),
        currentPathname: window.location.pathname,
        routeManifest: routeManifest(),
        targetPathname: pathname,
      });
      return r === null
        ? {
            interceptionContext: null,
            previousNextUrl: null,
          }
        : {
            interceptionContext: r,
            previousNextUrl: window.location.pathname + window.location.search,
          };
    }
    case `traverse`: {
      let previousNextUrl = previousNextUrlOf(r ?? window.history.state);
      return {
        interceptionContext: pathWithoutBase(previousNextUrl, ``),
        previousNextUrl: previousNextUrl,
      };
    }
    case `refresh`: {
      let previousNextUrl = browserRouterState().previousNextUrl;
      return {
        interceptionContext: pathWithoutBase(previousNextUrl, ``),
        previousNextUrl,
      };
    }
    default:
      throw Error(`[vinext] Unknown navigation kind: ` + String(navigationKind));
  }
}
function isMpaNavigation(a) {
  return typeof a == `object` && !!a && `kind` in a && a.kind === `mpa-navigation`;
}
function mpaNavigate(href, historyUpdateMode) {
  navigationTracker.navigate(window, href, historyUpdateMode);
}
function RouterEffects({ children }) {
  let router = useRouter();
  return (
    (0, React.useEffect)(() => {
      let e = (e) => {
        let n = `reason` in e ? e.reason : e.error;
        if (!hasDigest(n)) return;
        let r = redirectFromDigest(n.digest);
        r &&
          (e.preventDefault(),
          (0, React.startTransition)(() => {
            r.type === `push` ? router.push(r.url) : router.replace(r.url);
          }));
      };
      return (
        window.addEventListener(`error`, e),
        window.addEventListener(`unhandledrejection`, e),
        () => {
          (window.removeEventListener(`error`, e), window.removeEventListener(`unhandledrejection`, e));
        }
      );
    }, [router]),
    children ?? null
  );
}
function decodeElements(e) {
  return Promise.resolve(e).then((result) => AppElements.decode(result));
}
function AppRoot({ hydrationCachePublication, initialElements, initialNavigationSnapshot }) {
  let elements = (0, React.use)(initialElements),
    i = AppElements.readMetadata(elements),
    [a, setA] = (0, React.useState)(() => ({
      activeOperation: null,
      bfcacheIds: baseBfcacheIds(elements),
      elements: elements,
      interception: i.interception,
      interceptionContext: i.interceptionContext,
      layoutIds: i.layoutIds,
      layoutFlags: i.layoutFlags,
      navigationSnapshot: initialNavigationSnapshot,
      previousNextUrl: null,
      renderId: 0,
      rootLayoutTreePath: i.rootLayoutTreePath,
      routeId: i.routeId,
      slotBindings: i.slotBindings,
      visibleCommitVersion: 0,
    }));
  if (isMpaNavigation(a)) throw (mpaNavigate(a.href, a.historyUpdateMode), NEVER_RESOLVES);
  let current = isPromise(a) ? (0, React.use)(a) : a,
    ref = (0, React.useRef)(current);
  ((ref.current = current),
    (0, React.useLayoutEffect)(() => {
      let attachBrowserRouterState = navigationController.attachBrowserRouterState((e) => {
        setA(e);
      }, ref);
      return (
        setNavigationFunctions({
          navigateExternal: (href, historyUpdateMode) => (
            setA({
              href: href,
              historyUpdateMode: historyUpdateMode,
              kind: `mpa-navigation`,
            }),
            new Promise(() => {})
          ),
        }),
        hydrationCachePublication.commit(),
        () => {
          (hydrationCachePublication.invalidate(),
            setNavigationFunctions({
              navigateExternal: void 0,
            }),
            attachBrowserRouterState(),
            setMountedSlotsHeader(null));
        }
      );
    }, [hydrationCachePublication, setA]),
    (0, React.useEffect)(() => {
      hydrationCachePublication.complete();
      let VINEXT_HYDRATED_AT = performance.now();
      ((window.__VINEXT_HYDRATED_AT = VINEXT_HYDRATED_AT),
        (window.__NEXT_HYDRATED = !0),
        (window.__NEXT_HYDRATED_AT = VINEXT_HYDRATED_AT),
        window.__NEXT_HYDRATED_CB?.());
    }, [hydrationCachePublication]),
    (0, React.useLayoutEffect)(() => {
      historyController.rememberHistoryStateSnapshot(current);
    }, [current]),
    (0, React.useEffect)(() => {
      setSourcePage(AppElements.readMetadata(current.elements).sourcePage);
    }, [current.elements]),
    (0, React.useLayoutEffect)(() => {
      let e = mountedSlotsHeaderValue(),
        mountedSlots = mountedSlotsFor(ref.current.elements);
      if ((setMountedSlotsHeader(mountedSlots), inlineStyles(), e === mountedSlots)) return;
      let setTimeout = window.setTimeout(() => {
        navigationRuntime()?.functions.pingVisibleLinks?.();
      }, 0);
      return () => {
        window.clearTimeout(setTimeout);
      };
    }, [current.elements]),
    (0, React.useLayoutEffect)(() => {
      current.renderId === 0 &&
        historyController.writeHydratedHistoryMetadata({
          bfcacheIds: current.bfcacheIds,
          previousNextUrl: current.previousNextUrl,
        });
    }, [current.bfcacheIds, current.previousNextUrl, current.renderId]));
  let u = (0, React.createElement)(
      RedirectBoundary,
      null,
      (0, React.createElement)(
        NavigationCommitSignal,
        {
          renderId: current.renderId,
        },
        (0, React.createElement)(
          ElementsContext.Provider,
          {
            value: current.elements,
          },
          (0, React.createElement)(Slot, {
            id: current.routeId,
          }),
        ),
      ),
    ),
    value = (0, React.useMemo)(
      () =>
        segmentIdentities({
          elements: current.elements,
        }),
      [current.elements],
    ),
    f = (0, React.createElement)(
      BfcacheIdentityMapContext.Provider,
      {
        value: value,
      },
      u,
    ),
    p = (0, React.createElement)(
      RouterEffects,
      null,
      BfcacheIdMapContextValue
        ? (0, React.createElement)(
            BfcacheIdMapContextValue.Provider,
            {
              value: current.bfcacheIds,
            },
            f,
          )
        : f,
    ),
    m = AppRouterContext
      ? (0, React.createElement)(
          AppRouterContext.Provider,
          {
            value: APP_ROUTER,
          },
          p,
        )
      : p,
    h = (0, React.createElement)(GlobalErrorBoundary, {
      fallback: GlobalErrorFallback,
      children: (0, React.createElement)(
        AppRouterScrollCommitProvider,
        {
          commitId: current.renderId,
        },
        m,
      ),
    }),
    g = navigationRenderContextB();
  return g
    ? (0, React.createElement)(
        g.Provider,
        {
          value: current.navigationSnapshot,
        },
        h,
      )
    : h;
}
function setInitialNavigation(pathname, searchParams, params) {
  setNavigationContext({
    pathname: pathname,
    searchParams: new URLSearchParams(searchParams),
    params: params,
  });
}
function scrollInitialHash(state, t) {
  let shouldContinue = t?.shouldContinue ?? (() => !0);
  if (!shouldContinue()) return;
  if (!(state && typeof state == `object` && `__vinext_scrollY` in state)) {
    window.location.hash && scrollToHashNextFrame(window.location.hash);
    return;
  }
  let number = Number(state.__vinext_scrollY);
  waitFrames(`__vinext_scrollX` in state ? Number(state.__vinext_scrollX) : 0, number, {
    minFrames: 1,
    shouldContinue: shouldContinue,
  });
}
function canSoftNavigate(href) {
  if (!hasBrowserRouterState()) return !1;
  let url = new URL(href, window.location.origin),
    n = browserRouterState();
  return targetParams(url, ``) === pathWithSearch(n.navigationSnapshot);
}
var _reloadWarned = !1,
  INITIAL_RELOAD_KEY = `__vinext_rsc_initial_reload__`;
function initialReload() {
  try {
    return sessionStorage.getItem(INITIAL_RELOAD_KEY);
  } catch {
    return null;
  }
}
function setInitialReload(e) {
  try {
    sessionStorage.setItem(INITIAL_RELOAD_KEY, e);
  } catch {}
}
function clearInitialReload() {
  try {
    sessionStorage.removeItem(INITIAL_RELOAD_KEY);
  } catch {}
}
function shouldReloadOnce(e) {
  let t = window.location.pathname + window.location.search;
  return initialReload() === t
    ? (clearInitialReload(),
      console.error(
        `[vinext] Initial RSC fetch ${e} after reload; aborting hydration. Server-rendered HTML remains visible; client components will not hydrate.`,
      ),
      null)
    : (setInitialReload(t),
      initialReload() === t
        ? (console.warn(`[vinext] Initial RSC fetch ${e}; reloading once to let the server render the HTML error page`),
          window.location.reload(),
          null)
        : (console.error(
            `[vinext] Initial RSC fetch ${e}; sessionStorage unavailable so the reload-loop guard cannot persist — aborting hydration. Server-rendered HTML remains visible; client components will not hydrate.`,
          ),
          null));
}
async function bootstrapPayload() {
  let e = globalScope(),
    t = navigationRuntime()?.bootstrap.rsc;
  if (t || e.__VINEXT_RSC_CHUNKS__ || e.__VINEXT_RSC_DONE__) {
    if ((clearInitialReload(), clearHardTarget(), t))
      return (
        applyBootstrap(t),
        t.done
          ? (setBootstrap({
              rsc: void 0,
            }),
            chunksStream(t.rsc))
          : bootstrapStream()
      );
    let params = e.__VINEXT_RSC_PARAMS__ ?? {};
    return (
      e.__VINEXT_RSC_PARAMS__ && setParams(e.__VINEXT_RSC_PARAMS__),
      e.__VINEXT_RSC_NAV__ && setInitialNavigation(e.__VINEXT_RSC_NAV__.pathname, e.__VINEXT_RSC_NAV__.searchParams, params),
      bootstrapStream()
    );
  }
  let headers = rscHeaders(),
    response = await fetch(await rscUrl(window.location.pathname + window.location.search, headers), {
      credentials: `include`,
      headers: headers,
    });
  if (!response.ok) return shouldReloadOnce(`returned ${response.status}`);
  let i = response.headers.get(`content-type`) ?? ``;
  if (!i.startsWith(`text/x-component`)) return shouldReloadOnce(`returned non-RSC content-type "${i || `(missing)`}"`);
  if (!response.body) return shouldReloadOnce(`returned empty body`);
  (clearInitialReload(), clearHardTarget());
  let a = parseParamsHeader(response.headers.get(HEADER_PARAMS)),
    params = a ?? {};
  if (a)
    try {
      setParams(a);
    } catch {}
  return (setInitialNavigation(window.location.pathname, window.location.search, params), response.body);
}
function applyBootstrap(e) {
  let params = e.params ?? {};
  (e.params && setParams(e.params), e.nav && setInitialNavigation(e.nav.pathname, e.nav.searchParams, params));
}
async function hydrate() {
  if (!hasRscRoot()) return;
  let e = navigationRuntime()?.bootstrap.rsc,
    t = await bootstrapPayload();
  t !== null && renderStream(t, null, e);
}
function renderStream(e, t, n) {
  let hydrationCachePublication = commitGate(),
    i = _cacheGeneration,
    [a, o] = e.tee(),
    initialElements = decodeElements(createFromStream(a)),
    initialNavigationSnapshot = navigationSnapshot(window.location.href, _clientParams),
    params = initialNavigationSnapshot.params,
    pathAndSearch = pathWithSearch(initialNavigationSnapshot),
    arrayBuffer = new Response(o).arrayBuffer();
  (Promise.all([initialElements, arrayBuffer])
    .then(async ([elements, buffer]) => {
      if (i !== _cacheGeneration) return;
      let a = AppElements.readMetadata(elements);
      if (
        ((_lastCommit = {
          pathAndSearch: pathAndSearch,
          routeId: a.routeId,
        }),
        !hasNoSkippedLayouts(a))
      )
        return;
      let mountedSlotsHeader = mountedSlotsFor(elements),
        url = await rscUrl(
          pathAndSearch,
          rscHeaders({
            mountedSlotsHeader: mountedSlotsHeader,
          }),
        );
      if (i !== _cacheGeneration) return;
      let response = {
          compatibilityIdHeader: CLIENT_COMPATIBILITY_ID,
          buffer: buffer,
          contentType: RSC_CONTENT_TYPE,
          ...(n?.dynamicStaleTimeSeconds === void 0
            ? {}
            : {
                dynamicStaleTimeSeconds: n.dynamicStaleTimeSeconds,
              }),
          ...(n?.staleTimeSeconds === void 0
            ? {}
            : {
                serverStaleTime: {
                  kind: `resolved`,
                  seconds: n.staleTimeSeconds,
                },
              }),
          mountedSlotsHeader: mountedSlotsHeader,
          paramsHeader: encodeURIComponent(JSON.stringify(params)),
          renderedPathAndSearch: null,
          url: url,
        },
        l = n?.initialCacheKind === `static` ? STATIC_STALE_MS : DYNAMIC_STALE_MS;
      hydrationCachePublication.publish(() => (i === _cacheGeneration ? cacheNavigation(url, a.interceptionContext, response, params, l, mountedSlotsHeader, elements, !1) : () => {}));
    })
    .catch(() => {}),
    historyController.writeBootstrapHistoryMetadata());
  let p = uncaughtErrorHandler(),
    onUncaughtError = (...e) => {
      (hydrationCachePublication.fail(), p(...e));
    },
    options = hydrateOptions({
      formState: takeFormState(globalScope()),
      onCaughtError: (
        (e) =>
        (...t) => {
          (hydrationCachePublication.fail(), e(...t));
        }
      )(caughtErrorHandler(onUncaughtError)),
      onRecoverableError: (...e) => {
        (hydrationCachePublication.fail(), reportRecoverable(...e));
      },
      onUncaughtError: onUncaughtError,
    }),
    children = (0, React.createElement)(AppRoot, {
      hydrationCachePublication: hydrationCachePublication,
      initialElements: initialElements,
      initialNavigationSnapshot: initialNavigationSnapshot,
    }),
    _ = document.querySelectorAll(`style[data-vinext-error-shell-style]`);
  if (true) {
    let { formState, ...t } = options;
    for (let item of _) item.remove();
    (0, React.startTransition)(() => {
      let VINEXT_RSC_ROOT__ = (0, ReactDOMClient.createRoot)(document, t);
      (VINEXT_RSC_ROOT__.render(children), (window.__VINEXT_RSC_ROOT__ = VINEXT_RSC_ROOT__));
    });
  } else
    window.__VINEXT_RSC_ROOT__ = hydrateApp({
      children: children,
      container: document,
      hydrateRoot: ReactDOMClient.hydrateRoot,
      options: options,
      startTransition: React.startTransition,
    });
  markHydrated();
  let v = null;
  function y() {
    (v?.abort(), (v = null));
  }
  setNavigationFunctions({
    clearNavigationCaches,
    commitHashNavigation: (e, historyUpdateMode, n) => historyController.commitHashOnlyNavigation(e, historyUpdateMode, n),
    getPrefetchRouterState: () => {
      if (!navigationController.hasBrowserRouterState()) {
        if (_lastCommit) return _lastCommit;
        let routeManifest = navigationRuntime()?.bootstrap.routeManifest ?? null,
          t = routeManifest
            ? matchManifest({
                basePath: ``,
                href: window.location.href,
                routeManifest: routeManifest,
              })
            : null;
        return t
          ? {
              pathAndSearch: targetParams(new URL(window.location.href), ``),
              routeId: t.route.id,
            }
          : null;
      }
      let browserRouterState = navigationController.getBrowserRouterState();
      return {
        pathAndSearch: pathWithSearch(browserRouterState.navigationSnapshot),
        routeId: browserRouterState.routeId,
      };
    },
    navigate: async function (e, t = 0, navigationKind = `navigate`, r, i, a = !1, o, scrollIntent, visibleCommitMode = `transition`) {
      y();
      let abortController = new AbortController();
      v = abortController;
      let u = null,
        navId = navigationController.beginNavigation(),
        f = _cacheGeneration;
      NO_SETTLED_HOOKS.markNavigationStart();
      let targetHref = e,
        historyUpdateMode = r,
        h = i,
        redirectDepth = t,
        _ = !1,
        b = navigationKind === `traverse` ? (o ?? historyController.resolveTraversalIntent(window.history.state)) : null,
        x = (url, t) => {
          scrollIntentFor(scrollIntent ?? null);
          let performHardNavigation = navigationController.performHardNavigation(url, t);
          return (performHardNavigation || setPendingUrl(url), performHardNavigation);
        },
        restoredBfcacheIds = navigationKind === `traverse` ? historyController.readCurrentBfcacheVersionHistoryIds(b?.historyState ?? window.history.state) : null,
        reuseCurrentBfcacheIds =
          navigationKind !== `traverse` ||
          (!historyController.isCacheInvalidationGuarded() && historyController.isCurrentBfcacheVersion(b?.historyState ?? window.history.state));
      try {
        let e = a;
        if (hasBrowserRouterState()) e && (u = beginPendingState());
        else {
          if ((await browserRouterReady(), !navigationController.isCurrentNavigation(navId))) return;
          e && (u = beginPendingState());
        }
        let navigationInitiationState = browserRouterState(),
          mountedSlotsHeader = mountedSlotsFor(navigationInitiationState.elements);
        for (;;) {
          let url = new URL(targetHref, window.location.origin),
            i = interceptionFor(navigationKind, url.pathname, h, b?.historyState),
            interceptionContext = i.interceptionContext,
            previousNextUrl = i.previousNextUrl;
          (navigationKind === `refresh` && historyController.syncCurrentHistoryStatePreviousNextUrl(previousNextUrl, browserRouterState().bfcacheIds), setPendingPathname(url.pathname, navId));
          let y =
              navigationKind === `navigate`
                ? navigationPlanner.classifyEarlyNavigationIntent({
                    basePath: ``,
                    currentHref: fullUrl(navigationInitiationState.navigationSnapshot),
                    mode: `push`,
                    scroll: !1,
                    targetHref: url.href,
                  })
                : null,
            bypassNavigationCache = y?.kind === `flightNavigation` && y.bypassNavigationCache,
            headers = rscHeaders({
              fetchPriority: `auto`,
              interceptionContext,
              mountedSlotsHeader: mountedSlotsHeader,
            }),
            targetPathAndSearch = url.pathname + url.search,
            additionalRscUrls = [],
            T = navigationCacheKey({
              additionalRscUrls: additionalRscUrls,
              bypassNavigationCache: bypassNavigationCache,
              interceptionContext,
              mountedSlotsHeader: mountedSlotsHeader,
              navigationKind: navigationKind,
              targetPathAndSearch: targetPathAndSearch,
            }),
            visibleRscUrl = T
              ? responseRedirected({
                  additionalRscUrls: additionalRscUrls,
                  origin: window.location.origin,
                  responseUrl: T.url,
                  visibleRscUrl: targetPathAndSearch,
                })
              : await rscUrl(targetPathAndSearch, headers),
            D = T ? additionalRscUrls : await Promise.all(additionalRscUrls.map((item) => rscUrl(item, headers))),
            O = bypassNavigationCache
              ? {
                  cacheKey: AppElements.encodeCacheKey(visibleRscUrl, interceptionContext),
                  entry: null,
                  facts: {
                    candidate: `missing`,
                    navigationKind: navigationKind,
                  },
                }
              : storeVisited(visibleRscUrl, interceptionContext, mountedSlotsHeader, navigationKind),
            k = takeVisited(O, navigationPlanner.classifyVisitedResponseCacheCandidate(O.facts)),
            visitedResponse =
              k === null
                ? {
                    status: `unavailable`,
                  }
                : {
                    status: `available`,
                  },
            j = navigationPlanner.classifyNavigationPrefetchProbe({
              bypassNavigationCache: bypassNavigationCache,
              navigationKind: navigationKind,
              visitedResponse: visitedResponse,
            }),
            M = navigationKind === `navigate` ? routeManifest() : null,
            re =
              T !== null ||
              (j.kind === `probe` &&
                freshCacheEntry(visibleRscUrl, interceptionContext, mountedSlotsHeader, {
                  additionalRscUrls: D,
                  notifyInvalidation: !1,
                })),
            classifyNavigationReuse = navigationPlanner.classifyNavigationReuse({
              bypassNavigationCache: bypassNavigationCache,
              navigationKind: navigationKind,
              optimisticRouteShell:
                M === null
                  ? {
                      reason: `routeManifestMissing`,
                      status: `unavailable`,
                    }
                  : {
                      status: `available`,
                    },
              prefetch: re
                ? {
                    status: `available`,
                  }
                : {
                    status: `unavailable`,
                  },
              targetHref: targetHref,
              visitedResponse: visitedResponse,
            });
          if (classifyNavigationReuse.kind === `reuseVisitedResponse` && k) {
            let classifyRscFetchResult = navigationPlanner.classifyRscFetchResult({
              clientCompatibilityId: CLIENT_COMPATIBILITY_ID,
              compatibilityIdHeader: k.response.compatibilityIdHeader ?? null,
              currentHref: targetHref,
              effectiveHistoryUpdateMode: historyUpdateMode ?? `replace`,
              hasBody: !0,
              isRscContentType: !0,
              origin: window.location.origin,
              redirectDepth: redirectDepth,
              requestPreviousNextUrl: previousNextUrl,
              responseOk: !0,
              responseUrl: k.response.url,
              source: `cached`,
              streamedRedirectTarget: null,
            });
            if (classifyRscFetchResult.kind === `hardNavigate`) {
              (classifyRscFetchResult.reason === `redirectDepthExhausted` &&
                console.error(`[vinext] Too many RSC redirects — aborting navigation to prevent infinite loop.`),
                x(classifyRscFetchResult.url));
              return;
            }
            if (classifyRscFetchResult.kind === `followRedirect`) {
              (navigationKind === `traverse` && (restoredBfcacheIds = null),
                (targetHref = classifyRscFetchResult.redirect.href),
                (historyUpdateMode = classifyRscFetchResult.redirect.historyUpdateMode),
                (h = classifyRscFetchResult.redirect.previousNextUrl),
                (redirectDepth = classifyRscFetchResult.redirect.redirectDepth));
              continue;
            }
            if (!navigationController.isCurrentNavigation(navId)) return;
            let params = k.params,
              i = navigationSnapshot(targetHref, params),
              payload = k.elements ? Promise.resolve(k.elements) : decodeElements(createFromFetch(Promise.resolve(responseFromSnapshot(k.response))));
            if (!navigationController.isCurrentNavigation(navId)) return;
            if (
              (await renderPayload({
                actionType: navigationLane(navigationKind),
                historyUpdateMode: historyUpdateMode,
                navigationCommitKind: _ ? `authoritative` : void 0,
                navigationInitiationState: navigationInitiationState,
                navigationSnapshot: i,
                navId: navId,
                operationLane: renderModeFor(navigationKind),
                params,
                payload: payload,
                payloadOrigin: k.elements ? COMMITTED_CACHE_ORIGIN : VISITED_CACHE_ORIGIN,
                pendingRouterState: _ ? null : u,
                previousNextUrl,
                restoredBfcacheIds: restoredBfcacheIds,
                reuseCurrentBfcacheIds: reuseCurrentBfcacheIds,
                scrollIntent: scrollIntent,
                targetHref: targetHref,
                traversalIntent: b,
                visibleCommitMode: visibleCommitMode,
              })) === `no-commit`
            ) {
              if (!navigationController.isCurrentNavigation(navId)) return;
              forgetVisited(visibleRscUrl, interceptionContext);
              continue;
            }
            return;
          }
          let result,
            expiresAt,
            F = null,
            ae,
            preparedElements,
            le = classifyNavigationReuse;
          if (classifyNavigationReuse.kind === `consumePrefetch`) {
            let snapshot = T
              ? cachedEntry(targetPathAndSearch, interceptionContext, mountedSlotsHeader, {
                  additionalRscUrls: additionalRscUrls,
                })
              : await awaitPrefetch(visibleRscUrl, interceptionContext, mountedSlotsHeader, {
                  additionalRscUrls: D,
                  shouldConsume: () => navigationController.isCurrentNavigation(navId),
                });
            if (!navigationController.isCurrentNavigation(navId)) return;
            if (snapshot) {
              ((result = responseFromSnapshot(snapshot, !1)),
                (F = responseRedirected({
                  additionalRscUrls: D,
                  origin: window.location.origin,
                  responseUrl: snapshot.url,
                  visibleRscUrl: visibleRscUrl,
                })));
              let t = withoutPrepared(snapshot, F);
              ((ae = t.snapshot), (preparedElements = t.preparedElements), (expiresAt = t.expiresAt));
            }
            result ||
              ((M = navigationKind === `navigate` ? routeManifest() : null),
              (le = navigationPlanner.classifyNavigationReuse({
                bypassNavigationCache: bypassNavigationCache,
                navigationKind: navigationKind,
                optimisticRouteShell:
                  M === null
                    ? {
                        reason: `routeManifestMissing`,
                        status: `unavailable`,
                      }
                    : {
                        status: `available`,
                      },
                prefetch: {
                  status: `unavailable`,
                },
                targetHref: targetHref,
                visitedResponse: {
                  status: `unavailable`,
                },
              })));
          }
          if (!result && le.kind === `attemptOptimisticRouteShell`) {
            if (
              (await prefetchOptimistic({
                interceptionContext,
                mountedSlotsHeader: mountedSlotsHeader,
                routeManifest: M,
              }),
              !navigationController.isCurrentNavigation(navId))
            )
              return;
            if (M !== null) {
              let matrix = optimisticNavigation({
                basePath: ``,
                href: targetHref,
                interceptionContext,
                mountedSlotsHeader: mountedSlotsHeader,
                routeManifest: M,
                templates: PREFETCH_JOBS,
              });
              if (matrix !== null) {
                _ = !0;
                let r = navigationSnapshot(targetHref, matrix.params);
                renderPayload({
                  actionType: navigationLane(navigationKind),
                  historyUpdateMode: historyUpdateMode,
                  navigationCommitKind: `detached`,
                  navigationInitiationState: navigationInitiationState,
                  navigationSnapshot: r,
                  navId: navId,
                  operationLane: renderModeFor(navigationKind),
                  params: matrix.params,
                  payload: Promise.resolve(matrix.elements),
                  payloadOrigin: FRESH_ORIGIN,
                  pendingRouterState: null,
                  previousNextUrl,
                  restoredBfcacheIds: restoredBfcacheIds,
                  reuseCurrentBfcacheIds: reuseCurrentBfcacheIds,
                  scrollIntent: scrollIntent,
                  targetHref: targetHref,
                  traversalIntent: b,
                  visibleCommitMode: visibleCommitMode,
                }).catch((error) => {
                  navigationController.isCurrentNavigation(navId) && console.error(`[vinext] Optimistic RSC navigation error:`, error);
                });
              }
            }
          }
          if (!result) {
            if (navigationKind === `navigate`) {
              let e = clientReuseManifest(navigationInitiationState);
              e !== null && headers.set(HEADER_CLIENT_REUSE, e);
            }
            result = await fetch(visibleRscUrl, {
              headers: headers,
              credentials: `include`,
              priority: `auto`,
              signal: abortController.signal,
            });
          }
          if (!navigationController.isCurrentNavigation(navId)) return;
          let ue = result.headers.get(`content-type`) ?? ``,
            streamedRedirectTarget = result.headers.get(HEADER_RSC_REDIRECT),
            get = result.headers.get(HEADER_RSC_REDIRECT_TYPE),
            streamedRedirectType = get === `push` || get === `replace` ? get : null;
          if (rejectBlockedRedirect(result, streamedRedirectTarget)) return;
          let classifyRscFetchResult = navigationPlanner.classifyRscFetchResult({
            clientCompatibilityId: CLIENT_COMPATIBILITY_ID,
            compatibilityIdHeader: result.headers.get(HEADER_COMPATIBILITY_ID),
            currentHref: targetHref,
            effectiveHistoryUpdateMode: historyUpdateMode ?? `replace`,
            hasBody: result.body !== null,
            isRscContentType: ue.startsWith(RSC_CONTENT_TYPE),
            origin: window.location.origin,
            redirectDepth: redirectDepth,
            requestPreviousNextUrl: previousNextUrl,
            responseOk: result.ok,
            responseUrl: F ?? result.url,
            source: `live`,
            streamedRedirectTarget: streamedRedirectTarget,
            streamedRedirectType: streamedRedirectType,
          });
          if (classifyRscFetchResult.kind === `hardNavigate`) {
            (classifyRscFetchResult.discardBody && result.body?.cancel().catch(() => {}),
              classifyRscFetchResult.reason === `redirectDepthExhausted` &&
                console.error(`[vinext] Too many RSC redirects — aborting navigation to prevent infinite loop.`),
              classifyRscFetchResult.reason === `streamedRedirectLoop` &&
                console.error(
                  `[vinext] RSC streamed redirect resolved to the current URL — aborting navigation to prevent infinite loop.`,
                ),
              x(classifyRscFetchResult.url, classifyRscFetchResult.hardNavigationMode));
            return;
          }
          if (classifyRscFetchResult.kind === `followRedirect`) {
            (classifyRscFetchResult.discardBody && result.body?.cancel().catch(() => {}),
              navigationKind === `traverse` && (restoredBfcacheIds = null),
              (targetHref = classifyRscFetchResult.redirect.href),
              (historyUpdateMode = classifyRscFetchResult.redirect.historyUpdateMode),
              (h = classifyRscFetchResult.redirect.previousNextUrl),
              (redirectDepth = classifyRscFetchResult.redirect.redirectDepth));
            continue;
          }
          let params = parseParamsHeader(result.headers.get(`X-Vinext-Params`)) ?? {},
            he = navigationSnapshot(targetHref, params),
            body = result.body;
          if (!body) return;
          let [_e, ve] = body.tee(),
            ye = lacksCompletion(
              new Response(_e, {
                status: result.status,
                headers: result.headers,
              }),
            ),
            arrayBuffer = new Response(ve).arrayBuffer();
          if ((arrayBuffer.catch(() => {}), !navigationController.isCurrentNavigation(navId))) return;
          preparedElements && ye.body?.cancel().catch(() => {});
          let payload = preparedElements || decodeElements(createFromFetch(Promise.resolve(ye)));
          if (!navigationController.isCurrentNavigation(navId)) return;
          let Se = null;
          if (
            (await renderPayload({
              actionType: navigationLane(navigationKind),
              historyUpdateMode: historyUpdateMode,
              navigationCommitKind: _ ? `authoritative` : void 0,
              navigationInitiationState: navigationInitiationState,
              navigationSnapshot: he,
              navId: navId,
              onCommittedState: (committedState) => {
                ((Se = committedState), v === abortController && (v = null));
              },
              operationLane: renderModeFor(navigationKind),
              params: params,
              payload: payload,
              payloadOrigin: FRESH_ORIGIN,
              pendingRouterState: _ ? null : u,
              previousNextUrl,
              restoredBfcacheIds: restoredBfcacheIds,
              reuseCurrentBfcacheIds: reuseCurrentBfcacheIds,
              scrollIntent: scrollIntent,
              targetHref: targetHref,
              traversalIntent: b,
              visibleCommitMode: preparedElements ? `synchronous` : visibleCommitMode,
            })) !== `committed`
          )
            return;
          Se ??= browserRouterState();
          try {
            let elements = await payload;
            if (f !== _cacheGeneration) return;
            let metadata = AppElements.readMetadata(elements);
            if (f !== _cacheGeneration) return;
            let n = ae ?? snapshotResponse(result, await arrayBuffer, F),
              i = n.completedDynamicStaleTimeSeconds === void 0 && hasReuseProof(metadata),
              { completedDynamicStaleTimeSeconds, dynamicStaleTimeSeconds, ...c } = n,
              response = {
                ...(i
                  ? c
                  : {
                      ...n,
                      ...(n.dynamicStaleTimeSeconds === void 0 && metadata.dynamicStaleTimeSeconds !== void 0
                        ? {
                            dynamicStaleTimeSeconds: metadata.dynamicStaleTimeSeconds,
                          }
                        : {}),
                    }),
                mountedSlotsHeader: mountedSlotsFor(elements),
              },
              snapshot = withExpiry(response, expiresAt),
              d = interceptionContextOr(interceptionContext, metadata.interceptionContext);
            if (i) {
              if (f !== _cacheGeneration) return;
              cacheNavigation(visibleRscUrl, d, response, params, STATIC_STALE_MS, mountedSlotsHeader, void 0, !0, snapshot);
            } else {
              let matrix = Se,
                elements = {
                  ...matrix.elements,
                  [AppElements.keys.layoutFlags]: matrix.layoutFlags,
                  [AppElements.keys.layoutIds]: matrix.layoutIds,
                  [AppElements.keys.skippedLayoutIds]: [],
                  [AppElements.keys.slotBindings]: matrix.slotBindings,
                };
              if (f !== _cacheGeneration) return;
              cacheNavigation(visibleRscUrl, d, response, params, DYNAMIC_STALE_MS, mountedSlotsHeader, elements, !0, snapshot);
            }
          } catch {}
          return;
        }
      } catch (error) {
        if (!navigationController.isCurrentNavigation(navId)) return;
        (_reloadWarned || console.error(`[vinext] RSC navigation error:`, error),
          x(
            navigationPlanner.classifyRscNavigationError({
              currentHref: targetHref,
            }).url,
          ));
      } finally {
        (v === abortController && (v = null), navigationController.finalizeNavigation(navId, u), NO_SETTLED_HOOKS.markNavigationSettled());
      }
    },
    preparePrefetchResponse: (e) => decodeElements(createFromFetch(Promise.resolve(e))),
  });
  let b = transitionStartHandler({
    getActiveNavigationId: navigationController.getActiveNavigationId.bind(navigationController),
    getPendingNavigation: () => window.__VINEXT_RSC_PENDING__,
    getNavigate: () => navigationRuntime()?.functions.navigate,
    isCurrentNavigation: navigationController.isCurrentNavigation.bind(navigationController),
    notifyAppRouterTransitionStart: (href) => {
      onTransitionStart(href, `traverse`);
    },
    restorePopstateScrollPosition: scrollInitialHash,
    setPendingNavigation: (VINEXT_RSC_PENDING__) => {
      window.__VINEXT_RSC_PENDING__ = VINEXT_RSC_PENDING__;
    },
    shouldSkipScrollRestore: (activeNavigationId) => _skipScrollRestoreId === activeNavigationId,
  });
  window.addEventListener(`popstate`, (e) => {
    let href = window.location.href;
    if (canSoftNavigate(href)) {
      (onTransitionStart(href, `traverse`), historyController.commitTraversalIndexFromHistoryState(e.state), scrollInitialHash(e.state));
      return;
    }
    let beginNavigation = navigationController.beginNavigation();
    if (
      restoreHistoryEntry(e.state, beginNavigation, () => {
        (y(), onTransitionStart(href, `traverse`));
      })
    ) {
      ((window.__VINEXT_RSC_PENDING__ = null),
        restoreTraverseScroll(
          {
            getActiveNavigationId: () => navigationController.getActiveNavigationId(),
            isCurrentNavigation: (navId) => navigationController.isCurrentNavigation(navId),
            markScrollRestoreConsumed: (activeNavigationId) => {
              _skipScrollRestoreId = activeNavigationId;
            },
            restorePopstateScrollPosition: scrollInitialHash,
          },
          e.state,
        ),
        navigationController.finalizeNavigation(beginNavigation, null));
      return;
    }
    (navigationController.finalizeNavigation(beginNavigation, null), b(e));
  });
}
(typeof document < `u` &&
  (updateNextGlobal({
    appDir: !0,
    router: APP_ROUTER,
  }),
  window.addEventListener(`pagehide`, () => {
    _reloadWarned = !0;
  }),
  window.addEventListener(`pageshow`, (e) => {
    ((_reloadWarned = !1), e.persisted && navigationTracker.reset());
  }),
  hydrate()),
  (window.__VINEXT_LINK_PREFETCH_ROUTES__ = [
    {
      canPrefetchLoadingShell: !1,
      patternParts: [],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`about`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`credits`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`download`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`how-to-play`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`moderation`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`moderation`, `shop`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`paid`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`privacy`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`terms`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`terms-of-use`],
      isDynamic: !1,
    },
    {
      canPrefetchLoadingShell: !1,
      patternParts: [`updates`],
      isDynamic: !1,
    },
  ]),
  (window.__VINEXT_PAGES_LINK_PREFETCH_ROUTES__ = []),
  (window.__VINEXT_CLIENT_REWRITES__ = {
    beforeFiles: [],
    afterFiles: [],
    fallback: [],
  }),
  setBootstrap({
    routeManifest: {
      graphVersion: `graph:7ab4b21e70f384ed8ec2bd387f356eb314f4db45cbb0da279e8e37d22fd6e2b8`,
      segmentGraph: {
        routes: new Map([
          [
            `route:/`,
            {
              id: `route:/`,
              pattern: `/`,
              patternParts: [],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/about`,
            {
              id: `route:/about`,
              pattern: `/about`,
              patternParts: [`about`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/about`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/credits`,
            {
              id: `route:/credits`,
              pattern: `/credits`,
              patternParts: [`credits`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/credits`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/download`,
            {
              id: `route:/download`,
              pattern: `/download`,
              patternParts: [`download`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/download`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/how-to-play`,
            {
              id: `route:/how-to-play`,
              pattern: `/how-to-play`,
              patternParts: [`how-to-play`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/how-to-play`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/moderation`,
            {
              id: `route:/moderation`,
              pattern: `/moderation`,
              patternParts: [`moderation`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/moderation`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/moderation/shop`,
            {
              id: `route:/moderation/shop`,
              pattern: `/moderation/shop`,
              patternParts: [`moderation`, `shop`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/moderation/shop`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/paid`,
            {
              id: `route:/paid`,
              pattern: `/paid`,
              patternParts: [`paid`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/paid`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/privacy`,
            {
              id: `route:/privacy`,
              pattern: `/privacy`,
              patternParts: [`privacy`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/privacy`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/terms`,
            {
              id: `route:/terms`,
              pattern: `/terms`,
              patternParts: [`terms`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/terms`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/terms-of-use`,
            {
              id: `route:/terms-of-use`,
              pattern: `/terms-of-use`,
              patternParts: [`terms-of-use`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/terms-of-use`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
          [
            `route:/updates`,
            {
              id: `route:/updates`,
              pattern: `/updates`,
              patternParts: [`updates`],
              isDynamic: !1,
              paramNames: [],
              rootParamNames: [],
              rootBoundaryId: `root-boundary:/`,
              pageId: `page:/updates`,
              routeHandlerId: null,
              layoutIds: [`layout:/`],
              templateIds: [],
              slotIds: [],
            },
          ],
        ]),
        pages: new Map([
          [
            `page:/`,
            {
              id: `page:/`,
              routeId: `route:/`,
              pattern: `/`,
            },
          ],
          [
            `page:/about`,
            {
              id: `page:/about`,
              routeId: `route:/about`,
              pattern: `/about`,
            },
          ],
          [
            `page:/credits`,
            {
              id: `page:/credits`,
              routeId: `route:/credits`,
              pattern: `/credits`,
            },
          ],
          [
            `page:/download`,
            {
              id: `page:/download`,
              routeId: `route:/download`,
              pattern: `/download`,
            },
          ],
          [
            `page:/how-to-play`,
            {
              id: `page:/how-to-play`,
              routeId: `route:/how-to-play`,
              pattern: `/how-to-play`,
            },
          ],
          [
            `page:/moderation`,
            {
              id: `page:/moderation`,
              routeId: `route:/moderation`,
              pattern: `/moderation`,
            },
          ],
          [
            `page:/moderation/shop`,
            {
              id: `page:/moderation/shop`,
              routeId: `route:/moderation/shop`,
              pattern: `/moderation/shop`,
            },
          ],
          [
            `page:/paid`,
            {
              id: `page:/paid`,
              routeId: `route:/paid`,
              pattern: `/paid`,
            },
          ],
          [
            `page:/privacy`,
            {
              id: `page:/privacy`,
              routeId: `route:/privacy`,
              pattern: `/privacy`,
            },
          ],
          [
            `page:/terms`,
            {
              id: `page:/terms`,
              routeId: `route:/terms`,
              pattern: `/terms`,
            },
          ],
          [
            `page:/terms-of-use`,
            {
              id: `page:/terms-of-use`,
              routeId: `route:/terms-of-use`,
              pattern: `/terms-of-use`,
            },
          ],
          [
            `page:/updates`,
            {
              id: `page:/updates`,
              routeId: `route:/updates`,
              pattern: `/updates`,
            },
          ],
        ]),
        routeHandlers: new Map([]),
        layouts: new Map([
          [
            `layout:/`,
            {
              id: `layout:/`,
              treePath: `/`,
              patternParts: [],
              paramNames: [],
              rootBoundaryId: `root-boundary:/`,
            },
          ],
        ]),
        templates: new Map([]),
        slots: new Map([]),
        defaults: new Map([]),
        slotBindings: new Map([]),
        interceptions: new Map([]),
        interceptionsBySlotId: new Map([]),
        boundaries: new Map([
          [
            `boundary:notFound:/`,
            {
              id: `boundary:notFound:/`,
              outcome: `notFound`,
              treePath: `/`,
              ownerLayoutId: `layout:/`,
              rootBoundaryId: `root-boundary:/`,
            },
          ],
        ]),
        rootBoundaries: new Map([
          [
            `root-boundary:/`,
            {
              id: `root-boundary:/`,
              layoutId: `layout:/`,
              treePath: `/`,
            },
          ],
        ]),
      },
    },
  }));
export { layoutSegmentContext as a, stripBasePath as i, trieCache as n, matchHref as r, preloadModules as t };
