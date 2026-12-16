// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 18581
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "useMergedRef", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = e.r(71645);
  function a(e, t) {
    let r = (0, n.useRef)(null),
      a = (0, n.useRef)(null);
    return (0, n.useCallback)(
      (n) => {
        if (null === n) {
          let e = r.current;
          e && ((r.current = null), e());
          let t = a.current;
          t && ((a.current = null), t());
        } else (e && (r.current = o(e, n)), t && (a.current = o(t, n)));
      },
      [e, t],
    );
  }
  function o(e, t) {
    if ("function" != typeof e)
      return (
        (e.current = t),
        () => {
          e.current = null;
        }
      );
    {
      let r = e(t);
      return "function" == typeof r ? r : () => e(null);
    }
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
