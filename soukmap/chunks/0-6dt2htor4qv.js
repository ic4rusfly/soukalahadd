(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  53348,
  (e) => {
    "use strict";
    var n = e.i(43476),
      i = e.i(71645),
      r = e.i(66065);
    let t = {
        margin: 0,
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        background: "#faf8f2",
        color: "#303a2d",
        fontFamily: "Arial, Helvetica, sans-serif",
      },
      l = {
        minHeight: 0,
        height: "auto",
        width: "100%",
        maxWidth: 420,
        padding: 24,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      },
      a = { margin: 0, lineHeight: 1.6, fontSize: 15, color: "#626b57" },
      s = {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        minHeight: 48,
        marginTop: 0,
        padding: "12px 14px",
        borderRadius: 6,
        fontSize: 14,
        lineHeight: 1.5,
        cursor: "pointer",
      },
      o = { ...s, border: 0, background: "#4e6042", color: "#fff" },
      c = {
        ...s,
        border: "1px solid #dce0d1",
        background: "#fffef8",
        color: "#4e6042",
      },
      d = () => window.location.assign("/");
    e.s([
      "default",
      0,
      function ({ error: e, retry: s }) {
        return (
          (0, i.useEffect)(() => {
            (console.error(e), (0, r.settle)());
          }, [e]),
          (0, n.jsx)("html", {
            lang: "en",
            children: (0, n.jsxs)("body", {
              style: t,
              children: [
                (0, n.jsx)("title", { children: "Souk Al Ahed Map" }),
                (0, n.jsxs)("main", {
                  className: "map-loading",
                  role: "alert",
                  style: l,
                  children: [
                    (0, n.jsx)("h1", {
                      style: {
                        margin: 0,
                        font: '500 26px/1.2 Georgia, "Times New Roman", serif',
                      },
                      children: "Souk Al Ahed Map",
                    }),
                    (0, n.jsx)("p", {
                      style: a,
                      lang: "en",
                      children: "Something went wrong. Please try again.",
                    }),
                    (0, n.jsx)("p", {
                      style: a,
                      lang: "fr",
                      children: "Un problème est survenu. Veuillez réessayer.",
                    }),
                    (0, n.jsx)("p", {
                      style: a,
                      lang: "ar",
                      dir: "rtl",
                      children: "حدث خطأ. يرجى المحاولة مرة أخرى.",
                    }),
                    (0, n.jsx)("button", {
                      type: "button",
                      className: "primary-button",
                      style: o,
                      onClick: () => s(),
                      children: (0, n.jsxs)("span", {
                        children: [
                          "Try again · Réessayer · ",
                          (0, n.jsx)("span", {
                            lang: "ar",
                            dir: "rtl",
                            children: "حاول مرة أخرى",
                          }),
                        ],
                      }),
                    }),
                    (0, n.jsx)("button", {
                      type: "button",
                      className: "secondary-button",
                      style: c,
                      onClick: d,
                      children: (0, n.jsxs)("span", {
                        children: [
                          "Open the map · Ouvrir la carte · ",
                          (0, n.jsx)("span", {
                            lang: "ar",
                            dir: "rtl",
                            children: "افتح الخريطة",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          })
        );
      },
    ]);
  },
]);
