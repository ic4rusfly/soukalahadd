// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 66065
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e) => {
  "use strict";
  var t = e.i(47167);
  let r = "https://soukmap.vercel.app",
    n = (t.default.env.NEXT_PUBLIC_SITE_URL || r).trim().replace(/\/+$/, "");
  function a(e) {
    return (e ?? "")
      .trim()
      .toLowerCase()
      .replace(/^[a-z][a-z0-9+.-]*:\/\//, "")
      .replace(/[/?#].*$/, "")
      .replace(/:\d+$/, "")
      .replace(/^\*\./, ".")
      .replace(/^www\./, "");
  }
  let o = Array.from(
      new Set(
        [
          r,
          n,
          "soukmap.com",
          "soukmap-n7zhaqcs7-oumads-projects.vercel.app",
          "soukmap-git-master-oumads-projects.vercel.app",
          ...(t.default.env.NEXT_PUBLIC_SITE_HOSTS ?? "").split(","),
        ]
          .map(a)
          .filter(Boolean),
      ),
    ),
    i = /^soukmap(?:-[a-z0-9-]+)?-oumads-projects\.vercel\.app$/,
    s =
      /^(?:[^.:[\]]+|.+\.localhost|.+\.local|127(?:\.\d{1,3}){3}|10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2}|169\.254(?:\.\d{1,3}){2}|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])(?:\.\d{1,3}){2}|0\.0\.0\.0|\[(?:::1|f[cd][0-9a-f]{2}:[0-9a-f:]+|fe[89ab][0-9a-f]:[0-9a-f:]+)\])$/,
    l = "sm.v",
    u = ["/favicon.ico", "/apple-icon.png", "/icon.svg"];
  e.s([
    "SITE_HOSTS",
    0,
    o,
    "SITE_URL",
    0,
    n,
    "settle",
    0,
    function () {
      try {
        let e,
          {
            protocol: t,
            hostname: r,
            pathname: c,
            search: d,
            hash: f,
          } = window.location;
        if (
          ("https:" !== t && "http:" !== t) ||
          !r ||
          !(e = a(r)) ||
          s.test(e) ||
          i.test(e) ||
          o.some((t) =>
            t.startsWith(".") ? e === t.slice(1) || e.endsWith(t) : e === t,
          )
        )
          return;
        let p = new URL(n);
        if ("https:" !== p.protocol || a(p.hostname) === a(r)) return;
        let h = window.sessionStorage,
          m = Number(h.getItem(l));
        if (m && 3e5 > Math.abs(Date.now() - m)) return;
        let g = (e) => {
          if (e >= u.length) return;
          let t = new Image();
          ((t.onload = () => {
            try {
              let e = String(Date.now());
              (h.setItem(l, e),
                h.getItem(l) === e &&
                  window.location.replace(p.origin + c + d + f));
            } catch {}
          }),
            (t.onerror = () => g(e + 1)),
            (t.src = p.origin + u[e]));
        };
        g(0);
      } catch {}
    },
  ]);
};
