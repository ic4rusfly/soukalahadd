// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 47941
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e) => {
  "use strict";
  let t = (e, t, r) => ({ en: e, fr: t, ar: r });
  e.s([
    "normalizeSearch",
    0,
    function (e) {
      return e
        .normalize("NFD")
        .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
        .replace(/[أإآ]/g, "ا")
        .toLocaleLowerCase()
        .trim();
    },
    "tr",
    0,
    t,
    "zoneCount",
    0,
    function (e) {
      let r =
        1 === e
          ? "منطقة واحدة"
          : 2 === e
            ? "منطقتان"
            : e >= 3 && e <= 10
              ? `${e} مناطق`
              : `${e} منطقة`;
      return t(
        `${e} ${1 === e ? "zone" : "zones"}`,
        `${e} ${e < 2 ? "zone" : "zones"}`,
        r,
      );
    },
  ]);
};
