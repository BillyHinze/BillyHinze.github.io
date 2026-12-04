import { r as __toESM } from "./rolldown-runtime-C60lm6uB.js?release=7fcf7b400900";
import { i as requireReact } from "./framework-D_rUT4EX.js?release=7fcf7b400900";
import { a as layoutSegmentContext } from "./index-CXkhr5iE.js?release=7fcf7b400900";
var React = __toESM(requireReact(), 1),
  _layoutSegmentProviderMap = new Map();
function mergeLayoutSegmentMap(e, segmentMap) {
  return e ? { ...e, ...segmentMap } : segmentMap;
}
function LayoutSegmentProvider({ providerId, segmentMap, children }) {
  let ref = (0, React.useRef)(null),
    c = layoutSegmentContext(),
    current = mergeLayoutSegmentMap(ref.current ?? (providerId ? (_layoutSegmentProviderMap.get(providerId) ?? null) : null), segmentMap);
  return (
    (0, React.useEffect)(() => {
      ((ref.current = current), providerId && _layoutSegmentProviderMap.set(providerId, current));
    }, [current, providerId]),
    c ? (0, React.createElement)(c.Provider, { value: current }, children) : children
  );
}
export { LayoutSegmentProvider as LayoutSegmentProvider, mergeLayoutSegmentMap as mergeLayoutSegmentMap };
