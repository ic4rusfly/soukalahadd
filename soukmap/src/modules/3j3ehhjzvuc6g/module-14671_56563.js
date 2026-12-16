// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 14671, 56563
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
(e) => {
  "use strict";
  var t = e.i(43476),
    r = e.i(71645),
    n = e.i(12652);
  let a = (e) => ({
      mostly: n.strengthLabels.mostly[e],
      many: n.strengthLabels.many[e],
      some: n.strengthLabels.some[e],
      rare: n.strengthLabels.rare[e],
    }),
    o = {
      en: { strengths: a("en") },
      ar: { strengths: a("ar") },
      fr: { strengths: a("fr") },
    },
    i = "soukmap-storage",
    s = new Map();
  function l(e) {
    return (
      window.addEventListener("storage", e),
      window.addEventListener(i, e),
      () => {
        (window.removeEventListener("storage", e),
          window.removeEventListener(i, e));
      }
    );
  }
  function u(e, t = "") {
    return [
      (0, r.useSyncExternalStore)(
        l,
        () => {
          try {
            return localStorage.getItem(e) ?? s.get(e) ?? t;
          } catch {
            return s.get(e) ?? t;
          }
        },
        () => t,
      ),
      (r) => {
        s.set(e, r || t);
        try {
          return (
            r ? localStorage.setItem(e, r) : localStorage.removeItem(e),
            window.dispatchEvent(new Event(i)),
            !0
          );
        } catch {
          return (window.dispatchEvent(new Event(i)), !1);
        }
      },
    ];
  }
  e.s(["useStoredValue", 0, u], 56563);
  let c = (0, r.createContext)(void 0),
    d = () => () => void 0;
  function f() {
    for (let e of navigator.languages?.length
      ? navigator.languages
      : [navigator.language ?? ""]) {
      let t = e.toLowerCase().split("-")[0];
      if ("ar" === t || "fr" === t || "en" === t) return t;
    }
    return "en";
  }
  e.s(
    [
      "LanguageProvider",
      0,
      function ({ children: e }) {
        let [n, a] = u("soukmap-lang"),
          i = (0, r.useSyncExternalStore)(d, f, () => "en"),
          s = "fr" === n || "ar" === n || "en" === n ? n : i,
          l = "ar" === s ? "rtl" : "ltr";
        (0, r.useEffect)(() => {
          ((document.documentElement.lang = s),
            (document.documentElement.dir = l));
        }, [s, l]);
        let p = o[s];
        return (0, t.jsx)(c.Provider, {
          value: {
            lang: s,
            setLang: (e) => {
              a(e);
            },
            t: p,
            dir: l,
          },
          children: e,
        });
      },
      "useLanguage",
      0,
      function () {
        let e = (0, r.useContext)(c);
        if (void 0 === e)
          throw Error("useLanguage must be used within a LanguageProvider");
        return e;
      },
    ],
    14671,
  );
};
