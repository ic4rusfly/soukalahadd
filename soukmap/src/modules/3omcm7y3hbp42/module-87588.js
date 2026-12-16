// chunk: 3omcm7y3hbp42.js
// turbopack module id(s): 87588
// source: https://soukmap.com/_next/static/immutable/chunks/3omcm7y3hbp42.js
(e) => {
  "use strict";
  var r = e.i(12652),
    t = e.i(7929);
  function a(e) {
    let r = e.slice(0, -1),
      a = e.map(([e, r]) => [r, e]),
      n = [
        r.reduce((e, r) => e + r[0], 0) / r.length,
        r.reduce((e, r) => e + r[1], 0) / r.length,
      ],
      s = Math.min(...r.map((e) => e[0])),
      o = Math.max(...r.map((e) => e[0])),
      i = Math.min(...r.map((e) => e[1])),
      l = Math.max(...r.map((e) => e[1])),
      u = [];
    for (let e = 1; e < 12; e++)
      for (let r = 1; r < 12; r++) {
        let n = [s + ((o - s) * e) / 12, i + ((l - i) * r) / 12];
        (0, t.pointInRing)(n, a) && u.push(n);
      }
    return (
      u.sort(
        (e, r) =>
          Math.hypot(e[0] - n[0], e[1] - n[1]) -
          Math.hypot(r[0] - n[0], r[1] - n[1]),
      ),
      (0, t.pointInRing)(n, a) ? [n, ...u] : u
    );
  }
  e.s([
    "zoneAppearance",
    0,
    function (e, t, a, n = !1) {
      return {
        fillColor: a ? r.strengthColors[a] : t ? "#2563EB" : e.color,
        fillOpacity: a ? (t ? 0.6 : 0.45) : t ? 0.48 : n ? 0.25 : 0.05,
        color: "transparent",
        stroke: !1,
        weight: 0,
        className: `soft-zone${a ? " soft-zone-availability" : ""}${t ? " soft-zone-selected" : ""}`,
      };
    },
    "zoneBlur",
    0,
    function (e, r) {
      return r ? Math.min(9, 4 + 1.1 * Math.max(0, e - 16)) : 1.5;
    },
    "zoneLabelCandidates",
    0,
    a,
    "zoneLabelPoint",
    0,
    function (e) {
      return a(e)[0] ?? e[0];
    },
  ]);
};
