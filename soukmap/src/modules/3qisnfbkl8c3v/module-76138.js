// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 76138
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    initializeRouterTransitionModules: function () {
      return u;
    },
    startRouterTransition: function () {
      return i;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  (e.r(13258), e.r(34727));
  let l = [];
  function u(e) {
    l = e.filter((e) => null != e);
  }
  function i(e, t, r, n) {
    for (let r of l)
      try {
        let n;
        ((n = r), n.onRouterTransitionStart?.(e, t, null));
      } catch (e) {
        console.error(
          "An instrumentation-client router transition hook failed",
          e,
        );
      }
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
