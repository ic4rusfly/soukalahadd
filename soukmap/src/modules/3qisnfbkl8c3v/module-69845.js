// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 69845
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    refreshDynamicData: function () {
      return d;
    },
    refreshReducer: function () {
      return f;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  let l = e.r(88540),
    u = e.r(60355),
    i = e.r(20896),
    o = e.r(84356),
    c = e.r(95871),
    s = e.r(79027);
  function f(e, t) {
    {
      let t = e.nextUrl,
        r = e.tree;
      (0, i.invalidateSegmentCacheEntries)(t, r);
    }
    return d(e, c.FreshnessPolicy.RefreshAll, void 0);
  }
  function d(e, t, r) {
    (0, s.invalidateBfCache)();
    let n = e.nextUrl,
      a = (0, o.hasInterceptionRouteInCurrentTree)(e.tree)
        ? e.previousNextUrl || n
        : null,
      f = e.canonicalUrl,
      d = new URL(f, location.origin),
      h = e.renderedSearch,
      p = e.tree,
      y = l.ScrollBehavior.NoScroll,
      g = (0, c.getCurrentNavigationLock)(),
      _ = Date.now(),
      v = (0, u.convertServerPatchToFullTree)(
        _,
        p,
        null,
        h,
        s.UnknownDynamicStaleTime,
      ),
      E = e.pushRef.pendingPush ? "push" : "replace";
    return (0, u.navigateToKnownRoute)(
      _,
      e,
      d,
      f,
      v,
      d,
      h,
      e.cache,
      p,
      t,
      a,
      y,
      E,
      g,
      i.segmentCacheMap,
      null,
      null,
      r,
    );
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
