import { r as __toESM } from "./rolldown-runtime-C60lm6uB.js?release=955bb4277905";
import { i as requireReact } from "./framework-D_rUT4EX.js?release=955bb4277905";
var React = __toESM(requireReact(), 1),
  STREAMED_ICON_ATTR = `data-vinext-streamed-icon`;
function streamedIconKey(item, metadataKey) {
  let attribute = item.getAttribute(STREAMED_ICON_ATTR),
    i = `${metadataKey}:`;
  if (!attribute?.startsWith(i)) return null;
  let a = Number(attribute.slice(i.length));
  return Number.isInteger(a) && a >= 0 ? a : null;
}
function reconcileStreamedIcons(metadataKey) {
  document.querySelectorAll(`body link[${STREAMED_ICON_ATTR}]`).forEach((item) => document.head.appendChild(item));
  let t = [...document.querySelectorAll(`head link[${STREAMED_ICON_ATTR}]`)],
    map = new Map();
  for (let item of t) {
    let t = streamedIconKey(item, metadataKey);
    if (t === null) {
      item.remove();
      continue;
    }
    let a = map.get(t);
    (a && a.remove(), map.set(t, item));
  }
  for (let [, item] of [...map].sort(([b], [t]) => b - t)) document.head.appendChild(item);
}
function StreamedIconsInsertion({ metadataKey }) {
  return ((0, React.useLayoutEffect)(() => reconcileStreamedIcons(metadataKey), [metadataKey]), null);
}
export { StreamedIconsInsertion as StreamedIconsInsertion, reconcileStreamedIcons as reconcileStreamedIcons };
