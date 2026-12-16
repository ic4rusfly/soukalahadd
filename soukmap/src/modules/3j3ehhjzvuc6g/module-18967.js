// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 18967
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    DecodeError: function () {
      return w;
    },
    MiddlewareNotFoundError: function () {
      return k;
    },
    MissingStaticPage: function () {
      return S;
    },
    NormalizeError: function () {
      return v;
    },
    PageNotFoundError: function () {
      return y;
    },
    SP: function () {
      return m;
    },
    ST: function () {
      return g;
    },
    WEB_VITALS: function () {
      return o;
    },
    execOnce: function () {
      return i;
    },
    getDisplayName: function () {
      return d;
    },
    getLocationOrigin: function () {
      return u;
    },
    getURL: function () {
      return c;
    },
    isAbsoluteUrl: function () {
      return l;
    },
    isResSent: function () {
      return f;
    },
    loadGetInitialProps: function () {
      return h;
    },
    normalizeRepeatedSlashes: function () {
      return p;
    },
    stringifyError: function () {
      return j;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  let o = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
  function i(e) {
    let t,
      r = !1;
    return (...n) => (r || ((r = !0), (t = e(...n))), t);
  }
  let s = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
    l = (e) => {
      let t = e.charCodeAt(0);
      return !!((t >= 65 && t <= 90) || (t >= 97 && t <= 122)) && s.test(e);
    };
  function u() {
    let { protocol: e, hostname: t, port: r } = window.location;
    return `${e}//${t}${r ? ":" + r : ""}`;
  }
  function c() {
    let { href: e } = window.location,
      t = u();
    return e.substring(t.length);
  }
  function d(e) {
    return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
  }
  function f(e) {
    return e.finished || e.headersSent;
  }
  function p(e) {
    let t = e.split("?");
    return (
      t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") +
      (t[1] ? `?${t.slice(1).join("?")}` : "")
    );
  }
  async function h(e, t) {
    let r = t.res || (t.ctx && t.ctx.res);
    if (!e.getInitialProps)
      return t.ctx && t.Component
        ? { pageProps: await h(t.Component, t.ctx) }
        : {};
    let n = await e.getInitialProps(t);
    if (r && f(r)) return n;
    if (!n)
      throw Object.defineProperty(
        Error(
          `"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`,
        ),
        "__NEXT_ERROR_CODE",
        { value: "E1025", enumerable: !1, configurable: !0 },
      );
    return n;
  }
  let m = "u" > typeof performance,
    g =
      m &&
      ["mark", "measure", "getEntriesByName"].every(
        (e) => "function" == typeof performance[e],
      );
  class w extends Error {}
  class v extends Error {}
  class y extends Error {
    constructor(e) {
      (super(),
        (this.code = "ENOENT"),
        (this.name = "PageNotFoundError"),
        (this.message = `Cannot find module for page: ${e}`));
    }
  }
  class S extends Error {
    constructor(e, t) {
      (super(),
        (this.message = `Failed to load static file for page: ${e} ${t}`));
    }
  }
  class k extends Error {
    constructor() {
      (super(),
        (this.code = "ENOENT"),
        (this.message = "Cannot find the middleware module"));
    }
  }
  function j(e) {
    return JSON.stringify({ message: e.message, stack: e.stack });
  }
};
