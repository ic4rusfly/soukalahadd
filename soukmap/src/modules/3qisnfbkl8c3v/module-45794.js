// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 45794
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  let n;
  (e.i(47167),
    Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "serverActionReducer", {
      enumerable: !0,
      get: function () {
        return I;
      },
    }));
  let a = e.r(32120),
    l = e.r(92245),
    u = e.r(21768),
    i = e.r(92838),
    o = e.r(35779),
    c = e.r(35326),
    s = e.r(88540),
    f = e.r(27801),
    d = e.r(51191),
    h = e.r(84356),
    p = e.r(50590),
    y = e.r(24063),
    g = e.r(87250),
    _ = e.r(52817),
    v = e.r(39747),
    E = e.r(20896),
    R = e.r(77709),
    m = e.r(43369),
    P = e.r(32992),
    S = e.r(63416),
    b = e.r(60355),
    T = e.r(96167),
    O = e.r(39146),
    A = e.r(57630),
    C = e.r(95871),
    w = e.r(87288),
    N = e.r(79027),
    M = c.createFromFetch;
  async function j(e, t, r) {
    let s,
      d,
      h,
      y,
      g,
      { actionId: _, actionArgs: E } = r,
      R = (0, c.createTemporaryReferenceSet)(),
      b = (0, v.extractInfoFromServerReferenceId)(_),
      T = (0, v.omitUnusedArgs)(E, b),
      A = await (0, c.encodeReply)(T, { temporaryReferences: R }),
      C = {
        Accept: u.RSC_CONTENT_TYPE_HEADER,
        [u.ACTION_HEADER]: _,
        [u.NEXT_ROUTER_STATE_TREE_HEADER]: (0,
        p.prepareFlightRouterStateForRequest)(e.tree),
      },
      N = (0, m.getDeploymentId)();
    (N && (C["x-deployment-id"] = N), t && (C[u.NEXT_URL] = t));
    try {
      s = await (0, o.fetch)(e.canonicalUrl, {
        method: "POST",
        headers: C,
        body: A,
      });
    } catch (e) {
      throw e;
    }
    if ("1" === s.headers.get(u.NEXT_ACTION_NOT_FOUND_HEADER))
      throw Object.defineProperty(
        new i.UnrecognizedActionError(`Server Action "${_}" was not found on the server. 
Read more: https://nextjs.org/docs/messages/failed-to-find-server-action`),
        "__NEXT_ERROR_CODE",
        { value: "E715", enumerable: !1, configurable: !0 },
      );
    let j = s.headers.get("x-action-redirect"),
      [I, F] = j?.split(";") || [];
    switch (F) {
      case "push":
        d = "push";
        break;
      case "replace":
        d = "replace";
        break;
      default:
        d = void 0;
    }
    let D = !!s.headers.get(u.NEXT_IS_PRERENDER_HEADER),
      U = O.ActionDidNotRevalidate;
    try {
      let e = s.headers.get("x-action-revalidated");
      if (e) {
        let t = JSON.parse(e);
        (t === O.ActionDidRevalidateStaticAndDynamic ||
          t === O.ActionDidRevalidateDynamicOnly) &&
          (U = t);
      }
    } catch {}
    let k = I
        ? (0, f.assignLocation)(
            I,
            new URL(e.canonicalUrl, window.location.href),
          )
        : void 0,
      L = s.headers.get("content-type"),
      x = !!(L && L.startsWith(u.RSC_CONTENT_TYPE_HEADER));
    if (!x && !k)
      throw Object.defineProperty(
        Error(
          s.status >= 400 && "text/plain" === L
            ? await s.text()
            : "An unexpected response was received from the server.",
        ),
        "__NEXT_ERROR_CODE",
        { value: "E394", enumerable: !1, configurable: !0 },
      );
    let H = !1;
    if (x) {
      let e = k
          ? (0, w.processFetch)(s).then(({ response: e }) => e)
          : Promise.resolve(s),
        t = await M(e, {
          callServer: a.callServer,
          findSourceMapURL: l.findSourceMapURL,
          temporaryReferences: R,
          debugChannel: n && n(C),
        });
      ((h = k ? void 0 : t.a), (H = t.i));
      let r = s.headers.get(S.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? t.b;
      if (void 0 !== r && r !== (0, P.getNavigationBuildId)());
      else {
        let e = (0, p.normalizeFlightData)(t.f);
        "" !== e && ((y = e), (g = t.q));
      }
    } else ((h = void 0), (y = void 0), (g = void 0));
    return {
      actionResult: h,
      actionFlightData: y,
      actionFlightDataRenderedSearch: g,
      redirectLocation: k,
      redirectType: d,
      revalidationKind: U,
      isPrerender: D,
      couldBeIntercepted: H,
    };
  }
  function I(e, t) {
    let { resolve: r, reject: n } = t,
      a =
        (e.previousNextUrl || e.nextUrl) &&
        (0, h.hasInterceptionRouteInCurrentTree)(e.tree)
          ? e.previousNextUrl || e.nextUrl
          : null;
    return j(e, a, t).then(
      async ({
        revalidationKind: l,
        actionResult: u,
        actionFlightData: i,
        actionFlightDataRenderedSearch: o,
        redirectLocation: c,
        redirectType: f,
        isPrerender: h,
        couldBeIntercepted: p,
      }) => {
        l !== O.ActionDidNotRevalidate &&
          ((0, N.invalidateBfCache)(),
          (t.didRevalidate = !0),
          l === O.ActionDidRevalidateStaticAndDynamic &&
            (0, E.invalidateEntirePrefetchCache)(a, e.tree),
          (0, R.startRevalidationCooldown)());
        let y = f || "push";
        if (void 0 !== c)
          if ((0, A.isExternalURL)(c))
            return (n(F(c.href, y)), (0, b.completeHardNavigation)(e, c, y));
          else {
            let e = (0, d.createHrefFromUrl)(c, !1);
            n(F((0, _.hasBasePath)(e) ? (0, g.removeBasePath)(e) : e, y));
          }
        else r(u);
        if (void 0 === c && l === O.ActionDidNotRevalidate && void 0 === i)
          return e;
        if (void 0 === i && void 0 !== c)
          return (0, b.completeHardNavigation)(e, c, y);
        if ("string" == typeof i)
          return (0, b.completeHardNavigation)(
            e,
            new URL(i, location.origin),
            y,
          );
        let v = new URL(e.canonicalUrl, location.origin),
          m = e.renderedSearch,
          P = void 0 !== c ? c : v,
          S = e.tree,
          w = s.ScrollBehavior.Default,
          M =
            l === O.ActionDidNotRevalidate
              ? C.FreshnessPolicy.Default
              : C.FreshnessPolicy.RefreshAll;
        if (void 0 !== i && void 0 !== o) {
          let t = (0, d.createHrefFromUrl)(P),
            r = Date.now(),
            n = (0, b.convertServerPatchToFullTree)(
              r,
              S,
              i,
              o,
              N.UnknownDynamicStaleTime,
            ),
            l = n.metadataVaryPath;
          null !== l &&
            (0, T.discoverKnownRoute)(
              r,
              P.pathname,
              P.search,
              a,
              null,
              n.routeTree,
              l,
              p,
              t,
              h,
              !1,
            );
          let u = (0, C.getCurrentNavigationLock)();
          return (0, b.navigateToKnownRoute)(
            r,
            e,
            P,
            t,
            n,
            v,
            m,
            e.cache,
            S,
            M,
            a,
            w,
            y,
            u,
            E.segmentCacheMap,
            null,
            null,
            void 0,
          );
        }
        return (0, b.navigate)(e, P, v, m, e.cache, S, a, M, w, y);
      },
      (t) => (n(t), e),
    );
  }
  function F(e, t) {
    let r = (0, y.getRedirectError)(e, t);
    return ((r.handled = !0), r);
  }
  ("function" == typeof r.default ||
    ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (t.exports = r.default));
};
