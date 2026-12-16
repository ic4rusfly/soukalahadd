// chunk: 3omcm7y3hbp42.js
// turbopack module id(s): 9308, 28600
// source: https://soukmap.com/_next/static/immutable/chunks/3omcm7y3hbp42.js
(e) => {
  "use strict";
  var r = e.i(30592),
    t = e.i(11013),
    a = e.i(7929),
    n = e.i(44278),
    s = e.i(23282),
    o = e.i(47941);
  let i = (0, s.fromText)(n.b);
  i.source;
  let l = [
      {
        id: "vetements",
        name: (0, o.tr)(
          "Clothing and shoes",
          "Pavillon Vêtements – chaussures",
          "جناح الملابس والأحذية",
        ),
        color: "#e8673f",
        categories: [
          "clothing",
          "shoes",
          "traditional-clothing",
          "second-hand-clothes",
          "second-hand-shoes",
        ],
      },
      {
        id: "fruits",
        name: (0, o.tr)(
          "Fruit and vegetables",
          "Pavillon Fruits et légumes",
          "جناح الخضر والفواكه",
        ),
        color: "#3fae5a",
        categories: ["fruits-vegetables"],
      },
      {
        id: "artisanat",
        name: (0, o.tr)("Crafts", "Artisanat", "الصناعة التقليدية"),
        color: "#58a7d4",
        categories: [
          "handicrafts-decor",
          "copper-decoration",
          "carpet-store",
          "souvenir-shop",
          "leather-bags",
        ],
      },
      {
        id: "epices-olives",
        name: (0, o.tr)(
          "Spices and olives",
          "Épices et olives",
          "التوابل والزيتون",
        ),
        color: "#7f9566",
        categories: ["olives-pickles", "spices-herbs"],
      },
      {
        id: "boucheries",
        name: (0, o.tr)(
          "Butchers and poultry",
          "Pavillon Boucheries et poulets",
          "جناح الجزارة والدواجن",
        ),
        color: "#dc3350",
        categories: ["meat-poultry"],
      },
      {
        id: "restaurants-poissons",
        name: (0, o.tr)(
          "Fish restaurants",
          "Pavillon Restaurants poissons",
          "جناح مطاعم السمك",
        ),
        color: "#d92a7a",
        categories: ["cafe-restaurant", "fish-seafood"],
      },
      {
        id: "activites-divers",
        name: (0, o.tr)("Various trades", "Activités diverses", "أنشطة متنوعة"),
        color: "#5d5698",
        categories: [],
      },
      {
        id: "couturiers-or",
        name: (0, o.tr)(
          "Tailors, gold and silver",
          "Pavillon Couturiers / or et argent",
          "جناح الخياطين والذهب والفضة",
        ),
        color: "#e9c24a",
        categories: ["clothing-alterations-tailor", "jewelry"],
      },
      {
        id: "produits-alimentaires",
        name: (0, o.tr)(
          "Groceries",
          "Produits alimentaires",
          "المواد الغذائية",
        ),
        color: "#4fc6c4",
        categories: [
          "dates-dried-fruits",
          "honey-argan-amlou-natural-cosmetics",
        ],
      },
      {
        id: "epices",
        name: (0, o.tr)("Spices", "Épices", "التوابل"),
        color: "#6f5751",
        categories: ["spices-herbs"],
      },
      {
        id: "vente-poissons",
        name: (0, o.tr)("Fish market", "Vente de poissons", "بيع السمك"),
        color: "#d76cb9",
        categories: ["fish-seafood"],
      },
      {
        id: "electroniques",
        name: (0, o.tr)("Electronics", "Électronique", "الإلكترونيات"),
        color: "#9a95a0",
        categories: ["electronics", "gaming-store"],
      },
      {
        id: "menuiserie",
        name: (0, o.tr)(
          "Joinery and furniture",
          "Menuiserie et ameublement",
          "النجارة والأثاث",
        ),
        color: "#a2563a",
        categories: ["furniture-decor", "household-kitchen"],
      },
    ],
    u = new Map(l.map((e) => [e.id, e])),
    c = (e) => (e && u.get(e)) || null,
    g = (e) => c(e)?.color ?? null,
    m = i.blockUses,
    d = (e) => m[e] ?? null,
    f = i.traced.map((e) => ({ id: e.id, use: e.use, ring: e.ring })),
    h = ([e, , r]) => ({ en: e, fr: e, ar: r }),
    p = i.aisles.map((e) => ({ id: e.id, name: h(e.name), line: e.line })),
    b = i.squares.map((e) => ({ id: e.id, name: h(e.name), at: e.at })),
    y = i.toilets,
    C = i.landmarks,
    M = i.access,
    v = i.yard,
    j = i.yardWall;
  (i.cornerGate,
    e.s(
      [
        "accessPoints",
        0,
        M,
        "aisleAlong",
        0,
        function (e, r = 6, t = 0.7) {
          let n = [];
          for (let r = 0; r < e.length - 1; r++) {
            let [t, s] = (0, a.project)(e[r]),
              [o, i] = (0, a.project)(e[r + 1]),
              l = Math.max(1, Math.ceil(Math.hypot(o - t, i - s) / 3));
            for (let t = 0; t < l; t++)
              n.push([
                e[r][0] + ((e[r + 1][0] - e[r][0]) * t) / l,
                e[r][1] + ((e[r + 1][1] - e[r][1]) * t) / l,
              ]);
          }
          e.length && n.push(e[e.length - 1]);
          let s = null;
          for (let e of p) {
            let o =
              n.filter(
                (t) =>
                  (function (e, r) {
                    let [t, n] = (0, a.project)(e),
                      s = 1 / 0;
                    for (let e = 0; e < r.length - 1; e++) {
                      let [o, i] = (0, a.project)(r[e]),
                        [l, u] = (0, a.project)(r[e + 1]),
                        c = l - o,
                        g = u - i,
                        m = c * c + g * g || 1,
                        d = Math.max(
                          0,
                          Math.min(1, ((t - o) * c + (n - i) * g) / m),
                        );
                      s = Math.min(s, Math.hypot(t - o - d * c, n - i - d * g));
                    }
                    return s;
                  })(t, e.line) <= r,
              ).length / n.length;
            o >= t && (!s || o > s.on) && (s = { aisle: e, on: o });
          }
          return s?.aisle ?? null;
        },
        "aisleLabel",
        0,
        function (e) {
          let r = e.line.map(a.project),
            t = r
              .slice(1)
              .map((e, t) => Math.hypot(e[0] - r[t][0], e[1] - r[t][1])),
            n = t.reduce((e, r) => e + r, 0),
            s = 0,
            o = 0;
          for (; o < t.length - 1 && s + t[o] < n / 2;) s += t[o++];
          let i = t[o] ? (n / 2 - s) / t[o] : 0,
            l = e.line[o],
            u = e.line[o + 1] ?? l,
            c = [l[0] + (u[0] - l[0]) * i, l[1] + (u[1] - l[1]) * i],
            g =
              (180 * Math.atan2(r[o + 1][1] - r[o][1], r[o + 1][0] - r[o][0])) /
              Math.PI;
          return (
            g > 90 ? (g -= 180) : g < -90 && (g += 180),
            { at: c, angle: g, length: n }
          );
        },
        "blockUse",
        0,
        d,
        "colorOfUse",
        0,
        g,
        "namedAisles",
        0,
        p,
        "officialUse",
        0,
        c,
        "officialUses",
        0,
        l,
        "signLandmarks",
        0,
        C,
        "signToilets",
        0,
        y,
        "squares",
        0,
        b,
        "tracedBlocks",
        0,
        f,
        "westYard",
        0,
        v,
        "yardWalls",
        0,
        j,
      ],
      28600,
    ));
  var w = e.i(32332);
  let A = ["path", "footway", "pedestrian", "steps"],
    B = (e) => e.map(([e, r]) => [r, e]),
    T = new WeakMap();
  function k(e) {
    let r = e?.features.find((e) => "way/362660313" === e.id);
    return r?.geometry.type === "Polygon" ? r.geometry.coordinates[0] : [];
  }
  function N(e) {
    return (
      a.projectPlaces.find((r) =>
        r.rings.some((r) =>
          (0, a.pointInRing)(
            e,
            r.map(([e, r]) => [r, e]),
          ),
        ),
      )?.id ?? null
    );
  }
  function S(e) {
    let r = e.slice(0, -1),
      t = [
        r.reduce((e, r) => e + r[0], 0) / r.length,
        r.reduce((e, r) => e + r[1], 0) / r.length,
      ],
      a = [t, ...r.map(([e, r]) => [(e + t[0]) / 2, (r + t[1]) / 2])],
      n = new Map();
    for (let e of a) {
      let r = N(e);
      r && n.set(r, (n.get(r) ?? 0) + 1);
    }
    let [s] = [...n].sort((e, r) => r[1] - e[1]);
    return s && s[1] / a.length >= 0.4 ? s[0] : null;
  }
  let P = {
      food: "#8a9a3c",
      clothes: "#d0583f",
      accessories: "#b14f9a",
      home: "#a8683a",
      electronics: "#2f8f8a",
      services: "#8a8f99",
      animals: "#7d6b8f",
    },
    E = { mostly: 4, many: 3, some: 2, rare: 1 };
  function D(e, t = 3) {
    let a = w.zones.find((r) => r.id === e)?.lead;
    return [
      ...new Set(
        r.categoryAreas
          .filter((r) => r.areaSlug === e)
          .sort(
            (e, r) =>
              Number(r.categorySlug === a) - Number(e.categorySlug === a) ||
              E[r.strength] - E[e.strength],
          )
          .map((e) => e.categorySlug),
      ),
    ]
      .slice(0, t)
      .map((e) => r.categories.find((r) => r.slug === e))
      .filter(Boolean);
  }
  let z = (e) =>
    (w.zones.find((r) => r.id === e)?.lead === null
      ? null
      : D(e, 1)[0]?.emoji) ?? "🛍️";
  e.s(
    [
      "blockColor",
      0,
      (e) => g(e.use) ?? "#c9bca6",
      "familyColors",
      0,
      P,
      "floorPlan",
      0,
      function (e) {
        let r = T.get(e);
        if (r) return r;
        let t = k(e),
          n = (e) => {
            let [r, n] = e
              .slice(0, -1)
              .reduce(
                (e, r, t, a) => [
                  e[0] + r[0] / a.length,
                  e[1] + r[1] / a.length,
                ],
                [0, 0],
              );
            return (0, a.pointInRing)([n, r], t);
          },
          s = [],
          o = [];
        for (let r of e.features) {
          let e = r.properties;
          if (
            "Polygon" === r.geometry.type &&
            e.building &&
            n(r.geometry.coordinates[0])
          ) {
            let t = B(r.geometry.coordinates[0]),
              a =
                "retail" === e.building
                  ? "stalls"
                  : "roof" === e.building
                    ? "canopy"
                    : "hall";
            s.push({
              id: String(r.id),
              kind: a,
              ring: t,
              sector: "hall" === a ? null : S(t),
              building: e.building,
              use: "canopy" === a ? null : d(String(r.id)),
              source: "osm",
            });
          }
          "LineString" === r.geometry.type &&
            A.includes(e.highway) &&
            "private" !== e.access &&
            r.geometry.coordinates.some(([e, r]) =>
              (0, a.pointInRing)([r, e], t),
            ) &&
            o.push({
              id: String(r.id),
              line: B(r.geometry.coordinates),
              covered: "building_passage" === e.tunnel || "yes" === e.covered,
            });
        }
        for (let e of f)
          s.push({
            id: e.id,
            kind: "stalls",
            ring: e.ring,
            sector: S(e.ring),
            use: e.use,
            source: "sign",
          });
        let i = { boundary: B(t), blocks: s, aisles: o };
        return (T.set(e, i), i);
      },
      "marketBoundary",
      0,
      k,
      "sectorAt",
      0,
      N,
      "sectorColor",
      0,
      (e) =>
        (e &&
          (g(w.zones.find((r) => r.id === e)?.uses[0]?.use) ??
            P[
              (function (e) {
                let a = new Map();
                for (let n of r.categoryAreas.filter((r) => r.areaSlug === e)) {
                  let e = t.categoryFamilies.find((e) =>
                    e.slugs.includes(n.categorySlug),
                  )?.id;
                  e && a.set(e, (a.get(e) ?? 0) + E[n.strength]);
                }
                return [...a].sort((e, r) => r[1] - e[1])[0]?.[0] ?? null;
              })(e) ?? ""
            ])) ||
        "#b9ab93",
      "sectorHighlights",
      0,
      D,
      "zoneIcon",
      0,
      (e) => w.zones.find((r) => r.id === e)?.letter ?? z(e),
      "zoneShortName",
      0,
      (e, r) => {
        let t = w.zones.find((r) => r.id === e);
        return t ? (t.letter ? `${z(e)} ${t.short[r]}` : t.short[r]) : e;
      },
      "zoneTitle",
      0,
      (e, r) => {
        let t = w.zones.find((r) => r.id === e)?.letter ?? null,
          a = r.indexOf(" – ");
        return t && a > 0
          ? { letter: t, label: r.slice(0, a), trade: r.slice(a + 3) }
          : { letter: null, label: "", trade: r };
      },
    ],
    9308,
  );
};
