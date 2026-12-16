// chunk: 1s4lzqxjn--x3.js
// turbopack module id(s): 43851
// source: https://soukmap.com/_next/static/immutable/chunks/1s4lzqxjn--x3.js
(t) => {
  "use strict";
  var e,
    i,
    n,
    o,
    s = t.i(43476),
    r = t.i(71645);
  function a(t, e) {
    return Object.freeze({ ...t, ...e });
  }
  let h = (0, r.createContext)(null);
  function l() {
    let t = (0, r.use)(h);
    if (null == t)
      throw Error(
        "No context provided: useLeafletContext() can only be used in a descendant of <MapContainer>",
      );
    return t;
  }
  var u = t.i(32322);
  let c = (0, r.forwardRef)(function (
    {
      bounds: t,
      boundsOptions: e,
      center: i,
      children: n,
      className: o,
      id: s,
      placeholder: a,
      style: l,
      whenReady: c,
      zoom: d,
      ...p
    },
    _,
  ) {
    let [m] = (0, r.useState)({ className: o, id: s, style: l }),
      [f, g] = (0, r.useState)(null),
      v = (0, r.useRef)(void 0);
    (0, r.useImperativeHandle)(_, () => f?.map ?? null, [f]);
    let y = (0, r.useCallback)((n) => {
      if (null !== n && !v.current) {
        let o = new u.Map(n, p);
        ((v.current = o),
          null != i && null != d
            ? o.setView(i, d)
            : null != t && o.fitBounds(t, e),
          null != c && o.whenReady(c),
          g(Object.freeze({ __version: 1, map: o })));
      }
    }, []);
    (0, r.useEffect)(
      () => () => {
        f?.map.remove();
      },
      [f],
    );
    let x = f ? r.default.createElement(h, { value: f }, n) : (a ?? null);
    return r.default.createElement("div", { ...m, ref: y }, x);
  });
  function d(t, e, i) {
    return Object.freeze({ instance: t, context: e, container: i });
  }
  function p(t, e) {
    return null == e
      ? function (e, i) {
          let n = (0, r.useRef)(void 0);
          return (n.current || (n.current = t(e, i)), n);
        }
      : function (i, n) {
          let o = (0, r.useRef)(void 0);
          o.current || (o.current = t(i, n));
          let s = (0, r.useRef)(i),
            { instance: a } = o.current;
          return (
            (0, r.useEffect)(
              function () {
                s.current !== i && (e(a, i, s.current), (s.current = i));
              },
              [a, i, e],
            ),
            o
          );
        };
  }
  var _ = t.i(74080);
  function m(t) {
    return (0, r.forwardRef)(function (e, i) {
      let { instance: n, context: o } = t(e).current;
      (0, r.useImperativeHandle)(i, () => n);
      let { children: s } = e;
      return null == s ? null : r.default.createElement(h, { value: o }, s);
    });
  }
  function f(t, e) {
    let i = (0, r.useRef)(e);
    (0, r.useEffect)(
      function () {
        (e !== i.current &&
          null != t.attributionControl &&
          (null != i.current &&
            t.attributionControl.removeAttribution(i.current),
          null != e && t.attributionControl.addAttribution(e)),
          (i.current = e));
      },
      [t, e],
    );
  }
  function g(t, e) {
    let i = (0, r.useRef)(void 0);
    (0, r.useEffect)(
      function () {
        return (
          null != e && t.instance.on(e),
          (i.current = e),
          function () {
            (null != i.current && t.instance.off(i.current),
              (i.current = null));
          }
        );
      },
      [t, e],
    );
  }
  function v(t, e) {
    let i = t.pane ?? e.pane;
    return i ? { ...t, pane: i } : t;
  }
  function y(t, e) {
    (0, r.useEffect)(
      function () {
        return (
          (e.layerContainer ?? e.map).addLayer(t.instance),
          function () {
            (e.layerContainer?.removeLayer(t.instance),
              e.map.removeLayer(t.instance));
          }
        );
      },
      [e, t],
    );
  }
  function x(t, e) {
    var i, n;
    return (
      (i = p(t)),
      (n = function (t, n) {
        let o = l(),
          s = i(v(t, o), o);
        return (
          f(o.map, t.attribution),
          g(s.current, t.eventHandlers),
          e(s.current, o, t, n),
          s
        );
      }),
      (0, r.forwardRef)(function (t, e) {
        let [i, o] = (0, r.useState)(!1),
          { instance: s } = n(t, o).current;
        ((0, r.useImperativeHandle)(e, () => s),
          (0, r.useEffect)(
            function () {
              i && s.update();
            },
            [s, i, t.children],
          ));
        let a = s._contentNode;
        return a ? (0, _.createPortal)(t.children, a) : null;
      })
    );
  }
  function b(t, e) {
    var i;
    return m(
      ((i = p(t, e)),
      function (t) {
        var e;
        let n,
          o = l(),
          s = i(v(t, o), o);
        return (
          g(s.current, t.eventHandlers),
          y(s.current, o),
          (e = s.current),
          (n = (0, r.useRef)(void 0)),
          (0, r.useEffect)(
            function () {
              if (t.pathOptions !== n.current) {
                let i = t.pathOptions ?? {};
                (e.instance.setStyle(i), (n.current = i));
              }
            },
            [e, t],
          ),
          s
        );
      }),
    );
  }
  let w = b(
      function ({ data: t, ...e }, i) {
        let n = new u.GeoJSON(t, e);
        return d(n, a(i, { overlayContainer: n }));
      },
      function (t, e, i) {
        e.style !== i.style &&
          (null == e.style ? t.resetStyle() : t.setStyle(e.style));
      },
    ),
    P = b(
      function ({ positions: t, ...e }, i) {
        let n = new u.Polygon(t, e);
        return d(n, a(i, { overlayContainer: n }));
      },
      function (t, e, i) {
        e.positions !== i.positions && t.setLatLngs(e.positions);
      },
    ),
    T = b(
      function ({ positions: t, ...e }, i) {
        let n = new u.Polyline(t, e);
        return d(n, a(i, { overlayContainer: n }));
      },
      function (t, e, i) {
        e.positions !== i.positions && t.setLatLngs(e.positions);
      },
    ),
    z = m(
      ((e = p(
        function ({ position: t, ...e }, i) {
          let n = new u.Marker(t, e);
          return d(n, a(i, { overlayContainer: n }));
        },
        function (t, e, i) {
          (e.position !== i.position && t.setLatLng(e.position),
            null != e.icon && e.icon !== i.icon && t.setIcon(e.icon),
            null != e.zIndexOffset &&
              e.zIndexOffset !== i.zIndexOffset &&
              t.setZIndexOffset(e.zIndexOffset),
            null != e.opacity &&
              e.opacity !== i.opacity &&
              t.setOpacity(e.opacity),
            null != t.dragging &&
              e.draggable !== i.draggable &&
              (!0 === e.draggable
                ? t.dragging.enable()
                : t.dragging.disable()));
        },
      )),
      function (t) {
        let i = l(),
          n = e(v(t, i), i);
        return (
          f(i.map, t.attribution),
          g(n.current, t.eventHandlers),
          y(n.current, i),
          n
        );
      }),
    ),
    M = x(
      function (t, e) {
        return d(new u.Tooltip(t, e.overlayContainer), e);
      },
      function (t, e, { position: i }, n) {
        (0, r.useEffect)(
          function () {
            let o = e.overlayContainer;
            if (null == o) return;
            let { instance: s } = t,
              r = (t) => {
                t.tooltip === s &&
                  (null != i && s.setLatLng(i), s.update(), n(!0));
              },
              a = (t) => {
                t.tooltip === s && n(!1);
              };
            return (
              o.on({ tooltipopen: r, tooltipclose: a }),
              o.bindTooltip(s),
              function () {
                (o.off({ tooltipopen: r, tooltipclose: a }),
                  null != o._map && o.unbindTooltip());
              }
            );
          },
          [t, e, n, i],
        );
      },
    );
  function C(t, e, i) {
    (e.center !== i.center && t.setLatLng(e.center),
      null != e.radius && e.radius !== i.radius && t.setRadius(e.radius));
  }
  let S = b(function ({ center: t, children: e, ...i }, n) {
      let o = new u.Circle(t, i);
      return d(o, a(n, { overlayContainer: o }));
    }, C),
    E = b(function ({ center: t, children: e, ...i }, n) {
      let o = new u.CircleMarker(t, i);
      return d(o, a(n, { overlayContainer: o }));
    }, C),
    Z =
      ((i = function (t) {
        return new u.Control.Scale(t);
      }),
      (n = p(function (t, e) {
        return d(i(t), e);
      })),
      (o = function (t) {
        let e = l(),
          i = n(t, e),
          { instance: o } = i.current,
          s = (0, r.useRef)(t.position),
          { position: a } = t;
        return (
          (0, r.useEffect)(
            function () {
              return (
                o.addTo(e.map),
                function () {
                  o.remove();
                }
              );
            },
            [e.map, o],
          ),
          (0, r.useEffect)(
            function () {
              null != a &&
                a !== s.current &&
                (o.setPosition(a), (s.current = a));
            },
            [o, a],
          ),
          i
        );
      }),
      (0, r.forwardRef)(function (t, e) {
        let { instance: i } = o(t).current;
        return ((0, r.useImperativeHandle)(e, () => i), null);
      }));
  function k() {
    return l().map;
  }
  function O(t) {
    let e = k();
    return (
      (0, r.useEffect)(
        function () {
          return (
            e.on(t),
            function () {
              e.off(t);
            }
          );
        },
        [e, t],
      ),
      e
    );
  }
  let A = [
    "mapPane",
    "markerPane",
    "overlayPane",
    "popupPane",
    "shadowPane",
    "tilePane",
    "tooltipPane",
  ];
  function I(t, e) {
    let { [e]: i, ...n } = t;
    return n;
  }
  let B = (0, r.forwardRef)(function (t, e) {
    let [i] = (0, r.useState)(t.name),
      [n, o] = (0, r.useState)(null);
    (0, r.useImperativeHandle)(e, () => n, [n]);
    let s = l(),
      a = (0, r.useMemo)(() => ({ ...s, pane: i }), [s]);
    return (
      (0, r.useEffect)(
        () => (
          o(
            (function (t, e, i) {
              if (-1 !== A.indexOf(t))
                throw Error(
                  `You must use a unique name for a pane that is not a default Leaflet pane: ${t}`,
                );
              if (null != i.map.getPane(t))
                throw Error(`A pane with this name already exists: ${t}`);
              let n = e.pane ?? i.pane,
                o = n ? i.map.getPane(n) : void 0,
                s = i.map.createPane(t, o);
              if (
                (null != e.className &&
                  (function (t, e) {
                    for (let i of e.split(" ").filter(Boolean))
                      u.DomUtil.addClass(t, i);
                  })(s, e.className),
                null != e.style)
              )
                for (let t of Object.keys(e.style)) s.style[t] = e.style[t];
              return s;
            })(i, t, s),
          ),
          function () {
            let t = s.map.getPane(i);
            (t?.remove?.(),
              null != s.map._panes &&
                ((s.map._panes = I(s.map._panes, i)),
                (s.map._paneRenderers = I(s.map._paneRenderers, i))));
          }
        ),
        [],
      ),
      null != t.children && null != n
        ? (0, _.createPortal)(
            r.default.createElement(h, { value: a }, t.children),
            n,
          )
        : null
    );
  });
  var R = t.i(25005),
    j = t.i(30592),
    N = t.i(72345),
    D = t.i(11013),
    F = t.i(10162),
    H = t.i(87588),
    W = t.i(12652),
    U = t.i(9308),
    $ = t.i(95925),
    V = t.i(32332);
  let q = x(
    function (t, e) {
      return d(new u.Popup(t, e.overlayContainer), e);
    },
    function (t, e, { position: i }, n) {
      (0, r.useEffect)(
        function () {
          let { instance: o } = t;
          function s(t) {
            t.popup === o && (o.update(), n(!0));
          }
          function r(t) {
            t.popup === o && n(!1);
          }
          return (
            e.map.on({ popupopen: s, popupclose: r }),
            null == e.overlayContainer
              ? (null != i && o.setLatLng(i), o.openOn(e.map))
              : e.overlayContainer.bindPopup(o),
            function () {
              (e.map.off({ popupopen: s, popupclose: r }),
                e.overlayContainer?.unbindPopup(),
                e.map.removeLayer(o));
            }
          );
        },
        [t, e, n, i],
      );
    },
  );
  var G = t.i(28600);
  let K = (t) => ({
    type: "Feature",
    id: t.id,
    properties: {
      kind: t.kind,
      sector: t.sector ?? "",
      use: t.use ?? "",
      source: t.source,
    },
    geometry: {
      type: "Polygon",
      coordinates: [t.ring.map(([t, e]) => [e, t])],
    },
  });
  function Y({ context: t, categorySlug: e = "", selected: i, routed: n }) {
    let o = k(),
      [a, h] = (0, r.useState)(o.getZoom());
    O({ zoomend: () => h(o.getZoom()) });
    let l = (0, U.floorPlan)(t),
      c = (0, r.useMemo)(() => {
        let t = [...l.blocks].sort(
          (t, e) => Number("stalls" === t.kind) - Number("stalls" === e.kind),
        );
        return {
          floor: {
            type: "FeatureCollection",
            features: [
              {
                type: "Feature",
                id: "floor",
                properties: {},
                geometry: {
                  type: "Polygon",
                  coordinates: [l.boundary.map(([t, e]) => [e, t])],
                },
              },
            ],
          },
          yard: {
            type: "FeatureCollection",
            features: [
              {
                type: "Feature",
                id: "yard",
                properties: {},
                geometry: {
                  type: "Polygon",
                  coordinates: [G.westYard.map(([t, e]) => [e, t])],
                },
              },
            ],
          },
          halls: {
            type: "FeatureCollection",
            features: t.filter((t) => "hall" === t.kind).map(K),
          },
          roofs: {
            type: "FeatureCollection",
            features: t.filter((t) => "canopy" === t.kind).map(K),
          },
          stalls: {
            type: "FeatureCollection",
            features: t.filter((t) => "stalls" === t.kind).map(K),
          },
          aisles: {
            type: "FeatureCollection",
            features: l.aisles.map((t) => ({
              type: "Feature",
              id: t.id,
              properties: { covered: String(t.covered) },
              geometry: {
                type: "LineString",
                coordinates: t.line.map(([t, e]) => [e, t]),
              },
            })),
          },
        };
      }, [l]),
      d = (0, r.useMemo)(() => (0, D.getCategoryCoverage)(e), [e]),
      p = (0, r.useMemo)(
        () =>
          Object.fromEntries(
            [
              "plan-floor",
              "plan-halls",
              "plan-aisles",
              "plan-stalls",
              "plan-roofs",
            ].map((t) => [t, (0, u.canvas)({ pane: t, padding: 0.3 })]),
          ),
        [],
      ),
      _ = (t) => ({ renderer: p[t] }),
      m = (0, r.useMemo)(
        () => (t) => {
          let o = String(t?.properties?.sector ?? ""),
            s = t?.properties?.source === "sign",
            r = s
              ? { color: "#6d5a43", weight: 0.8, dashArray: "3 3" }
              : { color: "#fffaf1", weight: 0.9 },
            a = d.find((t) => t.slug === o)?.strengths[0];
          if (e)
            return a
              ? {
                  fillColor: F.coverageColors[a],
                  fillOpacity: 0.92,
                  ...r,
                  interactive: !1,
                }
              : {
                  fillColor: "#d9cdb9",
                  fillOpacity: 0.7,
                  ...r,
                  interactive: !1,
                };
          let h = (i && i !== o) || n;
          return {
            fillColor: (0, U.blockColor)({
              use: t?.properties?.use || null,
              sector: o || null,
            }),
            fillOpacity: h ? 0.4 : s ? 0.78 : 0.86,
            ...r,
            interactive: !1,
          };
        },
        [e, d, i, n],
      ),
      f = (0, r.useMemo)(
        () => (t) => {
          let i = String(t?.properties?.use ?? "");
          return i && !e
            ? {
                fillColor: (0, U.blockColor)({ use: i, sector: null }),
                fillOpacity: n ? 0.4 : 0.82,
                color: "#fffaf1",
                weight: 0.9,
                interactive: !1,
              }
            : {
                fillColor: "#ece6da",
                fillOpacity: 0.95,
                color: "#d9cfbf",
                weight: 0.8,
                interactive: !1,
              };
        },
        [e, n],
      ),
      g = Math.min(28, Math.max(1.4, 3.3 * 2 ** (a - 17))),
      v = (0, r.useMemo)(
        () => () => ({
          color: "#fffbf2",
          weight: g,
          opacity: 0.95,
          lineCap: "round",
          lineJoin: "round",
          interactive: !1,
        }),
        [g],
      );
    return (0, s.jsxs)(s.Fragment, {
      children: [
        (0, s.jsxs)(B, {
          name: "plan-floor",
          style: { zIndex: 395 },
          children: [
            (0, s.jsx)(w, {
              data: c.yard,
              ..._("plan-floor"),
              style: () => ({
                fillColor: "#efe4cf",
                fillOpacity: 0.9,
                color: "transparent",
                weight: 0,
                interactive: !1,
              }),
            }),
            (0, s.jsx)(w, {
              data: c.floor,
              ..._("plan-floor"),
              style: () => ({
                fillColor: "#f4e6cc",
                fillOpacity: 0.95,
                color: "#c9a574",
                weight: 1.4,
                interactive: !1,
              }),
            }),
            G.yardWalls.map((t, e) =>
              (0, s.jsx)(
                T,
                {
                  positions: t,
                  ..._("plan-floor"),
                  pathOptions: {
                    color: "#9c7b55",
                    weight: 2.2,
                    opacity: 0.9,
                    interactive: !1,
                  },
                },
                e,
              ),
            ),
          ],
        }),
        (0, s.jsx)(B, {
          name: "plan-halls",
          style: { zIndex: 396 },
          children: (0, s.jsx)(
            w,
            { data: c.halls, ..._("plan-halls"), style: f },
            `halls-${e}-${n}`,
          ),
        }),
        (0, s.jsx)(B, {
          name: "plan-aisles",
          style: { zIndex: 397 },
          children: (0, s.jsx)(w, {
            data: c.aisles,
            ..._("plan-aisles"),
            style: v,
          }),
        }),
        (0, s.jsx)(B, {
          name: "plan-stalls",
          style: { zIndex: 398 },
          children: (0, s.jsx)(w, {
            data: c.stalls,
            ..._("plan-stalls"),
            style: m,
          }),
        }),
        a >= 18 &&
          (0, s.jsx)(B, {
            name: "plan-roofs",
            style: { zIndex: 399 },
            children: (0, s.jsx)(w, {
              data: c.roofs,
              ..._("plan-roofs"),
              style: () => ({
                fill: !1,
                color: "#8a6d45",
                weight: 1,
                opacity: 0.45,
                dashArray: "4 5",
                interactive: !1,
              }),
            }),
          }),
      ],
    });
  }
  function J({
    places: t,
    selected: e,
    onSelect: i,
    lang: n,
    services: o = [],
  }) {
    let a = k(),
      [h, l] = (0, r.useState)(a.getZoom()),
      [, c] = (0, r.useState)(0);
    O({
      moveend: () => c((t) => t + 1),
      zoomend: () => l(a.getZoom()),
      resize: () => c((t) => t + 1),
    });
    let d = (0, r.useMemo)(
        () =>
          t.map((t) => {
            let e,
              i = t.rings.reduce(
                (t, e) => (e.length > t.length ? e : t),
                t.rings[0],
              ),
              n = (0, H.zoneLabelCandidates)(i);
            return {
              place: t,
              candidates: n,
              coordinates: n[0] ?? i[0],
              icon: (0, U.zoneIcon)(t.id),
              short:
                ((e = t.id),
                {
                  en: (0, U.zoneShortName)(e, "en"),
                  fr: (0, U.zoneShortName)(e, "fr"),
                  ar: (0, U.zoneShortName)(e, "ar"),
                }),
              lettered: V.zones.some((e) => e.id === t.id && !!e.letter),
            };
          }),
        [t],
      ),
      p = h >= 17.25,
      _ = a.getSize(),
      m = (t) => (p ? 42 + 7.2 * t.short[n].length : 24),
      f = (0, N.layoutMapLabels)(
        j.gates.map((t) => ({
          id: t.slug,
          ...a.latLngToContainerPoint(t.coordinates),
        })),
        _.x,
        _.y,
        45,
      ).filter((t) => t.visible),
      g = p
        ? []
        : o
            .filter((t) => !t.minZoom || h >= t.minZoom)
            .map((t) => ({ id: t.id, ...a.latLngToContainerPoint(t.at) })),
      v = d.map((t) => a.latLngToContainerPoint(t.coordinates)),
      y = d.map((t, e) => ({
        id: t.place.id,
        labelWidth: m(t),
        candidates: t.candidates.map((t) => a.latLngToContainerPoint(t)),
        x: v[e].x,
        y: v[e].y,
      })),
      x = p
        ? (0, N.layoutMapBadges)(y, _.x, _.y, f, 16)
        : (0, N.layoutMapDots)(
            y,
            _.x,
            _.y,
            [...f, ...g].map(({ x: t, y: e }) => ({ x: t, y: e, r: 15 })),
            13,
          ),
      b =
        !p &&
        d.some(
          (t, e) =>
            t.lettered &&
            !x[e].visible &&
            v[e].x >= 13 &&
            v[e].x <= _.x - 13 &&
            v[e].y >= 13 &&
            v[e].y <= _.y - 13,
        );
    return d.map((t, o) => {
      let r = x[o];
      if (!r.visible || (b && t.lettered)) return null;
      let a = m(t);
      return (0, s.jsx)(
        z,
        {
          position: t.coordinates,
          autoPanOnFocus: !1,
          zIndexOffset: 600,
          title: t.place.name[n],
          eventHandlers: {
            add: (e) => {
              let i = e.target.getElement();
              (i?.setAttribute("aria-label", t.place.name[n]),
                i?.setAttribute("data-sector-chip", t.place.id));
            },
            click: () => i(t.place.id),
          },
          icon: (0, u.divIcon)({
            className: `sector-chip${p ? " is-named" : " is-compact"}${e === t.place.id ? " is-selected" : ""}`,
            iconSize: p ? [a, 34] : [24, 24],
            iconAnchor: p ? [a / 2 - r.dx, 17 - r.dy] : [12 - r.dx, 12 - r.dy],
            html: `<span class="sector-letter" style="--family-color:${(0, U.sectorColor)(t.place.id)}" aria-hidden="true">${t.icon}</span>${p ? `<span class="sector-name" dir="auto">${t.short[n]}</span>` : ""}`,
          }),
        },
        `${t.place.id}-${p}-${n}`,
      );
    });
  }
  function X({ route: t, destinationIcon: e }) {
    let i = t.points[t.points.length - 1];
    return (0, s.jsxs)(B, {
      name: "route",
      style: { zIndex: 460 },
      children: [
        (0, s.jsx)(T, {
          positions: t.points,
          interactive: !1,
          pathOptions: {
            color: "#ffffff",
            weight: 11,
            opacity: 0.95,
            lineCap: "round",
            lineJoin: "round",
          },
        }),
        (0, s.jsx)(T, {
          positions: t.points,
          interactive: !1,
          pathOptions: {
            color: "#2563eb",
            weight: 6.5,
            opacity: 1,
            lineCap: "round",
            lineJoin: "round",
            className: "route-line",
          },
        }),
        (0, s.jsx)(T, {
          positions: t.points,
          interactive: !1,
          pathOptions: {
            color: "#dbeafe",
            weight: 2.6,
            opacity: 0.95,
            dashArray: "2 13",
            lineCap: "round",
            className: "route-flow",
          },
        }),
        t.steps
          .filter((t) => "arrive" !== t.turn)
          .map((t, e) =>
            (0, s.jsx)(
              r.Fragment,
              {
                children: (0, s.jsx)(z, {
                  position: t.at,
                  interactive: !1,
                  keyboard: !1,
                  zIndexOffset: 650,
                  icon: (0, u.divIcon)({
                    className: `route-turn${"start" === t.turn ? " is-start" : ""}`,
                    iconSize: [22, 22],
                    iconAnchor: [11, 11],
                    html: `<span style="rotate:${Math.round(t.bearing)}deg">↑</span>`,
                  }),
                }),
              },
              `${e}-${t.at.join()}`,
            ),
          ),
        (0, s.jsx)(z, {
          position: i,
          interactive: !1,
          keyboard: !1,
          zIndexOffset: 900,
          icon: (0, u.divIcon)({
            className: "route-destination",
            iconSize: [44, 52],
            iconAnchor: [22, 50],
            html: `<span><b>${e}</b></span>`,
          }),
        }),
      ],
    });
  }
  function Q({ lang: t }) {
    let e = k(),
      [i, n] = (0, r.useState)(e.getZoom());
    O({ zoomend: () => n(e.getZoom()) });
    let o = (0, r.useMemo)(
      () => G.namedAisles.map((t) => ({ aisle: t, ...(0, G.aisleLabel)(t) })),
      [],
    );
    return i < 17.75
      ? null
      : (0, s.jsxs)(B, {
          name: "board-names",
          style: { zIndex: 430, pointerEvents: "none" },
          children: [
            o.map(({ aisle: e, at: i, angle: n }) =>
              (0, s.jsx)(
                z,
                {
                  position: i,
                  interactive: !1,
                  keyboard: !1,
                  icon: (0, u.divIcon)({
                    className: "board-aisle-name",
                    iconSize: [0, 0],
                    html: `<span dir="auto" style="transform:translate(-50%,-50%) rotate(${n.toFixed(1)}deg)">${e.name[t]}</span>`,
                  }),
                },
                `${e.id}-${t}`,
              ),
            ),
            i >= 18.25 &&
              G.squares.map((e) =>
                (0, s.jsx)(
                  z,
                  {
                    position: e.at,
                    interactive: !1,
                    keyboard: !1,
                    icon: (0, u.divIcon)({
                      className: "board-square-name",
                      iconSize: [0, 0],
                      html: `<span dir="auto">${e.name[t]}</span>`,
                    }),
                  },
                  `${e.id}-${t}`,
                ),
              ),
          ],
        });
  }
  function tt({ services: t, selected: e, onSelect: i, lang: n }) {
    let o = k(),
      [a, h] = (0, r.useState)(o.getZoom());
    return (
      O({ zoomend: () => h(o.getZoom()) }),
      t
        .filter((t) => !t.minZoom || a >= t.minZoom || e === t.id)
        .map((t) =>
          (0, s.jsx)(
            z,
            {
              position: t.at,
              zIndexOffset: 560,
              title: t.name[n],
              eventHandlers: {
                add: (e) => {
                  let i = e.target.getElement();
                  (i?.setAttribute("aria-label", t.name[n]),
                    i?.setAttribute("data-service", t.id),
                    i?.setAttribute("data-service-source", t.source));
                },
                click: () => i(t.id),
              },
              icon: (0, u.divIcon)({
                className: `service-pin${e === t.id ? " is-selected" : ""}`,
                iconSize: [44, 44],
                iconAnchor: [22, 22],
                html: `<span aria-hidden="true">${t.icon}</span>`,
              }),
            },
            `${t.id}-${n}`,
          ),
        )
    );
  }
  function te({ points: t, lang: e }) {
    return t.map((t) =>
      (0, s.jsx)(
        z,
        {
          position: t.at,
          zIndexOffset: -200,
          title: t.label[e],
          eventHandlers: {
            add: (i) => {
              let n = i.target.getElement();
              (n?.setAttribute("aria-label", t.label[e]),
                n?.setAttribute("data-evidence", t.source));
            },
          },
          icon: (0, u.divIcon)({
            className: `evidence-pin is-${t.source}`,
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            html: `<span aria-hidden="true">${t.icon}</span>`,
          }),
          children: (0, s.jsxs)(q, {
            children: [
              (0, s.jsx)("strong", { children: t.label[e] }),
              (0, s.jsx)("br", {}),
              (0, s.jsx)("small", { children: t.detail[e] }),
            ],
          }),
        },
        `${t.id}-${e}`,
      ),
    );
  }
  let ti = [
    [30.41065, -9.58195],
    [30.4147, -9.57715],
  ];
  function tn(t) {
    if (t.getSize().x > 640) return { padding: [35, 35] };
    let e = t.getContainer().getBoundingClientRect(),
      i = t.getContainer().closest(".app-content"),
      n = i?.querySelector(".map-search-launch")?.getBoundingClientRect(),
      o = i?.querySelector(".map-bottom-card")?.getBoundingClientRect(),
      s = "rtl" === document.documentElement.dir;
    return {
      paddingTopLeft: [s ? 64 : 16, n ? n.bottom - e.top + 8 : 72],
      paddingBottomRight: [s ? 16 : 64, o ? e.bottom - o.top + 10 : 96],
    };
  }
  function to({
    selected: t,
    places: e,
    position: i,
    route: n,
    services: o = [],
  }) {
    let s = k(),
      a = (0, r.useRef)(void 0),
      h = (0, r.useRef)(() => {}),
      l = (0, r.useRef)(!1),
      c = j.gates.find((e) => e.slug === t),
      d = e.find((e) => e.id === t),
      p = o.find((e) => e.id === t);
    return (
      (0, r.useEffect)(() => {
        let t = s.getSize(),
          e = new ResizeObserver(() => {
            let e = "true" === s.getContainer().dataset.mapMoving;
            s.invalidateSize({ pan: !1 });
            let i = s.getSize();
            ((i.x !== t.x || i.y !== t.y) && h.current(e), (t = i));
          });
        return (
          e.observe(s.getContainer()),
          s.attributionControl?.setPrefix(!1),
          l.current || s.fitBounds(ti, { ...tn(s), animate: !1 }),
          (l.current = !0),
          () => e.disconnect()
        );
      }, [s]),
      (0, r.useEffect)(() => {
        h.current = (t) => {
          if (!c && !d && !p) return;
          let e = s.getSize(),
            i = s.getContainer(),
            o = i
              .closest(".app-content")
              ?.querySelector(".app-detail")
              ?.getBoundingClientRect(),
            r = i.getBoundingClientRect(),
            a = o ? r.bottom - o.top + 18 : Math.round(0.48 * e.y) + 15,
            h = "rtl" === document.documentElement.dir,
            l =
              e.x <= 640
                ? {
                    paddingTopLeft: [h ? 76 : 28, 76],
                    paddingBottomRight: [h ? 28 : 76, a],
                  }
                : {
                    paddingTopLeft: [h ? 65 : 410, 50],
                    paddingBottomRight: [h ? 410 : 65, 50],
                  },
            _ = c?.coordinates ?? p?.at,
            m = n
              ? (0, u.latLngBounds)(n.points)
              : _
                ? (0, u.latLngBounds)([_, _])
                : (0, u.latLngBounds)(d.rings.flat());
          s.flyToBounds(m, {
            ...l,
            maxZoom: _ && !n ? 18 : 19,
            duration: 0.55,
            animate:
              t &&
              !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          });
        };
        let e = n ? `${t}|${n.points[0].join()}|${n.points.length}` : t,
          i = void 0 === a.current;
        if (a.current !== e) {
          if (((a.current = e), !c && !d && !p)) return void s.stop();
          h.current(!i);
        }
      }, [t, c, d, p, s, n]),
      (0, r.useEffect)(() => {
        i &&
          s.flyTo(i.coordinates, 18, {
            duration: 0.55,
            animate: !window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches,
          });
      }, [i, s]),
      (0, r.useEffect)(() => {
        let t = () =>
          s.flyToBounds(ti, {
            ...tn(s),
            duration: 0.55,
            animate: !window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches,
          });
        return (
          window.addEventListener("soukmap:reset-view", t),
          () => window.removeEventListener("soukmap:reset-view", t)
        );
      }, [s]),
      (0, r.useEffect)(() => {
        let t = s.getContainer(),
          e = () => {
            t.dataset.mapMoving = "true";
          },
          i = () => {
            t.dataset.mapMoving = "false";
          };
        return (
          i(),
          s.on("movestart", e),
          s.on("moveend", i),
          () => {
            (s.off("movestart", e), s.off("moveend", i));
          }
        );
      }, [s]),
      null
    );
  }
  function ts({
    place: t,
    ring: e,
    selected: i,
    strength: n,
    categoryActive: o,
    onSelect: a,
    lang: h,
    hoverable: l,
  }) {
    let u = k(),
      c = (0, r.useRef)(null),
      d = `zone-blur-${(0, r.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`,
      [p, _] = (0, r.useState)(u.getZoom()),
      [m, f] = (0, r.useState)(!1);
    O({ zoomend: () => _(u.getZoom()) });
    let g = (0, H.zoneAppearance)(t, i, n, o);
    return (
      (0, r.useEffect)(() => {
        let t = c.current?.getElement();
        if (!(t instanceof SVGElement)) return;
        (t.classList.add("soft-zone"),
          t.setAttribute("data-strength", n ?? ""),
          t.setAttribute("data-selected", String(i)),
          t.classList.toggle("soft-zone-selected", i),
          t.classList.toggle("soft-zone-availability", !!n),
          t.style.setProperty(
            "--zone-blur",
            `${(0, H.zoneBlur)(p, !!n || i)}px`,
          ),
          t.style.setProperty("--zone-color", g.fillColor));
        let e = t.ownerSVGElement;
        if (!e) return;
        let o = "http://www.w3.org/2000/svg",
          s = document.createElementNS(o, "defs"),
          r = document.createElementNS(o, "filter");
        for (let [t, e] of ((r.id = d),
        Object.entries({
          x: "-50%",
          y: "-50%",
          width: "200%",
          height: "200%",
          "color-interpolation-filters": "sRGB",
        })))
          r.setAttribute(t, e);
        let a = document.createElementNS(o, "feGaussianBlur");
        if (
          (a.setAttribute("stdDeviation", String((0, H.zoneBlur)(p, !!n || i))),
          r.append(a),
          n || i)
        ) {
          let t = document.createElementNS(o, "feDropShadow");
          for (let [e, i] of Object.entries({
            dx: "0",
            dy: "0",
            stdDeviation: "3",
            "flood-color": g.fillColor,
          }))
            t.setAttribute(e, i);
          r.append(t);
        }
        return (
          s.append(r),
          e.prepend(s),
          t.style.setProperty("--zone-filter", `url(#${d})`),
          () => {
            (s.remove(), t.style.removeProperty("--zone-filter"));
          }
        );
      }, [n, i, p, g.fillColor, d]),
      (0, s.jsx)(P, {
        ref: c,
        positions: e,
        pathOptions: {
          ...g,
          fillOpacity: g.fillOpacity + (l && m ? 0.07 : 0),
        },
        eventHandlers: {
          add: (e) => {
            var o;
            (o = e.target.getElement()) &&
              (o.classList.add("soft-zone"),
              o.setAttribute("data-place", t.id),
              o.setAttribute("data-strength", n ?? ""),
              o.setAttribute("data-selected", String(i)),
              o.classList.toggle("soft-zone-selected", i),
              o.classList.toggle("soft-zone-availability", !!n),
              o.style.setProperty(
                "--zone-blur",
                `${(0, H.zoneBlur)(p, !!n || i)}px`,
              ),
              o.style.setProperty("--zone-color", g.fillColor));
          },
          click: () => a(t.id),
          mouseover: () => {
            l && f(!0);
          },
          mouseout: () => f(!1),
        },
        children:
          l &&
          (0, s.jsxs)(M, {
            sticky: !0,
            children: [t.name[h], n ? ` \xb7 ${W.strengthLabels[n][h]}` : ""],
          }),
      })
    );
  }
  function tr({
    places: t,
    category: e,
    coverage: i,
    selected: n,
    onSelect: o,
    lang: a,
  }) {
    let h = k(),
      [, l] = (0, r.useState)(0);
    O({ moveend: () => l((t) => t + 1), resize: () => l((t) => t + 1) });
    let c = (0, r.useMemo)(
        () =>
          t.flatMap((t) => {
            let e = i.find((e) => e.slug === t.id)?.strengths;
            if (!e) return [];
            let n = t.rings.reduce(
                (t, e) => (e.length > t.length ? e : t),
                t.rings[0],
              ),
              o = (0, H.zoneLabelCandidates)(n);
            return [
              {
                id: `${t.id}-0`,
                place: t,
                strengths: e,
                coordinates: o[0] ?? n[0],
                candidates: o,
                label: e.map((t) => W.strengthLabels[t][a]).join(" / "),
                letter: V.zones.find((e) => e.id === t.id)?.letter ?? "",
              },
            ];
          }),
        [t, i, a],
      ),
      d = h.getSize(),
      p = (0, N.layoutMapLabels)(
        j.gates.map((t) => ({
          id: t.slug,
          ...h.latLngToContainerPoint(t.coordinates),
        })),
        d.x,
        d.y,
        45,
      ).filter((t) => t.visible),
      _ = (0, N.layoutMapBadges)(
        c.map((t) => ({
          id: t.id,
          labelWidth: 7 * t.label.length + 14 + 22 * !!t.letter,
          candidates: t.candidates.map((t) => h.latLngToContainerPoint(t)),
          ...h.latLngToContainerPoint(t.coordinates),
        })),
        d.x,
        d.y,
        p,
      );
    return c.map((t, i) => {
      let l = _[i];
      if (!l.visible) return null;
      let c = `${e.name[a]} \xb7 ${t.place.name[a]} \xb7 ${t.label}`;
      return (0, s.jsxs)(
        r.Fragment,
        {
          children: [
            Math.hypot(l.dx, l.dy) > 5 &&
              (0, s.jsx)(T, {
                positions: [
                  t.coordinates,
                  h.containerPointToLatLng([l.x, l.y]),
                ],
                interactive: !1,
                pathOptions: {
                  color: F.coverageColors[t.strengths[0]],
                  weight: 1,
                  opacity: 0.65,
                },
              }),
            (0, s.jsx)(z, {
              position: t.coordinates,
              autoPanOnFocus: !1,
              zIndexOffset: 700,
              title: c,
              eventHandlers: {
                add: (e) => {
                  let i = e.target.getElement();
                  (i?.setAttribute("aria-label", c),
                    i?.setAttribute("data-zone-badge", t.place.id));
                },
                click: () => o(t.place.id),
              },
              icon: (0, u.divIcon)({
                className: `availability-marker${n === t.place.id ? " is-selected" : ""}`,
                iconSize: [50, 50],
                iconAnchor: [25 - l.dx, 25 - l.dy],
                html: `<span class="availability-symbol" style="--availability-color:${F.coverageColors[t.strengths[0]]}" aria-hidden="true">${e.emoji || "◈"}</span><span class="availability-label">${t.letter ? `<b>${t.letter}</b>` : ""}${t.label}</span>`,
              }),
            }),
          ],
        },
        `${e.slug}-${t.id}-${a}`,
      );
    });
  }
  function ta({ selected: t, savedGate: e, onSelect: i, lang: n }) {
    let o = k(),
      [a, h] = (0, r.useState)(() => {
        let t = o.getSize();
        return (0, N.layoutMapLabels)(
          j.gates.map((t) => ({
            id: t.slug,
            ...o.latLngToContainerPoint(t.coordinates),
          })),
          t.x,
          t.y,
          45,
        );
      });
    return (
      (0, r.useEffect)(() => {
        let t = () => {
          let t = o.getSize();
          h(
            (0, N.layoutMapLabels)(
              j.gates.map((t) => ({
                id: t.slug,
                ...o.latLngToContainerPoint(t.coordinates),
              })),
              t.x,
              t.y,
              45,
            ),
          );
        };
        return (
          o.whenReady(t),
          o.on("moveend resize", t),
          () => {
            o.off("moveend resize", t);
          }
        );
      }, [o]),
      j.gates.map((h, l) => {
        let c = a[l];
        if (!c.visible) return null;
        let d = Math.hypot(c.dx, c.dy) > 1;
        return (0, s.jsxs)(
          r.Fragment,
          {
            children: [
              c.visible &&
                d &&
                (0, s.jsx)(T, {
                  positions: [
                    h.coordinates,
                    o.containerPointToLatLng([c.x, c.y]),
                  ],
                  interactive: !1,
                  pathOptions: { color: "#665946", weight: 1, opacity: 0.65 },
                }),
              (0, s.jsx)(z, {
                ref: (t) => {
                  t?.getElement()?.setAttribute("aria-label", h.name[n]);
                },
                autoPanOnFocus: !1,
                position: h.coordinates,
                opacity: +!!c.visible,
                keyboard: c.visible,
                eventHandlers: {
                  add: (t) =>
                    t.target
                      .getElement()
                      ?.setAttribute("aria-label", h.name[n]),
                  click: () => i(h.slug),
                },
                icon: (0, u.divIcon)({
                  html: `<span dir="ltr" class="gate-pin ${t === h.slug ? "selected" : ""} ${e === h.slug ? "saved" : ""}">${(0, j.gateMark)(h)}</span>`,
                  className: "gate-marker",
                  iconSize: [44, 44],
                  iconAnchor: [22 - c.dx, 22 - c.dy],
                }),
                title: h.name[n],
                alt: h.name[n],
                children: (0, s.jsx)(M, {
                  direction: "top",
                  offset: [c.dx, c.dy - 15],
                  permanent: t === h.slug,
                  children: h.name[n],
                }),
              }),
            ],
          },
          `${h.slug}-${n}`,
        );
      })
    );
  }
  function th({ lang: t }) {
    let e = k();
    return (0, s.jsxs)("div", {
      className: "map-zoom leaflet-control",
      onPointerDown: (t) => t.stopPropagation(),
      onDoubleClick: (t) => t.stopPropagation(),
      children: [
        (0, s.jsx)("button", {
          title: { en: "Zoom in", fr: "Agrandir", ar: "تكبير" }[t],
          "aria-label": { en: "Zoom in", fr: "Agrandir", ar: "تكبير" }[t],
          onClick: (t) => {
            (t.stopPropagation(), e.zoomIn());
          },
          children: "+",
        }),
        (0, s.jsx)("button", {
          title: { en: "Zoom out", fr: "Réduire", ar: "تصغير" }[t],
          "aria-label": { en: "Zoom out", fr: "Réduire", ar: "تصغير" }[t],
          onClick: (t) => {
            (t.stopPropagation(), e.zoomOut());
          },
          children: "−",
        }),
        (0, s.jsx)("button", {
          title: {
            en: "Reset map",
            fr: "Recentrer la carte",
            ar: "توسيط الخريطة",
          }[t],
          "aria-label": {
            en: "Reset map",
            fr: "Recentrer la carte",
            ar: "توسيط الخريطة",
          }[t],
          onClick: (t) => {
            (t.stopPropagation(),
              e.flyToBounds(ti, {
                ...tn(e),
                duration: 0.55,
                animate: !window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches,
              }));
          },
          children: (0, s.jsx)($.RotateCcw, { size: 16 }),
        }),
      ],
    });
  }
  t.s(
    [
      "default",
      0,
      function (t) {
        let {
            context: e,
            places: i,
            selected: n,
            savedGate: o,
            onSelect: a,
            lang: h,
            position: l,
            categorySlug: u,
            route: d,
            destinationIcon: p,
            services: _ = [],
            evidence: m = [],
          } = t,
          [f, g] = (0, r.useState)(!1);
        (0, r.useEffect)(() => {
          let t = window.matchMedia("(hover: hover)"),
            e = () => g(t.matches);
          return (
            e(),
            t.addEventListener("change", e),
            () => t.removeEventListener("change", e)
          );
        }, []);
        let v = (0, D.getCategoryCoverage)(u ?? ""),
          y = j.categories.find((t) => t.slug === u),
          x = (0, r.useMemo)(() => {
            if (!e) return null;
            let t = (0, U.floorPlan)(e),
              i = new Set([
                ...t.blocks.map((t) => t.id),
                ...t.aisles.map((t) => t.id),
              ]);
            return {
              ...e,
              features: e.features.filter(
                (t) => "Point" !== t.geometry.type && !i.has(String(t.id)),
              ),
            };
          }, [e]);
        return (0, s.jsxs)(c, {
          className: "atlas-map atlas-2d",
          center: R.SOUK_CENTER,
          zoom: 17,
          zoomSnap: 0.25,
          minZoom: 15,
          maxZoom: 21,
          zoomControl: !1,
          scrollWheelZoom: !0,
          attributionControl: !0,
          children: [
            x &&
              (0, s.jsx)(w, {
                data: x,
                attribution: "© OpenStreetMap contributors",
                style: (t) => {
                  let e = t?.properties ?? {};
                  return "marketplace" === e.amenity &&
                    "Souq El Had" !== e.operator
                    ? {
                        color: "#c8b18c",
                        weight: 1,
                        fillColor: "#f7f3e9",
                        fillOpacity: 0.45,
                        interactive: !1,
                      }
                    : e.building
                      ? {
                          color: "#ddd3c1",
                          weight: 0.6,
                          fillColor: "#fbf8f2",
                          fillOpacity: 0.95,
                          interactive: !1,
                        }
                      : e.highway
                        ? {
                            color: ["footway", "pedestrian", "path"].includes(
                              e.highway,
                            )
                              ? "#fffdf8"
                              : "#ffffff",
                            weight: ["tertiary", "residential"].includes(
                              e.highway,
                            )
                              ? 9
                              : 2.5,
                            opacity: 0.9,
                            interactive: !1,
                          }
                        : { opacity: 0, fillOpacity: 0, interactive: !1 };
                },
              }),
            e &&
              (0, s.jsx)(Y, {
                context: e,
                categorySlug: u,
                selected: n,
                routed: !!d,
              }),
            e && (0, s.jsx)(Q, { lang: h }),
            (0, s.jsx)(B, {
              name: "soft-zones",
              style: { zIndex: 410 },
              children: i.map((t) =>
                t.rings.map((e, i) =>
                  (0, s.jsx)(
                    ts,
                    {
                      place: t,
                      ring: e,
                      selected: n === t.id,
                      strength: v.find((e) => e.slug === t.id)?.strengths[0],
                      categoryActive: !!y,
                      onSelect: a,
                      lang: h,
                      hoverable: f,
                    },
                    `${t.id}-${i}`,
                  ),
                ),
              ),
            }),
            y &&
              (0, s.jsx)(tr, {
                places: i,
                category: y,
                coverage: v,
                selected: n,
                onSelect: a,
                lang: h,
              }),
            !y &&
              !d &&
              (0, s.jsx)(J, {
                places: i,
                selected: n,
                onSelect: a,
                lang: h,
                services: _,
              }),
            d && (0, s.jsx)(X, { route: d, destinationIcon: p ?? "📍" }),
            (0, s.jsx)(tt, {
              services: _,
              selected: n,
              onSelect: a,
              lang: h,
            }),
            y && (0, s.jsx)(te, { points: m, lang: h }),
            (0, s.jsx)(ta, {
              selected: n,
              savedGate: o,
              onSelect: a,
              lang: h,
            }),
            l &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)(S, {
                    center: l.coordinates,
                    radius: l.accuracy,
                    pathOptions: {
                      color: "#377dbe",
                      weight: 1,
                      fillOpacity: 0.12,
                    },
                  }),
                  (0, s.jsx)(E, {
                    center: l.coordinates,
                    radius: 7,
                    pathOptions: {
                      color: "#fff",
                      weight: 3,
                      fillColor: "#377dbe",
                      fillOpacity: 1,
                    },
                  }),
                ],
              }),
            (0, s.jsx)(Z, { position: "bottomleft", imperial: !1 }),
            (0, s.jsxs)("div", {
              className: "north-indicator",
              "aria-label": {
                en: "North is up",
                fr: "Le nord est en haut",
                ar: "الشمال في الأعلى",
              }[h],
              children: [(0, s.jsx)("span", { children: "↑" }), "N"],
            }),
            (0, s.jsx)(to, { ...t }),
            (0, s.jsx)(th, { lang: h }),
          ],
        });
      },
    ],
    43851,
  );
};
