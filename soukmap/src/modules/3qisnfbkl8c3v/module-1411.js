// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 1411
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "prefetch", {
      enumerable: !0,
      get: function () {
        return i;
      },
    }));
  let n = e.r(57630),
    a = e.r(77048),
    l = e.r(77709),
    u = e.r(9396);
  function i(e, t, r, i, o) {
    let c = (0, n.createPrefetchURL)(e);
    if (null === c) return;
    let s = (0, a.createCacheKey)(c.href, t);
    (0, l.schedulePrefetchTask)(s, r, i, u.PrefetchPriority.Default, o, null);
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
