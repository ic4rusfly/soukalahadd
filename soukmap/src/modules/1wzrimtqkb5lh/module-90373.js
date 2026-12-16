// chunk: 1wzrimtqkb5lh.js
// turbopack module id(s): 90373
// source: https://soukmap.com/_next/static/immutable/chunks/1wzrimtqkb5lh.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "useUntrackedPathname", {
      enumerable: !0,
      get: function () {
        return i;
      },
    }));
  let n = e.r(71645),
    o = e.r(61994),
    u = e.r(1425);
  function i() {
    return !(function () {
      if ("u" < typeof window) {
        let e = u.workUnitAsyncStorage.getStore();
        if (!e) return !1;
        switch (e.type) {
          case "prerender":
          case "prerender-client":
          case "prerender-ppr":
          case "validation-client":
            let t = e.fallbackRouteParams;
            return !!t && t.size > 0;
        }
      }
      return !1;
    })()
      ? (0, n.useContext)(o.PathnameContext)
      : null;
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
