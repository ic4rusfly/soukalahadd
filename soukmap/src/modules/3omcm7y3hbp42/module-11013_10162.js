// chunk: 3omcm7y3hbp42.js
// turbopack module id(s): 11013, 10162
// source: https://soukmap.com/_next/static/immutable/chunks/3omcm7y3hbp42.js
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
      "spices-herbs": ["saffron", "cumin", "safran", "épice", "زعفران", "كمون"],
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
                  .filter((r) => r.categorySlug === e && r.areaSlug === t.slug)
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
};
