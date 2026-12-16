// chunk: 1wzrimtqkb5lh.js
// turbopack module id(s): 58442
// source: https://soukmap.com/_next/static/immutable/chunks/1wzrimtqkb5lh.js
(e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: !0 });
  var n = {
    RedirectBoundary: function () {
      return p;
    },
    RedirectErrorBoundary: function () {
      return d;
    },
  };
  for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
  let u = e.r(90809),
    i = e.r(43476),
    a = u._(e.r(71645)),
    s = e.r(76562),
    l = e.r(24063),
    c = e.r(68391);
  function f({ redirect: e, reset: t, redirectType: r }) {
    let n = (0, s.useRouter)();
    return (
      (0, a.useEffect)(() => {
        a.default.startTransition(() => {
          ("push" === r ? n.push(e, {}) : n.replace(e, {}), t());
        });
      }, [e, r, t, n]),
      null
    );
  }
  class d extends a.default.Component {
    constructor(e) {
      (super(e), (this.state = { redirect: null, redirectType: null }));
    }
    static getDerivedStateFromError(e) {
      if ((0, c.isRedirectError)(e)) {
        let t = (0, l.getURLFromRedirectError)(e),
          r = (0, l.getRedirectTypeFromError)(e);
        return "handled" in e
          ? { redirect: null, redirectType: null }
          : { redirect: t, redirectType: r };
      }
      throw e;
    }
    render() {
      let { redirect: e, redirectType: t } = this.state;
      return null !== e && null !== t
        ? (0, i.jsx)(f, {
            redirect: e,
            redirectType: t,
            reset: () => this.setState({ redirect: null }),
          })
        : this.props.children;
    }
  }
  function p({ children: e }) {
    let t = (0, s.useRouter)();
    return (0, i.jsx)(d, { router: t, children: e });
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
