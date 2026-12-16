(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  14397,
  function (t) {
    t.n(t.i(56054));
  },
  72345,
  95925,
  (t) => {
    "use strict";
    t.s(
      [
        "layoutMapBadges",
        0,
        function (t, e, a, y = [], i = 120) {
          let l = y.map((t) => ({ ...t, halfWidth: 13, halfHeight: 15 })),
            x = new Map();
          for (let y of [...t].sort((t, e) => t.y - e.y)) {
            let t = Math.max(25, (y.labelWidth ?? 50) / 2);
            if (y.x < 0 || y.x > e || y.y < 0 || y.y > a) {
              x.set(y.id, { ...y, dx: 0, dy: 0, visible: !1 });
              continue;
            }
            let h = y,
              o = !1,
              d = (y) =>
                y.x >= t &&
                y.x <= e - t &&
                y.y >= 26 &&
                y.y <= a - 26 &&
                l.every(
                  (e) =>
                    Math.abs(e.x - y.x) >= e.halfWidth + t ||
                    Math.abs(e.y - y.y) >= e.halfHeight + 26,
                );
            for (let t of [y, ...(y.candidates ?? [])])
              if (d(t)) {
                ((h = { ...y, ...t }), (o = !0));
                break;
              }
            for (let t = 0; t <= i && !o; t += 8)
              for (let e = 0; e < (t ? 16 : 1); e++) {
                let a = (e * Math.PI) / 8 - Math.PI / 2,
                  i = {
                    ...y,
                    x: y.x + Math.cos(a) * t,
                    y: y.y + Math.sin(a) * t,
                  };
                if (d(i)) {
                  ((h = i), (o = !0));
                  break;
                }
              }
            (o && l.push({ ...h, halfWidth: t, halfHeight: 26 }),
              x.set(y.id, { ...h, dx: h.x - y.x, dy: h.y - y.y, visible: o }));
          }
          return t.map((t) => x.get(t.id));
        },
        "layoutMapDots",
        0,
        function (t, e, a, y = [], i = 12, l = 16) {
          let x = y.map(({ x: t, y: e, r: a }) => ({ x: t, y: e, r: a })),
            h = new Map(),
            o = (t) =>
              t.x >= i &&
              t.x <= e - i &&
              t.y >= i &&
              t.y <= a - i &&
              x.every((e) => Math.hypot(e.x - t.x, e.y - t.y) >= e.r + i);
          for (let y of [...t].sort((t, e) => t.y - e.y)) {
            let t;
            if (y.x >= 0 && y.x <= e && y.y >= 0 && y.y <= a) {
              t = [y, ...(y.candidates ?? [])].find(o);
              for (let e = 8; e <= l && !t; e += 8)
                for (let a = 0; a < 16 && !t; a++) {
                  let i = (a * Math.PI) / 8 - Math.PI / 2,
                    l = { x: y.x + Math.cos(i) * e, y: y.y + Math.sin(i) * e };
                  o(l) && (t = l);
                }
            }
            (t && x.push({ ...t, r: i }),
              h.set(y.id, {
                id: y.id,
                x: t?.x ?? y.x,
                y: t?.y ?? y.y,
                dx: (t?.x ?? y.x) - y.x,
                dy: (t?.y ?? y.y) - y.y,
                visible: !!t,
              }));
          }
          return t.map((t) => h.get(t.id));
        },
        "layoutMapLabels",
        0,
        function (t, e, a, y = 37) {
          let i = [];
          return t.map((t) => {
            if (t.x < 0 || t.x > e || t.y < 0 || t.y > a)
              return { ...t, dx: 0, dy: 0, visible: !1 };
            let l = t,
              x = !1;
            for (let h = 0; h <= 3 * y && !x; h += y / 2)
              for (let o = 0; o < (h ? 12 : 1); o++) {
                let d = (o * Math.PI) / 6 - Math.PI / 2,
                  r = {
                    id: t.id,
                    x: t.x + Math.cos(d) * h,
                    y: t.y + Math.sin(d) * h,
                  };
                if (
                  !(r.x < 20) &&
                  !(r.x > e - 20) &&
                  !(r.y < 20) &&
                  !(r.y > a - 20) &&
                  i.every((t) => Math.hypot(t.x - r.x, t.y - r.y) >= y)
                ) {
                  ((l = r), (x = !0));
                  break;
                }
              }
            return (
              i.push(l),
              { ...l, dx: l.x - t.x, dy: l.y - t.y, visible: !0 }
            );
          });
        },
      ],
      72345,
    );
    var e = t.i(56420);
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
    let y = (0, e.default)(a);
    t.s(["RotateCcw", 0, y], 95925);
  },
]);
