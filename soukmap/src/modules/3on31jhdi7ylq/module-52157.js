// chunk: 3on31jhdi7ylq.js
// turbopack module id(s): 52157
// source: https://soukmap.com/_next/static/immutable/chunks/3on31jhdi7ylq.js
(e, t, a) => {
  "use strict";
  (Object.defineProperty(a, "__esModule", { value: !0 }),
    Object.defineProperty(a, "PreloadChunks", {
      enumerable: !0,
      get: function () {
        return o;
      },
    }));
  let s = e.r(43476),
    r = e.r(74080),
    n = e.r(63599),
    l = e.r(9885),
    i = e.r(43369);
  function o({ moduleIds: e }) {
    if ("u" > typeof window) return null;
    let t = n.workAsyncStorage.getStore();
    if (void 0 === t) return null;
    let a = [];
    if (t.reactLoadableManifest && e) {
      let s = t.reactLoadableManifest;
      for (let t of e) {
        if (!s[t]) continue;
        let e = s[t].files;
        a.push(...e);
      }
    }
    if (0 === a.length) return null;
    let c = (0, i.getAssetTokenQuery)();
    return (0, s.jsx)(s.Fragment, {
      children: a.map((e) => {
        let a = `${t.assetPrefix}/_next/${(0, l.encodeURIPath)(e)}${c}`;
        return e.endsWith(".css")
          ? (0, s.jsx)(
              "link",
              {
                precedence: "dynamic",
                href: a,
                rel: "stylesheet",
                as: "style",
                nonce: t.nonce,
              },
              e,
            )
          : ((0, r.preload)(a, {
              as: "script",
              fetchPriority: "low",
              nonce: t.nonce,
            }),
            null);
      }),
    });
  }
};
