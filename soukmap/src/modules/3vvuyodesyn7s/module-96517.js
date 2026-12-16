// chunk: 3vvuyodesyn7s.js
// turbopack module id(s): 96517
// source: https://soukmap.com/_next/static/immutable/chunks/3vvuyodesyn7s.js
(e, t, n) => {
  "use strict";
  (e.i(47167),
    Object.defineProperty(n, "__esModule", { value: !0 }),
    Object.defineProperty(n, "appBootstrap", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let r = e.r(74575),
    l = e.r(22737);
  function a(e) {
    var t, n;
    let a = (0, r.getAssetPrefix)();
    ((t = self.__next_s),
      (n = () => {
        e(a);
      }),
      t && t.length
        ? t
            .reduce(
              (e, [t, n]) =>
                e.then(
                  () =>
                    new Promise((e, r) => {
                      let a = document.createElement("script");
                      (n && (0, l.setAttributesFromProps)(a, n),
                        t
                          ? ((a.src = t),
                            (a.onload = () => e()),
                            (a.onerror = r))
                          : n && ((a.innerHTML = n.children), setTimeout(e)),
                        document.head.appendChild(a));
                    }),
                ),
              Promise.resolve(),
            )
            .catch((e) => {
              console.error(e);
            })
            .then(() => {
              n();
            })
        : n());
  }
  ((window.next = { version: "16.3.4", appDir: !0 }),
    ("function" == typeof n.default ||
      ("object" == typeof n.default && null !== n.default)) &&
      void 0 === n.default.__esModule &&
      (Object.defineProperty(n.default, "__esModule", { value: !0 }),
      Object.assign(n.default, n),
      (t.exports = n.default)));
};
