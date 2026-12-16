// 3D map (three.js) app code - SoukMap
// Taken from module 56054 (chunk 432zolb5dlc-v.js), lines 23770-end.
// Lines 1-23769 of that module are the bundled three.js library.
  var sY = e.i(72345),
    sZ = e.i(11013),
    sK = e.i(10162),
    sJ = e.i(87588),
    s$ = e.i(12652),
    sQ = e.i(25005),
    s0 = e.i(9308);
  let s1 = (e) => {
    let t = 0x811c9dc5;
    for (let i = 0; i < e.length; i++)
      t = Math.imul(t ^ e.charCodeAt(i), 0x1000193);
    return t >>> 0;
  };
  function s2(e) {
    return () => {
      let t = Math.imul((e = (e + 0x6d2b79f5) | 0) ^ (e >>> 15), 1 | e);
      return (
        (((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t) ^ (t >>> 14)) >>>
          0) /
        0x100000000
      );
    };
  }
  function s3(e, t) {
    return s4(
      e.map((e) => e.map(([e, t]) => (0, sD.project)([t, e]))),
      t,
    );
  }
  function s4(e, t) {
    let i = e.map((e) => e.map(([e, t]) => new L(e, -t))),
      n = new iD(i[0]);
    i.slice(1).forEach((e) => n.holes.push(new iL(e)));
    let r = new iQ(n, { depth: t, bevelEnabled: !1, steps: 1 });
    return (r.rotateX(-Math.PI / 2), r);
  }
  function s5(e) {
    return e.groups.map((t) => {
      let i = new tS();
      for (let [n, r] of Object.entries(e.attributes)) {
        let e = r.itemSize;
        i.setAttribute(
          n,
          new to(r.array.slice(t.start * e, (t.start + t.count) * e), e),
        );
      }
      return i;
    });
  }
  function s6(e, t, i) {
    let n = [],
      r = [],
      a = 0;
    for (let s = 0; s < e.length - 1; s++) {
      let [o, l] = e[s],
        [h, c] = e[s + 1],
        u = Math.hypot(h - o, c - l);
      if (u < 0.01) continue;
      let d = (h - o) / u,
        p = (c - l) / u,
        f = (-p * t) / 2,
        m = (d * t) / 2,
        g = t / 2,
        _ = o - d * g,
        v = l - p * g,
        x = h + d * g,
        y = c + p * g,
        M = [
          [_ + f, v + m, 0, a - g],
          [_ - f, v - m, t, a - g],
          [x - f, y - m, t, a + u + g],
          [x + f, y + m, 0, a + u + g],
        ];
      for (let e of [0, 2, 1, 0, 3, 2]) {
        let [t, a, s, o] = M[e];
        (n.push(t, i, a), r.push(o, s));
      }
      a += u;
    }
    let s = new tS();
    return (
      s.setAttribute("position", new tc(n, 3)),
      s.setAttribute("uv", new tc(r, 2)),
      s.computeVertexNormals(),
      s
    );
  }
  let s8 = (e) => {
    if (!e.length) return null;
    let t = e.map((e) => (e.index ? e.toNonIndexed() : e)),
      i = sN(t);
    return (e.forEach((e) => e.dispose()), t.forEach((e) => e.dispose()), i);
  };
  function s9(e, t) {
    let i = [];
    return (
      e.forEach((n, r) => {
        let a = e[(r + 1) % e.length],
          s = t(n),
          o = t(a);
        if ((s >= 0 && i.push(n), s >= 0 != o >= 0)) {
          let e = s / (s - o);
          i.push([n[0] + (a[0] - n[0]) * e, n[1] + (a[1] - n[1]) * e]);
        }
      }),
      i
    );
  }
  let s7 = (e) =>
    Math.abs(
      e.reduce((t, i, n) => {
        let r = e[(n + 1) % e.length];
        return t + i[0] * r[1] - r[0] * i[1];
      }, 0),
    ) / 2;
  var oe = e.i(32332),
    ot = e.i(45939),
    oi = e.i(28600),
    on = e.i(56420);
  let or = {
    name: "fast-forward",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z",
          key: "b19h5q",
        },
      ],
      [
        "path",
        {
          d: "M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z",
          key: "h7h5ge",
        },
      ],
    ],
  };
  or.node;
  let oa = (0, on.default)(or),
    os = {
      name: "minus",
      size: 24,
      node: [["path", { d: "M5 12h14", key: "1ays0h" }]],
    };
  os.node;
  let oo = (0, on.default)(os),
    ol = {
      name: "pause",
      size: 24,
      node: [
        [
          "rect",
          {
            x: "14",
            y: "3",
            width: "5",
            height: "18",
            rx: "1",
            key: "kaeet6",
          },
        ],
        [
          "rect",
          {
            x: "5",
            y: "3",
            width: "5",
            height: "18",
            rx: "1",
            key: "1wsw3u",
          },
        ],
      ],
    };
  ol.node;
  let oh = (0, on.default)(ol),
    oc = {
      name: "play",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
            key: "10ikf1",
          },
        ],
      ],
    };
  oc.node;
  let ou = (0, on.default)(oc),
    od = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }],
      ],
    };
  od.node;
  let op = (0, on.default)(od),
    of = {
      name: "rewind",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z",
            key: "2a1g8i",
          },
        ],
        [
          "path",
          {
            d: "M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z",
            key: "rg3s36",
          },
        ],
      ],
    };
  of.node;
  let om = (0, on.default)(of);
  var og = e.i(95925),
    o_ = e.i(63676);
  let ov = new Set(oe.zones.map((e) => e.id)),
    ox = new eU("#d8cdb9"),
    oy = new eU("#b5ada0"),
    oM = new eU("#ffffff");
  e.s(
    [
      "default",
      0,
      function ({
        context: e,
        places: t,
        selected: i,
        savedGate: n,
        onSelect: r,
        lang: a,
        categorySlug: h = "",
        route: c = null,
        walk: u = 0,
        onWalked: d,
        evidence: p = [],
      }) {
        let f = (0, o.useRef)(null),
          m = (0, o.useRef)(null),
          g = (0, o.useRef)(null),
          _ = (0, o.useRef)(null),
          v = (0, o.useRef)(r),
          [x, y] = (0, o.useState)(!1),
          [M, S] = (0, o.useState)(!1),
          [E, T] = (0, o.useState)("playing"),
          C = (0, o.useRef)(0);
        (0, o.useEffect)(() => {
          v.current = r;
        }, [r]);
        let P = (0, o.useRef)(p);
        (0, o.useEffect)(() => {
          P.current = p;
        }, [p]);
        let D = (0, o.useMemo)(() => (0, ot.services)(e), [e]),
          I = (0, o.useMemo)(() => {
            let e = sL.categories.find((e) => e.slug === h),
              n = (0, sZ.getCategoryCoverage)(h);
            return t.flatMap((t) => {
              let r = n.find((e) => e.slug === t.id)?.strengths;
              if (!e && !c && i !== t.id) {
                let e = t.rings.reduce(
                  (e, t) => (t.length > e.length ? t : e),
                  t.rings[0],
                );
                return [
                  {
                    id: `${t.id}-chip`,
                    place: t,
                    candidates: (0, sJ.zoneLabelCandidates)(e),
                    label: (0, s0.zoneIcon)(t.id),
                    color: (0, s0.sectorColor)(t.id),
                    name: t.name[a],
                    chip: [],
                    short: (0, s0.zoneShortName)(t.id, a),
                  },
                ];
              }
              if (!(e && r) && i !== t.id) return [];
              let s =
                e && r
                  ? r.map((e) => s$.strengthLabels[e][a]).join(" / ")
                  : t.name[a];
              return [
                t.rings.reduce(
                  (e, t) => (t.length > e.length ? t : e),
                  t.rings[0],
                ),
              ].map((i, n) => ({
                id: `${t.id}-${n}`,
                place: t,
                candidates: (0, sJ.zoneLabelCandidates)(i),
                label: s,
                color: r ? sK.coverageColors[r[0]] : "#2563EB",
                name: e && r ? `${e.name[a]} \xb7 ${t.name[a]} \xb7 ${s}` : s,
                emoji: e && r ? e.emoji || "◈" : void 0,
                letter: oe.zones.find((e) => e.id === t.id)?.letter ?? void 0,
              }));
            });
          }, [t, i, h, a, c]);
        return ((0, o.useEffect)(() => {
          let t, i, n, r, a, s, o, h, c, u, d, p, x, M;
          if (!f.current || !e) return;
          let E = f.current;
          try {
            t = new sh({ antialias: !0, alpha: !1 });
          } catch {
            queueMicrotask(() => y(!0));
            return;
          }
          (t.setPixelRatio(Math.min(window.devicePixelRatio, 2)),
            t.setClearColor("#f4ead9"),
            (t.outputColorSpace = l),
            (t.toneMapping = 4),
            (t.toneMappingExposure = 1.05),
            (t.shadowMap.enabled = !0),
            (t.shadowMap.type = 1),
            (t.shadowMap.autoUpdate = !1),
            (t.shadowMap.needsUpdate = !0),
            E.prepend(t.domElement),
            t.domElement.setAttribute(
              "aria-label",
              "Interactive 3D overview of Souk El Had",
            ));
          let D = new eB();
          D.fog = new eF("#f4ead9", 900, 3e3);
          let I = new nC(37, 1, 0.5, 7e3),
            U = new sv(I, t.domElement);
          ((U.enableDamping = !1),
            (U.maxPolarAngle = Math.PI / 2.12),
            (U.minDistance = 35),
            (U.maxDistance = 1400),
            (U.screenSpacePanning = !1),
            D.add(
              ((i = new i7({
                side: 1,
                depthWrite: !1,
                fog: !1,
                uniforms: {
                  top: { value: new eU("#5f9fd8") },
                  horizon: { value: new eU("#f4ead9") },
                },
                vertexShader:
                  "varying vec3 vPosition; void main() { vPosition = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
                fragmentShader:
                  "uniform vec3 top; uniform vec3 horizon; varying vec3 vPosition; void main() { float h = clamp(vPosition.y * 1.6, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, .7)), 1.0); }",
              })),
              ((n = new tX(new i3(3200, 32, 16), i)).name = "sky"),
              n),
            ),
            D.add(new n_("#fff8ec", "#b9a88a", 1.55)));
          let O = new nD("#fff1d6", 2.5);
          (O.position.set(-220, 420, 160),
            (O.castShadow = !0),
            O.shadow.mapSize.set(2048, 2048),
            Object.assign(O.shadow.camera, {
              left: -340,
              right: 340,
              top: 340,
              bottom: -340,
              near: 1,
              far: 1e3,
            }),
            (O.shadow.normalBias = 0.35),
            (O.shadow.bias = -2e-4),
            (O.shadow.radius = 3),
            D.add(O));
          let F = new tX(new i1(6e3, 6e3), new ni({ color: "#ece2cf" }));
          ((F.rotation.x = -Math.PI / 2),
            (F.position.y = -0.3),
            (F.receiveShadow = !0),
            D.add(F));
          let B = (0, s0.marketBoundary)(e),
            z = [],
            k =
              ((r = (e, t, i) => {
                let n = document.createElement("canvas");
                ((n.width = e), (n.height = t), i(n.getContext("2d")));
                let r = new ir(n);
                return (
                  (r.wrapS = r.wrapT = 1e3),
                  (r.colorSpace = l),
                  (r.anisotropy = 4),
                  r
                );
              }),
              (a = s2(7)),
              (s = [
                "#f4f1ea",
                "#e9c341",
                "#2f6b3a",
                "#b8322a",
                "#245a9c",
                "#f7f7f7",
                "#1f7a78",
                "#e2a33b",
              ]),
              (o = [
                ["#b8322a", "#e2a33b", "#2f6b9a"],
                ["#3f7d4a", "#e6d3a3", "#8e5a2b"],
                ["#c45c86", "#f1ede3", "#7a3b8f"],
                ["#2a2a2a", "#9aa3ad", "#d9692b"],
                ["#e2a33b", "#b98b52", "#6b3a1f"],
                ["#2f6b9a", "#f1ede3", "#c9a04a"],
              ]),
              (h = r(1024, 256, (e) => {
                ((e.fillStyle = "#efe6d4"), e.fillRect(0, 0, 1024, 256));
                for (let t = 0; t < 4; t++) {
                  let i = 256 * t + 12,
                    n = o[Math.floor(a() * o.length)],
                    r = Math.floor(3 * a());
                  ((e.fillStyle = s[Math.floor(a() * s.length)]),
                    e.fillRect(i, 10, 232, 38),
                    (e.fillStyle = "#00000055"));
                  for (let t = 0; t < 3; t++)
                    e.fillRect(i + 30 + 60 * t, 24, 40 + 20 * a(), 8);
                  ((e.fillStyle = "#b9bcc0"),
                    e.fillRect(i, 48, 232, 12),
                    (e.fillStyle = "#4a3a2e"),
                    e.fillRect(i, 60, 232, 168));
                  for (let t = 0; t < 3; t++) {
                    let a = 70 + 52 * t;
                    ((e.fillStyle = "#6b5646"),
                      e.fillRect(i + 6, a + 44, 220, 5));
                    for (let s = 0; s < (0 === r ? 11 : 16); s++)
                      ((e.fillStyle = n[(s + t) % n.length]),
                        0 === r
                          ? e.fillRect(i + 10 + 20 * s, a + 2, 15, 42)
                          : 1 === r
                            ? e.fillRect(i + 10 + 13.5 * s, a + 26, 11, 18)
                            : (e.beginPath(),
                              e.arc(
                                i + 16 + 13.5 * s,
                                a + 32,
                                6.5,
                                0,
                                2 * Math.PI,
                              ),
                              e.fill()));
                  }
                  ((e.fillStyle = "#d8ccb6"), e.fillRect(i, 228, 232, 28));
                }
                e.fillStyle = "#f5efe3";
                for (let t = 0; t <= 4; t++)
                  e.fillRect(256 * t - 12, 0, 24, 256);
              })).repeat.set(1 / 16, -0.3125),
              h.offset.set(0, 0.3125),
              (c = r(128, 128, (e) => {
                ((e.fillStyle = "#a8765e"), e.fillRect(0, 0, 128, 128));
                for (let t = 0; t < 4; t++)
                  for (let i = 0; i < 4; i++)
                    ((e.fillStyle = `hsl(17 ${28 + 10 * a()}% ${50 + 7 * a()}%)`),
                      e.fillRect(32 * i + 1.5, 32 * t + 1.5, 29, 29));
              })).repeat.set(1 / 2.4, 1 / 2.4),
              (u = r(128, 128, (e) => {
                (e.clearRect(0, 0, 128, 128), (e.fillStyle = "#7a4128"));
                for (let t = 0; t < 4; t++)
                  (e.fillRect(32 * t, 0, 6, 128),
                    e.fillRect(0, 32 * t, 128, 6));
                e.fillStyle = "#9a5a36";
                for (let t = 0; t < 4; t++) e.fillRect(32 * t + 16, 0, 3, 128);
              })).repeat.set(0.4, 0.4),
              (d = r(128, 128, (e) => {
                ((e.fillStyle = "#3f4a48"),
                  e.fillRect(0, 0, 128, 128),
                  (e.strokeStyle = "#98a8a4"),
                  (e.lineWidth = 2.6));
                for (let t = -1; t < 9; t++) {
                  e.beginPath();
                  for (let i = 0; i <= 8; i++)
                    e.lineTo(16 * i, 16 * t + (i % 2 ? 8 : 0));
                  e.stroke();
                }
                ((e.strokeStyle = "#5c5f61"), (e.lineWidth = 1.2));
                for (let t = 0; t <= 8; t++)
                  (e.beginPath(),
                    e.moveTo(16 * t, 0),
                    e.lineTo(16 * t, 128),
                    e.stroke());
              })).repeat.set(1 / 1.3, 1 / 1.3),
              (p = r(128, 128, (e) => {
                ((e.fillStyle = "#e6d8bc"),
                  e.fillRect(0, 0, 128, 128),
                  (e.strokeStyle = "#c4ab80"),
                  (e.lineWidth = 3));
                for (let t = -128; t <= 128; t += 32)
                  (e.beginPath(),
                    e.moveTo(t, 0),
                    e.lineTo(t + 128, 128),
                    e.moveTo(t + 128, 0),
                    e.lineTo(t, 128),
                    e.stroke());
                e.fillStyle = "#d3bd94";
                for (let t = 0; t <= 128; t += 32)
                  for (let i = 0; i <= 128; i += 32)
                    e.fillRect(i - 3, t - 3, 6, 6);
              })).repeat.set(1 / 1.1, 1 / 1.1),
              (x = r(256, 256, (e) => {
                ((e.fillStyle = "#c4ad7f"), e.fillRect(0, 0, 256, 256));
                for (let t = 0; t < 256; t += 32) {
                  let i = (t / 32) % 2 ? -30 : 0;
                  for (; i < 256;) {
                    let n = 48 + 48 * a();
                    ((e.fillStyle = `hsl(40 ${38 + 12 * a()}% ${66 + 10 * a()}%)`),
                      e.fillRect(i + 1.5, t + 1.5, n - 3, 29),
                      (i += n));
                  }
                }
              })),
              (M = r(256, 512, (e) => {
                let t = 42.666666666666664;
                ((e.fillStyle = "#f1ebe0"),
                  e.fillRect(0, 0, 256, 512),
                  (e.fillStyle = "#e0d3bd"),
                  e.fillRect(0, 512 - 0.7 * t, 256, 0.7 * t));
                let i = 1.8 * t,
                  n = 512 - 6.4 * t,
                  r = i / 0.92,
                  a = n - Math.sqrt(r * r - i * i),
                  s = Math.atan2(n - a, -i),
                  o = Math.atan2(n - a, i) + 2 * Math.PI,
                  l = () => {
                    (e.beginPath(),
                      e.moveTo(128 - i, 512 - 0.7 * t),
                      e.lineTo(128 - i, n),
                      e.arc(128, a, r, s, o),
                      e.lineTo(128 + i, 512 - 0.7 * t),
                      e.closePath());
                  };
                ((e.lineJoin = "round"),
                  (e.strokeStyle = "#d6c09a"),
                  (e.lineWidth = 22),
                  l(),
                  e.stroke(),
                  (e.fillStyle = "#4d4b47"),
                  l(),
                  e.fill(),
                  e.save(),
                  l(),
                  e.clip(),
                  (e.strokeStyle = "#6c6962"),
                  (e.lineWidth = 2));
                for (let t = -512; t < 512; t += 14)
                  (e.beginPath(),
                    e.moveTo(t, 0),
                    e.lineTo(t + 512, 512),
                    e.moveTo(t + 512, 0),
                    e.lineTo(t, 512),
                    e.stroke());
                (e.restore(), (e.fillStyle = "#d6c09a"));
                for (let t = 0; t <= 18; t++) {
                  let i = s + (t / 18) * (o - s);
                  (e.beginPath(),
                    e.arc(
                      128 + Math.cos(i) * (r - 2),
                      a + Math.sin(i) * (r - 2),
                      5,
                      0,
                      2 * Math.PI,
                    ),
                    e.fill());
                }
              })).repeat.set(1 / 6, -0.08333333333333333),
              M.offset.set(0, 0.08333333333333333),
              {
                shopfront: h,
                tiles: c,
                canopy: u,
                zellige: d,
                lattice: p,
                stone: x,
                arcade: M,
                dispose: () =>
                  [h, c, u, d, p, x, M].forEach((e) => e.dispose()),
              });
          if (
            (D.add(
              (function (e) {
                let t = new eR(),
                  i = (0, s0.marketBoundary)(e),
                  n = (0, s0.floorPlan)(e),
                  r = new Set([
                    ...n.blocks.map((e) => e.id),
                    ...n.aisles.map((e) => e.id),
                  ]),
                  a = [
                    "#f6f1e7",
                    "#efe6d6",
                    "#f3ead9",
                    "#e9dcc3",
                    "#f8f5ef",
                  ].map((e) => new eU(e)),
                  s = new eU("#d8cfbf"),
                  o = [],
                  l = [],
                  h = [],
                  c = {
                    primary: 11,
                    secondary: 10,
                    tertiary: 9,
                    residential: 6.5,
                    unclassified: 6,
                    busway: 7,
                    service: 4.2,
                    living_street: 5,
                  };
                for (let t of e.features) {
                  if (r.has(String(t.id)) || "way/362660313" === t.id) continue;
                  let e = t.properties;
                  if ("Polygon" === t.geometry.type && e.building) {
                    let [e, n] = t.geometry.coordinates[0][0];
                    if ((0, sD.pointInRing)([n, e], i)) continue;
                    let r = s1(String(t.id));
                    o.push(
                      (function (e, t, i) {
                        let n = e.attributes.normal,
                          r = new Float32Array(3 * n.count);
                        for (let e = 0; e < n.count; e++)
                          (n.getY(e) > 0.5 ? i : t).toArray(r, 3 * e);
                        return (e.setAttribute("color", new to(r, 3)), e);
                      })(
                        s3(t.geometry.coordinates, 5.5 + (r % 5) * 1.9),
                        a[r % a.length],
                        s,
                      ),
                    );
                  }
                  if ("LineString" === t.geometry.type && e.highway) {
                    let i = t.geometry.coordinates.map(([e, t]) =>
                      (0, sD.project)([t, e]),
                    );
                    c[e.highway]
                      ? l.push(s6(i, c[e.highway], 0.04))
                      : ["footway", "path", "pedestrian", "steps"].includes(
                          e.highway,
                        ) && h.push(s6(i, 2.4, 0.06));
                  }
                }
                let u = (e, i, n) => {
                  if (!e) return;
                  let r = new tX(e, i);
                  ((r.castShadow = n), (r.receiveShadow = !0), t.add(r));
                };
                return (
                  u(s8(o), new nt({ vertexColors: !0, roughness: 0.92 }), !0),
                  u(s8(l), new nt({ color: "#a19b90", roughness: 1 }), !1),
                  u(s8(h), new nt({ color: "#ddd3c1", roughness: 1 }), !1),
                  t
                );
              })(e),
            ),
            B.length)
          ) {
            let i = new tX(
              s3([B], 0.5),
              new nt({ color: "#e7d2ae", roughness: 0.95 }),
            );
            ((i.receiveShadow = !0), D.add(i));
            let n = new tX(
              s3([oi.westYard.map(([e, t]) => [t, e])], 0.3),
              new nt({ color: "#e3d1b2", roughness: 0.95 }),
            );
            ((n.receiveShadow = !0), (n.name = "west-yard"), D.add(n));
            let r = (0, s0.floorPlan)(e)
                .blocks.filter((e) => "stalls" === e.kind)
                .map((e) => e.ring.map((e) => (0, sD.project)(e))),
              a = (function (e, t = {}, i = [], n = []) {
                let r = e.map(([e, t]) => (0, sD.project)([t, e])),
                  a = new eR();
                if (
                  ((a.name =
                    "Souk exterior · gate forms from a 2023 gate walk"),
                  r.length < 4)
                )
                  return a;
                let s = Object.fromEntries(sq.map((e) => [e.name, []])),
                  o = (e, t, i, n) => (e.rotateY(n), e.translate(t, 0, i), e),
                  l = (e, t, i, n, r, a, o, l) => {
                    let h = new il(t, i, n);
                    (h.rotateY(l), h.translate(r, a, o), s[e].push(h));
                  },
                  {
                    total: h,
                    pointAt: c,
                    wrap: u,
                    gap: d,
                    frames: p,
                  } = (function (e, t = []) {
                    let i = e.slice();
                    i.length > 1 &&
                      (i[0][0] !== i[i.length - 1][0] ||
                        i[0][1] !== i[i.length - 1][1]) &&
                      i.push(i[0]);
                    let n = [0];
                    for (let e = 1; e < i.length; e++)
                      n.push(
                        n[e - 1] +
                          Math.hypot(
                            i[e][0] - i[e - 1][0],
                            i[e][1] - i[e - 1][1],
                          ),
                      );
                    let r = n[n.length - 1],
                      a = (e) => ((e % r) + r) % r,
                      s = (e) => {
                        let t = a(e),
                          r = 1;
                        for (; r < n.length - 1 && n[r] < t;) r++;
                        let s = i[r - 1],
                          o = i[r],
                          l = (t - n[r - 1]) / Math.max(1e-9, n[r] - n[r - 1]);
                        return [
                          s[0] + (o[0] - s[0]) * l,
                          s[1] + (o[1] - s[1]) * l,
                        ];
                      },
                      o = (e, t) => {
                        let i = Math.abs(a(e) - a(t));
                        return Math.min(i, r - i);
                      },
                      l = sL.gates.map((e) => {
                        let t = (function (e, t) {
                          let i = {
                            point: t[0],
                            distance: 1 / 0,
                            edge: 0,
                            along: 0,
                          };
                          for (let n = 0; n < t.length - 1; n++) {
                            let r = t[n],
                              a = t[n + 1],
                              s = a[0] - r[0],
                              o = a[1] - r[1],
                              l = Math.hypot(s, o);
                            if (!l) continue;
                            let h = w(
                                ((e[0] - r[0]) * s + (e[1] - r[1]) * o) / l,
                                0,
                                l,
                              ),
                              c = [r[0] + (s * h) / l, r[1] + (o * h) / l],
                              u = Math.hypot(c[0] - e[0], c[1] - e[1]);
                            u < i.distance &&
                              (i = {
                                point: c,
                                distance: u,
                                edge: n,
                                along: h,
                              });
                          }
                          return i;
                        })((0, sD.project)(e.coordinates), i);
                        return {
                          gate: e.slug,
                          form: sk(e.slug),
                          s: n[t.edge] + t.along,
                          distance: t.distance,
                          ...(function (e) {
                            if ("grand" === e.kind)
                              return { half: sO / 2, depth: sU.towerDepth };
                            if ("arch" === e.kind) {
                              let t = e.small ? sB : sF;
                              return { half: t.width / 2, depth: t.depth };
                            }
                            return { half: 2.25, depth: sU.wallDepth + 0.2 };
                          })(sk(e.slug)),
                        };
                      }),
                      h = [];
                    for (let e of l)
                      e.distance < 35 &&
                        !h.some((t) => o(t.s, e.s) < t.half + e.half + 2) &&
                        h.push(e);
                    let c = h.map((e) => {
                      var n;
                      let r = e.half + 4,
                        a = s(e.s),
                        o = 0,
                        l = 0,
                        h = [];
                      for (let t = -r - 8 - 6; t < r + 8 + 6; t += 1) {
                        let i = s(e.s + t),
                          n = s(e.s + t + 1),
                          a = Math.atan2(n[1] - i[1], n[0] - i[0]);
                        (Math.abs(t) < r + 6 &&
                          ((o += Math.cos(2 * a)), (l += Math.sin(2 * a))),
                          h.push({ u: i, angle: a }));
                      }
                      let c = Math.atan2(l, o) / 2,
                        u = [Math.cos(c), Math.sin(c)],
                        d = s(e.s + r);
                      (d[0] - a[0]) * u[0] + (d[1] - a[1]) * u[1] < 0 &&
                        (u = [-u[0], -u[1]]);
                      let p = [-u[1], u[0]];
                      sj([a[0] + 6 * p[0], a[1] + 6 * p[1]], i) &&
                        (p = [u[1], -u[0]]);
                      let f = h.filter(({ angle: e }) => {
                          let t = Math.abs(
                            (((e - c) % Math.PI) + Math.PI) % Math.PI,
                          );
                          return 0.44 > Math.min(t, Math.PI - t);
                        }),
                        m = f.length
                          ? Math.max(
                              ...f.map(
                                ({ u: e }) =>
                                  (e[0] - a[0]) * p[0] + (e[1] - a[1]) * p[1],
                              ),
                            )
                          : 0,
                        g = [a[0] + p[0] * m, a[1] + p[1] * m],
                        _ =
                          "grand" === (n = e.form).kind
                            ? sU.archWidth / 2
                            : "arch" === n.kind
                              ? (n.small ? sB : sF).archWidth / 2
                              : 1.8,
                        v = t.filter((e) =>
                          e.some(
                            ([e, t]) => 40 > Math.hypot(e - g[0], t - g[1]),
                          ),
                        ),
                        x = 0,
                        y = 1 / 0;
                      for (let e = -8; e <= 8 && v.length; e += 0.5) {
                        let t = 0.05 * Math.abs(e);
                        for (let i = -_ - 0.3; i <= _ + 0.3; i += 0.5)
                          for (let n = -7; n <= 0.5; n += 0.5) {
                            let r = [
                              g[0] + u[0] * (e + i) + p[0] * n,
                              g[1] + u[1] * (e + i) + p[1] * n,
                            ];
                            v.some((e) => sj(r, e)) && t++;
                          }
                        t < y && ((y = t), (x = e));
                      }
                      let M = e.s + x,
                        S = [g[0] + u[0] * x, g[1] + u[1] * x],
                        b = [S[0] - u[0] * r, S[1] - u[1] * r],
                        E = [S[0] + u[0] * r, S[1] + u[1] * r];
                      return {
                        ...e,
                        s: M,
                        open: _,
                        reach: r,
                        a: b,
                        b: E,
                        ends: [s(M - r), s(M + r)],
                        dir: u,
                        along: r,
                        center: S,
                        outward: p,
                        angle: -Math.atan2(u[1], u[0]),
                      };
                    });
                    return {
                      ring: i,
                      total: r,
                      pointAt: s,
                      wrap: a,
                      gap: o,
                      frames: c,
                    };
                  })(r, i),
                  f = p.find((e) => "bab-tafraout" === e.gate),
                  m = p.find((e) => "bab-zagora" === e.gate),
                  g = f && m ? (u(m.s - f.s) < h / 2 ? 1 : -1) : 1,
                  _ = f
                    ? g > 0
                      ? [f.s + f.half, f.s + f.half + 42]
                      : [f.s - f.half - 42, f.s - f.half]
                    : null,
                  v = 0,
                  x = -1;
                for (let e = 0; e < h; e += 1) {
                  let t = Math.min(...p.map((t) => d(e, t.s) - t.reach));
                  t > x && ((x = t), (v = e));
                }
                let y = p
                    .map((e) => ({
                      f: e,
                      from: u(e.s - e.reach - v),
                      to: u(e.s + e.reach - v),
                    }))
                    .sort((e, t) => e.from - t.from),
                  M = [],
                  S = r.map((e, t) => t).slice(0, -1),
                  b = [0];
                for (let e = 1; e < r.length; e++)
                  b.push(
                    b[e - 1] +
                      Math.hypot(r[e][0] - r[e - 1][0], r[e][1] - r[e - 1][1]),
                  );
                let E = S.map((e) => u(b[e] - v)).sort((e, t) => e - t),
                  T = 0,
                  A = (e) => {
                    for (let t of [
                      ...E.filter((t) => t > T + 1e-6 && t < e - 1e-6),
                      e,
                    ])
                      t <= T ||
                        (t - T > 0.05 &&
                          M.push({
                            a: c(T + v),
                            b: c(t + v),
                            s0: T + v,
                            s1: t + v,
                          }),
                        (T = t));
                  };
                for (let { f: e, from: t, to: i } of y)
                  (A(t),
                    M.push({
                      a: e.ends[0],
                      b: e.a,
                      s0: e.s - e.reach,
                      s1: e.s - e.reach,
                    }),
                    M.push({
                      a: e.a,
                      b: e.b,
                      s0: e.s - e.reach,
                      s1: e.s + e.reach,
                      opening: [e.along - e.half, e.along + e.half],
                    }),
                    M.push({
                      a: e.b,
                      b: e.ends[1],
                      s0: e.s + e.reach,
                      s1: e.s + e.reach,
                    }),
                    (T = Math.max(T, i)));
                A(h);
                let R = 0,
                  C = 0,
                  P = [],
                  D = (e, t, i, n, r) => {
                    let a = i - t,
                      o = Math.max(1, Math.floor(a / 2.6));
                    for (let i = 0; i < o; i++) {
                      let h = e(t + ((i + 0.5) * a) / o);
                      l(
                        "walls",
                        1.05,
                        0.95,
                        sU.wallDepth + 0.1,
                        h[0],
                        r + 0.48,
                        h[1],
                        n,
                      );
                      let c = new ic(0.94, 0.38, 4);
                      (c.rotateY(Math.PI / 4 + n),
                        c.translate(h[0], r + 1.14, h[1]),
                        s.trim.push(c),
                        R++);
                    }
                  };
                for (let e of M) {
                  let t = e.b[0] - e.a[0],
                    i = e.b[1] - e.a[1],
                    n = Math.hypot(t, i);
                  if (n < 0.1) continue;
                  let r = -Math.atan2(i, t),
                    a = (r) => [e.a[0] + (t * r) / n, e.a[1] + (i * r) / n],
                    o = [];
                  e.opening &&
                    o.push([
                      Math.max(0, e.opening[0]),
                      Math.min(n, e.opening[1]),
                    ]);
                  let c = null;
                  if (_) {
                    let t = u(e.s1 - e.s0) || 1,
                      i = u(_[0] - e.s0);
                    i > h / 2 && (i -= h);
                    let r = Math.max(0, i),
                      a = Math.min(t, i + 42);
                    a - r > 0.2 &&
                      ((c = [(r / t) * n, (a / t) * n]), o.push(c));
                  }
                  o.sort((e, t) => e[0] - t[0]);
                  let d = [],
                    p = 0;
                  for (let [e, t] of o)
                    (e > p + 0.05 && d.push([p, e]), (p = Math.max(p, t)));
                  for (let [e, t] of (p < n - 0.05 && d.push([p, n]), d)) {
                    let i = a((e + t) / 2),
                      n = t - e;
                    (l(
                      "walls",
                      n,
                      sU.wallHeight,
                      sU.wallDepth,
                      i[0],
                      sU.wallHeight / 2,
                      i[1],
                      r,
                    ),
                      l(
                        "wall-base",
                        n,
                        0.85,
                        sU.wallDepth + 0.12,
                        i[0],
                        0.425,
                        i[1],
                        r,
                      ),
                      l(
                        "trim",
                        n,
                        0.2,
                        sU.wallDepth + 0.22,
                        i[0],
                        sU.wallHeight,
                        i[1],
                        r,
                      ));
                    let [s, o] = a(e),
                      [h, c] = a(t);
                    (P.push([s, o, h, c]), C++, D(a, e, t, r, sU.wallHeight));
                    for (let i = e + 10; i < t - 4; i += 18) {
                      let e = a(i);
                      l(
                        "walls",
                        1.05,
                        sU.wallHeight - 0.15,
                        sU.wallDepth + 0.65,
                        e[0],
                        (sU.wallHeight - 0.15) / 2,
                        e[1],
                        r,
                      );
                    }
                  }
                  if (c && f) {
                    let [e, t] = f.outward,
                      [i, n] = [a(c[0]), a(c[1])],
                      [r, o] = (function (e) {
                        return e.groups.map((t) => {
                          let i = new tS();
                          for (let [n, r] of Object.entries(e.attributes)) {
                            let e = r.itemSize;
                            i.setAttribute(
                              n,
                              new to(
                                r.array.slice(
                                  t.start * e,
                                  (t.start + t.count) * e,
                                ),
                                e,
                              ),
                            );
                          }
                          return i;
                        });
                      })(
                        (function (e) {
                          let t = new iQ(
                            new iD(e.map(([e, t]) => new L(e, -t))),
                            { depth: 12, bevelEnabled: !1 },
                          );
                          return (t.rotateX(-Math.PI / 2), t);
                        })([
                          [i[0] + 0.7 * e, i[1] + 0.7 * t],
                          [n[0] + 0.7 * e, n[1] + 0.7 * t],
                          [n[0] - 2.3 * e, n[1] - 2.3 * t],
                          [i[0] - 2.3 * e, i[1] - 2.3 * t],
                        ]),
                      );
                    (s.minaret.push(r), s.facade.push(o));
                  }
                }
                let I = (e, t, i, n, r) => {
                    let a = new N(e, t, i).applyAxisAngle(new N(0, 1, 0), n);
                    return [r[0] + a.x, a.y, r[1] + a.z];
                  },
                  U = (e, t, i, n, r, a, s) => {
                    for (let o of [-1, 1]) {
                      let [h, c, u] = I(
                        n + o * (t / 2 - 0.06),
                        i / 2,
                        (r * t) / 4,
                        a,
                        s,
                      );
                      l(e, 0.08, i, t / 2, h, c, u, a);
                    }
                  };
                for (let e of p) {
                  let t = e.form,
                    { angle: i } = e,
                    n = e.center,
                    [r, a] = n,
                    h =
                      Math.sign(
                        -e.dir[1] * e.outward[0] + e.dir[0] * e.outward[1],
                      ) || 1;
                  if ("grand" === t.kind) {
                    s.plaster.push(
                      o(
                        (function () {
                          let {
                            towerWidth: e,
                            towerHeight: t,
                            towerDepth: i,
                            archWidth: n,
                            archSpring: r,
                          } = sU;
                          return sG(e, t, i, [n, r]);
                        })(),
                        r,
                        a,
                        i,
                      ),
                    );
                    let [e, t, c] = I(0, sU.towerHeight + 0.15, 0, i, n);
                    for (let u of (l(
                      "trim",
                      sU.towerWidth + 0.4,
                      0.3,
                      sU.towerDepth + 0.4,
                      e,
                      t,
                      c,
                      i,
                    ),
                    U("wood", sU.archWidth, sU.archSpring, 0, -h, i, n),
                    [-1, 1])) {
                      let e = [];
                      (s.trim.push(
                        o(
                          sW(
                            sU.archWidth,
                            sU.archSpring,
                            sU.frameBand,
                            u,
                            sU.towerDepth,
                            e,
                          ),
                          r,
                          a,
                          i,
                        ),
                      ),
                        e.forEach((e) => s.trim.push(o(e, r, a, i))),
                        s.zellige.push(
                          o(
                            sX(
                              sU.archWidth,
                              sU.archSpring,
                              sU.frameBand,
                              4.8,
                              sU.towerHeight - 0.8,
                              u,
                              sU.towerDepth,
                            ),
                            r,
                            a,
                            i,
                          ),
                        ));
                      let t =
                        (sU.towerWidth - sU.archWidth - 2 * sU.frameBand) / 2;
                      for (let e of [-1, 1]) {
                        let [r, a, s] = I(
                          e * (sU.towerWidth / 2 - t / 2),
                          sU.archSpring / 2,
                          u * (sU.towerDepth / 2 + 0.05),
                          i,
                          n,
                        );
                        l("stone", t, sU.archSpring, 0.12, r, a, s, i);
                      }
                      if (u === h) {
                        let [e, t, r] = I(
                          sU.archWidth / 2 + 1.5,
                          3.1,
                          u * (sU.towerDepth / 2 + 0.13),
                          i,
                          n,
                        );
                        l("plaque", 0.95, 0.6, 0.06, e, t, r, i);
                      }
                    }
                    for (let e of [-1, 1]) {
                      let t = e * (sU.towerWidth / 2 + sU.wingWidth / 2);
                      s.plaster.push(
                        o(
                          sG(sU.wingWidth, sU.wingHeight, sU.wingDepth, [
                            sU.doorWidth,
                            sU.doorSpring,
                          ]).translate(t, 0, 0),
                          r,
                          a,
                          i,
                        ),
                      );
                      let [h, c, u] = I(t, sU.wingHeight + 0.12, 0, i, n);
                      l(
                        "trim",
                        sU.wingWidth + 0.3,
                        0.24,
                        sU.wingDepth + 0.3,
                        h,
                        c,
                        u,
                        i,
                      );
                      let d = new i2(
                        new iD(
                          [
                            [-sU.doorWidth / 2, 0],
                            ...sV(sU.doorWidth, sU.doorSpring),
                            [sU.doorWidth / 2, 0],
                          ].map(([e, t]) => new L(e, t)),
                        ),
                      );
                      for (let e of (s.wood.push(
                        o(d.translate(t, 0, 0), r, a, i),
                      ),
                      [-1, 1])) {
                        let h = [];
                        (s.trim.push(
                          o(
                            sW(
                              sU.doorWidth,
                              sU.doorSpring,
                              0.6,
                              e,
                              sU.wingDepth,
                              h,
                            ).translate(t, 0, 0),
                            r,
                            a,
                            i,
                          ),
                        ),
                          h.forEach((e) =>
                            s.trim.push(o(e.translate(t, 0, 0), r, a, i)),
                          ));
                        let c = (sU.wingWidth - sU.doorWidth - 1.2) / 2;
                        for (let r of [-1, 1]) {
                          let [a, s, o] = I(
                            t + r * (sU.wingWidth / 2 - c / 2),
                            1.7,
                            e * (sU.wingDepth / 2 + 0.05),
                            i,
                            n,
                          );
                          l("stone", c, 3.4, 0.12, a, s, o, i);
                        }
                      }
                    }
                  } else if ("arch" === t.kind) {
                    let e = t.small ? sB : sF;
                    s.plaster.push(
                      o(
                        sG(e.width, e.height, e.depth, [
                          e.archWidth,
                          e.archSpring,
                        ]),
                        r,
                        a,
                        i,
                      ),
                    );
                    let [c, u, d] = I(0, e.height + 0.12, 0, i, n);
                    for (let p of (l(
                      "trim",
                      e.width + 0.3,
                      0.24,
                      e.depth + 0.3,
                      c,
                      u,
                      d,
                      i,
                    ),
                    D(
                      (e) => {
                        let [t, , r] = I(e, 0, 0, i, n);
                        return [t, r];
                      },
                      -e.width / 2 + 0.3,
                      e.width / 2 - 0.3,
                      i,
                      e.height + 0.12,
                    ),
                    U(t.doors, e.archWidth, e.archSpring, 0, -h, i, n),
                    [-1, 1])) {
                      let c = [];
                      (s.trim.push(
                        o(
                          sW(e.archWidth, e.archSpring, e.band, p, e.depth, c),
                          r,
                          a,
                          i,
                        ),
                      ),
                        c.forEach((e) => s.trim.push(o(e, r, a, i))),
                        t.panel &&
                          s["dark" === t.panel ? "zellige" : "lattice"].push(
                            o(
                              sX(
                                e.archWidth,
                                e.archSpring,
                                e.band,
                                e.archWidth / 2 + e.band + 0.8,
                                e.height - 1.4,
                                p,
                                e.depth,
                              ),
                              r,
                              a,
                              i,
                            ),
                          ));
                      let u = (e.width - e.archWidth - 2 * e.band) / 2;
                      for (let t of [-1, 1]) {
                        let [r, a, s] = I(
                          t * (e.width / 2 - u / 2),
                          e.archSpring / 2,
                          p * (e.depth / 2 + 0.05),
                          i,
                          n,
                        );
                        l("stone", u, e.archSpring, 0.12, r, a, s, i);
                      }
                      if (p === h) {
                        let [t, r, a] = I(
                          e.archWidth / 2 + e.band + 0.9,
                          2.6,
                          p * (e.depth / 2 + 0.13),
                          i,
                          n,
                        );
                        l("plaque", 0.8, 0.5, 0.06, t, r, a, i);
                      }
                    }
                  } else {
                    let e = 4.5,
                      t = sU.wallDepth + 0.2;
                    for (let c of (s.walls.push(
                      o(sG(e, sU.wallHeight, t, sH(3.6, 4.4)), r, a, i),
                    ),
                    D(
                      (e) => {
                        let [t, , r] = I(e, 0, 0, i, n);
                        return [t, r];
                      },
                      -e / 2,
                      e / 2,
                      i,
                      sU.wallHeight,
                    ),
                    U("metal", 3.6, 4.4, 0, -h, i, n),
                    [-1, 1]))
                      for (let [r, a, s, o] of [
                        [-2.025, 2.2, 0.45, 4.4],
                        [2.025, 2.2, 0.45, 4.4],
                        [0, 4.625, e, 0.45],
                      ]) {
                        let [e, h, u] = I(r, a, c * (t / 2 + 0.05), i, n);
                        l("stone", s, o, 0.1, e, h, u, i);
                      }
                  }
                }
                for (let e of n)
                  for (let t = 0; t < e.length - 1; t++) {
                    let i = e[t],
                      n = e[t + 1],
                      r = n[0] - i[0],
                      a = n[1] - i[1],
                      s = Math.hypot(r, a);
                    if (s < 0.5) continue;
                    let o = -Math.atan2(a, r),
                      h = [(i[0] + n[0]) / 2, (i[1] + n[1]) / 2],
                      c = (e) => [i[0] + (r * e) / s, i[1] + (a * e) / s],
                      u = s + sU.wallDepth / 2;
                    (l(
                      "walls",
                      u,
                      sU.wallHeight,
                      sU.wallDepth,
                      h[0],
                      sU.wallHeight / 2,
                      h[1],
                      o,
                    ),
                      l(
                        "wall-base",
                        u,
                        0.85,
                        sU.wallDepth + 0.12,
                        h[0],
                        0.425,
                        h[1],
                        o,
                      ),
                      l(
                        "trim",
                        u,
                        0.2,
                        sU.wallDepth + 0.22,
                        h[0],
                        sU.wallHeight,
                        h[1],
                        o,
                      ),
                      P.push([i[0], i[1], n[0], n[1]]),
                      C++,
                      D(c, 0, s, o, sU.wallHeight));
                  }
                if (f) {
                  let e = c(f.s + 28 * g),
                    [t, i] = [e[0] - 7 * f.outward[0], e[1] - 7 * f.outward[1]];
                  (l("minaret", 4.6, 25, 4.6, t, 12.5, i, f.angle),
                    l("trim", 4.6 + 0.8, 0.5, 4.6 + 0.8, t, 25.25, i, f.angle),
                    l("minaret", 2.76, 3.4, 2.76, t, 27.2, i, f.angle));
                  let n = new i3(1.472, 10, 6, 0, 2 * Math.PI, 0, Math.PI / 2);
                  for (let e of (n.translate(t, 28.9, i),
                  s.trim.push(n),
                  [0.35, 0.55, 0.75]))
                    for (let [n, r] of [
                      [1, 0],
                      [-1, 0],
                      [0, 1],
                      [0, -1],
                    ]) {
                      let [a, s, o] = I(
                        n * (2.3 + 0.03),
                        30 * e,
                        r * (2.3 + 0.03),
                        f.angle,
                        [t, i],
                      );
                      l(
                        "plaque",
                        n ? 0.06 : 0.9,
                        2.2,
                        r ? 0.06 : 0.9,
                        a,
                        s,
                        o,
                        f.angle,
                      );
                    }
                }
                let O = {
                  stone: t.stone,
                  zellige: t.zellige,
                  lattice: t.lattice,
                  facade: t.arcade,
                };
                for (let { name: e, color: t } of sq) {
                  if (!s[e].length) continue;
                  let i = s[e].map((e) => (e.index ? e.toNonIndexed() : e)),
                    n = sN(
                      i.map(
                        (e) => (
                          e.getAttribute("uv") ||
                            e.setAttribute(
                              "uv",
                              new tc(
                                new Float32Array(
                                  2 * e.getAttribute("position").count,
                                ),
                                2,
                              ),
                            ),
                          e
                        ),
                      ),
                    );
                  if (n) {
                    let i = O[e] ?? null,
                      r = new tX(
                        n,
                        new nt({
                          color: i ? "#ffffff" : t,
                          map: i,
                          roughness:
                            "plaque" === e ? 0.5 : "metal" === e ? 0.6 : 0.95,
                          side:
                            2 *
                            ("wood" === e ||
                              "metal" === e ||
                              "zellige" === e ||
                              "lattice" === e),
                        }),
                      );
                    ((r.name = e),
                      (r.castShadow = !0),
                      (r.receiveShadow = !0),
                      a.add(r));
                  }
                  (s[e].forEach((e) => e.dispose()),
                    i.forEach((e) => e.dispose()));
                }
                let F = p.map((e) => ({
                  gate: e.gate,
                  kind: e.form.kind,
                  x: e.center[0],
                  z: e.center[1],
                  angle: e.angle,
                  outward: e.outward,
                  half: e.half,
                  depth: e.depth,
                  open: e.open,
                }));
                return (
                  (a.userData = {
                    illustrative: !0,
                    wallSegments: C,
                    merlons: R,
                    portals: p.length,
                    portalFrames: F,
                    wallSpans: P,
                  }),
                  a
                );
              })(
                B,
                {
                  stone: k.stone,
                  zellige: k.zellige,
                  lattice: k.lattice,
                  arcade: k.arcade,
                },
                r,
                oi.yardWalls.map((e) => e.map((e) => (0, sD.project)(e))),
              );
            ((z = a.userData.portalFrames),
              D.add(a),
              (t.domElement.dataset.architecture = JSON.stringify(a.userData)));
          }
          let V = (function (e, t, i = []) {
            let n = new eR();
            n.name = "Souk interior · OSM footprints";
            let r = (0, s0.floorPlan)(e),
              a = new Map(),
              s = (e, t, i) => {
                let n = `${i ? "hall" : "stalls"}|${e}|${t ?? ""}`;
                return (
                  a.has(n) ||
                    a.set(n, {
                      roofs: [],
                      walls: [],
                      sector: e,
                      use: t,
                      hall: i,
                    }),
                  a.get(n)
                );
              },
              o = [],
              l = [],
              h = [],
              c = [];
            for (let e of r.blocks) {
              let t = e.ring.map(([e, t]) => [t, e]);
              if ("stalls" === e.kind) {
                let t = s(e.sector ?? "", e.use, !1);
                for (let n of (function (e, t) {
                  let i = [
                    e[0][0] === e[e.length - 1][0] &&
                    e[0][1] === e[e.length - 1][1]
                      ? e.slice(0, -1)
                      : e,
                  ];
                  for (let e of t) {
                    let t = [Math.cos(e.angle), -Math.sin(e.angle)],
                      n = e.open + 0.4,
                      r = (i) => (i[0] - e.x) * t[0] + (i[1] - e.z) * t[1],
                      a = (t) =>
                        (t[0] - e.x) * e.outward[0] +
                        (t[1] - e.z) * e.outward[1],
                      s = (e) =>
                        s9(
                          s9(e, (e) => r(e) + n),
                          (e) => n - r(e),
                        );
                    i = i.flatMap((e) =>
                      0.05 >
                      s7(
                        s9(
                          s9(s(e), (e) => a(e) + 8),
                          (e) => 2 - a(e),
                        ),
                      )
                        ? [e]
                        : [
                            s9(e, (e) => -n - r(e)),
                            s9(e, (e) => r(e) - n),
                            s9(s(e), (e) => -8 - a(e)),
                            s9(s(e), (e) => a(e) - 2),
                          ].filter((e) => e.length > 2 && s7(e) > 0.3),
                    );
                  }
                  return i;
                })(
                  e.ring.map((e) => (0, sD.project)(e)),
                  i,
                )) {
                  let [e, i] = s5(s4([n], 3.2));
                  (t.roofs.push(e), t.walls.push(i));
                }
              } else if (
                "hall" === e.kind &&
                e.use &&
                "mosque" !== e.building
              ) {
                let [i, n] = s5(s3([t], 6.5)),
                  r = s("", e.use, !0);
                (r.roofs.push(i), r.walls.push(n));
              } else if ("canopy" === e.kind) {
                let e = new i2(
                  new iD(
                    t.map(([e, t]) => {
                      let [i, n] = (0, sD.project)([t, e]);
                      return new L(i, -n);
                    }),
                  ),
                );
                (e.rotateX(-Math.PI / 2), e.translate(0, 5.6, 0), o.push(e));
                let i = t.map(([e, t]) => (0, sD.project)([t, e]));
                i.slice(1).forEach(([e, t], n) => {
                  let [r, a] = i[n],
                    s = Math.hypot(e - r, t - a);
                  if (s < 0.5) return;
                  let o = new il(s, 0.22, 0.2);
                  (o.rotateY(-Math.atan2(t - a, e - r)),
                    o.translate((r + e) / 2, 5.5, (a + t) / 2),
                    l.push(o));
                });
              } else
                "mosque" === e.building
                  ? c.push(s5(s3([t], 12)))
                  : h.push(s3([t], 6.5));
            }
            let u = new Map();
            for (let [e, i] of a) {
              let r = new eU(
                  (0, s0.blockColor)({
                    use: i.use,
                    sector: i.sector || null,
                  }),
                ),
                a = new tX(
                  s8(i.roofs),
                  new nt({ color: r.clone(), roughness: 0.85 }),
                ),
                s = new tX(
                  s8(i.walls),
                  new nt({
                    color: "#ffffff",
                    map: i.hall ? null : (t?.shopfront ?? null),
                    roughness: 0.9,
                  }),
                );
              for (let e of [a, s])
                ((e.castShadow = !0),
                  (e.receiveShadow = !0),
                  (e.userData.sector = i.sector),
                  (e.userData.use = i.use),
                  n.add(e));
              u.set(e, {
                roofs: a,
                walls: s,
                base: r,
                sector: i.sector,
                use: i.use,
                hall: i.hall,
              });
            }
            let d = (0, s0.marketBoundary)(e),
              p = [],
              f = [];
            for (let e of r.aisles) {
              let t = [e.line[0]],
                i = null,
                n = () => {
                  t.length > 1 &&
                    (i ? p : f).push(
                      i
                        ? s6(t.map(sD.project), 3.4, 0.56)
                        : s6(t.map(sD.project), 2.4, 0.06),
                    );
                };
              (e.line.slice(1).forEach((r, a) => {
                let s = e.line[a],
                  o = (0, sD.pointInRing)(
                    [(s[0] + r[0]) / 2, (s[1] + r[1]) / 2],
                    d,
                  );
                (null !== i && o !== i && (n(), (t = [s])), (i = o), t.push(r));
              }),
                n());
            }
            let m = s8(p),
              g = s8(f);
            if (
              (g &&
                n.add(new tX(g, new nt({ color: "#ddd3c1", roughness: 1 }))),
              m)
            ) {
              let e = new tX(
                m,
                new nt({
                  color: t ? "#ffffff" : "#b86c4e",
                  map: t?.tiles ?? null,
                  roughness: 0.95,
                }),
              );
              ((e.receiveShadow = !0), (e.name = "aisles"), n.add(e));
            }
            let _ = s8(h);
            if (_) {
              let e = new tX(_, new nt({ color: "#f5f2ec", roughness: 0.9 }));
              ((e.castShadow = e.receiveShadow = !0), n.add(e));
            }
            let v = s8(c.map(([e]) => e)),
              x = s8(c.map(([, e]) => e));
            if (v && x)
              for (let e of [
                new tX(v, new nt({ color: "#f4efe6", roughness: 0.9 })),
                new tX(
                  x,
                  new nt({
                    color: "#ffffff",
                    map: t?.arcade ?? null,
                    roughness: 0.9,
                  }),
                ),
              ])
                ((e.name = "mosque"),
                  (e.castShadow = e.receiveShadow = !0),
                  n.add(e));
            let y = s8(l),
              M = y
                ? new tX(
                    y,
                    new nt({
                      color: "#8f8a82",
                      roughness: 0.6,
                      metalness: 0.3,
                    }),
                  )
                : null;
            M && ((M.name = "canopy-frame"), (M.visible = !1), n.add(M));
            let S = s8(o),
              b = S
                ? new tX(
                    S,
                    new nt({
                      color: "#ffffff",
                      map: t?.canopy ?? null,
                      alphaTest: 0.5,
                      transparent: !t,
                      opacity: t ? 1 : 0.3,
                      side: 2,
                      roughness: 0.8,
                    }),
                  )
                : null;
            return (
              b && ((b.name = "canopies"), (b.visible = !1), n.add(b)),
              n.add(
                (function (e) {
                  let t = [],
                    i = [];
                  (function (e) {
                    let t = (0, s0.floorPlan)(e),
                      i = t.blocks
                        .filter((e) => "canopy" !== e.kind)
                        .map((e) => e.ring.map(([e, t]) => [t, e])),
                      n = e.features
                        .filter(
                          (e) =>
                            "Point" === e.geometry.type &&
                            "tree" === e.properties.natural,
                        )
                        .map((e) => e.geometry.coordinates);
                    if (n.length)
                      return n
                        .filter(
                          ([e, t]) =>
                            !i.some((i) => (0, sD.pointInRing)([t, e], i)),
                        )
                        .map(([e, t]) => (0, sD.project)([t, e]));
                    let r = t.aisles.map((e) => e.line.map(sD.project)),
                      a = (0, s0.marketBoundary)(e).map(([e, t]) =>
                        (0, sD.project)([t, e]),
                      ),
                      s = (e, t, i) =>
                        t.slice(1).some(([n, r], a) => {
                          let [s, o] = t[a],
                            l = n - s,
                            h = r - o,
                            c = Math.max(
                              0,
                              Math.min(
                                1,
                                ((e[0] - s) * l + (e[1] - o) * h) /
                                  (l * l + h * h || 1),
                              ),
                            );
                          return (
                            Math.hypot(e[0] - s - c * l, e[1] - o - c * h) < i
                          );
                        }),
                      o = [];
                    for (let e of sQ.GUIDE_SECTOR_POLYGONS.filter((e) =>
                      e.id.endsWith("-square"),
                    ))
                      for (let t of "number" == typeof e.coordinates[0][0]
                        ? [e.coordinates]
                        : e.coordinates) {
                        let e = t.map(([e, t]) => [t, e]),
                          n = t.map((e) => e[0]),
                          l = t.map((e) => e[1]);
                        for (
                          let t = Math.min(...n);
                          t <= Math.max(...n);
                          t += 1e-4
                        )
                          for (
                            let n = Math.min(...l);
                            n <= Math.max(...l);
                            n += 11e-5
                          ) {
                            if (
                              !(0, sD.pointInRing)([t, n], e) ||
                              i.some((e) => (0, sD.pointInRing)([t, n], e))
                            )
                              continue;
                            let l = (0, sD.project)([t, n]);
                            r.some((e) => s(l, e, 3.5)) ||
                              s(l, a, 12) ||
                              o.push(l);
                          }
                      }
                    return o;
                  })(e).forEach(([e, n], r) => {
                    let a = s2(r + 11),
                      s = 7 + 3 * a(),
                      o = (a() - 0.5) * 0.12,
                      l = new ih(0.22, 0.34, s, 7);
                    (l.rotateZ(o), l.translate(e, s / 2, n), t.push(l));
                    for (let t = 0; t < 9; t++) {
                      let r = new ic(0.55, 4.2, 4, 1);
                      (r.scale(1, 1, 0.18),
                        r.translate(0, 2.1, 0),
                        r.rotateX(1.25 + 0.35 * a()),
                        r.rotateY((t / 9) * Math.PI * 2 + 0.3 * a()),
                        r.translate(e + -(Math.sin(o) * s) / 2, s - 0.1, n),
                        i.push(r));
                    }
                  });
                  let n = new eR();
                  n.name = "palms";
                  let r = s8(t),
                    a = s8(i);
                  if (r) {
                    let e = new tX(
                      r,
                      new nt({ color: "#8a6a48", roughness: 1 }),
                    );
                    ((e.castShadow = !0), n.add(e));
                  }
                  if (a) {
                    let e = new tX(
                      a,
                      new nt({ color: "#4f7d35", roughness: 0.85, side: 2 }),
                    );
                    ((e.castShadow = !0), n.add(e));
                  }
                  return n;
                })(e),
              ),
              { group: n, sectors: u, canopy: b, frame: M }
            );
          })(e, k, z);
          D.add(V.group);
          let H = [],
            G = [];
          sD.projectPlaces.forEach((e) =>
            e.rings.forEach((t) => {
              let i = (function (e, t = 2.4) {
                  let i = 2 * t,
                    n = Math.min(...e.map((e) => e[0])) - i,
                    r = Math.max(...e.map((e) => e[0])) + i,
                    a = Math.min(...e.map((e) => e[1])) - i,
                    s = Math.max(...e.map((e) => e[1])) + i,
                    o = r - n,
                    l = s - a,
                    h = w(Math.ceil(2 * o), 32, 384),
                    c = w(Math.ceil(2 * l), 32, 384),
                    u = new Uint8Array(h * c * 4);
                  for (let i = 0; i < c; i++)
                    for (let r = 0; r < h; r++) {
                      var d, p, f;
                      let a = n + ((r + 0.5) / h) * o,
                        m = s - ((i + 0.5) / c) * l,
                        g = !1,
                        _ = 1 / 0;
                      for (let t = 0, i = e.length - 1; t < e.length; i = t++) {
                        let [n, r] = e[i],
                          [s, o] = e[t];
                        r > m != o > m &&
                          a < ((s - n) * (m - r)) / (o - r) + n &&
                          (g = !g);
                        let l = s - n,
                          h = o - r,
                          c = l * l + h * h,
                          u = c ? w(((a - n) * l + (m - r) * h) / c, 0, 1) : 0;
                        _ = Math.min(
                          _,
                          (a - n - u * l) ** 2 + (m - r - u * h) ** 2,
                        );
                      }
                      let v =
                          ((d = Math.sqrt(_) * (g ? 1 : -1)),
                          (p = -t),
                          (f = t),
                          d <= p
                            ? 0
                            : d >= f
                              ? 1
                              : (d = (d - p) / (f - p)) * d * (3 - 2 * d)),
                        x = (i * h + r) * 4;
                      ((u[x] = u[x + 1] = u[x + 2] = 255),
                        (u[x + 3] = Math.round(255 * v)));
                    }
                  return {
                    data: u,
                    width: h,
                    height: c,
                    worldWidth: o,
                    worldHeight: l,
                    centerX: (n + r) / 2,
                    centerZ: (a + s) / 2,
                    minX: n,
                    maxZ: s,
                  };
                })(t.map(sD.project)),
                n = new tq(i.data, i.width, i.height, 1023);
              ((n.minFilter = n.magFilter = 1006),
                (n.needsUpdate = !0),
                G.push(n));
              let r = new tX(
                new i1(i.worldWidth, i.worldHeight),
                new tN({
                  map: n,
                  transparent: !0,
                  depthWrite: !1,
                  side: 2,
                  toneMapped: !1,
                  fog: !1,
                }),
              );
              ((r.rotation.x = -Math.PI / 2),
                r.position.set(i.centerX, 4.5, i.centerZ),
                (r.renderOrder = 2),
                D.add(r));
              let a = new tX(
                s3([t.map(([e, t]) => [t, e])], 0.5),
                new tN({ colorWrite: !1, depthWrite: !1 }),
              );
              ((a.position.y = 4),
                (a.userData.id = e.id),
                D.add(a),
                H.push({ place: e, mesh: r, pick: a }));
            }),
          );
          let W = new t2({
            color: "#66734e",
            transparent: !0,
            opacity: 0.65,
          });
          sL.gates.forEach((e) => {
            let [t, i] = (0, sD.project)(e.coordinates),
              n = new tS().setFromPoints([new N(t, 0.5, i), new N(t, 16, i)]);
            D.add(new ie(n, W));
          });
          let X = 0,
            j = !1,
            q = !1,
            Y = !1,
            Z = 0,
            K = !1,
            J = 0,
            $ = !1,
            Q = 0,
            ee = null,
            et = [],
            ei,
            en = [],
            er = null,
            ea = null,
            es = [],
            eo = [V.canopy, V.frame].filter((e) => !!e),
            el = new Map(),
            eh = (0, ot.services)(e),
            ec = [
              ...oi.namedAisles.map((e) => ({
                id: `aisle:${e.id}`,
                at: (0, oi.aisleLabel)(e).at,
                lift: 4.5,
              })),
              ...oi.squares.map((e) => ({
                id: `square:${e.id}`,
                at: e.at,
                lift: 3,
              })),
            ],
            eu = (e, t) => {
              let [i, n] = (0, sD.project)(e),
                r = new N(i, t, n).project(I);
              return {
                x: r.z > 1 || r.z < -1 ? -100 : ((r.x + 1) * E.clientWidth) / 2,
                y: ((1 - r.y) * E.clientHeight) / 2,
              };
            },
            ed = () => {
              if (
                (t.render(D, I),
                (E.dataset.cameraPose = [
                  ...I.position.toArray(),
                  ...U.target.toArray(),
                ]
                  .map((e) => e.toFixed(4))
                  .join(",")),
                (E.dataset.renderCount = String(++Z)),
                K)
              )
                return;
              let e = E.clientWidth,
                i = E.clientHeight,
                n = I.position.distanceTo(U.target),
                r = n > 650 ? 1 : n > 330 ? 2 : 3;
              E.dataset.detail = String(r);
              let a =
                  (2 * n * Math.tan((I.fov * Math.PI) / 360)) / Math.max(1, i),
                s = Math.log2(
                  (156543.03 * Math.cos((sQ.SOUK_CENTER[0] * Math.PI) / 180)) /
                    a,
                );
              E.dataset.zoom = s.toFixed(2);
              let o = sL.gates.map((e) => ({
                  id: e.slug,
                  ...eu(e.coordinates, 16),
                })),
                l = (0, sY.layoutMapLabels)(o, e, i, 45),
                h = et.map((e) => ({
                  id: e.id,
                  ...eu(e.candidates[0] ?? e.place.rings[0][0], e.chip ? 9 : 6),
                  labelWidth: e.chip
                    ? 1 === r
                      ? 34
                      : 42 + (e.short?.length ?? 0) * 7.2
                    : 7 * e.label.length + 16 + (e.emoji && e.letter ? 22 : 0),
                  candidates: e.candidates.map((t) => eu(t, e.chip ? 9 : 6)),
                }));
              if (!j && !q) {
                l.forEach((e) => el.set(`gate:${e.id}`, e));
                let t = et.some((e) => e.chip),
                  n = t && 1 === r,
                  a = n
                    ? eh
                        .filter((e) => !e.minZoom || s >= e.minZoom)
                        .map((e) => eu(e.at, 5))
                    : [],
                  o = n
                    ? (0, sY.layoutMapDots)(
                        h,
                        e,
                        i,
                        [...l.filter((e) => e.visible), ...a].map(
                          ({ x: e, y: t }) => ({ x: e, y: t, r: 15 }),
                        ),
                        13,
                      )
                    : (0, sY.layoutMapBadges)(
                        h,
                        e,
                        i,
                        l.filter((e) => e.visible),
                        t ? 20 : 120,
                      ),
                  c = (e) => ov.has(et[e].place.id) && 1 === et[e].label.length,
                  u =
                    n &&
                    o.some(
                      (t, n) =>
                        c(n) &&
                        !t.visible &&
                        h[n].x >= 13 &&
                        h[n].x <= e - 13 &&
                        h[n].y >= 13 &&
                        h[n].y <= i - 13,
                    );
                o.forEach((e, t) =>
                  el.set(`zone:${e.id}`, u && c(t) ? { ...e, visible: !1 } : e),
                );
              }
              let c = (t, n, r) => {
                let a = el.get(`${r}:${t}`) ?? { dx: 0, dy: 0, visible: !0 },
                  s = n.x + a.dx,
                  o = n.y + a.dy,
                  l =
                    (j || q || a.visible) &&
                    n.x >= 0 &&
                    n.x <= e &&
                    n.y >= 0 &&
                    n.y <= i,
                  h = m.current?.querySelector(`[data-${r}="${t}"]`),
                  c = m.current?.querySelector(`[data-leader="${r}:${t}"]`);
                h &&
                  ((h.style.transform = `translate(-50%, -50%) translate(${n.x}px, ${n.y}px)`),
                  (h.style.marginLeft = `${a.dx}px`),
                  (h.style.marginTop = `${a.dy}px`),
                  (h.style.visibility = l ? "visible" : "hidden"),
                  c &&
                    (c.setAttribute("x1", String(n.x)),
                    c.setAttribute("y1", String(n.y)),
                    c.setAttribute("x2", String(s)),
                    c.setAttribute("y2", String(o)),
                    (c.style.visibility =
                      l && Math.hypot(a.dx, a.dy) > 5 ? "visible" : "hidden")));
              };
              (o.forEach((e) => c(e.id, e, "gate")),
                h.forEach((e) => c(e.id, e, "zone")),
                ec.forEach(({ id: t, at: n, lift: r }) => {
                  let a = m.current?.querySelector(`[data-board-name="${t}"]`);
                  if (!a) return;
                  let o = eu(n, r);
                  ((a.style.transform = `translate(-50%, -50%) translate(${o.x}px, ${o.y}px)`),
                    (a.style.visibility =
                      s >= (t.startsWith("square:") ? 18.25 : 17.75) &&
                      o.x >= 0 &&
                      o.x <= e &&
                      o.y >= 0 &&
                      o.y <= i
                        ? "visible"
                        : "hidden"));
                }),
                P.current.forEach((t) => {
                  let n = m.current?.querySelector(
                    `[data-evidence-pin="${CSS.escape(t.id)}"]`,
                  );
                  if (!n) return;
                  let r = eu(t.at, 5);
                  ((n.style.transform = `translate(-50%, -50%) translate(${r.x}px, ${r.y}px)`),
                    (n.style.visibility =
                      r.x >= 0 && r.x <= e && r.y >= 0 && r.y <= i
                        ? "visible"
                        : "hidden"));
                }),
                eh.forEach((t) => {
                  let n = m.current?.querySelector(`[data-service="${t.id}"]`);
                  if (!n) return;
                  let r = eu(t.at, 5);
                  ((n.style.transform = `translate(-50%, -50%) translate(${r.x}px, ${r.y}px)`),
                    (n.style.visibility =
                      (!t.minZoom || s >= t.minZoom || ei === t.id) &&
                      r.x >= 0 &&
                      r.x <= e &&
                      r.y >= 0 &&
                      r.y <= i
                        ? "visible"
                        : "hidden"));
                }));
            },
            ep = () => ({
              position: I.position.clone(),
              target: U.target.clone(),
            }),
            ef = (e) => {
              ((Y = !0),
                I.position.copy(e.position),
                U.target.copy(e.target),
                U.update(),
                (Y = !1),
                ed());
            },
            em = () => {
              if (
                (cancelAnimationFrame(X),
                (X = 0),
                (j = !1),
                (E.dataset.cameraMoving = "false"),
                K)
              ) {
                ((K = !1),
                  ($ = !1),
                  (ee = null),
                  (U.enabled = !0),
                  (E.dataset.walking = "false"),
                  S(!1),
                  es.forEach((e) => {
                    e.visible = !0;
                  }),
                  (es = []),
                  eo.forEach((e) => {
                    e.visible = !1;
                  }),
                  (t.shadowMap.needsUpdate = !0));
                let e = ea?.getObjectByName("route-floor");
                (e && (e.visible = !1),
                  (I.fov = 37),
                  I.updateProjectionMatrix());
              }
            },
            eg = (e, t = 650) => {
              if (
                (em(),
                !t ||
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches)
              )
                return void ef(e);
              let i = ep(),
                n = performance.now();
              ((j = !0), (E.dataset.cameraMoving = "true"));
              let r = (a) => {
                let s,
                  o,
                  l,
                  h,
                  c,
                  u,
                  d,
                  p = Math.min(1, (a - n) / t);
                (1 === p && em(),
                  ef(
                    ((o =
                      (s = w(p, 0, 1)) < 0.5
                        ? 4 * s * s * s
                        : 1 - Math.pow(-2 * s + 2, 3) / 2),
                    (l = new nj().setFromVector3(
                      i.position.clone().sub(i.target),
                    )),
                    (c =
                      A(
                        (h = new nj().setFromVector3(
                          e.position.clone().sub(e.target),
                        )).theta -
                          l.theta +
                          Math.PI,
                        2 * Math.PI,
                      ) - Math.PI),
                    (u = new N().setFromSpherical(
                      new nj(
                        R(l.radius, h.radius, o),
                        R(l.phi, h.phi, o),
                        l.theta + c * o,
                      ),
                    )),
                    {
                      target: (d = i.target.clone().lerp(e.target, o)),
                      position: d.clone().add(u),
                    }),
                  ),
                  p < 1 && (X = requestAnimationFrame(r)));
              };
              X = requestAnimationFrame(r);
            },
            e_ = new N(320, 400, 480).normalize(),
            ev = new N(320, 900, 480).normalize(),
            ex = [
              ...B.map(([e, t]) => {
                let [i, n] = (0, sD.project)([t, e]);
                return new N(i, 0, n);
              }),
              ...oi.westYard.map((e) => {
                let [t, i] = (0, sD.project)(e);
                return new N(t, 0, i);
              }),
              ...sL.gates.map((e) => {
                let [t, i] = (0, sD.project)(e.coordinates);
                return new N(t, 16, i);
              }),
            ],
            ey = (e, t, i, n = 60) =>
              (function (e, t, i, n, r, a = 37, s = 60) {
                let o = new eQ().setFromPoints(e).getCenter(new N()),
                  l = t.clone().normalize(),
                  h = new N().crossVectors(new N(0, 1, 0), l).normalize(),
                  c = new N().crossVectors(l, h),
                  u = Math.tan((a / 2) * b),
                  d = (u * i) / n,
                  p = (r.left + r.right) / i - 1,
                  f = 1 - (r.top + r.bottom) / n,
                  m = Math.max(0.05, (r.right - r.left) / i),
                  g = Math.max(0.05, (r.bottom - r.top) / n),
                  _ = Math.max(
                    s,
                    ...e.map((e) => {
                      let t = e.clone().sub(o),
                        i = t.dot(l);
                      return (
                        i +
                        Math.max(
                          Math.abs(t.dot(h) / d + p * i) / m,
                          Math.abs(t.dot(c) / u + f * i) / g,
                        )
                      );
                    }),
                  ),
                  v = o
                    .clone()
                    .addScaledVector(h, -p * _ * d)
                    .addScaledVector(c, -f * _ * u);
                return {
                  target: v,
                  position: v.clone().addScaledVector(l, _),
                };
              })(
                e,
                t,
                E.clientWidth,
                E.clientHeight,
                ((e) => {
                  let t = E.clientWidth,
                    i = E.clientHeight,
                    n = E.getBoundingClientRect(),
                    r =
                      t <= 640
                        ? {
                            left: 30,
                            top: 150,
                            right: t - 30,
                            bottom: i - 58,
                          }
                        : {
                            left: 48,
                            top: 78,
                            right: t - 60,
                            bottom: i - 58,
                          },
                    a = E.closest(".app-content")
                      ?.querySelector(".map-bottom-card")
                      ?.getBoundingClientRect();
                  if (
                    (t <= 640 &&
                      a?.height &&
                      (r.bottom = Math.max(
                        r.top + 160,
                        Math.min(r.bottom, a.top - n.top - 10),
                      )),
                    !e)
                  )
                    return r;
                  let s = E.closest(".app-content")
                    ?.querySelector(".app-detail")
                    ?.getBoundingClientRect();
                  return (
                    s &&
                      (t <= 640
                        ? (r.bottom = Math.max(r.top + 80, s.top - n.top - 28))
                        : s.left < n.left + t / 2
                          ? (r.left = s.right - n.left + 30)
                          : (r.right = s.left - n.left - 30)),
                    r
                  );
                })(i),
                I.fov,
                n,
              ),
            eM = () =>
              ey(ex, E.clientHeight > 1.2 * E.clientWidth ? ev : e_, !1, 200),
            eS = () => eg(eM()),
            eb = (e) => {
              let t = I.position.clone().sub(U.target);
              (t.setLength(w(t.length() * e, U.minDistance, U.maxDistance)),
                eg(
                  {
                    position: U.target.clone().add(t),
                    target: U.target.clone(),
                  },
                  300,
                ));
            },
            eE = (e) => {
              let t = sL.gates.find((e) => e.slug === ei),
                i = en.find((e) => e.id === ei),
                n = eh.find((e) => e.id === ei),
                r = I.position.clone().sub(U.target);
              if (er)
                ((r.y = Math.max(r.y, 1.2 * Math.hypot(r.x, r.z))),
                  eg(
                    ey(
                      er.points.flatMap((e) => {
                        let [t, i] = (0, sD.project)(e);
                        return [new N(t, 0, i), new N(t, 10, i)];
                      }),
                      r,
                      !0,
                      80,
                    ),
                    650 * !!e,
                  ));
              else if (t) {
                let [i, n] = (0, sD.project)(t.coordinates),
                  a = z.find((e) => e.gate === t.slug);
                (a &&
                  (r.set(a.outward[0], 0, a.outward[1]).multiplyScalar(110),
                  (r.y = 65)),
                  eg(
                    ey(
                      [-12, 12].flatMap((e) =>
                        [-12, 12].flatMap((t) =>
                          [0, 18].map((r) => new N(i + e, r, n + t)),
                        ),
                      ),
                      r,
                      !0,
                      100,
                    ),
                    650 * !!e,
                  ));
              } else if (i)
                ((r.y = Math.max(r.y, 0.95 * Math.hypot(r.x, r.z))),
                  eg(
                    ey(
                      i.rings.flat().map((e) => {
                        let [t, i] = (0, sD.project)(e);
                        return new N(t, 4.5, i);
                      }),
                      r,
                      !0,
                    ),
                    650 * !!e,
                  ));
              else if (n) {
                let [t, i] = (0, sD.project)(n.at);
                ((r.y = Math.max(r.y, 0.95 * Math.hypot(r.x, r.z))),
                  eg(
                    ey(
                      [-18, 18].flatMap((e) =>
                        [-18, 18].map((n) => new N(t + e, 4, i + n)),
                      ),
                      r,
                      !0,
                    ),
                    650 * !!e,
                  ));
              }
            },
            eT = (e = !1) => {
              (cancelAnimationFrame(X),
                (X = 0),
                (j = !1),
                ($ = !1),
                (E.dataset.cameraMoving = "false"),
                T(e ? "ended" : "paused"));
            },
            ew = () => {
              if (!K || !ee) return;
              if ((J >= 1 && ((J = 0), ee(0, !0)), !Q)) {
                ((J = 1), ee(1, !0), eT(!0));
                return;
              }
              (cancelAnimationFrame(X),
                ($ = !0),
                (j = !0),
                (E.dataset.cameraMoving = "true"),
                T("playing"));
              let e = performance.now(),
                t = (i) => {
                  ((J = Math.min(1, J + w(i - e, 0, 100) / Q)),
                    (e = i),
                    ee?.(J, !1),
                    J < 1 ? (X = requestAnimationFrame(t)) : eT(!0));
                };
              X = requestAnimationFrame(t);
            },
            eA = (e, t) => {
              K &&
                ee &&
                ((J = w(e, 0, 1)),
                ee(J, !0),
                J >= 1 ? eT(!0) : (t || !$) && eT());
            },
            eC = () => {
              $ ? eT() : ew();
            };
          _.current = {
            reset: eS,
            zoom: eb,
            walk: () => {
              let e = ea?.userData.curve;
              if (!e) return !1;
              em();
              let i = ea.userData.length,
                n = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches,
                r = new N(),
                a = Math.max(0.5, 1 - 12 / i);
              return (
                (Q = n ? 0 : 1e3 * w(i / 8, 7, 45)),
                (K = !0),
                (U.enabled = !1),
                (es = [
                  ...H.map((e) => e.mesh),
                  ea.getObjectByName("route-tube"),
                  ea.getObjectByName("route-chevrons"),
                ].filter((e) => !!e && e.visible)).forEach((e) => {
                  e.visible = !1;
                }),
                (ea.getObjectByName("route-floor").visible = !0),
                eo.forEach((e) => {
                  e.visible = !0;
                }),
                (t.shadowMap.needsUpdate = !0),
                (I.fov = 62),
                I.updateProjectionMatrix(),
                (E.dataset.walking = "true"),
                S(!0),
                (J = 0),
                (ee = (t, n) => {
                  let s = t * a,
                    o = e.getPointAt(s),
                    l = e.getPointAt(Math.min(1, s + 12 / i)),
                    h = s >= a ? e.getPointAt(1) : l;
                  ((h.y = 2.3 - 0.35),
                    n ? r.copy(h) : r.lerp(h, 0.12),
                    I.position.set(o.x, 2.3, o.z),
                    U.target.copy(r),
                    I.lookAt(r),
                    (E.dataset.walkAt = t.toFixed(3)),
                    g.current &&
                      (g.current.value = String(Math.round(1e3 * t))),
                    ed());
                })(0, !0),
                Q ? ew() : eT(),
                !0
              );
            },
            stopWalk: () => {
              K && (em(), eE(!0));
            },
            toggleWalk: eC,
            seekWalk: eA,
            nudgeWalk: (e) => eA(J + e, !1),
            update: (e, i, n, r, a) => {
              let s;
              ((en = e), (et = r), K && a !== er && em());
              let o = (0, sZ.getCategoryCoverage)(n),
                l =
                  ((s = (0, sZ.getCategoryCoverage)(n)),
                  (e) => s.find((t) => t.slug === e)?.strengths[0]);
              if (
                (H.forEach(({ place: t, mesh: r, pick: a }) => {
                  r.visible = a.visible = e.some((e) => e.id === t.id);
                  let s = (0, sJ.zoneAppearance)(
                    t,
                    t.id === i,
                    o.find((e) => e.slug === t.id)?.strengths[0],
                    !!n,
                  );
                  (r.material.color.set(s.fillColor),
                    (r.material.opacity = s.fillOpacity));
                }),
                V.sectors.forEach(
                  ({ roofs: e, walls: t, base: r, sector: s }) => {
                    let o = n ? l(s) : void 0,
                      h = n ? !o : (!!i && i !== s && ov.has(i)) || !!a;
                    (e.material.color.copy(
                      o
                        ? new eU(sK.coverageColors[o])
                        : n
                          ? ox
                          : h
                            ? r.clone().lerp(ox, 0.55)
                            : r,
                    ),
                      t.material.color.copy(h ? oy : oM));
                  },
                ),
                a !== er)
              )
                (ea &&
                  (D.remove(ea),
                  ea.traverse((e) => {
                    e instanceof tX &&
                      (e.geometry.dispose(),
                      (Array.isArray(e.material)
                        ? e.material
                        : [e.material]
                      ).forEach((e) => e.dispose()));
                  }),
                  (ea = null)),
                  (er = a),
                  a &&
                    ((ea = (function (e) {
                      let t = new eR();
                      t.name = "route";
                      let i = e.map((e) => {
                        let [t, i] = (0, sD.project)(e);
                        return new N(t, 1.1, i);
                      });
                      if (i.length < 2) return t;
                      let n = new iy(i, !1, "centripetal", 0),
                        r = n.getLength(),
                        a = new tX(
                          new i4(n, Math.max(8, Math.ceil(r / 2)), 0.75, 8, !1),
                          new nt({
                            color: "#2563eb",
                            emissive: "#1d4ed8",
                            emissiveIntensity: 0.55,
                            roughness: 0.4,
                          }),
                        );
                      ((a.castShadow = !0), (a.name = "route-tube"), t.add(a));
                      let s = (e, t, i) => {
                          let a = [];
                          for (let s = 0.7 * e; s < r - 3; s += e) {
                            let e = s / r,
                              o = n.getPointAt(e),
                              l = n.getTangentAt(e),
                              h = new i2(
                                new iD(
                                  [
                                    new L(0, 1.4),
                                    new L(1.3, -0.5),
                                    new L(0.7, -0.5),
                                    new L(0, 0.5),
                                    new L(-0.7, -0.5),
                                    new L(-1.3, -0.5),
                                  ].map((e) => e.multiplyScalar(t)),
                                ),
                              );
                            (h.rotateX(-Math.PI / 2),
                              h.rotateY(Math.atan2(l.x, l.z) + Math.PI),
                              h.translate(o.x, i, o.z),
                              a.push(h));
                          }
                          return s8(a);
                        },
                        o = s(9, 1, 2.05);
                      if (o) {
                        let e = new tX(
                          o,
                          new tN({ color: "#ffffff", side: 2 }),
                        );
                        ((e.name = "route-chevrons"), t.add(e));
                      }
                      let l = new eR();
                      ((l.name = "route-floor"),
                        (l.visible = !1),
                        l.add(
                          new tX(
                            s6(e.map(sD.project), 0.7, 0.56 + 0.03),
                            new tN({ color: "#2563eb" }),
                          ),
                        ));
                      let h = s(4, 0.55, 0.56 + 0.05);
                      (h &&
                        l.add(new tX(h, new tN({ color: "#dbeafe", side: 2 }))),
                        t.add(l));
                      let c = i[i.length - 1],
                        u = new tX(
                          new ic(1.6, 5, 16),
                          new nt({
                            color: "#2563eb",
                            emissive: "#1d4ed8",
                            emissiveIntensity: 0.4,
                          }),
                        );
                      (u.rotateX(Math.PI),
                        u.position.set(c.x, 5.5, c.z),
                        (u.castShadow = !0),
                        t.add(u));
                      let d = new tX(new i3(2.1, 20, 14), u.material);
                      return (
                        d.position.set(c.x, 8.6, c.z),
                        (d.castShadow = !0),
                        t.add(d),
                        (t.userData = { length: r, curve: n }),
                        t
                      );
                    })(a.points)),
                    D.add(ea)),
                  (t.shadowMap.needsUpdate = !0),
                  (ei = i),
                  i && eE(!0));
              else {
                let e = ei;
                ((ei = i), e !== i && (i ? eE(void 0 !== e) : em()));
              }
              ed();
            },
          };
          let eP = 0,
            eL = () => {
              let e = E.clientWidth,
                i = E.clientHeight;
              if (!e || !i) return;
              ((I.aspect = e / i), I.updateProjectionMatrix(), t.setSize(e, i));
              let n = eM(),
                r = n.position.distanceTo(n.target);
              ((U.maxDistance = Math.max(1400, 1.5 * r)), K)
                ? ed()
                : (em(),
                  eP
                    ? I.position
                        .sub(U.target)
                        .multiplyScalar(r / eP)
                        .add(U.target)
                    : (I.position.copy(n.position), U.target.copy(n.target)),
                  (eP = r),
                  ei ? eE(!1) : ef(ep()));
            },
            eD = new ResizeObserver(eL);
          (eD.observe(E),
            U.addEventListener("change", () => {
              Y || ed();
            }),
            U.addEventListener("start", () => {
              (em(), (q = !0));
            }),
            U.addEventListener("end", () => {
              ((q = !1), ed());
            }));
          let eN = new Set(),
            eI = { x: 0, y: 0 },
            eO = !1,
            ez = (e) => {
              if (K) {
                (eC(), (eO = !0));
                return;
              }
              (eN.size ||
                ((eI = { x: e.clientX, y: e.clientY }), (eO = 0 !== e.button)),
                eN.add(e.pointerId),
                eN.size > 1 && (eO = !0));
            },
            ek = (e) => {
              eN.has(e.pointerId) &&
                Math.hypot(eI.x - e.clientX, eI.y - e.clientY) > 5 &&
                (eO = !0);
            },
            eV = (e) => {
              (eN.delete(e.pointerId), (eO = !0));
            },
            eH = (e) => {
              if (
                (eN.delete(e.pointerId),
                eO ||
                  eN.size ||
                  Math.hypot(eI.x - e.clientX, eI.y - e.clientY) > 5)
              )
                return;
              let i = t.domElement.getBoundingClientRect(),
                n = new nG();
              n.setFromCamera(
                new L(
                  ((e.clientX - i.left) / i.width) * 2 - 1,
                  (-(e.clientY - i.top) / i.height) * 2 + 1,
                ),
                I,
              );
              let r = n.intersectObjects(
                H.filter((e) => e.pick.visible).map((e) => e.pick),
              )[0];
              r && v.current(r.object.userData.id);
            },
            eG = (e) => {
              if (e.target === E) {
                if (K) {
                  if (" " === e.key) eC();
                  else if ("ArrowLeft" === e.key) eA(J - 0.1, !1);
                  else if ("ArrowRight" === e.key) eA(J + 0.1, !1);
                  else {
                    if ("Escape" !== e.key) return;
                    (em(), eE(!0), e.stopPropagation());
                  }
                  e.preventDefault();
                  return;
                }
                if ("+" === e.key || "=" === e.key) eb(0.8);
                else if ("-" === e.key) eb(1.25);
                else if ("r" === e.key.toLowerCase()) eS();
                else {
                  if (
                    ![
                      "ArrowUp",
                      "ArrowDown",
                      "ArrowLeft",
                      "ArrowRight",
                    ].includes(e.key)
                  )
                    return;
                  em();
                  let t = new N(
                    "ArrowLeft" === e.key ? -20 : 20 * ("ArrowRight" === e.key),
                    0,
                    "ArrowUp" === e.key ? -20 : 20 * ("ArrowDown" === e.key),
                  );
                  (I.position.add(t), U.target.add(t), ef(ep()));
                }
                e.preventDefault();
              }
            },
            eW = (e) => {
              (e.preventDefault(), y(!0));
            };
          return (
            t.domElement.addEventListener("webglcontextlost", eW),
            t.domElement.addEventListener("pointerdown", ez),
            t.domElement.addEventListener("pointermove", ek),
            t.domElement.addEventListener("pointerup", eH),
            t.domElement.addEventListener("pointercancel", eV),
            E.addEventListener("keydown", eG),
            eL(),
            () => {
              (em(),
                eD.disconnect(),
                U.dispose(),
                (_.current = null),
                E.removeEventListener("keydown", eG),
                t.domElement.removeEventListener("webglcontextlost", eW),
                t.domElement.removeEventListener("pointerdown", ez),
                t.domElement.removeEventListener("pointermove", ek),
                t.domElement.removeEventListener("pointerup", eH),
                t.domElement.removeEventListener("pointercancel", eV),
                D.traverse((e) => {
                  (e instanceof tX || e instanceof ie) &&
                    (e.geometry.dispose(),
                    (Array.isArray(e.material)
                      ? e.material
                      : [e.material]
                    ).forEach((e) => e.dispose()));
                }),
                G.forEach((e) => e.dispose()),
                k.dispose(),
                (C.current = 0),
                O.shadow.dispose(),
                t.dispose(),
                t.domElement.remove());
            }
          );
        }, [e]),
        (0, o.useEffect)(() => {
          _.current?.update(t, i, h, I, c);
        }, [i, t, e, h, I, c, p]),
        (0, o.useEffect)(() => {
          u &&
            u !== C.current &&
            c &&
            _.current?.walk() &&
            ((C.current = u), d?.());
        }, [u, c, d]),
        (0, o.useEffect)(() => {
          let e = () => _.current?.reset();
          return (
            window.addEventListener("soukmap:reset-view", e),
            () => window.removeEventListener("soukmap:reset-view", e)
          );
        }, []),
        x)
          ? (0, s.jsx)("div", {
              className: "map-loading",
              role: "status",
              children: {
                en: "3D is unavailable on this device. Switch to the 2D map to keep exploring.",
                fr: "La 3D est indisponible sur cet appareil. Continuez avec la carte 2D.",
                ar: "العرض الثلاثي الأبعاد غير متاح على هذا الجهاز. استعمل الخريطة الثنائية الأبعاد.",
              }[a],
            })
          : (0, s.jsxs)("div", {
              ref: f,
              className: "atlas-map three-map",
              "data-walking": M,
              tabIndex: 0,
              role: "region",
              "aria-label": {
                en: "3D map. Drag to orbit; right drag to pan. Arrow keys pan, plus and minus zoom, R resets.",
                fr: "Carte 3D. Glissez pour tourner, clic droit pour déplacer. Flèches : déplacer, + et − : zoom, R : réinitialiser.",
                ar: "خريطة ثلاثية الأبعاد. اسحب للدوران، واسحب بالزر الأيمن للتحريك. الأسهم للتحريك، و+ و− للتكبير والتصغير، وحرف R لإعادة الضبط.",
              }[a],
              children: [
                (0, s.jsxs)("div", {
                  className: "three-labels",
                  ref: m,
                  children: [
                    (0, s.jsxs)("svg", {
                      className: "gate-leaders",
                      "aria-hidden": "true",
                      children: [
                        sL.gates.map((e) =>
                          (0, s.jsx)(
                            "line",
                            { "data-leader": `gate:${e.slug}` },
                            e.slug,
                          ),
                        ),
                        I.map((e) =>
                          (0, s.jsx)(
                            "line",
                            {
                              "data-leader": `zone:${e.id}`,
                              style: { stroke: e.color },
                            },
                            e.id,
                          ),
                        ),
                      ],
                    }),
                    I.map((e) =>
                      e.chip
                        ? (0, s.jsxs)(
                            "button",
                            {
                              "data-zone": e.id,
                              "data-sector-chip": e.place.id,
                              className: "sector-chip three-sector-chip",
                              style: { "--chip-color": e.color },
                              "aria-label": e.name,
                              title: e.name,
                              onClick: () => r(e.place.id),
                              children: [
                                (0, s.jsx)("span", {
                                  className: "sector-letter",
                                  style: { "--family-color": e.color },
                                  "aria-hidden": "true",
                                  children: e.label,
                                }),
                                e.short &&
                                  (0, s.jsx)("span", {
                                    className: "sector-name",
                                    dir: "auto",
                                    children: e.short,
                                  }),
                              ],
                            },
                            e.id,
                          )
                        : (0, s.jsxs)(
                            "button",
                            {
                              "data-zone": e.id,
                              "data-zone-badge": e.place.id,
                              className: `three-zone-badge ${e.emoji ? "availability-marker" : "three-zone-name"}${i === e.place.id ? " is-selected" : ""}`,
                              "aria-label": e.name,
                              title: e.name,
                              onClick: () => r(e.place.id),
                              children: [
                                e.emoji &&
                                  (0, s.jsx)("span", {
                                    className: "availability-symbol",
                                    style: {
                                      "--availability-color": e.color,
                                    },
                                    "aria-hidden": "true",
                                    children: e.emoji,
                                  }),
                                (0, s.jsxs)("span", {
                                  className: e.emoji
                                    ? "availability-label"
                                    : void 0,
                                  children: [
                                    e.emoji &&
                                      e.letter &&
                                      (0, s.jsx)("b", { children: e.letter }),
                                    e.label,
                                  ],
                                }),
                              ],
                            },
                            e.id,
                          ),
                    ),
                    oi.namedAisles.map((e) =>
                      (0, s.jsx)(
                        "span",
                        {
                          "data-board-name": `aisle:${e.id}`,
                          className: "three-board-name",
                          dir: "auto",
                          "aria-hidden": "true",
                          children: e.name[a],
                        },
                        e.id,
                      ),
                    ),
                    oi.squares.map((e) =>
                      (0, s.jsx)(
                        "span",
                        {
                          "data-board-name": `square:${e.id}`,
                          className: "three-board-name is-square",
                          dir: "auto",
                          "aria-hidden": "true",
                          children: e.name[a],
                        },
                        e.id,
                      ),
                    ),
                    p.map((e) => {
                      let t = e.label[a];
                      return (0, s.jsx)(
                        "span",
                        {
                          "data-evidence-pin": e.id,
                          className: `evidence-pin three-evidence is-${e.source}`,
                          role: "img",
                          "aria-label": t,
                          title: t,
                          children: (0, s.jsx)("span", {
                            "aria-hidden": "true",
                            children: e.icon,
                          }),
                        },
                        e.id,
                      );
                    }),
                    D.map((e) =>
                      (0, s.jsx)(
                        "button",
                        {
                          "data-service": e.id,
                          className: `service-pin three-service${i === e.id ? " is-selected" : ""}`,
                          title: e.name[a],
                          "aria-label": e.name[a],
                          onClick: () => r(e.id),
                          children: (0, s.jsx)("span", {
                            "aria-hidden": "true",
                            children: e.icon,
                          }),
                        },
                        e.id,
                      ),
                    ),
                    sL.gates.map((e) =>
                      (0, s.jsx)(
                        "button",
                        {
                          "data-gate": e.slug,
                          className: "gate-target",
                          title: e.name[a],
                          "aria-label": e.name[a],
                          onClick: () => r(e.slug),
                          children: (0, s.jsx)("span", {
                            dir: "ltr",
                            className: `gate-pin ${i === e.slug ? "selected" : ""} ${n === e.slug ? "saved" : ""}`,
                            children: (0, sL.gateMark)(e),
                          }),
                        },
                        e.slug,
                      ),
                    ),
                  ],
                }),
                M &&
                  (0, s.jsxs)("div", {
                    className: "walk-overlay",
                    role: "group",
                    dir: "ltr",
                    "aria-label": {
                      en: "3D walk along the route",
                      fr: "Parcours 3D de l’itinéraire",
                      ar: "جولة ثلاثية الأبعاد على المسار",
                    }[a],
                    children: [
                      (0, s.jsx)("button", {
                        className: "walk-step",
                        onClick: () => _.current?.nudgeWalk(-0.1),
                        "aria-label": {
                          en: "Go back a little",
                          fr: "Reculer un peu",
                          ar: "ارجع قليلاً",
                        }[a],
                        children: (0, s.jsx)(om, {
                          size: 18,
                          fill: "currentColor",
                        }),
                      }),
                      (0, s.jsx)("button", {
                        className: "walk-play",
                        "data-walk-state": E,
                        onClick: () => _.current?.toggleWalk(),
                        "aria-label":
                          "playing" === E
                            ? { en: "Pause", fr: "Pause", ar: "إيقاف مؤقت" }[a]
                            : "ended" === E
                              ? {
                                  en: "Walk it again",
                                  fr: "Revoir le parcours",
                                  ar: "أعد الجولة",
                                }[a]
                              : {
                                  en: "Continue",
                                  fr: "Continuer",
                                  ar: "تابع",
                                }[a],
                        children:
                          "playing" === E
                            ? (0, s.jsx)(oh, {
                                size: 20,
                                fill: "currentColor",
                              })
                            : "ended" === E
                              ? (0, s.jsx)(og.RotateCcw, { size: 20 })
                              : (0, s.jsx)(ou, {
                                  size: 20,
                                  fill: "currentColor",
                                }),
                      }),
                      (0, s.jsx)("button", {
                        className: "walk-step",
                        onClick: () => _.current?.nudgeWalk(0.1),
                        "aria-label": {
                          en: "Go forward a little",
                          fr: "Avancer un peu",
                          ar: "تقدّم قليلاً",
                        }[a],
                        children: (0, s.jsx)(oa, {
                          size: 18,
                          fill: "currentColor",
                        }),
                      }),
                      (0, s.jsx)("input", {
                        ref: g,
                        className: "walk-scrub",
                        type: "range",
                        min: 0,
                        max: 1e3,
                        step: 1,
                        defaultValue: 0,
                        "aria-label": {
                          en: "Position along the route",
                          fr: "Position sur l’itinéraire",
                          ar: "الموضع على المسار",
                        }[a],
                        onChange: (e) =>
                          _.current?.seekWalk(
                            Number(e.currentTarget.value) / 1e3,
                            !0,
                          ),
                      }),
                      (0, s.jsx)("button", {
                        className: "walk-exit",
                        onClick: () => _.current?.stopWalk(),
                        "aria-label": {
                          en: "Close the 3D walk",
                          fr: "Fermer le parcours 3D",
                          ar: "أغلق الجولة ثلاثية الأبعاد",
                        }[a],
                        children: (0, s.jsx)(o_.X, { size: 20 }),
                      }),
                    ],
                  }),
                (0, s.jsxs)("div", {
                  className: "map-zoom",
                  children: [
                    (0, s.jsx)("button", {
                      "aria-label": {
                        en: "Zoom in",
                        fr: "Agrandir",
                        ar: "تكبير",
                      }[a],
                      onClick: () => _.current?.zoom(0.8),
                      children: (0, s.jsx)(op, { size: 18 }),
                    }),
                    (0, s.jsx)("button", {
                      "aria-label": {
                        en: "Zoom out",
                        fr: "Réduire",
                        ar: "تصغير",
                      }[a],
                      onClick: () => _.current?.zoom(1.25),
                      children: (0, s.jsx)(oo, { size: 18 }),
                    }),
                    (0, s.jsx)("button", {
                      "aria-label": {
                        en: "Reset map",
                        fr: "Recentrer la carte",
                        ar: "توسيط الخريطة",
                      }[a],
                      onClick: () => _.current?.reset(),
                      children: (0, s.jsx)(og.RotateCcw, { size: 16 }),
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "three-help",
                  children: [
                    {
                      en: "Drag to orbit · Right-drag to pan · Scroll to zoom",
                      fr: "Glisser : tourner · Clic droit : déplacer · Molette : zoom",
                      ar: "اسحب للدوران · الزر الأيمن للتحريك · مرّر للتكبير",
                    }[a],
                    (0, s.jsx)("br", {}),
                    (0, s.jsx)("span", {
                      children: {
                        en: "Heights and shopfronts are illustrative. Routes follow mapped aisles.",
                        fr: "Hauteurs et façades données à titre indicatif. Les itinéraires suivent les allées cartographiées.",
                        ar: "الارتفاعات والواجهات للتوضيح فقط. المسارات تتبع الممرات المرسومة.",
                      }[a],
                    }),
                  ],
                }),
                (0, s.jsx)("span", {
                  className: "three-attribution",
                  dir: "ltr",
                  children: "© OpenStreetMap contributors",
                }),
              ],
            });
      },
    ],
    56054,
  );
};
