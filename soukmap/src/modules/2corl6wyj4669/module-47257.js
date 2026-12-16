// chunk: 2corl6wyj4669.js
// turbopack module id(s): 47257
// source: https://soukmap.com/_next/static/immutable/chunks/2corl6wyj4669.js
(e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "ClientPageRoot", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let n = e.r(43476),
    l = e.r(8372),
    u = e.r(71645),
    a = e.r(33906),
    o = e.r(61994),
    d = e.r(15783);
  function s({ Component: e, serverProvidedParams: t }) {
    let r, i;
    if (null !== t) ((r = t.searchParams), (i = t.params));
    else {
      let e = (0, u.use)(l.LayoutRouterContext);
      ((i = null !== e ? e.parentParams : {}),
        (r = (0, a.urlSearchParamsToParsedUrlQuery)(
          (0, u.use)(o.SearchParamsContext),
        )));
    }
    let c = (0, d.createClientSearchParams)(r),
      f = (0, d.createClientParams)(i);
    return (0, n.jsx)(e, { params: f, searchParams: c });
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
