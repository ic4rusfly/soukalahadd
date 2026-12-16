// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 4924
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  (e.i(47167),
    Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "reducer", {
      enumerable: !0,
      get: function () {
        return c;
      },
    }));
  let n = e.r(88540),
    a = e.r(54069),
    l = e.r(91668),
    u = e.r(73790),
    i = e.r(69845),
    o = e.r(45794),
    c =
      "u" < typeof window
        ? function (e, t) {
            return e;
          }
        : function (e, t) {
            switch (t.type) {
              case n.ACTION_NAVIGATE:
                return (0, a.navigateReducer)(e, t);
              case n.ACTION_SERVER_PATCH:
                return (0, l.serverPatchReducer)(e, t);
              case n.ACTION_RESTORE:
                return (0, u.restoreReducer)(e, t);
              case n.ACTION_REFRESH:
                return (0, i.refreshReducer)(e, t);
              case n.ACTION_HMR_REFRESH:
                throw Object.defineProperty(
                  Error(
                    "hmrRefresh can only be used in development mode. Please use refresh instead.",
                  ),
                  "__NEXT_ERROR_CODE",
                  { value: "E485", enumerable: !1, configurable: !0 },
                );
              case n.ACTION_SERVER_ACTION:
                return (0, o.serverActionReducer)(e, t);
              default:
                throw Object.defineProperty(
                  Error("Unknown action"),
                  "__NEXT_ERROR_CODE",
                  { value: "E295", enumerable: !1, configurable: !0 },
                );
            }
          };
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
