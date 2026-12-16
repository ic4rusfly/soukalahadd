// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 41858
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "addPathPrefix", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = e.r(72463);
  function a(e, t) {
    if (!e.startsWith("/") || !t) return e;
    let { pathname: r, query: a, hash: l } = (0, n.parsePath)(e);
    return `${t}${r}${a}${l}`;
  }
};
