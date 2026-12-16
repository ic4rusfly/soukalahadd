// chunk: 1wzrimtqkb5lh.js
// turbopack module id(s): 61994
// source: https://soukmap.com/_next/static/immutable/chunks/1wzrimtqkb5lh.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    NavigationPromisesContext: function () {
      return c;
    },
    PathParamsContext: function () {
      return l;
    },
    PathnameContext: function () {
      return s;
    },
    ReadonlyURLSearchParams: function () {
      return i.ReadonlyURLSearchParams;
    },
    SearchParamsContext: function () {
      return a;
    },
    createDevToolsInstrumentedPromise: function () {
      return f;
    },
  };
  for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
  let u = e.r(71645),
    i = e.r(3680),
    a = (0, u.createContext)(null),
    s = (0, u.createContext)(null),
    l = (0, u.createContext)(null),
    c = (0, u.createContext)(null);
  function f(e, t) {
    let r = Promise.resolve(t);
    return (
      (r.status = "fulfilled"),
      (r.value = t),
      (r.displayName = `${e} (SSR)`),
      r
    );
  }
};
