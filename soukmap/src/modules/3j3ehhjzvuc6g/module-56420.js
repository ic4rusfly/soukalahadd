// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 56420
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e) => {
  "use strict";
  var t = e.i(71645);
  let r = (...e) =>
      e
        .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
        .join(" ")
        .trim(),
    n = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    },
    a = (0, t.createContext)({}),
    o = (0, t.forwardRef)(
      (
        {
          color: e,
          size: o,
          width: i,
          height: s,
          strokeWidth: l,
          absoluteStrokeWidth: u,
          nonScalingStroke: c,
          className: d = "",
          children: f,
          iconNode: p = [],
          icon: h = { node: p, aliases: [], size: 24 },
          ...m
        },
        g,
      ) => {
        let {
            size: w = 24,
            strokeWidth: v = 2,
            absoluteStrokeWidth: y = !1,
            nonScalingStroke: S = !1,
            color: k = "currentColor",
            className: j = "",
          } = (0, t.useContext)(a) ?? {},
          b =
            !!f ||
            ((e) => {
              for (let t in e)
                if (t.startsWith("aria-") || "role" === t || "title" === t)
                  return !0;
              return !1;
            })(m),
          [x, L, E = []] = (function (e, t = {}) {
            return (function (e, t = {}) {
              let a = t.attributeNames ?? {},
                o = (e) => a[e] ?? e,
                i = e.size ?? e.width ?? n.width,
                s = e.size ?? e.height ?? n.height,
                l =
                  e.aliases
                    ?.filter((e) => "string" == typeof e && "" !== e.trim())
                    .map((e) => `lucide-${e}`) ?? [],
                u = [...(e.name ? [`lucide-${e.name}`] : []), ...l],
                c = t.className?.split(" ").filter(Boolean) ?? [],
                d =
                  !1 === t.includeDefaultClasses
                    ? r(...c)
                    : r("lucide", ...u, ...c),
                f = t.absoluteStrokeWidth
                  ? (Number(t.strokeWidth ?? n["stroke-width"]) *
                      Number(e.size ?? e.width ?? n.width)) /
                    Number(t.size ?? t.width ?? n.width)
                  : (t.strokeWidth ?? n["stroke-width"]);
              return [
                "svg",
                {
                  ...Object.entries(n).reduce(
                    (e, [t, r]) => ((e[o(t)] = r), e),
                    {},
                  ),
                  ...("color" in t && t.color && { [o("stroke")]: t.color }),
                  ...("size" in t &&
                    null != t.size && {
                      [o("width")]: t.size,
                      [o("height")]: t.size,
                    }),
                  ...("width" in t &&
                    null != t.width && { [o("width")]: t.width }),
                  ...("height" in t &&
                    null != t.height && { [o("height")]: t.height }),
                  [o("stroke-width")]: f,
                  ...(d && { [o("class")]: d }),
                  [o("viewBox")]: `0 0 ${i} ${s}`,
                  ...(!1 === t.hasA11yProp
                    ? { [o("aria-hidden")]: "true" }
                    : {}),
                  ...("attributes" in t && t.attributes),
                },
                e.node.map((e) => {
                  let [r, n, a] = e,
                    i = t.nonScalingStroke
                      ? { [o("vector-effect")]: "non-scaling-stroke", ...n }
                      : n;
                  return a ? [r, i, a] : [r, i];
                }),
              ];
            })(e, {
              ...t,
              attributeNames: {
                ...t.attributeNames,
                class: "className",
                "stroke-width": "strokeWidth",
                "stroke-linecap": "strokeLinecap",
                "stroke-linejoin": "strokeLinejoin",
                "vector-effect": "vectorEffect",
              },
            });
          })(h, {
            color: e ?? k,
            width: i ?? o ?? w,
            height: s ?? o ?? w,
            strokeWidth: l ?? v,
            absoluteStrokeWidth: u ?? y,
            nonScalingStroke: c ?? S,
            className: r(j, d),
            hasA11yProp: b,
            attributes: m,
          });
        return (0, t.createElement)(x, { ref: g, ...L }, [
          ...E.map(([e, r]) => (0, t.createElement)(e, r)),
          ...(Array.isArray(f) ? f : [f]),
        ]);
      },
    );
  e.s(
    [
      "default",
      0,
      function (e, r = [], n = []) {
        let a,
          i =
            "string" == typeof e
              ? (function (e, t, r = []) {
                  if (null == t)
                    throw Error(
                      "[lucide]: iconNode is required when icon name is used",
                    );
                  return {
                    name: e
                      ?.replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                      .toLowerCase(),
                    size: 24,
                    node: t,
                    ...(r.length > 0 ? { aliases: r } : {}),
                  };
                })(e, r, n)
              : e,
          s = (0, t.forwardRef)(({ className: e, ...r }, n) =>
            (0, t.createElement)(o, { ref: n, icon: i, className: e, ...r }),
          );
        return (
          i.name &&
            (s.displayName =
              (a = ((e) => {
                let t = "",
                  r = !1;
                for (let n of e) {
                  if ("-" === n || "_" === n || n <= " ") {
                    r = t.length > 0;
                    continue;
                  }
                  (0 === t.length
                    ? (t += n.toLowerCase())
                    : (t += r ? n.toUpperCase() : n),
                    (r = !1));
                }
                return t;
              })(i.name))
                .charAt(0)
                .toUpperCase() + a.slice(1)),
          s
        );
      },
    ],
    56420,
  );
};
