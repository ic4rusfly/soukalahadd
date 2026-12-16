// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 43369
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  let n;
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var a = {
    getAssetToken: function () {
      return o;
    },
    getAssetTokenQuery: function () {
      return c;
    },
    getDeploymentId: function () {
      return u;
    },
    getDeploymentIdQuery: function () {
      return i;
    },
  };
  for (var l in a) Object.defineProperty(r, l, { enumerable: !0, get: a[l] });
  function u() {
    return n;
  }
  function i(e = !1) {
    let t = n;
    return t ? `${e ? "&" : "?"}dpl=${t}` : "";
  }
  function o() {}
  function c(e = !1) {
    return (o(), "");
  }
  "u" > typeof window
    ? ((n = document.documentElement.dataset.dplId),
      delete document.documentElement.dataset.dplId)
    : (n = void 0);
};
