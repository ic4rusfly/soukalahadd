// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 81865
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e) => {
  "use strict";
  var t = e.i(43476),
    r = e.i(22016),
    n = e.i(18566),
    a = e.i(90985),
    o = e.i(75775),
    i = e.i(14671);
  e.i(7877);
  var s = e.i(53834);
  e.s([
    "Header",
    0,
    function () {
      let { lang: e, setLang: l } = (0, i.useLanguage)();
      return "/" === (0, n.usePathname)()
        ? null
        : (0, t.jsxs)("header", {
            className: "site-header",
            children: [
              (0, t.jsxs)(r.default, {
                href: "/",
                className: "brand",
                "aria-label": "SoukMap home",
                children: [
                  (0, t.jsx)(s.BrandMark, { size: 36 }),
                  (0, t.jsxs)("span", {
                    children: [
                      (0, t.jsxs)("strong", {
                        children: [
                          "SoukMap",
                          (0, t.jsx)("span", {
                            className: "brand-dot",
                            children: ".",
                          }),
                        ],
                      }),
                      (0, t.jsx)("small", {
                        children: {
                          en: "AGADIR, MOROCCO",
                          fr: "AGADIR, MAROC",
                          ar: "أكادير، المغرب",
                        }[e],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("nav", {
                "aria-label": {
                  en: "Main navigation",
                  fr: "Navigation principale",
                  ar: "القائمة الرئيسية",
                }[e],
                children: [
                  (0, t.jsx)(r.default, {
                    href: "/",
                    children: { en: "Map", fr: "Carte", ar: "الخريطة" }[e],
                  }),
                  (0, t.jsxs)(r.default, {
                    href: "/?panel=info",
                    children: [
                      {
                        en: "Practical info",
                        fr: "Infos pratiques",
                        ar: "معلومات عملية",
                      }[e],
                      (0, t.jsx)(o.ArrowUpRight, { size: 13 }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("label", {
                className: "language-select",
                children: [
                  (0, t.jsx)(a.Globe2, { size: 16 }),
                  (0, t.jsx)("span", {
                    className: "sr-only",
                    children: "Language / Langue / اللغة",
                  }),
                  (0, t.jsxs)("select", {
                    value: e,
                    onChange: (e) => l(e.target.value),
                    "aria-label": "Language",
                    children: [
                      (0, t.jsx)("option", {
                        value: "en",
                        children: "English",
                      }),
                      (0, t.jsx)("option", {
                        value: "fr",
                        children: "Français",
                      }),
                      (0, t.jsx)("option", {
                        value: "ar",
                        children: "العربية",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          });
    },
  ]);
};
