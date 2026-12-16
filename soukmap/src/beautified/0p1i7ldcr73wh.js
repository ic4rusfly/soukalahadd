(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  8821,
  (e) => {
    "use strict";
    var t = e.i(43476),
      a = e.i(71645),
      i = e.i(86344);
    ((0, e.i(66065).settle)(),
      e.s([
        "default",
        0,
        function ({ error: e, retry: n }) {
          return (
            (0, a.useEffect)(() => {
              console.error(e);
            }, [e]),
            (0, t.jsx)(i.Notice, { kind: "failed", onRetry: n })
          );
        },
      ]));
  },
  86344,
  (e) => {
    "use strict";
    var t = e.i(43476),
      a = e.i(71645),
      i = e.i(22016),
      n = e.i(49862),
      s = e.i(56420);
    let l = {
      name: "map-pin-off",
      size: 24,
      node: [
        ["path", { d: "M12.75 7.09a3 3 0 0 1 2.16 2.16", key: "1d4wjd" }],
        [
          "path",
          {
            d: "M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568",
            key: "12yil7",
          },
        ],
        ["path", { d: "m2 2 20 20", key: "1ooewy" }],
        [
          "path",
          {
            d: "M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533",
            key: "lhrkcz",
          },
        ],
        ["path", { d: "M9.13 9.13a3 3 0 0 0 3.74 3.74", key: "13wojd" }],
      ],
    };
    l.node;
    let r = (0, s.default)(l),
      o = {
        name: "rotate-cw",
        size: 24,
        node: [
          [
            "path",
            {
              d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
              key: "1p45f6",
            },
          ],
          ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ],
      };
    o.node;
    let d = (0, s.default)(o),
      p = {
        name: "triangle-alert",
        size: 24,
        node: [
          [
            "path",
            {
              d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
              key: "wmoenq",
            },
          ],
          ["path", { d: "M12 9v4", key: "juzpu7" }],
          ["path", { d: "M12 17h.01", key: "p32p05" }],
        ],
        aliases: ["alert-triangle"],
      };
    p.node;
    let h = (0, s.default)(p);
    var c = e.i(14671),
      u = e.i(66065);
    let m = (e, t, a) => ({ en: e, fr: t, ar: a }),
      y = {
        missing: {
          title: m(
            "This page is not on the map",
            "Cette page n’est pas sur la carte",
            "هذه الصفحة غير موجودة على الخريطة",
          ),
          body: m(
            "The link may be old or mistyped. The map of Souk El Had is one tap away.",
            "Le lien est peut-être ancien ou mal écrit. La carte du Souk El Had est à un clic.",
            "قد يكون الرابط قديماً أو فيه خطأ. خريطة سوق الأحد على بُعد ضغطة واحدة.",
          ),
        },
        failed: {
          title: m(
            "Something went wrong",
            "Un problème est survenu",
            "حدث خطأ",
          ),
          body: m(
            "The map hit a problem. Try again, or open the map afresh.",
            "La carte a rencontré un problème. Réessayez ou rouvrez la carte.",
            "واجهت الخريطة مشكلة. حاول مرة أخرى أو افتح الخريطة من جديد.",
          ),
        },
      },
      f = m("Try again", "Réessayer", "حاول مرة أخرى"),
      g = m("Open the map", "Ouvrir la carte", "افتح الخريطة"),
      k = { fontSize: 14, minHeight: 46, marginTop: 0 },
      b = () => window.location.assign("/");
    e.s(
      [
        "Notice",
        0,
        function ({ kind: e, onRetry: s }) {
          let { lang: l } = (0, c.useLanguage)();
          (0, a.useEffect)(() => {
            (0, u.settle)();
          }, []);
          let o = "failed" === e;
          return (0, t.jsxs)("section", {
            className: "map-loading",
            role: o ? "alert" : void 0,
            style: { minHeight: "70dvh" },
            children: [
              (0, t.jsx)(o ? h : r, {
                size: 40,
                strokeWidth: 1.4,
                "aria-hidden": "true",
              }),
              (0, t.jsx)("h1", {
                className: "font-serif text-3xl",
                style: { color: "var(--ink)", margin: 0, textWrap: "balance" },
                children: y[e].title[l],
              }),
              (0, t.jsx)("p", {
                style: { maxWidth: 380, margin: 0, lineHeight: 1.7 },
                children: y[e].body[l],
              }),
              (0, t.jsxs)("div", {
                style: {
                  display: "grid",
                  gap: 10,
                  width: "100%",
                  maxWidth: 300,
                  marginTop: 8,
                },
                children: [
                  s &&
                    (0, t.jsxs)("button", {
                      type: "button",
                      className: "primary-button",
                      style: k,
                      onClick: s,
                      children: [
                        (0, t.jsx)(d, { size: 17, "aria-hidden": "true" }),
                        f[l],
                      ],
                    }),
                  o
                    ? (0, t.jsxs)("button", {
                        type: "button",
                        className: "secondary-button",
                        style: k,
                        onClick: b,
                        children: [
                          (0, t.jsx)(n.Map, {
                            size: 17,
                            "aria-hidden": "true",
                          }),
                          g[l],
                        ],
                      })
                    : (0, t.jsxs)(i.default, {
                        href: "/",
                        className: "primary-button",
                        style: k,
                        children: [
                          (0, t.jsx)(n.Map, {
                            size: 17,
                            "aria-hidden": "true",
                          }),
                          g[l],
                        ],
                      }),
                ],
              }),
            ],
          });
        },
      ],
      86344,
    );
  },
  49862,
  (e) => {
    "use strict";
    var t = e.i(56420);
    let a = {
      name: "map",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
            key: "169xi5",
          },
        ],
        ["path", { d: "M15 5.764v15", key: "1pn4in" }],
        ["path", { d: "M9 3.236v15", key: "1uimfh" }],
      ],
    };
    a.node;
    let i = (0, t.default)(a);
    e.s(["Map", 0, i], 49862);
  },
]);
