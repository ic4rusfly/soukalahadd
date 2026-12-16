// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 82823
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (e.i(47167),
    Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "normalizePathTrailingSlash", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = e.r(38281),
    a = e.r(72463),
    l = (e) => {
      if (47 !== e.charCodeAt(0)) return e;
      let { pathname: t, query: r, hash: l } = (0, a.parsePath)(e);
      return `${(0, n.removeTrailingSlash)(t)}${r}${l}`;
    };
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
