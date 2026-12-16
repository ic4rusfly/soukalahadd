// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 59084
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "pathHasPrefix", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = e.r(72463);
  function a(e, t) {
    if ("string" != typeof e) return !1;
    let { pathname: r } = (0, n.parsePath)(e);
    return r === t || r.startsWith(t + "/");
  }
};
