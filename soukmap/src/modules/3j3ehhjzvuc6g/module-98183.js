// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 98183
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: !0 });
  var n = {
    assign: function () {
      return l;
    },
    searchParamsToUrlQuery: function () {
      return o;
    },
    urlQueryToSearchParams: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  function o(e) {
    let t = {};
    for (let [r, n] of e.entries()) {
      let e = t[r];
      void 0 === e
        ? (t[r] = n)
        : Array.isArray(e)
          ? e.push(n)
          : (t[r] = [e, n]);
    }
    return t;
  }
  function i(e) {
    return "string" == typeof e
      ? e
      : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
        ? ""
        : String(e);
  }
  function s(e) {
    let t = new URLSearchParams();
    for (let [r, n] of Object.entries(e))
      if (Array.isArray(n)) for (let e of n) t.append(r, i(e));
      else t.set(r, i(n));
    return t;
  }
  function l(e, ...t) {
    for (let r of t) {
      for (let t of r.keys()) e.delete(t);
      for (let [t, n] of r.entries()) e.append(t, n);
    }
    return e;
  }
};
