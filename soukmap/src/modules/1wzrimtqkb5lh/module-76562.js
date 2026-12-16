// chunk: 1wzrimtqkb5lh.js
// turbopack module id(s): 76562
// source: https://soukmap.com/_next/static/immutable/chunks/1wzrimtqkb5lh.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    ReadonlyURLSearchParams: function () {
      return a.ReadonlyURLSearchParams;
    },
    RedirectType: function () {
      return d.RedirectType;
    },
    ServerInsertedHTMLContext: function () {
      return c.ServerInsertedHTMLContext;
    },
    forbidden: function () {
      return d.forbidden;
    },
    notFound: function () {
      return d.notFound;
    },
    permanentRedirect: function () {
      return d.permanentRedirect;
    },
    redirect: function () {
      return d.redirect;
    },
    unauthorized: function () {
      return d.unauthorized;
    },
    unstable_isUnrecognizedActionError: function () {
      return f.unstable_isUnrecognizedActionError;
    },
    unstable_rethrow: function () {
      return d.unstable_rethrow;
    },
    useParams: function () {
      return m;
    },
    usePathname: function () {
      return h;
    },
    useRouter: function () {
      return v;
    },
    useSearchParams: function () {
      return b;
    },
    useSelectedLayoutSegment: function () {
      return O;
    },
    useSelectedLayoutSegments: function () {
      return g;
    },
    useServerInsertedHTML: function () {
      return c.useServerInsertedHTML;
    },
  };
  for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
  let u = e.r(90809)._(e.r(71645)),
    i = e.r(8372),
    a = e.r(61994),
    s = e.r(13258),
    l = e.r(14502),
    c = e.r(13957),
    f = e.r(92838),
    d = e.r(92805),
    {
      instrumentParamsForClientValidation: p,
      instrumentSearchParamsForClientValidation: y,
      expectCompleteParamsInClientValidation: _,
    } = {};
  function b() {
    l.useDynamicSearchParams?.("useSearchParams()");
    let e = (0, u.useContext)(a.SearchParamsContext);
    return (0, u.useMemo)(
      () => (e ? new a.ReadonlyURLSearchParams(e) : null),
      [e],
    );
  }
  function h() {
    return (
      l.useDynamicRouteParams?.("usePathname()"),
      (0, u.useContext)(a.PathnameContext)
    );
  }
  function v() {
    let e = (0, u.useContext)(i.AppRouterContext);
    if (null === e)
      throw Object.defineProperty(
        Error("invariant expected app router to be mounted"),
        "__NEXT_ERROR_CODE",
        { value: "E238", enumerable: !1, configurable: !0 },
      );
    let t = (0, u.useContext)(i.LayoutRouterContext),
      r = t?.parentCacheNode.bfcacheId ?? 0;
    return (0, u.useMemo)(
      () => ({
        back: e.back,
        forward: e.forward,
        refresh: e.refresh,
        hmrRefresh: e.hmrRefresh,
        push: e.push,
        replace: e.replace,
        prefetch: e.prefetch,
        experimental_gesturePush: e.experimental_gesturePush,
        bfcacheId: "_b_" + r + "_",
      }),
      [e, r],
    );
  }
  function m() {
    return (
      l.useDynamicRouteParams?.("useParams()"),
      (0, u.useContext)(a.PathParamsContext)
    );
  }
  function g(e = "children") {
    l.useDynamicRouteParams?.("useSelectedLayoutSegments()");
    let t = (0, u.useContext)(i.LayoutRouterContext);
    return t ? (0, s.getSelectedLayoutSegmentPath)(t.parentTree, e) : null;
  }
  function O(e = "children") {
    (l.useDynamicRouteParams?.("useSelectedLayoutSegment()"),
      (0, u.useContext)(a.NavigationPromisesContext));
    let t = g(e);
    return (0, s.computeSelectedLayoutSegment)(t, e);
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
