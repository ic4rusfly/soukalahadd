// chunk: 2corl6wyj4669.js
// turbopack module id(s): 91915
// source: https://soukmap.com/_next/static/immutable/chunks/2corl6wyj4669.js
(e, t, r) => {
  "use strict";
  function n(e, t = {}) {
    if (t.onlyHashChange) return void e();
    let r = document.documentElement;
    if ("smooth" !== r.dataset.scrollBehavior) return void e();
    let l = r.style.scrollBehavior;
    ((r.style.scrollBehavior = "auto"),
      t.dontForceLayout || r.getClientRects(),
      e(),
      (r.style.scrollBehavior = l));
  }
  (e.i(47167),
    Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "disableSmoothScrollDuringRouteTransition", {
      enumerable: !0,
      get: function () {
        return n;
      },
    }));
};
