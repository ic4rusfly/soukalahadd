// chunk: 3on31jhdi7ylq.js
// turbopack module id(s): 69093
// source: https://soukmap.com/_next/static/immutable/chunks/3on31jhdi7ylq.js
(e, t, a) => {
  "use strict";
  (Object.defineProperty(a, "__esModule", { value: !0 }),
    Object.defineProperty(a, "default", {
      enumerable: !0,
      get: function () {
        return c;
      },
    }));
  let s = e.r(43476),
    r = e.r(71645),
    n = e.r(67585),
    l = e.r(52157);
  function i(e) {
    return { default: e && "default" in e ? e.default : e };
  }
  let o = {
      loader: () => Promise.resolve(i(() => null)),
      loading: null,
      ssr: !0,
    },
    c = function (e) {
      let t = { ...o, ...e },
        a = (0, r.lazy)(() => t.loader().then(i)),
        c = t.loading;
      function u(e) {
        let i = c
            ? (0, s.jsx)(c, { isLoading: !0, pastDelay: !0, error: null })
            : null,
          o = !t.ssr || !!t.loading,
          u = o ? r.Suspense : r.Fragment,
          d = t.ssr
            ? (0, s.jsxs)(s.Fragment, {
                children: [
                  "u" < typeof window
                    ? (0, s.jsx)(l.PreloadChunks, { moduleIds: t.modules })
                    : null,
                  (0, s.jsx)(a, { ...e }),
                ],
              })
            : (0, s.jsx)(n.BailoutToCSR, {
                reason: "next/dynamic",
                children: (0, s.jsx)(a, { ...e }),
              });
        return (0, s.jsx)(u, { ...(o ? { fallback: i } : {}), children: d });
      }
      return ((u.displayName = "LoadableComponent"), u);
    };
};
