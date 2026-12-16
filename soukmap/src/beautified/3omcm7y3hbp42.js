(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  7929,
  (e) => {
    "use strict";
    var r = e.i(25005),
      t = e.i(32332),
      a = e.i(30592);
    let n = [
        "#9fa984",
        "#d5a478",
        "#c3a991",
        "#bd9b84",
        "#b3b79b",
        "#b6b8a7",
        "#a5b8b5",
        "#ccb794",
        "#afaf96",
        "#c8aca0",
        "#c9c29d",
        "#b1bec2",
      ],
      s = t.zones.map((e, r) => {
        let t = a.areas.find((r) => r.slug === e.id);
        return {
          id: e.id,
          name: e.name,
          description: t?.description ?? e.short,
          rings: e.rings,
          color: n[r % n.length],
          categorySlugs: [
            ...new Set(
              a.categoryAreas
                .filter((r) => r.areaSlug === e.id)
                .map((e) => e.categorySlug),
            ),
          ],
        };
      });
    e.s([
      "directionsUrl",
      0,
      function (e) {
        return `https://www.google.com/maps/dir/?api=1&destination=${e.join(",")}&travelmode=walking`;
      },
      "pointInRing",
      0,
      function ([e, r], t) {
        let a = !1;
        for (let n = 0, s = t.length - 1; n < t.length; s = n++) {
          let [o, i] = t[n],
            [l, u] = t[s];
          i > e != u > e && r < ((l - o) * (e - i)) / (u - i) + o && (a = !a);
        }
        return a;
      },
      "project",
      0,
      function ([e, t]) {
        return [
          (t - r.SOUK_CENTER[1]) *
            111320 *
            Math.cos((r.SOUK_CENTER[0] * Math.PI) / 180),
          -(111320 * (e - r.SOUK_CENTER[0])),
        ];
      },
      "projectPlaces",
      0,
      s,
    ]);
  },
  11013,
  10162,
  (e) => {
    "use strict";
    var r = e.i(30592),
      t = e.i(47941);
    let a = [
        {
          id: "food",
          name: (0, t.tr)(
            "Food & drink",
            "Alimentation et restauration",
            "الأغذية والمشروبات",
          ),
          slugs: [
            "fruits-vegetables",
            "olives-pickles",
            "dates-dried-fruits",
            "meat-poultry",
            "fish-seafood",
            "spices-herbs",
            "honey-argan-amlou-natural-cosmetics",
            "grain-mill",
            "cafe-restaurant",
          ],
        },
        {
          id: "clothes",
          name: (0, t.tr)(
            "Clothing, shoes & textiles",
            "Vêtements, chaussures et tissus",
            "الملابس والأحذية والأقمشة",
          ),
          slugs: [
            "clothing",
            "shoes",
            "traditional-clothing",
            "leather-bags",
            "fabrics-textiles",
            "clothing-alterations-tailor",
            "second-hand-clothes",
            "second-hand-shoes",
          ],
        },
        {
          id: "accessories",
          name: (0, t.tr)(
            "Jewelry & perfume",
            "Bijoux et parfums",
            "المجوهرات والعطور",
          ),
          slugs: ["jewelry", "perfumery"],
        },
        {
          id: "home",
          name: (0, t.tr)(
            "Home, crafts & souvenirs",
            "Maison, artisanat et souvenirs",
            "المنزل والصناعة التقليدية والتذكارات",
          ),
          slugs: [
            "household-kitchen",
            "furniture-decor",
            "carpet-store",
            "handicrafts-decor",
            "copper-decoration",
            "souvenir-shop",
          ],
        },
        {
          id: "electronics",
          name: (0, t.tr)(
            "Electronics & gaming",
            "Électronique et jeux vidéo",
            "الإلكترونيات وألعاب الفيديو",
          ),
          slugs: ["electronics", "gaming-store"],
        },
        {
          id: "services",
          name: (0, t.tr)(
            "Services & rest areas",
            "Services et espaces de repos",
            "الخدمات وأماكن الاستراحة",
          ),
          slugs: [
            "postal-bank",
            "money-transfer-service",
            "optician",
            "seating-area",
          ],
        },
        {
          id: "animals",
          name: (0, t.tr)(
            "Birds, fish & pets",
            "Oiseaux, poissons et animaux de compagnie",
            "الطيور والأسماك والحيوانات الأليفة",
          ),
          slugs: ["birds-pets", "ornamental-fish-birds"],
        },
      ],
      n = {
        electronics: [
          "phone",
          "mobile",
          "smartphone",
          "charger",
          "téléphone",
          "portable",
          "chargeur",
          "هاتف",
          "تلفون",
          "بورطابل",
        ],
        optician: ["glasses", "sunglasses", "lunettes", "optique", "نظارات"],
        jewelry: [
          "gold",
          "silver",
          "ring",
          "argent",
          "bague",
          "bijouterie",
          "ذهب",
          "فضة",
          "خاتم",
        ],
        "money-transfer-service": [
          "exchange",
          "cash",
          "change",
          "bureau de change",
          "صرف",
        ],
        "postal-bank": [
          "bank",
          "atm",
          "banque",
          "poste",
          "guichet",
          "distributeur",
          "بنك",
          "بريد",
          "شباك",
        ],
        "cafe-restaurant": [
          "food",
          "eat",
          "tea",
          "coffee",
          "manger",
          "thé",
          "café",
          "أكل",
          "شاي",
          "قهوة",
          "مطعم",
        ],
        "spices-herbs": [
          "saffron",
          "cumin",
          "safran",
          "épice",
          "زعفران",
          "كمون",
        ],
        "honey-argan-amlou-natural-cosmetics": [
          "argan",
          "oil",
          "huile",
          "soap",
          "savon",
          "cosmetics",
          "cosmétiques",
          "beauty",
          "beauté",
          "أركان",
          "زيت",
          "صابون",
          "تجميل",
        ],
        "carpet-store": ["rug", "kilim", "tapis", "زربية"],
        "traditional-clothing": [
          "djellaba",
          "kaftan",
          "caftan",
          "babouche",
          "جلابة",
          "قفطان",
        ],
        "leather-bags": ["bag", "belt", "sac", "ceinture", "حقيبة"],
        "household-kitchen": [
          "tajine",
          "tagine",
          "pot",
          "plate",
          "marmite",
          "طاجين",
        ],
        "fruits-vegetables": ["خضروات", "خضرة", "فاكهة"],
        "dates-dried-fruits": [
          "nuts",
          "almonds",
          "walnuts",
          "noix",
          "amandes",
          "مكسرات",
          "لوز",
          "تمر",
        ],
        "meat-poultry": [
          "butcher",
          "chicken",
          "boucherie",
          "boucher",
          "poulet",
          "لحم",
          "دجاج",
          "جزار",
        ],
        "fish-seafood": ["poissonnerie", "حوت"],
        "clothing-alterations-tailor": [
          "sewing",
          "tailleur",
          "couturier",
          "خياط",
        ],
        "second-hand-clothes": ["thrift", "fripe", "friperie", "بال", "بالات"],
        "gaming-store": ["games", "console", "playstation", "بلايستيشن"],
      },
      s = { mostly: 4, many: 3, some: 2, rare: 1 };
    e.s(
      [
        "categoryFamilies",
        0,
        a,
        "getCategoryCoverage",
        0,
        function (e) {
          return r.areas
            .flatMap((t) => {
              let a = [
                ...new Set(
                  r.categoryAreas
                    .filter(
                      (r) => r.categorySlug === e && r.areaSlug === t.slug,
                    )
                    .map((e) => e.strength),
                ),
              ].sort((e, r) => s[r] - s[e]);
              return a.length ? [{ ...t, strengths: a }] : [];
            })
            .sort((e, r) => s[r.strengths[0]] - s[e.strengths[0]]);
        },
        "searchCategories",
        0,
        function (e) {
          let s = (0, t.normalizeSearch)(e),
            o = a
              .filter((e) =>
                Object.values(e.name).some((e) =>
                  (0, t.normalizeSearch)(e).includes(s),
                ),
              )
              .flatMap((e) => e.slugs),
            i =
              s.length >= 3
                ? Object.entries(n)
                    .filter(([, e]) =>
                      e.some(
                        (e) =>
                          (0, t.normalizeSearch)(e).startsWith(s) ||
                          s.startsWith((0, t.normalizeSearch)(e)),
                      ),
                    )
                    .map(([e]) => e)
                : [];
          return r.categories.filter(
            (e) =>
              !s ||
              Object.values(e.name).some((e) =>
                (0, t.normalizeSearch)(e).includes(s),
              ) ||
              o.includes(e.slug) ||
              i.includes(e.slug),
          );
        },
      ],
      11013,
    );
    var o = e.i(12652);
    e.s(["coverageColors", () => o.strengthColors], 10162);
  },
  9308,
  28600,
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
          name: (0, o.tr)(
            "Various trades",
            "Activités diverses",
            "أنشطة متنوعة",
          ),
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
                        s = Math.min(
                          s,
                          Math.hypot(t - o - d * c, n - i - d * g),
                        );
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
                (180 *
                  Math.atan2(r[o + 1][1] - r[o][1], r[o + 1][0] - r[o][0])) /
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
                  for (let n of r.categoryAreas.filter(
                    (r) => r.areaSlug === e,
                  )) {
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
  },
  25005,
  (e) => {
    "use strict";
    e.s([
      "GUIDE_SECTOR_POLYGONS",
      0,
      [
        {
          id: "sector-a",
          coordinates: [
            [
              [30.41167467674608, -9.578946232795715],
              [30.412403321104783, -9.579335153102875],
              [30.412037843026965, -9.580051302909853],
              [30.41144104676839, -9.579670429229738],
            ],
            [
              [30.41093330444317, -9.581087976694109],
              [30.411408662370906, -9.58136022090912],
              [30.41192218512236, -9.58020955324173],
              [30.41134620671689, -9.579862207174301],
            ],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-b",
          coordinates: [
            [30.412003145669964, -9.57774192094803],
            [30.41222405196546, -9.577837139368059],
            [30.412293446510056, -9.577654749155046],
            [30.412396381660354, -9.57770571112633],
            [30.411947629873136, -9.579088389873506],
            [30.41166079775313, -9.578896611928942],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-c",
          coordinates: [
            [30.412081792994773, -9.577446877956392],
            [30.411996206197085, -9.577732533216478],
            [30.412236774302325, -9.577842503786089],
            [30.412326987188937, -9.577564895153047],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-d",
          coordinates: [
            [30.41224718348579, -9.578140228986742],
            [30.412812747452833, -9.57844600081444],
            [30.412403321104783, -9.579333811998369],
            [30.411951099611354, -9.579087048768999],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-e",
          coordinates: [
            [30.413711397568072, -9.579085707664492],
            [30.41335055063949, -9.579882323741915],
            [30.412405634252817, -9.579331129789354],
            [30.4128231565749, -9.578413814306261],
            [30.413093793358737, -9.578554630279541],
            [30.412983919541237, -9.578817486763],
            [30.413164343850003, -9.578905999660494],
            [30.413211763004018, -9.57880273461342],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-f",
          coordinates: [
            [30.41345811092121, -9.578860402107239],
            [30.41353444395248, -9.578657895326616],
            [30.414224908204897, -9.579040110111238],
            [30.41414394950011, -9.579230546951296],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-g",
          coordinates: [
            [30.414302397188003, -9.578640460968018],
            [30.41468405844591, -9.578844308853151],
            [30.414522141730895, -9.579225182533266],
            [30.414156671586728, -9.579010605812075],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-h",
          coordinates: [
            [30.413716023802102, -9.579079002141953],
            [30.4142006206005, -9.579372704029085],
            [30.413844401708484, -9.580180048942568],
            [30.41335864657879, -9.579889029264452],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-i",
          coordinates: [
            [30.412396381660354, -9.579325765371324],
            [30.412863636483433, -9.579618126153948],
            [30.412516665293943, -9.580358415842058],
            [30.412030903556555, -9.580039232969284],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-j",
          coordinates: [
            [30.41385943694774, -9.580153226852419],
            [30.41288214157892, -9.579593986272814],
            [30.412521291584586, -9.580358415842058],
            [30.413500903688522, -9.58095520734787],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-k",
          coordinates: [
            [30.41384671482237, -9.580768793821337],
            [30.41364547370958, -9.580648094415665],
            [30.41322217208354, -9.581527858972551],
            [30.413409535324792, -9.581651240587234],
          ],
          color: "#90A4AE",
        },
        {
          id: "sector-l",
          coordinates: [
            [30.41345811092121, -9.580973982810976],
            [30.41321060643958, -9.58151310682297],
            [30.41173481902609, -9.580585062503816],
            [30.41199851935479, -9.580027163028719],
          ],
          color: "#90A4AE",
        },
        {
          id: "gate-2-square",
          coordinates: [
            [30.411438733597485, -9.57966908812523],
            [30.411338110610647, -9.579922556877138],
            [30.411875921922146, -9.580213576555252],
            [30.411968448300644, -9.580001682043077],
          ],
          color: "#90A4AE",
        },
        {
          id: "gate-6-square",
          coordinates: [
            [30.413343611262388, -9.578565359115602],
            [30.4131423691123, -9.578448683023455],
            [30.412980449839736, -9.578825533390047],
            [30.413172439804775, -9.578932821750643],
          ],
          color: "#90A4AE",
        },
      ],
      "SOUK_CENTER",
      0,
      [30.412843, -9.579604],
    ]);
  },
  87588,
  (e) => {
    "use strict";
    var r = e.i(12652),
      t = e.i(7929);
    function a(e) {
      let r = e.slice(0, -1),
        a = e.map(([e, r]) => [r, e]),
        n = [
          r.reduce((e, r) => e + r[0], 0) / r.length,
          r.reduce((e, r) => e + r[1], 0) / r.length,
        ],
        s = Math.min(...r.map((e) => e[0])),
        o = Math.max(...r.map((e) => e[0])),
        i = Math.min(...r.map((e) => e[1])),
        l = Math.max(...r.map((e) => e[1])),
        u = [];
      for (let e = 1; e < 12; e++)
        for (let r = 1; r < 12; r++) {
          let n = [s + ((o - s) * e) / 12, i + ((l - i) * r) / 12];
          (0, t.pointInRing)(n, a) && u.push(n);
        }
      return (
        u.sort(
          (e, r) =>
            Math.hypot(e[0] - n[0], e[1] - n[1]) -
            Math.hypot(r[0] - n[0], r[1] - n[1]),
        ),
        (0, t.pointInRing)(n, a) ? [n, ...u] : u
      );
    }
    e.s([
      "zoneAppearance",
      0,
      function (e, t, a, n = !1) {
        return {
          fillColor: a ? r.strengthColors[a] : t ? "#2563EB" : e.color,
          fillOpacity: a ? (t ? 0.6 : 0.45) : t ? 0.48 : n ? 0.25 : 0.05,
          color: "transparent",
          stroke: !1,
          weight: 0,
          className: `soft-zone${a ? " soft-zone-availability" : ""}${t ? " soft-zone-selected" : ""}`,
        };
      },
      "zoneBlur",
      0,
      function (e, r) {
        return r ? Math.min(9, 4 + 1.1 * Math.max(0, e - 16)) : 1.5;
      },
      "zoneLabelCandidates",
      0,
      a,
      "zoneLabelPoint",
      0,
      function (e) {
        return a(e)[0] ?? e[0];
      },
    ]);
  },
  30592,
  44278,
  23282,
  32332,
  (e) => {
    "use strict";
    let r =
      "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";
    e.s(
      [
        "a",
        0,
        r,
        "b",
        0,
        "iDvckLAKRe6gVZCcIzbJniQMXbzoh2Pk5o5KQao0LeaqMeGKhGnewqLTQMUNC55dWL3ykHM/oSgHRire2ZhT2IRVX52TjR/AZ+bAuIyHOw+bv+aSfmaWwNgWMTyQmN0ixujJrWpgT5JJK4XksVWwfQoWwiByeRbN1Cr8Rjc5Dk8Ykpc2wFmZmaYdrXt+Fm+Qeo4CVw5UKitk75vPhzsAC+9pXiY9ZSEiy6nILpVu77gByOyp507srGFCYWZfvdDqT/pSvSaSunCEm8f/Brx3dTaqh/IRipQWcN7iyByrSGmViljgQrAldAx1DRK+NcOQSK0rbRsDhTZd3NTTLP4j+4SD4udSjlOxCrobJm87xDPrSq60SWtNMNri0UtrerpGvRRqW32CbdsNuhqK8jskRdqDapMwjxaNX70h5JRa4YPMv4ppJXyaMct1aIfiWAla3HzkVr98n47RqzrdRbNVgtITO0TjUtjkIy6QlxTW+UN+buVsVFs5qoZRisUt0tEehXG6EWXIOyvUbzeX4WVv2V29JfhPmI1wdjIN1tfrg5i/fpGJP71mT24y6C8ucLH+IzGdYu+mJVih0hdMm7zgIF+9jW8xeykVD7R8DIAWd5MVCwCgcTT5DHNZhEny8Y8L0CTXh4paBiCIxZUEFOrlw1BMsJk53abxQvVDQsFPBi+69xkITo3K3ynlRePCg/DDMzH6ERxcNok2UlnDo2Nyj2x0DZVAa5mvM0pJaCYVviaJPcb274wJ9l1Qw4HIrfYcs1ky/IA8+Tfn5QkGMTjXtAs7RIBh+PYf5UpWm9NuVI9ZEGFaTafyMHq2ml/Gko7iRc9B+/S3tpK0pbdCJ2mXpVYr6pnWVb1FdbrInRCVlQrWzxbBhaNFi5z7v738pgCaIJO01HDmY2pNy8Jm3K4Vb6yySpDyA7tE0MC54JJvr3Pq/Rnp9wrFJb4hxruntDgqLVGV2Q1tiIBX3Py2/74mIPJyAJSk+YPWh4JUBL98oZTUayO8D3VL+h1goqQQMfQSG0XqtXJ0Fwfi9hPP0+kvvCcVPDt8vPtsNi9voMrTP+d4M8ojQjwtVtJWqnkzEEOqzUEbVB1EiaTaSIvfqIyD2+v0C4MGIkump2qJ/XFYbVcqhiWyED6F8aGs5Pttv8rDv3eSBtc0gyqpFc6tmnl6BcPuEzP/F4CqaR60BXWcBBtoTxgnCXVesvcjXvcBF3t7fsdVjBSIbynuWD2aZ0wbTG5o0Pnl/ggaj4f7rGxXL3yV6BAsg6RbGyTRc9AWh3v3OUMB8iwwrLpYReTy6zvu4olQ1CQphcL+9nNmOsdc+K/8LVMXvMHD6pR2bR2DiVK/7t0VqtUO6zPhATnyPXpY9j88GtmyZQNlNBD3Xx7Tc0j9KCznzGCLNa7Jw8Q75L/tksbyTuSNuOxlKqGTtRgVLU290LG3WNktdRCxu+pkVsaRdr7DKF38Xdfekz9zoOgkHiu5mqwHBBwtHIvF5HgRnTQ9JUdBBn5HttbgmcKhA4lKXwJwHkOONK6DvlUBODYbC5fVBs6tRBc0GtOH2m5bWMvyvHurdYQBkHUoTarj7Ko/ZknihHVWwsokYSrg98nCZnvQ6VDkoPQJNLjsHC3sw3lyR9oFE7f7X+ua5WLyoVtUubrEmc1d67efcRMITFXLtggVqo1GiFCDKR/BCj967D4nrcL/pu9/OTaSqmzub9ivdjQbJhX1sN6aZ4J+Mg0RLT4AbDnDJa/l8WuhHOqzJPqEgjnQlmTMe7aCGW3OeO3uG5/P62lAjtraP4Cu4s/LwT3GHLGW2XRANzwr6qNp16lbSq6kL2BPh5ELXMtxnDdJmiBX3CI9+jiARcU07UCdBuJo+gerP3xHRszafkJ+sjWMOyDEPNLzDJ5k9KT8Dhq2sm3V8YPwz9yCpTSt78JndJceepGlmpTxaLgYKphmC71+c2yC1gnxxMaBzgm4ovaOvn5W859DoI3s/670h336vqcvPJ3zMUGjg4WCsNdCe73j+07LxN9LnVdC36qgHFHK7yC9Hpj9l5vG44eO0PYhLrK0DOG9jLUIrclFJIh9MQI/IRuFNP/lth/2p0XbDsLgVyM4jDgo39H3k9izJsdFbOeVBZBg2AtMe3WD4SW0PksNF/7/ug4qiQ0rq7gtn3ESs6IjWCddZavhTw3iOGJJnkXbY7WhrUC6eXaoWOi7ak1zuRVY0W+iR+v0iNgE1wYjq5gH02YGtaSNe23nN4FGtWm5o7YwtC65keFWYQiPCqrE/H5jMdlN0kCH/qayb/uIHJx0LJgvAW2VJyYeatL3flSis/nxVQ2ofeNnDCjIs530LqBkkHGN+/u6ozoHe3f1I0X5uIlUSsk9pL62fw/zwt6p+X3N16QLwPTGgza6XU4Eg2CclU5t50KGbjsZwJZuE17/PY09QcQIsegQ/6wbtWB6O1oy57Z9bfkI9uSJyfb050hI0ShMbnMaWWEl+IYG329lMsbvKPKa6AQ+mQvJXC32LFsgtoVrZ40MaPyOOMpTfI9VVUedeZ0Xo+YWbdfK7vx8NOIl49/xRS9ciY9gRLmsDwfSkKJi7jFRWMSuokyb+D89pivdDfqwL2RlDfGMIzrXPMJ+57hJTNJCTFMO6GG2gWprU6rka2YC9PtYnSMTSrcIzEwKjWTGDYbzwjLigb3bFKW4nnbmsaWDKgcSGnt7FuH1IC5VUVJorWt8ts69wKSml5aX9Ntvp8khhUyeMacExdIWiyl926Q6cCH6xLYSIWPU/uuOT2Wjs1rbnIJ1tvVDaPlLW8rsWjXfrXr86AqxhmQY1lomiylmMkPu8+dljxZQLBFOw11HR5UkF6eXrf8eOdok8C62XebVECQ7NYoxRuJJWXMQhdMpzx9XIECe2/rbkgRRSDuiMuMVi5ZwmjaPuKnPXM+lRhEh6XoQrJBe9bVz1MAg7wG2zMLPPicQxqjuaVxG0A0dmTavWJCvgK6PsqPoPfBLrlOlFXz+XXgHMWghgNOKfUqRKzGN7sBhKYQE8obMXNjxedfvFxaFgCPc2wnhq+B0sLcZeJsE4NNaYjRstX7bYuhV3c2zj2gNP1OJCspTG2wasTlnE3dAVeKNO1C5+8F6PR4ettxYwgld8HyX2gjl3gWhzO32BvRLTZfsBstvgBrsHpfBNeTNIH1H1yTC0T36orZS9mg5mxqMCrjSiZBLKXUDvulaVOEng1JBMKvL5i11bh9EAnuhJNpfHA00PCsguZ2fjDJfmrbZv5qc+h5cvncKrgQVWtzPdOw5lyln5rkZpmNcVbzGzPazLsiC8Eu8evIzYch8H4mzqiCx5G8lflHvfRa18In0TJhzhhgp5zjNjR4UyrTQNHop/jyG2rOGPreFEzINOzsZCl5+7iaifhIGoYJVMfsKs3ATfVS028JYqkVZPBH+31AMV/Mop3AtMJI1wdFSjEJN9RwJy0j7GyRPwXD5CyT3rSBDxfr/sU9yAyJn0O0TsaRcpgG04zXlZ0s3lLouBOMiLO9LAUrPK+3A6Ny3bGk1VB7HVVSsC1E6SKUK+mN0vPL+hLzCBH9u2b1ybwhx6es4Lsaq4ddNtouyfVAMJz94rfax2PEsjvMa2LzUTGI0yGV6MdhenUMgB26XuCfzg4eOp/ukep9MvqqrHDxHQRvTU5nsFCLTFlhWqno0Om77YR2g/1RbTRosKt+aFgBY0B6yg8GpVWySDaQywDfn0Burmf7vgCilPIE08O/QXwJibNi8Iw6TFmplLjtBpyc7/OCfr2i5Ah5A/NpccuGUMC1uxpqNBPS0F0CUNaku9p88GUmTHqUP0ca6EUV3cDqT+17m1p5T2r8a1rvRGQf/VLrqWlAdAC57TunTqQUipemvno84q3hlJ2xHh/2EPYRiW/bczzbFSwYTZmxMD4X/8vIFPz0+DmQSvm4rmns2gK5WNiSRP6se0muFT7LSItKFPl2ZKe4Nxlmq+f6ZxkcTkkBNAc+Ngkj3pQ2+pQdQ5W8JsUDRz1e8xNAJ8+71b/Aq1JrEzq2LIPt9hyvKDs1i+cD6paPTarwmakbTZ1qK0Is6Qgaca/fbx6wA/4r3Y6UrC2tErKwjXGu/rbDkHFfQjBlsMO8q/h7jIawwVSmwyZHw5JSSnNN+qruXvfJ1+7fpALJtklYJdy34WkXYe9Kbx0M5HUseWEB1fBdpFeC326APu5siT6rC+B4HxBcMM76N8ZS2lKWZfaHBpe9yHcdf69qezJNNYzJ4FifCsAeFiGrE67vYeGFIxgOE0Bq8wsKxuUtkbxN9b5+o9F2jMEtSKE1LLYsYf1WJWkMD92fRfMPcN+/x6BX1uokiyaDtkTilfw4Q1Q50N+MuU1idG+griLjRf4mBVyKw7h2FtP6XAIOQsMcsmsMTKXE98mL4zX2AxbstHWUUqM4A/+ZxBqBZhFltDkWSksErASsqflmeh93t9g9wBqQHbNXx4Xd5ssMvE8/nZYopDPpmo4FvTwP7ZNATakFbhPjMbdmJ9UqMZzIzjhVb1QhtKSjRfJxa2n2sFAJDQTdzFe92W8hgK3skuaMaXtJPS6iKAi5XgE46VV9SDV6azs+8uArmQ2tNw7imACEPMW97e5NiJ3sPYpxGN7yiZEzfrIGo7y97UEsA9Eeadnhmn6PZyoO9S9CdZKz2ju4aWEMcQqnk0dQI2DqCVVlXTM6Uo9fsc2bI62m/9RnoXizszTXxyGRbZfLfagOVcQmUA51KxG9JD5EPRuUtHVH3kFN9TEr9/AdRkmuVO10d9F+/ZaSXOtzgydK7DDzhiMNyCvjCp0ZS9AsBWI20gLNnm6EqUG0BQ5J6ZN1BiETX5RQ/QxdllPehGS4A1zDKiNlg1FNST9vJtW7mUUQGlz+SxgYTtFSdOp537Wmq32rUmAdmcXky+bxgUp6OYLyWpXCPPLe8lMxMKlnjRYaaSVppWsqcLRiCvzaHf9hsZsVTiWwww0HL8XQimNG6eqqfiVM0EM9B6tvCaLITpvK8rTtELbQrF1VodWRgKjdvnUQQqOtpPkKPRRGk3Is/YoXhONo5rBlscjCnMLCP6atfp5HFrKmNWMZB3MTkOH3PYYMXynf5X8erd6y7uKI4JlKwKdy2gTNRNbedpkdVHTtdVPArTZ57ppU33Xib87GWhMBhjMQ3xfDM7VSlYqA8ZDAQJrwGnGA5VYSQv3nafzP6Sd8OAV8Jn30NRUWCdC0CzIw2cDk2javlBaWbdZLkRlmq46PhVh3a5PAO5T/91dN04jCzgr0XGvlRmy8rOwwJXyEYc+uiKDxQLBJ1CLvdilCx2FIrzfRBS9Yf60fMHEpdtgcNanKAN3//0MrsRvoaQQFP5rdbB8lRGBRDKlUmYy3d75sQl+I1LdRUGVvPIwuECAHbkiqqhYZ76ZElECDMJppw4M5QvWgdlkie1xRZM02b83zwiZqaA1/iXRTuTbc5GiyBwJFneHk2bPoCE66IKjENFLTtNB1LfxrLRHiHXaDyUTutj+gcmA/1tZq8xduOfb1KAv54oQIgs7mGV86Xr8Z/5hInb5VaYDAw6YWEQsVByT7oZvEXzanm7OQWU8YxDhbPWUPxZDB8Zb/GXsAtDePzequuMA0RkQd/7wgCzPWIDNFiDVujMtj4pUJ/adK44vCjUX6gQ128IO81soJSSHH5vGb0VJJwYw+R0Nc4qq+FZLSgTLhGfh/NPZ797AS0DHD9Cw/qNOqwyiwmQLI34/vsY5wlf0NJ52QVNSSXsEQ72GtCAKtH1Zg5Eh/kNu2wk0Mm0W3U8zjU0sxBElnvdOIlcCuVmZ7g8WUqA25PcpgjUXadMky0bxmyD9nmj15R6OEWp/9obYjJA47y/8fnMwwPXJFDSIynl95ymY6qH02VeaZq0FQmp69Nl+PWgmzYnBKdNIIl8vC/ZFMAPr/Od2iIu6UnNu4x5wnkwiSxKvRmFtzU7+kXMy6r+bKPCzHI1Fvp",
        "v",
        0,
        "40fa650a91",
      ],
      44278,
    );
    let t = [
        3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59,
        67, 83, 99, 115, 131, 163, 195, 227, 258,
      ],
      a = [
        0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
        5, 5, 5, 5, 0,
      ],
      n = [
        1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385,
        513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
      ],
      s = [
        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
        10, 11, 11, 12, 12, 13, 13,
      ],
      o = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    function i(e, r, t) {
      let a = new Uint16Array(16),
        n = new Uint16Array(16),
        s = new Uint16Array(t);
      for (let n = 0; n < t; n++) a[e[r + n]]++;
      a[0] = 0;
      for (let e = 1; e < 16; e++) n[e] = n[e - 1] + a[e - 1];
      for (let a = 0; a < t; a++) e[r + a] && (s[n[e[r + a]]++] = a);
      return { counts: a, symbols: s };
    }
    function l(e) {
      let r = (function (e) {
          let r = 0,
            l = 0,
            u = 0,
            c = new Uint8Array(Math.max(1024, 4 * e.length)),
            g = 0,
            m = (t) => {
              for (; u < t;) {
                if (r >= e.length) throw Error();
                ((l |= e[r++] << u), (u += 8));
              }
              let a = l & ((1 << t) - 1);
              return ((l >>>= t), (u -= t), a);
            },
            d = ({ counts: e, symbols: r }) => {
              for (let t = 1, a = 0, n = 0, s = 0; t < 16; t++) {
                a |= m(1);
                let o = e[t];
                if (a - o < n) return r[s + a - n];
                ((s += o), (n = (n + o) << 1), (a <<= 1));
              }
              throw Error();
            },
            f = (e) => {
              if (g + e <= c.length) return;
              let r = new Uint8Array(Math.max(2 * c.length, g + e));
              (r.set(c), (c = r));
            },
            h = new Uint8Array(320);
          for (let e = 0; e < 288; e++)
            h[e] = e < 144 ? 8 : e < 256 ? 9 : e < 280 ? 7 : 8;
          for (let e = 288; e < 320; e++) h[e] = 5;
          for (let p = 0; !p;) {
            p = m(1);
            let b = m(2);
            if (0 === b) {
              ((l = 0), (u = 0));
              let t = e[r] | (e[r + 1] << 8);
              if ((r += 4) + t > e.length) throw Error();
              (f(t), c.set(e.subarray(r, r + t), g), (g += t), (r += t));
              continue;
            }
            if (3 === b) throw Error();
            let y = h,
              C = 288,
              M = 32;
            if (2 === b) {
              ((C = m(5) + 257), (M = m(5) + 1));
              let e = new Uint8Array(19),
                r = new Uint8Array(C + M);
              for (let r = 0, t = m(4) + 4; r < t; r++) e[o[r]] = m(3);
              let t = i(e, 0, 19);
              for (let e = 0; e < r.length;) {
                let a = d(t);
                if (a < 16) {
                  r[e++] = a;
                  continue;
                }
                let n = 16 === a ? r[e - 1] : 0;
                for (
                  let t = 16 === a ? 3 + m(2) : 17 === a ? 3 + m(3) : 11 + m(7);
                  t > 0 && e < r.length;
                  t--
                )
                  r[e++] = n;
              }
              y = r;
            }
            let v = i(y, 0, C),
              j = i(y, C, M);
            for (;;) {
              let e = d(v);
              if (256 === e) break;
              if (e < 256) {
                (f(1), (c[g++] = e));
                continue;
              }
              let r = t[e - 257] + m(a[e - 257]),
                o = d(j),
                i = n[o] + m(s[o]);
              if (!r || !i || i > g) throw Error();
              f(r);
              for (let e = 0; e < r; e++, g++) c[g] = c[g - i];
            }
          }
          return c.subarray(0, g);
        })(
          (function (e) {
            let r,
              t = e.length,
              a =
                ((r = (0x6b1d93a7 ^ Math.imul(t, 0x9e3779b1)) >>> 0),
                () => {
                  let e = Math.imul(
                    (r = (r + 0x6d2b79f5) >>> 0) ^ (r >>> 15),
                    1 | r,
                  );
                  return (
                    ((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^
                      (e >>> 14)) >>>
                    0
                  );
                }),
              n = new Uint8Array(t),
              s = new Uint32Array(t),
              o = new Uint8Array(t);
            for (let e = 0; e < t; e++) ((n[e] = a() >>> 24), (s[e] = e));
            for (let e = t - 1; e > 0; e--) {
              let r = a() % (e + 1),
                t = s[e];
              ((s[e] = s[r]), (s[r] = t));
            }
            for (let r = 0, i = 255 & a(); r < t; r++) {
              let t = e[s[r]];
              ((o[r] = t ^ n[r] ^ i), (i = t));
            }
            return o;
          })(e),
        ),
        l = "";
      for (let e = 0; e < r.length; e += 8192)
        l += String.fromCharCode.apply(null, r.subarray(e, e + 8192));
      return (function e(r) {
        if (Array.isArray(r)) {
          for (let t = 0; t < r.length; t++) r[t] = e(r[t]);
          return r;
        }
        if (!r || "object" != typeof r) return r;
        let t = r["~"];
        if (!t) {
          for (let t in r) r[t] = e(r[t]);
          return r;
        }
        let a = [];
        for (let e = 0, r = 0, n = 0; e < t.length; e += 2)
          a.push([(r += t[e]) / 1e7, (n += t[e + 1]) / 1e7]);
        return a;
      })(JSON.parse(l));
    }
    function u(e) {
      let r = new Uint8Array(Math.floor((3 * e.length) / 4));
      for (let t = 0, a = 0, n = 0, s = 0; t < e.length; t++) {
        let o = e.charCodeAt(t);
        ((s =
          ((s << 6) |
            (o > 96
              ? o - 71
              : o > 64
                ? o - 65
                : o > 47
                  ? o + 4
                  : 43 === o
                    ? 62
                    : 63)) &
          0xffffff),
          (n += 6) >= 8 && ((n -= 8), (r[a++] = (s >>> n) & 255)));
      }
      return l(r);
    }
    e.s(["fromBytes", 0, (e) => l(new Uint8Array(e)), "fromText", 0, u], 23282);
    let c = u(r),
      g = c.zones;
    (c.method, c.droppedGuideRecords);
    let m = new Map(g.flatMap((e) => e.legacy.map((r) => [r, e.id])));
    e.s(
      ["currentZoneId", 0, (e) => (e && m.get(e)) || e, "zones", 0, g],
      32332,
    );
    let d = [
        {
          slug: "fruits-vegetables",
          name: {
            en: "Fruits & Vegetables",
            ar: "الخضر والفواكه",
            fr: "Fruits et légumes",
          },
          emoji: "🥬",
        },
        {
          slug: "olives-pickles",
          name: {
            en: "Olives & Pickles",
            ar: "الزيتون والمخللات",
            fr: "Olives et condiments",
          },
          emoji: "🫒",
        },
        {
          slug: "dates-dried-fruits",
          name: {
            en: "Dates, Dried Fruits & Nuts",
            ar: "التمور والفواكه الجافة",
            fr: "Dattes et fruits secs",
          },
          emoji: "🥜",
        },
        {
          slug: "meat-poultry",
          name: {
            en: "Meat & Poultry",
            ar: "اللحوم والدواجن",
            fr: "Viande et volaille",
          },
          emoji: "🥩",
        },
        {
          slug: "fish-seafood",
          name: {
            en: "Fish & Seafood",
            ar: "السمك وفواكه البحر",
            fr: "Poisson et fruits de mer",
          },
          emoji: "🐟",
        },
        {
          slug: "spices-herbs",
          name: {
            en: "Spices & Herbs",
            ar: "العطرية والتوابل",
            fr: "Épices et herbes",
          },
          emoji: "🌿",
        },
        {
          slug: "honey-argan-amlou-natural-cosmetics",
          name: {
            en: "Honey, Argan & Amlou",
            ar: "العسل والأركان وأملو",
            fr: "Miel, argan et amlou",
          },
          emoji: "🍯",
        },
        {
          slug: "grain-mill",
          name: { en: "Grain Mill", ar: "مطحنة الحبوب", fr: "Moulin à grains" },
          emoji: "🌾",
        },
        {
          slug: "cafe-restaurant",
          name: {
            en: "Café, Restaurant",
            ar: "المقاهي والمطاعم",
            fr: "Cafés et restaurants",
          },
          emoji: "☕",
        },
        {
          slug: "clothing",
          name: { en: "Clothing", ar: "الملابس", fr: "Vêtements" },
          emoji: "👕",
        },
        {
          slug: "shoes",
          name: { en: "Shoes", ar: "الأحذية", fr: "Chaussures" },
          emoji: "👟",
        },
        {
          slug: "traditional-clothing",
          name: {
            en: "Traditional Clothing",
            ar: "الملابس التقليدية",
            fr: "Vêtements traditionnels",
          },
          emoji: "👘",
        },
        {
          slug: "jewelry",
          name: { en: "Jewelry", ar: "المجوهرات", fr: "Bijoux" },
          emoji: "💍",
        },
        {
          slug: "perfumery",
          name: { en: "Perfumery", ar: "العطور", fr: "Parfumerie" },
          emoji: "🌸",
        },
        {
          slug: "leather-bags",
          name: {
            en: "Leather & Bags",
            ar: "الجلود والحقائب",
            fr: "Cuir et sacs",
          },
          emoji: "👜",
        },
        {
          slug: "fabrics-textiles",
          name: {
            en: "Fabrics & Textiles",
            ar: "الأثواب والأقمشة",
            fr: "Tissus et textiles",
          },
          emoji: "🧵",
        },
        {
          slug: "clothing-alterations-tailor",
          name: {
            en: "Clothing Alterations, Tailor",
            ar: "الخياطة وتعديل الملابس",
            fr: "Couture et retouches",
          },
          emoji: "🪡",
        },
        {
          slug: "second-hand-clothes",
          name: {
            en: "Second-Hand Clothes",
            ar: "الملابس المستعملة (البال)",
            fr: "Vêtements d’occasion",
          },
          emoji: "👔",
        },
        {
          slug: "second-hand-shoes",
          name: {
            en: "Second-Hand Shoes",
            ar: "الأحذية المستعملة",
            fr: "Chaussures d’occasion",
          },
          emoji: "🥾",
        },
        {
          slug: "household-kitchen",
          name: {
            en: "Household & Kitchen",
            ar: "الأواني المنزلية",
            fr: "Articles ménagers et cuisine",
          },
          emoji: "🥣",
        },
        {
          slug: "furniture-decor",
          name: {
            en: "Furniture & Decor",
            ar: "الأثاث والديكور",
            fr: "Meubles et décoration",
          },
          emoji: "🪑",
        },
        {
          slug: "carpet-store",
          name: { en: "Carpet Store", ar: "الزرابي", fr: "Tapis" },
          emoji: "🧶",
        },
        {
          slug: "handicrafts-decor",
          name: {
            en: "Handicrafts & Decor",
            ar: "الصناعة التقليدية والديكور",
            fr: "Artisanat et décoration",
          },
          emoji: "🏺",
        },
        {
          slug: "copper-decoration",
          name: {
            en: "Copper Decoration",
            ar: "النحاسيات",
            fr: "Décoration en cuivre",
          },
          emoji: "🫖",
        },
        {
          slug: "electronics",
          name: { en: "Electronics", ar: "الإلكترونيات", fr: "Électronique" },
          emoji: "📱",
        },
        {
          slug: "gaming-store",
          name: { en: "Gaming Store", ar: "ألعاب الفيديو", fr: "Jeux vidéo" },
          emoji: "🎮",
        },
        {
          slug: "postal-bank",
          name: {
            en: "Postal Bank (ATM)",
            ar: "بنك البريد (شباك آلي)",
            fr: "Banque postale (GAB)",
          },
          emoji: "📮",
        },
        {
          slug: "money-transfer-service",
          name: {
            en: "Money Transfer Service",
            ar: "تحويل الأموال",
            fr: "Transfert d’argent",
          },
          emoji: "💸",
        },
        {
          slug: "optician",
          name: { en: "Optician", ar: "النظاراتي", fr: "Opticien" },
          emoji: "👓",
        },
        {
          slug: "seating-area",
          name: {
            en: "Seating Area",
            ar: "أماكن الجلوس",
            fr: "Espace de repos",
          },
          emoji: "🏞️",
        },
        {
          slug: "birds-pets",
          name: {
            en: "Birds & Pets",
            ar: "الطيور والحيوانات الأليفة",
            fr: "Oiseaux et animaux de compagnie",
          },
          emoji: "🐦",
        },
        {
          slug: "ornamental-fish-birds",
          name: {
            en: "Ornamental Fish & Birds",
            ar: "أسماك وطيور الزينة",
            fr: "Poissons et oiseaux d’ornement",
          },
          emoji: "🐠",
        },
        {
          slug: "souvenir-shop",
          name: { en: "Souvenir Shop", ar: "التذكارات", fr: "Souvenirs" },
          emoji: "🎁",
        },
      ],
      f = g.map((e) => ({ slug: e.id, name: e.name, description: e.short })),
      h = g.flatMap((e) =>
        e.records.map((r) => ({
          categorySlug: r.category,
          areaSlug: e.id,
          strength: r.strength,
          source: r.source,
        })),
      ),
      p = [
        {
          slug: "bab-tombouctou",
          name: {
            en: "Bab Tombouctou",
            ar: "باب تومبوكتو",
            fr: "Bab Tombouctou",
          },
          aliases: ["Timbuktu", "تمبكتو"],
          number: 1,
          coordinates: [30.41089682852042, -9.5809740805529],
        },
        {
          slug: "bab-taroudant",
          name: {
            en: "Bab Taroudant",
            ar: "باب تارودانت",
            fr: "Bab Taroudant",
          },
          number: 2,
          coordinates: [30.411332034381687, -9.579771409866837],
        },
        {
          slug: "bab-sijilmassa",
          name: {
            en: "Bab Sijilmassa",
            ar: "باب سجلماسة",
            fr: "Bab Sijilmassa",
          },
          number: 3,
          coordinates: [30.411587992579292, -9.578838184492755],
        },
        {
          slug: "bab-tamdoult",
          name: { en: "Bab Tamdoult", ar: "باب تامدولت", fr: "Bab Tamdoult" },
          number: 4,
          coordinates: [30.412029226540962, -9.577755911992679],
        },
        {
          slug: "bab-igli",
          name: { en: "Bab Igli", ar: "باب إڭلي", fr: "Bab Igli" },
          aliases: ["إكلي", "إگلي"],
          number: 5,
          coordinates: [30.412412631545173, -9.577614425467287],
        },
        {
          slug: "bab-tafraout",
          name: { en: "Bab Tafrout", ar: "باب تافراوت", fr: "Bab Tafrout" },
          aliases: ["Tafraout"],
          number: 6,
          coordinates: [30.413287149859656, -9.578485267756639],
        },
        {
          slug: "bab-zagora",
          name: { en: "Bab Zagoura", ar: "باب زاكورة", fr: "Bab Zagoura" },
          aliases: ["Zagora", "زاڭورة", "زاگورة", "6 bis", "6bis"],
          mark: "6bis",
          number: null,
          coordinates: [30.413929040523964, -9.578862788675396],
        },
        {
          slug: "bab-oued-noun",
          name: { en: "Bab Oued Noun", ar: "باب واد نون", fr: "Bab Oued Noun" },
          number: 7,
          coordinates: [30.414389926983112, -9.578716608284594],
        },
        {
          slug: "bab-tanger",
          name: { en: "Bab Tanger", ar: "باب طنجة", fr: "Bab Tanger" },
          number: 8,
          coordinates: [30.414263862899066, -9.57935631513422],
        },
        {
          slug: "bab-imouzzar-ida-outanane",
          name: {
            en: "Bab Imouzzer Ida Outanane",
            ar: "باب إيموزار إداوتنان",
            fr: "Bab Imouzzer Ida Outanane",
          },
          aliases: ["Imouzzar"],
          number: 9,
          coordinates: [30.414041479349628, -9.579874252492228],
        },
        {
          slug: "bab-oujda",
          name: { en: "Bab Oujda", ar: "باب وجدة", fr: "Bab Oujda" },
          number: 10,
          coordinates: [30.41376018321183, -9.580457361934972],
        },
        {
          slug: "bab-tiznit",
          name: { en: "Bab Tiznit", ar: "باب تيزنيت", fr: "Bab Tiznit" },
          number: 11,
          coordinates: [30.413780422973293, -9.5806625509245],
        },
        {
          slug: "bab-iguiliz",
          name: { en: "Bab Iguiliz", ar: "باب إڭيليز", fr: "Bab Iguiliz" },
          aliases: ["Igiliz", "إكيليز", "إگيليز"],
          number: 12,
          coordinates: [30.41374365153096, -9.58107938600016],
        },
        {
          slug: "bab-demnat",
          name: { en: "Bab Demnat", ar: "باب دمنات", fr: "Bab Demnat" },
          number: 13,
          coordinates: [30.41333977349104, -9.581687154767941],
        },
        {
          slug: "bab-ighrem",
          name: { en: "Bab Ighrem", ar: "باب إغرم", fr: "Bab Ighrem" },
          number: 14,
          coordinates: [30.41278982626531, -9.581268730161764],
        },
        {
          slug: "bab-dakhla",
          name: { en: "Bab Dakhla", ar: "باب الداخلة", fr: "Bab Dakhla" },
          number: 15,
          coordinates: [30.41227623679312, -9.58094183398614],
        },
      ],
      b = { mostly: 4, many: 3, some: 2, rare: 1 };
    e.s(
      [
        "areas",
        0,
        f,
        "categories",
        0,
        d,
        "categoryAreas",
        0,
        h,
        "gateMark",
        0,
        (e) => e.mark ?? (null == e.number ? "•" : String(e.number)),
        "gates",
        0,
        p,
        "getCategoriesForArea",
        0,
        function (e) {
          return h
            .filter((r) => r.areaSlug === e)
            .map((e) => {
              let r = d.find((r) => r.slug === e.categorySlug);
              return r ? { ...r, strength: e.strength } : null;
            })
            .filter((e) => null !== e)
            .sort((e, r) => b[r.strength] - b[e.strength]);
        },
        "getClosestGatesToArea",
        0,
        function (e, r = 3) {
          if (!Number.isFinite(r) || r <= 0) return [];
          let t = g.find((r) => r.id === e);
          if (!t) return [];
          let [a, n] = t.rings[0][0],
            s = Math.cos((a * Math.PI) / 180),
            o = ([e, r]) => [(r - n) * 111320 * s, (e - a) * 111320];
          return p
            .map((e) => ({
              ...e,
              distance: ((e) => {
                let [r, a] = o(e);
                return Math.min(
                  ...t.rings.flatMap((e) =>
                    e.slice(1).map((t, n) => {
                      let [s, i] = o(e[n]),
                        [l, u] = o(t),
                        c = l - s,
                        g = u - i,
                        m = Math.max(
                          0,
                          Math.min(
                            1,
                            ((r - s) * c + (a - i) * g) / (c * c + g * g || 1),
                          ),
                        );
                      return Math.hypot(r - s - m * c, a - i - m * g);
                    }),
                  ),
                );
              })(e.coordinates),
            }))
            .sort((e, r) => e.distance - r.distance)
            .slice(0, Math.floor(r));
        },
      ],
      30592,
    );
  },
]);
