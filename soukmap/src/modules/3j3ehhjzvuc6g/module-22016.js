// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 22016
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e, t, r) => {
  "use strict";
  (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
  var n = {
    default: function () {
      return w;
    },
    useLinkStatus: function () {
      return y;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  let o = e.r(90809),
    i = e.r(43476),
    s = o._(e.r(71645)),
    l = e.r(95057),
    u = e.r(8372),
    c = e.r(18581),
    d = e.r(18967),
    f = e.r(5550),
    p = e.r(88540),
    h = e.r(91949),
    m = e.r(73668),
    g = e.r(9396);
  function w(t) {
    var r;
    let n,
      a,
      o,
      [w, y] = (0, s.useOptimistic)(h.IDLE_LINK_STATUS),
      S = (0, s.useRef)(null),
      {
        href: k,
        as: j,
        children: b,
        prefetch: x = null,
        passHref: L,
        replace: E,
        shallow: I,
        scroll: C,
        onClick: M,
        onMouseEnter: P,
        onTouchStart: N,
        legacyBehavior: A = !1,
        onNavigate: T,
        transitionTypes: $,
        ref: _,
        unstable_dynamicOnHover: z,
        ...O
      } = t;
    ((n = b),
      A &&
        ("string" == typeof n || "number" == typeof n) &&
        (n = (0, i.jsx)("a", { children: n })));
    let R = s.default.useContext(u.AppRouterContext),
      B = !1 !== x,
      U = !1 === x ? "none" : !0 === x ? "full" : "auto",
      W =
        "none" !== U
          ? "auto" === U
            ? g.FetchStrategy.PPR
            : g.FetchStrategy.Full
          : g.FetchStrategy.PPR,
      F = "string" == typeof (r = j || k) ? r : (0, l.formatUrl)(r);
    if (A) {
      if (n?.$$typeof === Symbol.for("react.lazy"))
        throw Object.defineProperty(
          Error(
            "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.",
          ),
          "__NEXT_ERROR_CODE",
          { value: "E863", enumerable: !1, configurable: !0 },
        );
      a = s.default.Children.only(n);
    }
    let D = A ? a && "object" == typeof a && a.ref : _,
      V,
      H = s.default.useCallback(
        (e) => (
          null !== R &&
            (S.current = (0, h.mountLinkInstance)(e, F, R, W, B, y, V)),
          () => {
            (S.current &&
              ((0, h.unmountLinkForCurrentNavigation)(S.current),
              (S.current = null)),
              (0, h.unmountPrefetchableInstance)(e));
          }
        ),
        [B, F, R, W, y, V],
      ),
      q = {
        ref: (0, c.useMergedRef)(H, D),
        onClick(t) {
          (A || "function" != typeof M || M(t),
            A &&
              a.props &&
              "function" == typeof a.props.onClick &&
              a.props.onClick(t),
            !R ||
              t.defaultPrevented ||
              (function (t, r, n, a, o, i, l, u = "none") {
                if ("u" > typeof window) {
                  let c,
                    { nodeName: d } = t.currentTarget;
                  if (
                    ("A" === d.toUpperCase() &&
                      (((c = t.currentTarget.getAttribute("target")) &&
                        "_self" !== c) ||
                        t.metaKey ||
                        t.ctrlKey ||
                        t.shiftKey ||
                        t.altKey ||
                        (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                    t.currentTarget.hasAttribute("download")
                  )
                    return;
                  if (!(0, m.isLocalURL)(r)) {
                    a && (t.preventDefault(), location.replace(r));
                    return;
                  }
                  if ((t.preventDefault(), i)) {
                    let e = !1;
                    if (
                      (i({
                        preventDefault: () => {
                          e = !0;
                        },
                      }),
                      e)
                    )
                      return;
                  }
                  let { dispatchNavigateAction: f } = e.r(99781);
                  s.default.startTransition(() => {
                    f(
                      r,
                      a ? "replace" : "push",
                      !1 === o
                        ? p.ScrollBehavior.NoScroll
                        : p.ScrollBehavior.Default,
                      n.current,
                      l,
                      u,
                    );
                  });
                }
              })(t, F, S, E, C, T, $, U));
        },
        onMouseEnter(e) {
          (A || "function" != typeof P || P(e),
            A &&
              a.props &&
              "function" == typeof a.props.onMouseEnter &&
              a.props.onMouseEnter(e),
            R && B && (0, h.onNavigationIntent)(e.currentTarget, !0 === z));
        },
        onTouchStart: function (e) {
          (A || "function" != typeof N || N(e),
            A &&
              a.props &&
              "function" == typeof a.props.onTouchStart &&
              a.props.onTouchStart(e),
            R && B && (0, h.onNavigationIntent)(e.currentTarget, !0 === z));
        },
      };
    return (
      (0, d.isAbsoluteUrl)(F)
        ? (q.href = F)
        : (A && !L && ("a" !== a.type || "href" in a.props)) ||
          (q.href = (0, f.addBasePath)(F)),
      (o = A
        ? s.default.cloneElement(a, q)
        : (0, i.jsx)("a", { ...O, ...q, children: n })),
      (0, i.jsx)(v.Provider, { value: w, children: o })
    );
  }
  let v = (0, s.createContext)(h.IDLE_LINK_STATUS),
    y = () => (0, s.useContext)(v);
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
