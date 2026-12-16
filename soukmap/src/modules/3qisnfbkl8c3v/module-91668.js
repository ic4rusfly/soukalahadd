// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 91668
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "serverPatchReducer", {
      enumerable: !0,
      get: function () {
        return c;
      },
    }));
  let n = e.r(51191),
    a = e.r(88540),
    l = e.r(60355),
    u = e.r(20896),
    i = e.r(69845),
    o = e.r(95871);
  function c(e, t) {
    let r = t.mpa,
      c = new URL(t.url, location.origin),
      s = t.seed,
      f = t.navigateType;
    if (r || null === s) return (0, l.completeHardNavigation)(e, c, f);
    let d = new URL(e.canonicalUrl, location.origin),
      h = e.renderedSearch;
    if (t.previousTree !== e.tree)
      return (0, i.refreshReducer)(e, { type: a.ACTION_REFRESH });
    let p = (0, n.createHrefFromUrl)(c),
      y = t.nextUrl,
      g = a.ScrollBehavior.Default,
      _ = (0, o.getCurrentNavigationLock)(),
      v = Date.now();
    return (0, l.navigateToKnownRoute)(
      v,
      e,
      c,
      p,
      s,
      d,
      h,
      e.cache,
      e.tree,
      t.freshnessPolicy,
      y,
      g,
      f,
      _,
      u.segmentCacheMap,
      null,
      null,
      void 0,
    );
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
