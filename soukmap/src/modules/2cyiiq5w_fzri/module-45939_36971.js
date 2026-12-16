// chunk: 2cyiiq5w_fzri.js
// turbopack module id(s): 45939, 36971
// source: https://soukmap.com/_next/static/immutable/chunks/2cyiiq5w_fzri.js
(e) => {
  "use strict";
  var t = e.i(7929),
    a = e.i(9308),
    r = e.i(47941);
  function i(e, t) {
    let [a, r] = e,
      [i, n] = t,
      o = (a * Math.PI) / 180,
      s = (i * Math.PI) / 180,
      l = ((i - a) * Math.PI) / 180,
      u = ((n - r) * Math.PI) / 180,
      d =
        Math.sin(l / 2) * Math.sin(l / 2) +
        Math.cos(o) * Math.cos(s) * Math.sin(u / 2) * Math.sin(u / 2);
    return 2 * Math.atan2(Math.sqrt(d), Math.sqrt(1 - d)) * 6371e3;
  }
  e.s(["calculateDistance", 0, i], 36971);
  var n = e.i(28600);
  let o = {
      toilets: {
        icon: "🚻",
        name: (0, r.tr)("Toilets", "Toilettes", "مراحيض"),
      },
      atm: {
        icon: "🏧",
        name: (0, r.tr)("Cash machine", "Distributeur", "شباك آلي"),
      },
      bureau_de_change: {
        icon: "💱",
        name: (0, r.tr)("Money exchange", "Bureau de change", "صرف العملات"),
      },
      post_office: {
        icon: "📮",
        name: (0, r.tr)("Post office", "Bureau de poste", "مكتب البريد"),
      },
      fountain: {
        icon: "⛲",
        name: (0, r.tr)("Fountain", "Fontaine", "نافورة"),
      },
      place_of_worship: {
        icon: "🕌",
        name: (0, r.tr)("Mosque", "Mosquée", "مسجد"),
      },
      cafe: { icon: "☕", name: (0, r.tr)("Café", "Café", "مقهى") },
      restaurant: {
        icon: "🍽️",
        name: (0, r.tr)("Restaurant", "Restaurant", "مطعم"),
      },
    },
    s = new Set(["node/11764234271", "node/11764247869"]),
    l = {
      "way/717931262": (0, r.tr)(
        "The Annour mosque, beside gate 6. Opened in 2023.",
        "La mosquée Annour, près de la porte 6. Ouverte en 2023.",
        "مسجد النور، قرب الباب 6. افتتح سنة 2023.",
      ),
      "node/9260377117": (0, r.tr)(
        "There is another cash machine at gate 5 (Igli), about 20 m away.",
        "Un autre distributeur se trouve à la porte 5 (Igli), à une vingtaine de mètres.",
        "يوجد شباك آلي آخر عند الباب 5 (إڭلي)، على بعد نحو 20 متراً.",
      ),
    },
    u = {
      parking: {
        icon: "🅿️",
        name: (0, r.tr)("Car park", "Parking", "موقف السيارات"),
      },
      "petit-taxi": {
        icon: "🚕",
        name: (0, r.tr)("Petit taxi", "Petit taxi", "طاكسي صغير"),
      },
      "grand-taxi": {
        icon: "🚖",
        name: (0, r.tr)("Grand taxi", "Grand taxi", "طاكسي كبير"),
      },
      bus: { icon: "🚌", name: (0, r.tr)("Bus", "Bus", "حافلة") },
      goods: {
        icon: "🚚",
        name: (0, r.tr)(
          "Goods transport",
          "Transport de marchandises",
          "نقل البضائع",
        ),
      },
    },
    d = {
      clothes: "clothing",
      shoes: "shoes",
      jewelry: "jewelry",
      optician: "optician",
      perfumery: "perfumery",
      spices: "spices-herbs",
      greengrocer: "fruits-vegetables",
      furniture: "furniture-decor",
      interior_decoration: "furniture-decor",
      bag: "leather-bags",
      handicraft: "handicrafts-decor",
      baby_goods: "clothing",
    },
    c = new Set(["node/1871529507"]),
    m = [
      {
        id: "owner:furniture-west",
        category: "furniture-decor",
        icon: "🪑",
        at: [30.41338, -9.58068],
        label: (0, r.tr)(
          "Furniture and carpentry workshops",
          "Meubles et menuiseries",
          "ورشات الأثاث والنجارة",
        ),
        detail: (0, r.tr)(
          "Carved wardrobes, bedroom sets and mouldings.",
          "Armoires sculptées, chambres à coucher et moulures.",
          "خزائن منقوشة وغرف نوم وزخارف خشبية.",
        ),
      },
      {
        id: "owner:brass-tables",
        category: "handicrafts-decor",
        icon: "🏺",
        at: [30.412741, -9.580242],
        label: (0, r.tr)(
          "Brass-inlaid tables and carved frames",
          "Tables incrustées de laiton et cadres sculptés",
          "طاولات مطعّمة بالنحاس وإطارات منقوشة",
        ),
        detail: (0, r.tr)(
          "Craft shop.",
          "Boutique d’artisanat.",
          "محل للصناعة التقليدية.",
        ),
      },
      {
        id: "owner:kaftans",
        category: "traditional-clothing",
        icon: "👘",
        at: [30.412705, -9.57968],
        label: (0, r.tr)(
          "Kaftans and takchitas",
          "Caftans et takchitas",
          "قفاطين وتكشيطات",
        ),
        detail: (0, r.tr)(
          "Women’s kaftan shops and a men’s djellaba shop.",
          "Boutiques de caftans pour femmes et une boutique de djellabas pour hommes.",
          "محلات قفاطين نسائية ومحل جلابيب رجالية.",
        ),
      },
      {
        id: "owner:lingerie-1081",
        category: "clothing",
        icon: "👕",
        at: [30.41291, -9.579327],
        label: (0, r.tr)(
          "“Night Secret Lingerie”, shop 1081",
          "« Night Secret Lingerie », boutique 1081",
          "«Night Secret Lingerie»، المحل 1081",
        ),
        detail: (0, r.tr)(
          "Covered aisle with an orange lattice roof.",
          "Allée couverte au plafond en treillis orange.",
          "ممر مغطى بسقف شبكي برتقالي.",
        ),
      },
      {
        id: "owner:perfume-watches",
        category: "perfumery",
        icon: "🌸",
        at: [30.412588, -9.579629],
        label: (0, r.tr)(
          "Perfume and watch stall",
          "Parfums et montres",
          "عطور وساعات",
        ),
        detail: (0, r.tr)(
          "Perfume and watch trays.",
          "Parfums et plateaux de montres.",
          "عطور وصواني ساعات.",
        ),
      },
      {
        id: "owner:perfume-2023",
        category: "perfumery",
        icon: "🌸",
        at: [30.413276, -9.579411],
        label: (0, r.tr)("Perfume shop", "Parfumerie", "محل عطور"),
        detail: (0, r.tr)("Perfume.", "Parfums.", "عطور."),
      },
      {
        id: "owner:pastry",
        category: "cafe-restaurant",
        icon: "🍰",
        at: [30.412336, -9.578868],
        label: (0, r.tr)(
          "“Bayt al-Knafa” oriental pastries",
          "« Bayt al-Knafa », pâtisserie orientale",
          "«بيت الكنافة»، حلويات شرقية",
        ),
        detail: (0, r.tr)(
          "Pastry shop with a green front.",
          "Pâtisserie à la façade verte.",
          "محل حلويات بواجهة خضراء.",
        ),
      },
      {
        id: "owner:football-shirts",
        category: "clothing",
        icon: "👕",
        at: [30.412102, -9.579339],
        label: (0, r.tr)(
          "Football shirts and children’s clothes",
          "Maillots de foot et vêtements pour enfants",
          "قمصان كرة القدم وملابس الأطفال",
        ),
        detail: (0, r.tr)(
          "Stall in an open aisle.",
          "Étal dans une allée ouverte.",
          "محل في ممر مكشوف.",
        ),
      },
    ];
  e.s(
    [
      "evidencePoints",
      0,
      function (e, t) {
        return [
          ...(e?.features ?? []).flatMap((e) => {
            let a = d[e.properties.shop ?? e.properties.craft];
            if ("Point" !== e.geometry.type || a !== t || c.has(String(e.id)))
              return [];
            let [i, n] = e.geometry.coordinates,
              o =
                e.properties.name ||
                e.properties["name:fr"] ||
                e.properties["name:en"];
            return o
              ? [
                  {
                    id: `osm:${e.id}`,
                    category: a,
                    icon: "📍",
                    at: [n, i],
                    source: "osm",
                    label: (0, r.tr)(o, o, e.properties["name:ar"] || o),
                    detail: (0, r.tr)(
                      "The position is approximate.",
                      "La position est approximative.",
                      "الموقع تقريبي.",
                    ),
                  },
                ]
              : [];
          }),
          ...m
            .filter((e) => e.category === t)
            .map((e) => ({ ...e, source: "owner" })),
        ];
      },
      "serviceKindName",
      0,
      (e) => o[e]?.name ?? u[e]?.name ?? null,
      "services",
      0,
      function (e) {
        let d;
        if (!e) return [];
        let c = (0, a.marketBoundary)(e),
          m = e.features.flatMap((e) => {
            let a,
              i = o[e.properties.amenity];
            if (
              !i ||
              s.has(String(e.id)) ||
              ("restaurant" === e.properties.amenity && !e.properties.name)
            )
              return [];
            let u =
              "Point" === e.geometry.type
                ? [e.geometry.coordinates[1], e.geometry.coordinates[0]]
                : "Polygon" === e.geometry.type
                  ? [
                      (a = e.geometry.coordinates[0]).reduce(
                        (e, t) => e + t[1],
                        0,
                      ) / a.length,
                      a.reduce((e, t) => e + t[0], 0) / a.length,
                    ]
                  : [NaN, NaN];
            if (!Number.isFinite(u[0]) || !(0, t.pointInRing)(u, c)) return [];
            let d =
                e.properties.name ||
                e.properties["name:en"] ||
                e.properties["name:fr"],
              m = d ? (0, r.tr)(d, d, e.properties["name:ar"] || d) : i.name,
              p =
                l[String(e.id)] ??
                ("post_office" === e.properties.amenity
                  ? (0, r.tr)(
                      "Near gate 6: ask for “Porte 6”.",
                      "Près de la porte 6 : demandez la « Porte 6 ».",
                      "قرب الباب 6: اسأل عن «الباب 6».",
                    )
                  : e.properties.opening_hours
                    ? (0, r.tr)(
                        `Hours: ${e.properties.opening_hours}`,
                        `Horaires : ${e.properties.opening_hours}`,
                        `أوقات العمل: ${e.properties.opening_hours}`,
                      )
                    : null),
              h =
                "place_of_worship" === e.properties.amenity
                  ? n.signLandmarks.mosque
                  : u;
            return [
              {
                id: `osm:${e.id}`,
                kind: e.properties.amenity,
                icon: i.icon,
                name: m,
                at: h,
                note: p,
                source: "osm",
                ...("fountain" === e.properties.amenity ? { minZoom: 18 } : {}),
              },
            ];
          });
        return [
          ...m,
          ...((d = m.filter((e) => "toilets" === e.kind).map((e) => e.at)),
          [
            ...n.signToilets
              .filter(
                (e, t) => !n.signToilets.slice(0, t).some((t) => 10 > i(t, e)),
              )
              .filter((e) => !d.some((t) => 15 > i(t, e)))
              .map((e, t) => ({
                id: `sign:toilets-${t + 1}`,
                kind: "toilets",
                icon: o.toilets.icon,
                name: o.toilets.name,
                at: e,
                note: null,
                minZoom: 18,
              })),
            ...[
              {
                id: "sign:administration",
                kind: "administration",
                icon: "🏛️",
                name: (0, r.tr)(
                  "Market administration",
                  "Administration du souk",
                  "إدارة السوق",
                ),
                at: n.signLandmarks.administrations,
                note: (0, r.tr)(
                  "In the west yard, inside the outer wall, between gates 13 and 15.",
                  "Dans la cour ouest, à l’intérieur du mur extérieur, entre les portes 13 et 15.",
                  "في الساحة الغربية داخل السور الخارجي، بين البابين 13 و15.",
                ),
              },
              {
                id: "sign:cereals",
                kind: "cereals",
                icon: "🌾",
                name: (0, r.tr)(
                  "Cereals pavilion",
                  "Pavillon des céréales",
                  "جناح الحبوب",
                ),
                at: n.signLandmarks.cereals,
                note: (0, r.tr)(
                  "Grain and flour, in the west yard beside the administration; toilets on both sides.",
                  "Céréales et farine, dans la cour ouest près de l’administration ; toilettes des deux côtés.",
                  "الحبوب والدقيق، في الساحة الغربية قرب الإدارة؛ مراحيض على الجانبين.",
                ),
              },
              {
                id: "sign:board",
                kind: "board",
                icon: "🗺️",
                name: (0, r.tr)(
                  "City plan board",
                  "Plan du souk",
                  "لوحة تصميم السوق",
                ),
                at: n.signLandmarks["you-are-here"],
                note: (0, r.tr)(
                  "The city’s colour plan of the souk (“Vous êtes ici”), outside Bab Sijilmassa. This map follows it.",
                  "Le plan en couleurs du souk affiché par la ville (« Vous êtes ici »), devant Bab Sijilmassa. Cette carte le suit.",
                  "التصميم الملون للسوق الذي تعرضه المدينة («أنتم هنا»)، أمام باب سجلماسة. هذه الخريطة تتبعه.",
                ),
              },
            ].map((e) => ({ ...e, minZoom: 17.5 })),
            ...n.accessPoints.map((e, t) => ({
              id: `sign:${e.kind}-${t + 1}`,
              kind: e.kind,
              icon: u[e.kind].icon,
              name: u[e.kind].name,
              at: e.at,
              note: null,
              minZoom: 18.25,
            })),
          ].map((e) => ({ ...e, source: "sign" }))),
        ];
      },
    ],
    45939,
  );
};
