// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 92838
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: !0 });
  var n = {
    UnrecognizedActionError: function () {
      return l;
    },
    unstable_isUnrecognizedActionError: function () {
      return u;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  class l extends Error {
    constructor(...e) {
      (super(...e), (this.name = "UnrecognizedActionError"));
    }
  }
  function u(e) {
    return !!(e && "object" == typeof e && e instanceof l);
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
