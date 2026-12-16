// chunk: 3omcm7y3hbp42.js
// turbopack module id(s): 7929
// source: https://soukmap.com/_next/static/immutable/chunks/3omcm7y3hbp42.js
(e) => {
  "use strict";
  var r = e.i(25005),
    t = e.i(32332),
    a = e.i(30592);
  let n = [
      "#9fa984",
      "#d5a478",
      "#c3a991",
      "#bd9b84",
      "#b3b79b",
      "#b6b8a7",
      "#a5b8b5",
      "#ccb794",
      "#afaf96",
      "#c8aca0",
      "#c9c29d",
      "#b1bec2",
    ],
    s = t.zones.map((e, r) => {
      let t = a.areas.find((r) => r.slug === e.id);
      return {
        id: e.id,
        name: e.name,
        description: t?.description ?? e.short,
        rings: e.rings,
        color: n[r % n.length],
        categorySlugs: [
          ...new Set(
            a.categoryAreas
              .filter((r) => r.areaSlug === e.id)
              .map((e) => e.categorySlug),
          ),
        ],
      };
    });
  e.s([
    "directionsUrl",
    0,
    function (e) {
      return `https://www.google.com/maps/dir/?api=1&destination=${e.join(",")}&travelmode=walking`;
    },
    "pointInRing",
    0,
    function ([e, r], t) {
      let a = !1;
      for (let n = 0, s = t.length - 1; n < t.length; s = n++) {
        let [o, i] = t[n],
          [l, u] = t[s];
        i > e != u > e && r < ((l - o) * (e - i)) / (u - i) + o && (a = !a);
      }
      return a;
    },
    "project",
    0,
    function ([e, t]) {
      return [
        (t - r.SOUK_CENTER[1]) *
          111320 *
          Math.cos((r.SOUK_CENTER[0] * Math.PI) / 180),
        -(111320 * (e - r.SOUK_CENTER[0])),
      ];
    },
    "projectPlaces",
    0,
    s,
  ]);
};
