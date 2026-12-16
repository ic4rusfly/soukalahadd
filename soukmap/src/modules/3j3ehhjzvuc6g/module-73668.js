// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 73668
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "isLocalURL", {
      enumerable: !0,
      get: function () {
        return o;
      },
    }));
  let n = e.r(18967),
    a = e.r(52817);
  function o(e) {
    if (!(0, n.isAbsoluteUrl)(e)) return !0;
    try {
      let t = (0, n.getLocationOrigin)(),
        r = new URL(e, t);
      return r.origin === t && (0, a.hasBasePath)(r.pathname);
    } catch (e) {
      return !1;
    }
  }
};
