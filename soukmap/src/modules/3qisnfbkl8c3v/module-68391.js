// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 68391
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: !0 });
  var n = {
    REDIRECT_ERROR_CODE: function () {
      return u;
    },
    isRedirectError: function () {
      return i;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  let l = e.r(76963),
    u = "NEXT_REDIRECT";
  function i(e) {
    if (
      "object" != typeof e ||
      null === e ||
      !("digest" in e) ||
      "string" != typeof e.digest
    )
      return !1;
    let t = e.digest.split(";"),
      [r, n] = t,
      a = t.slice(2, -2).join(";"),
      i = Number(t.at(-2));
    return (
      r === u &&
      ("replace" === n || "push" === n) &&
      "string" == typeof a &&
      !isNaN(i) &&
      i in l.RedirectStatusCode
    );
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
