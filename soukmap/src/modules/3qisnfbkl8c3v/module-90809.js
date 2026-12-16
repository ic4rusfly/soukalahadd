// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 90809
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  function n(e) {
    if ("function" != typeof WeakMap) return null;
    var t = new WeakMap(),
      r = new WeakMap();
    return (n = function (e) {
      return e ? r : t;
    })(e);
  }
  r._ = function (e, t) {
    if (!t && e && e.__esModule) return e;
    if (null === e || ("object" != typeof e && "function" != typeof e))
      return { default: e };
    var r = n(t);
    if (r && r.has(e)) return r.get(e);
    var a = { __proto__: null },
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in e)
      if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) {
        var i = l ? Object.getOwnPropertyDescriptor(e, u) : null;
        i && (i.get || i.set) ? Object.defineProperty(a, u, i) : (a[u] = e[u]);
      }
    return ((a.default = e), r && r.set(e, a), a);
  };
};
