// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 95057
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    formatUrl: function () {
      return s;
    },
    formatWithValidation: function () {
      return u;
    },
    urlObjectKeys: function () {
      return l;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  let o = e.r(90809)._(e.r(98183)),
    i = /https?|ftp|gopher|file/;
  function s(e) {
    let { auth: t, hostname: r } = e,
      n = e.protocol || "",
      a = e.pathname || "",
      s = e.hash || "",
      l = e.query || "",
      u = !1;
    ((t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
      e.host
        ? (u = t + e.host)
        : r &&
          ((u = t + (~r.indexOf(":") ? `[${r}]` : r)),
          e.port && (u += ":" + e.port)),
      l && "object" == typeof l && (l = String(o.urlQueryToSearchParams(l))));
    let c = e.search || (l && `?${l}`) || "";
    return (
      n && !n.endsWith(":") && (n += ":"),
      e.slashes || ((!n || i.test(n)) && !1 !== u)
        ? ((u = "//" + (u || "")), a && "/" !== a[0] && (a = "/" + a))
        : u || (u = ""),
      s && "#" !== s[0] && (s = "#" + s),
      c && "?" !== c[0] && (c = "?" + c),
      (a = a.replace(/[?#]/g, encodeURIComponent)),
      (c = c.replace("#", "%23")),
      `${n}${u}${a}${c}${s}`
    );
  }
  let l = [
    "auth",
    "hash",
    "host",
    "hostname",
    "href",
    "path",
    "pathname",
    "port",
    "protocol",
    "query",
    "search",
    "slashes",
  ];
  function u(e) {
    return s(e);
  }
};
