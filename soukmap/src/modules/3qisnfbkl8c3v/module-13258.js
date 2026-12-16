// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 13258
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: !0 });
  var n = {
    DEFAULT_SEGMENT_KEY: function () {
      return f;
    },
    NOT_FOUND_SEGMENT_KEY: function () {
      return d;
    },
    PAGE_SEGMENT_KEY: function () {
      return s;
    },
    addSearchParamsIfPageSegment: function () {
      return o;
    },
    computeSelectedLayoutSegment: function () {
      return c;
    },
    getSegmentValue: function () {
      return l;
    },
    getSelectedLayoutSegmentPath: function () {
      return function e(t, r, n = !0, a = []) {
        let u;
        if (n) u = t[1][r];
        else {
          let e = t[1];
          u = e.children ?? Object.values(e)[0];
        }
        if (!u) return a;
        let i = l(u[0]);
        return !i || i.startsWith(s) ? a : (a.push(i), e(u, r, !1, a));
      };
    },
    isGroupSegment: function () {
      return u;
    },
    isParallelRouteSegment: function () {
      return i;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  function l(e) {
    return Array.isArray(e) ? e[1] : e;
  }
  function u(e) {
    return "(" === e[0] && e.endsWith(")");
  }
  function i(e) {
    return e.startsWith("@") && "@children" !== e;
  }
  function o(e, t) {
    if (e.includes(s)) {
      let e = JSON.stringify(t);
      return "{}" !== e ? s + "?" + e : s;
    }
    return e;
  }
  function c(e, t) {
    if (!e || 0 === e.length) return null;
    let r = "children" === t ? e[0] : e[e.length - 1];
    return r === f ? null : r;
  }
  let s = "__PAGE__",
    f = "__DEFAULT__",
    d = "/_not-found";
};
