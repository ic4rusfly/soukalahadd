// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 68153
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e) => {
  "use strict";
  e.i(47167);
  var t = e.i(71645),
    r = e.i(66065);
  function n(e) {
    let t = e
      .trim()
      .toLowerCase()
      .replace(/^www\./, "");
    if (!t) return !0;
    if (t.startsWith("["))
      return /^\[(::1|f[cd][0-9a-f]{2}:[0-9a-f:]+|fe[89ab][0-9a-f]:[0-9a-f:]+)\]$/.test(
        t,
      );
    if (!t.includes(".")) return /^[^:[\]]+$/.test(t);
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(t)) {
      let [e, r] = t.split(".").map(Number);
      return (
        127 === e ||
        10 === e ||
        (192 === e && 168 === r) ||
        (172 === e && r >= 16 && r <= 31) ||
        (169 === e && 254 === r) ||
        (100 === e && r >= 64 && r <= 127) ||
        "0.0.0.0" === t
      );
    }
    if (t.endsWith(".localhost") || t.endsWith(".local")) return !0;
    let n = "-oumads-projects.vercel.app";
    if (t.startsWith("soukmap-") && t.endsWith(n)) {
      let e = t.slice(7, t.length - n.length);
      if ("" === e || /^-[a-z0-9-]+$/.test(e)) return !0;
    }
    for (let e of r.SITE_HOSTS)
      if (e.startsWith(".") ? t === e.slice(1) || t.endsWith(e) : t === e)
        return !0;
    return !1;
  }
  let a = "sm.r";
  e.s([
    "default",
    0,
    function () {
      return (
        (0, t.useEffect)(() => {
          try {
            let e = window.location;
            if (!/^https?:$/.test(e.protocol) || n(e.hostname)) return;
            let t = new URL(r.SITE_URL);
            if (
              "https:" !== t.protocol ||
              !n(t.hostname) ||
              t.hostname.toLowerCase() === e.hostname.toLowerCase()
            )
              return;
            let o = Number(window.sessionStorage.getItem(a));
            if (o && 3e5 > Math.abs(Date.now() - o)) return;
            let i = new Image();
            ((i.onload = () => {
              try {
                let r = String(Date.now());
                (window.sessionStorage.setItem(a, r),
                  window.sessionStorage.getItem(a) === r &&
                    e.replace(t.origin + e.pathname + e.search + e.hash));
              } catch {}
            }),
              (i.src = `${t.origin}/favicon.ico`));
          } catch {}
        }, []),
        null
      );
    },
    "fits",
    0,
    n,
  ]);
};
