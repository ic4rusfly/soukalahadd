// chunk: 3f9j1usarnqoo.js
// turbopack module id(s): 72345, 95925
// source: https://soukmap.com/_next/static/immutable/chunks/3f9j1usarnqoo.js
(e) => {
  "use strict";
  e.s(
    [
      "layoutMapBadges",
      0,
      function (e, t, a, r = [], i = 120) {
        let n = r.map((e) => ({ ...e, halfWidth: 13, halfHeight: 15 })),
          o = new Map();
        for (let r of [...e].sort((e, t) => e.y - t.y)) {
          let e = Math.max(25, (r.labelWidth ?? 50) / 2);
          if (r.x < 0 || r.x > t || r.y < 0 || r.y > a) {
            o.set(r.id, { ...r, dx: 0, dy: 0, visible: !1 });
            continue;
          }
          let s = r,
            l = !1,
            d = (r) =>
              r.x >= e &&
              r.x <= t - e &&
              r.y >= 26 &&
              r.y <= a - 26 &&
              n.every(
                (t) =>
                  Math.abs(t.x - r.x) >= t.halfWidth + e ||
                  Math.abs(t.y - r.y) >= t.halfHeight + 26,
              );
          for (let e of [r, ...(r.candidates ?? [])])
            if (d(e)) {
              ((s = { ...r, ...e }), (l = !0));
              break;
            }
          for (let e = 0; e <= i && !l; e += 8)
            for (let t = 0; t < (e ? 16 : 1); t++) {
              let a = (t * Math.PI) / 8 - Math.PI / 2,
                i = {
                  ...r,
                  x: r.x + Math.cos(a) * e,
                  y: r.y + Math.sin(a) * e,
                };
              if (d(i)) {
                ((s = i), (l = !0));
                break;
              }
            }
          (l && n.push({ ...s, halfWidth: e, halfHeight: 26 }),
            o.set(r.id, { ...s, dx: s.x - r.x, dy: s.y - r.y, visible: l }));
        }
        return e.map((e) => o.get(e.id));
      },
      "layoutMapDots",
      0,
      function (e, t, a, r = [], i = 12, n = 16) {
        let o = r.map(({ x: e, y: t, r: a }) => ({ x: e, y: t, r: a })),
          s = new Map(),
          l = (e) =>
            e.x >= i &&
            e.x <= t - i &&
            e.y >= i &&
            e.y <= a - i &&
            o.every((t) => Math.hypot(t.x - e.x, t.y - e.y) >= t.r + i);
        for (let r of [...e].sort((e, t) => e.y - t.y)) {
          let e;
          if (r.x >= 0 && r.x <= t && r.y >= 0 && r.y <= a) {
            e = [r, ...(r.candidates ?? [])].find(l);
            for (let t = 8; t <= n && !e; t += 8)
              for (let a = 0; a < 16 && !e; a++) {
                let i = (a * Math.PI) / 8 - Math.PI / 2,
                  n = { x: r.x + Math.cos(i) * t, y: r.y + Math.sin(i) * t };
                l(n) && (e = n);
              }
          }
          (e && o.push({ ...e, r: i }),
            s.set(r.id, {
              id: r.id,
              x: e?.x ?? r.x,
              y: e?.y ?? r.y,
              dx: (e?.x ?? r.x) - r.x,
              dy: (e?.y ?? r.y) - r.y,
              visible: !!e,
            }));
        }
        return e.map((e) => s.get(e.id));
      },
      "layoutMapLabels",
      0,
      function (e, t, a, r = 37) {
        let i = [];
        return e.map((e) => {
          if (e.x < 0 || e.x > t || e.y < 0 || e.y > a)
            return { ...e, dx: 0, dy: 0, visible: !1 };
          let n = e,
            o = !1;
          for (let s = 0; s <= 3 * r && !o; s += r / 2)
            for (let l = 0; l < (s ? 12 : 1); l++) {
              let d = (l * Math.PI) / 6 - Math.PI / 2,
                u = {
                  id: e.id,
                  x: e.x + Math.cos(d) * s,
                  y: e.y + Math.sin(d) * s,
                };
              if (
                !(u.x < 20) &&
                !(u.x > t - 20) &&
                !(u.y < 20) &&
                !(u.y > a - 20) &&
                i.every((e) => Math.hypot(e.x - u.x, e.y - u.y) >= r)
              ) {
                ((n = u), (o = !0));
                break;
              }
            }
          return (
            i.push(n),
            { ...n, dx: n.x - e.x, dy: n.y - e.y, visible: !0 }
          );
        });
      },
    ],
    72345,
  );
  var t = e.i(56420);
  let a = {
    name: "rotate-ccw",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3",
        },
      ],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ],
  };
  a.node;
  let r = (0, t.default)(a);
  e.s(["RotateCcw", 0, r], 95925);
};
