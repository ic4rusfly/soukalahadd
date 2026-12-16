(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  68153,
  (e) => {
    "use strict";
    e.i(47167);
    var t = e.i(71645),
      r = e.i(66065);
    function n(e) {
      let t = e
        .trim()
        .toLowerCase()
        .replace(/^www\./, "");
      if (!t) return !0;
      if (t.startsWith("["))
        return /^\[(::1|f[cd][0-9a-f]{2}:[0-9a-f:]+|fe[89ab][0-9a-f]:[0-9a-f:]+)\]$/.test(
          t,
        );
      if (!t.includes(".")) return /^[^:[\]]+$/.test(t);
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(t)) {
        let [e, r] = t.split(".").map(Number);
        return (
          127 === e ||
          10 === e ||
          (192 === e && 168 === r) ||
          (172 === e && r >= 16 && r <= 31) ||
          (169 === e && 254 === r) ||
          (100 === e && r >= 64 && r <= 127) ||
          "0.0.0.0" === t
        );
      }
      if (t.endsWith(".localhost") || t.endsWith(".local")) return !0;
      let n = "-oumads-projects.vercel.app";
      if (t.startsWith("soukmap-") && t.endsWith(n)) {
        let e = t.slice(7, t.length - n.length);
        if ("" === e || /^-[a-z0-9-]+$/.test(e)) return !0;
      }
      for (let e of r.SITE_HOSTS)
        if (e.startsWith(".") ? t === e.slice(1) || t.endsWith(e) : t === e)
          return !0;
      return !1;
    }
    let a = "sm.r";
    e.s([
      "default",
      0,
      function () {
        return (
          (0, t.useEffect)(() => {
            try {
              let e = window.location;
              if (!/^https?:$/.test(e.protocol) || n(e.hostname)) return;
              let t = new URL(r.SITE_URL);
              if (
                "https:" !== t.protocol ||
                !n(t.hostname) ||
                t.hostname.toLowerCase() === e.hostname.toLowerCase()
              )
                return;
              let o = Number(window.sessionStorage.getItem(a));
              if (o && 3e5 > Math.abs(Date.now() - o)) return;
              let i = new Image();
              ((i.onload = () => {
                try {
                  let r = String(Date.now());
                  (window.sessionStorage.setItem(a, r),
                    window.sessionStorage.getItem(a) === r &&
                      e.replace(t.origin + e.pathname + e.search + e.hash));
                } catch {}
              }),
                (i.src = `${t.origin}/favicon.ico`));
            } catch {}
          }, []),
          null
        );
      },
      "fits",
      0,
      n,
    ]);
  },
  14671,
  56563,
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
  },
  84944,
  (e) => {
    "use strict";
    var t = e.i(7877),
      r = e.i(53834),
      n = e.i(29538),
      a = e.i(39986),
      o = e.i(59686),
      i = e.i(69226);
    e.s([
      "BrandMark",
      () => r.BrandMark,
      "InstallBanner",
      () => n.InstallBanner,
      "InstallButton",
      () => a.InstallButton,
      "Pwa",
      () => t.Pwa,
      "ServiceWorker",
      () => o.ServiceWorker,
      "promptInstall",
      () => i.promptInstall,
      "useInstall",
      () => i.useInstall,
    ]);
  },
  7877,
  53834,
  69226,
  29538,
  59686,
  39986,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(71645),
      n = e.i(47941),
      a = e.i(14671);
    let o =
        "M64 448V104L104.17 64L144.33 104V160H165.22V104L205.39 64L245.56 104V160H266.44V104L306.61 64L346.78 104V160H367.67V104L407.83 64L448 104V448Z",
      i = "M164 448V389.05A120 120 0 1 1 348 389.05V448Z",
      s = "M256 448L202.35 340.87A60 60 0 1 1 309.65 340.87Z",
      l = "M280 314A24 24 0 1 0 232 314A24 24 0 1 0 280 314Z";
    function u({ size: e = 32, mono: r = !1, title: n, className: a }) {
      return (0, t.jsx)("svg", {
        className: a,
        viewBox: r ? "48 48 416 416" : "0 0 512 512",
        width: e,
        height: e,
        role: n ? "img" : void 0,
        "aria-label": n,
        "aria-hidden": !n || void 0,
        focusable: "false",
        children: r
          ? (0, t.jsx)("path", {
              fill: "currentColor",
              fillRule: "evenodd",
              d: `${o}${i}${s}${l}`,
            })
          : (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("rect", {
                  width: "512",
                  height: "512",
                  rx: "112",
                  fill: "#b05f38",
                }),
                (0, t.jsx)("path", { fill: "#fbf4e4", d: o }),
                (0, t.jsx)("path", { fill: "#6f3820", d: i }),
                (0, t.jsx)("path", { fill: "#fbf4e4", d: s }),
                (0, t.jsx)("path", { fill: "#6f3820", d: l }),
              ],
            }),
      });
    }
    e.s(["BrandMark", 0, u], 53834);
    let c = () =>
        (0, t.jsxs)("svg", {
          className: "install-glyph",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          focusable: "false",
          children: [
            (0, t.jsx)("path", { d: "M12 15V3.5M8 7l4-4 4 4" }),
            (0, t.jsx)("path", {
              d: "M8.5 10.5H7A1.5 1.5 0 0 0 5.5 12v7A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-1.5",
            }),
          ],
        }),
      d = () =>
        (0, t.jsxs)("svg", {
          className: "install-glyph",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          focusable: "false",
          children: [
            (0, t.jsx)("rect", {
              x: "4",
              y: "4",
              width: "16",
              height: "16",
              rx: "4",
            }),
            (0, t.jsx)("path", { d: "M12 8.5v7M8.5 12h7" }),
          ],
        });
    function f({ id: e }) {
      let { lang: r } = (0, a.useLanguage)(),
        o = (e, t, a) => (0, n.tr)(e, t, a)[r];
      return (0, t.jsxs)("div", {
        className: "install-steps",
        id: e,
        children: [
          (0, t.jsxs)("ol", {
            children: [
              (0, t.jsx)("li", {
                children: (0, t.jsxs)("span", {
                  children: [
                    o("Tap Share", "Touchez Partager", "اضغط على «مشاركة»"),
                    " ",
                    (0, t.jsx)(c, {}),
                    " ",
                    (0, t.jsx)("small", {
                      children: o(
                        "(sometimes inside ⋯)",
                        "(parfois dans ⋯)",
                        "(قد تكون داخل ⋯)",
                      ),
                    }),
                  ],
                }),
              }),
              (0, t.jsx)("li", {
                children: (0, t.jsxs)("span", {
                  children: [
                    o(
                      "Choose “Add to Home Screen”",
                      "Choisissez « Sur l’écran d’accueil »",
                      "اختر «إضافة إلى الشاشة الرئيسية»",
                    ),
                    " ",
                    (0, t.jsx)(d, {}),
                  ],
                }),
              }),
              (0, t.jsx)("li", {
                children: (0, t.jsx)("span", {
                  children: o(
                    "Tap “Add”",
                    "Touchez « Ajouter »",
                    "اضغط على «إضافة»",
                  ),
                }),
              }),
            ],
          }),
          (0, t.jsx)("p", {
            children: o(
              "Can’t find it? Open this page in Safari first.",
              "Introuvable ? Ouvrez d’abord cette page dans Safari.",
              "لم تجدها؟ افتح هذه الصفحة في Safari أولاً.",
            ),
          }),
        ],
      });
    }
    var p = e.i(56563);
    let h = "soukmap-installed",
      m = { canInstall: !1, isStandalone: !1, platform: "other", mode: "none" },
      g = null,
      w = !1,
      v = m,
      y = !1,
      S = new Set();
    function k() {
      let e = navigator.userAgent,
        t =
          /iPad|iPhone|iPod/.test(e) ||
          ("MacIntel" === navigator.platform && navigator.maxTouchPoints > 1),
        r = /Android/i.test(e),
        n = t
          ? "ios"
          : r
            ? "android"
            : /Windows|Macintosh|Linux|CrOS/.test(e)
              ? "desktop"
              : "other",
        a =
          ["standalone", "fullscreen", "minimal-ui"].some(
            (e) => window.matchMedia(`(display-mode: ${e})`).matches,
          ) || !0 === navigator.standalone,
        o =
          /FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|Snapchat|TikTok|musical_ly|Twitter|LinkedInApp|Pinterest|GSA\//i.test(
            e,
          ) ||
          (t && !/Safari\//.test(e)) ||
          (r && /; wv\)/.test(e)),
        i = a || w ? "none" : g ? "prompt" : o ? "in-app" : t ? "ios" : "none";
      return {
        canInstall: "prompt" === i || "ios" === i,
        isStandalone: a,
        platform: n,
        mode: i,
      };
    }
    function j() {
      let e = k();
      (e.canInstall !== v.canInstall ||
        e.isStandalone !== v.isStandalone ||
        e.platform !== v.platform ||
        e.mode !== v.mode) &&
        ((v = e), S.forEach((e) => e()));
    }
    function b() {
      if (!y) {
        y = !0;
        try {
          (window.addEventListener("beforeinstallprompt", (e) => {
            (e.preventDefault(), (g = e), j());
          }),
            window.addEventListener("appinstalled", () => {
              ((g = null), (w = !0));
              try {
                localStorage.setItem(h, "1");
              } catch {}
              j();
            }),
            window
              .matchMedia("(display-mode: standalone)")
              .addEventListener?.("change", j),
            (v = k()));
        } catch {}
      }
    }
    function x(e) {
      return (
        b(),
        S.add(e),
        () => {
          S.delete(e);
        }
      );
    }
    async function L() {
      let e = g;
      if (!e) return "ios" === v.mode ? "manual" : "unavailable";
      try {
        await e.prompt();
        let { outcome: t } = await e.userChoice;
        return ((g = null), "accepted" === t && (w = !0), j(), t);
      } catch {
        return "unavailable";
      }
    }
    function E() {
      let e = (0, r.useSyncExternalStore)(
          x,
          () => v,
          () => m,
        ),
        [t, n] = (0, p.useStoredValue)(h),
        [a, o] = (0, p.useStoredValue)("soukmap-install-later");
      return {
        ...e,
        installedBefore: "1" === t,
        snoozedUntil: Number(a) || 0,
        promptInstall: async () => {
          let e = await L();
          return ("accepted" === e && n("1"), e);
        },
        dismiss: (e = 14) => {
          o(String(Date.now() + 864e5 * e));
        },
      };
    }
    (b(), e.s(["promptInstall", 0, L, "useInstall", 0, E], 69226));
    let I = !1;
    function C() {
      let { lang: e } = (0, a.useLanguage)(),
        o = (t, r, a) => (0, n.tr)(t, r, a)[e],
        i = E(),
        [s, l] = (0, r.useState)(!1),
        [c, d] = (0, r.useState)(!1),
        p = i.canInstall && !i.isStandalone && !i.installedBefore,
        { snoozedUntil: h } = i;
      if (
        ((0, r.useEffect)(() => {
          if (!p || s || h > Date.now()) return;
          let e = [],
            t = (t, r) => {
              e.push(window.setTimeout(r, t));
            },
            r = () => l(!0),
            n = !1,
            a = () => {
              ((I = !0), o(), n && t(1500, r));
            },
            o = () => {
              (window.removeEventListener("pointerdown", a),
                window.removeEventListener("keydown", a));
            };
          return (
            (function () {
              try {
                let e = Number(localStorage.getItem("soukmap-visits")) || 0;
                if (sessionStorage.getItem("soukmap-visit"))
                  return Math.max(e, 1);
                return (
                  sessionStorage.setItem("soukmap-visit", "1"),
                  localStorage.setItem("soukmap-visits", String(e + 1)),
                  e + 1
                );
              } catch {
                return 1;
              }
            })() > 1
              ? t(6e3, r)
              : (I ||
                  (window.addEventListener("pointerdown", a, { passive: !0 }),
                  window.addEventListener("keydown", a)),
                t(Math.max(4e4 - performance.now(), 6e3), () => {
                  ((n = !0), I && r());
                })),
            () => {
              (e.forEach((e) => window.clearTimeout(e)), o());
            }
          );
        }, [p, s, h]),
        !p || !s)
      )
        return null;
      let m = (e) => {
          (i.dismiss(e), l(!1), d(!1));
        },
        g = async () => {
          "ios" === i.mode
            ? d(!0)
            : "accepted" !== (await i.promptInstall()) && m();
        },
        w = "ios" === i.platform || "android" === i.platform;
      return (0, t.jsxs)("aside", {
        className: "install-banner",
        "aria-label": o(
          "Install Souk Al Ahed Map",
          "Installer Souk Al Ahed Map",
          "تثبيت Souk Al Ahed Map",
        ),
        children: [
          (0, t.jsx)(u, { size: 44 }),
          (0, t.jsxs)("p", {
            className: "install-text",
            children: [
              (0, t.jsx)("strong", {
                children: w
                  ? o(
                      "Add Souk Al Ahed Map to your phone",
                      "Ajoutez Souk Al Ahed Map à votre téléphone",
                      "أضف Souk Al Ahed Map إلى هاتفك",
                    )
                  : o("Install Souk Al Ahed Map", "Installer Souk Al Ahed Map", "ثبّت Souk Al Ahed Map"),
              }),
              (0, t.jsx)("span", {
                children: o(
                  "Opens in one tap. Works in the souk without internet.",
                  "S’ouvre d’un geste. Fonctionne dans le souk sans internet.",
                  "يفتح بلمسة واحدة ويعمل داخل السوق بدون إنترنت.",
                ),
              }),
            ],
          }),
          c && (0, t.jsx)(f, {}),
          (0, t.jsx)("div", {
            className: "install-actions",
            children: c
              ? (0, t.jsx)("button", {
                  type: "button",
                  className: "install-primary",
                  onClick: () => m(180),
                  children: o("Got it", "Compris", "فهمت"),
                })
              : (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)("button", {
                      type: "button",
                      className: "install-later",
                      onClick: () => m(),
                      "aria-label": o(
                        "Not now: hide the install suggestion",
                        "Pas maintenant : masquer la suggestion d’installation",
                        "ليس الآن: إخفاء اقتراح التثبيت",
                      ),
                      children: o("Not now", "Pas maintenant", "ليس الآن"),
                    }),
                    (0, t.jsx)("button", {
                      type: "button",
                      className: "install-primary",
                      onClick: g,
                      "aria-label":
                        "ios" === i.mode
                          ? o(
                              "Show me how to install Souk Al Ahed Map",
                              "Voir comment installer Souk Al Ahed Map",
                              "أرني طريقة تثبيت Souk Al Ahed Map",
                            )
                          : o(
                              "Install Souk Al Ahed Map",
                              "Installer Souk Al Ahed Map",
                              "تثبيت Souk Al Ahed Map",
                            ),
                      children:
                        "ios" === i.mode
                          ? o("Show me how", "Voir comment", "أرني الطريقة")
                          : o("Install", "Installer", "تثبيت"),
                    }),
                  ],
                }),
          }),
        ],
      });
    }
    async function M() {
      let t = navigator.connection,
        r = !!t?.saveData || /2g$/.test(t?.effectiveType ?? "");
      return (
        await Promise.allSettled([
          e.A(13088),
          r ? Promise.reject(Error("skipped")) : e.A(60327),
        ])
      ).every((e) => "fulfilled" === e.status);
    }
    function P() {
      return (
        (0, r.useEffect)(() => {
          if (!("u" > typeof navigator && "serviceWorker" in navigator)) return;
          let e = navigator.serviceWorker,
            t = !1,
            r = !1,
            n = !1,
            a = () => {
              try {
                let n, a, o;
                e.controller?.postMessage({
                  type: "soukmap:loaded",
                  ...((n = new Set()),
                  (a = new Set()),
                  (o = (e) => {
                    try {
                      let t = new URL(e, location.href);
                      return t.origin === location.origin ? t : null;
                    } catch {
                      return null;
                    }
                  }),
                  document
                    .querySelectorAll("script[src], link[href]")
                    .forEach((e) => {
                      let t = o(
                        e instanceof HTMLScriptElement ? e.src : e.href,
                      );
                      t &&
                        (t.pathname.startsWith("/_next/static/") &&
                          a.add(t.href),
                        (e instanceof HTMLScriptElement && e.noModule) ||
                          n.add(t.href));
                    }),
                  performance.getEntriesByType("resource").forEach((e) => {
                    let t = o(e.name);
                    t && n.add(t.href);
                  }),
                  { urls: [...n], seen: [...a] }),
                  final: t,
                  warmed: r,
                });
              } catch {}
            },
            o = (e) => {
              e.data?.type === "soukmap:offline" &&
                (document.documentElement.dataset.offlineReady = String(
                  !!e.data.ready,
                ));
            },
            i = async () => {
              try {
                if (
                  (performance.setResourceTimingBufferSize?.(600),
                  e.addEventListener("message", o),
                  e.addEventListener("controllerchange", a),
                  await e.register("/sw.js", {
                    scope: "/",
                    updateViaCache: "none",
                  }),
                  a(),
                  await new Promise((e) => {
                    "requestIdleCallback" in window
                      ? window.requestIdleCallback(() => e(), { timeout: 5e3 })
                      : setTimeout(e, 2500);
                  }),
                  n)
                )
                  return;
                ((r = await M()), (t = !0), a());
              } catch {}
            },
            s = () => {
              i();
            };
          return (
            "complete" === document.readyState
              ? s()
              : window.addEventListener("load", s, { once: !0 }),
            () => {
              ((n = !0),
                window.removeEventListener("load", s),
                e.removeEventListener("message", o),
                e.removeEventListener("controllerchange", a));
            }
          );
        }, []),
        null
      );
    }
    (e.s(["InstallBanner", 0, C], 29538),
      e.s(["ServiceWorker", 0, P], 59686),
      e.s(
        [
          "InstallButton",
          0,
          function ({ className: e = "" }) {
            let { lang: o } = (0, a.useLanguage)(),
              i = (e, t, r) => (0, n.tr)(e, t, r)[o],
              s = E(),
              [l, c] = (0, r.useState)(!1),
              d = (0, r.useId)();
            if (s.isStandalone || "none" === s.mode) return null;
            if ("in-app" === s.mode) {
              let r = "ios" === s.platform ? "Safari" : "Chrome";
              return (0, t.jsxs)("p", {
                className: `install-note ${e}`,
                children: [
                  (0, t.jsx)(u, { size: 28 }),
                  (0, t.jsx)("span", {
                    children: i(
                      `To install the app, open this page in ${r}.`,
                      `Pour installer l’application, ouvrez cette page dans ${r}.`,
                      `لتثبيت التطبيق، افتح هذه الصفحة في ${r}.`,
                    ),
                  }),
                ],
              });
            }
            let p = "ios" === s.mode;
            return (0, t.jsxs)("div", {
              className: `install-inline ${e}`,
              children: [
                (0, t.jsxs)("button", {
                  type: "button",
                  className: "install-button",
                  "aria-expanded": p ? l : void 0,
                  "aria-controls": p && l ? d : void 0,
                  onClick: () => {
                    p ? c((e) => !e) : s.promptInstall();
                  },
                  children: [
                    (0, t.jsx)(u, { size: 32 }),
                    (0, t.jsxs)("span", {
                      children: [
                        (0, t.jsx)("strong", {
                          children: i(
                            "Install the app",
                            "Installer l’application",
                            "ثبّت التطبيق",
                          ),
                        }),
                        (0, t.jsx)("small", {
                          children: i(
                            "Free. Works in the souk without internet.",
                            "Gratuit. Fonctionne dans le souk sans internet.",
                            "مجاني ويعمل داخل السوق بدون إنترنت.",
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                p && l && (0, t.jsx)(f, { id: d }),
              ],
            });
          },
        ],
        39986,
      ),
      e.s(
        [
          "Pwa",
          0,
          function () {
            return (0, t.jsxs)(t.Fragment, {
              children: [(0, t.jsx)(P, {}), (0, t.jsx)(C, {})],
            });
          },
        ],
        7877,
      ));
  },
  81865,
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
                  "aria-label": "Souk Al Ahed Map home",
                  children: [
                    (0, t.jsx)(s.BrandMark, { size: 36 }),
                    (0, t.jsxs)("span", {
                      children: [
                        (0, t.jsxs)("strong", {
                          children: [
                            "Souk Al Ahed Map",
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
  },
  92683,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(14671);
    e.s([
      "SkipLink",
      0,
      function () {
        let { lang: e } = (0, r.useLanguage)();
        return (0, t.jsx)("a", {
          className: "skip-link",
          href: "#main-content",
          children: {
            en: "Skip to content",
            fr: "Aller au contenu",
            ar: "انتقل إلى المحتوى",
          }[e],
        });
      },
    ]);
  },
  12652,
  (e) => {
    "use strict";
    e.s([
      "strengthColors",
      0,
      { mostly: "#22C55E", many: "#84CC16", some: "#EAB308", rare: "#6B9BA8" },
      "strengthLabels",
      0,
      {
        mostly: { en: "Mostly", ar: "غالباً", fr: "Surtout" },
        many: { en: "Many", ar: "كثير", fr: "Beaucoup" },
        some: { en: "Some", ar: "قليل", fr: "Un peu" },
        rare: { en: "Rare", ar: "نادر", fr: "Rare" },
      },
    ]);
  },
  47941,
  (e) => {
    "use strict";
    let t = (e, t, r) => ({ en: e, fr: t, ar: r });
    e.s([
      "normalizeSearch",
      0,
      function (e) {
        return e
          .normalize("NFD")
          .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
          .replace(/[أإآ]/g, "ا")
          .toLocaleLowerCase()
          .trim();
      },
      "tr",
      0,
      t,
      "zoneCount",
      0,
      function (e) {
        let r =
          1 === e
            ? "منطقة واحدة"
            : 2 === e
              ? "منطقتان"
              : e >= 3 && e <= 10
                ? `${e} مناطق`
                : `${e} منطقة`;
        return t(
          `${e} ${1 === e ? "zone" : "zones"}`,
          `${e} ${e < 2 ? "zone" : "zones"}`,
          r,
        );
      },
    ]);
  },
  66065,
  (e) => {
    "use strict";
    var t = e.i(47167);
    let r = "https://soukmap.vercel.app",
      n = (t.default.env.NEXT_PUBLIC_SITE_URL || r).trim().replace(/\/+$/, "");
    function a(e) {
      return (e ?? "")
        .trim()
        .toLowerCase()
        .replace(/^[a-z][a-z0-9+.-]*:\/\//, "")
        .replace(/[/?#].*$/, "")
        .replace(/:\d+$/, "")
        .replace(/^\*\./, ".")
        .replace(/^www\./, "");
    }
    let o = Array.from(
        new Set(
          [
            r,
            n,
            "soukmap.com",
            "soukmap-n7zhaqcs7-oumads-projects.vercel.app",
            "soukmap-git-master-oumads-projects.vercel.app",
            ...(t.default.env.NEXT_PUBLIC_SITE_HOSTS ?? "").split(","),
          ]
            .map(a)
            .filter(Boolean),
        ),
      ),
      i = /^soukmap(?:-[a-z0-9-]+)?-oumads-projects\.vercel\.app$/,
      s =
        /^(?:[^.:[\]]+|.+\.localhost|.+\.local|127(?:\.\d{1,3}){3}|10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2}|169\.254(?:\.\d{1,3}){2}|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])(?:\.\d{1,3}){2}|0\.0\.0\.0|\[(?:::1|f[cd][0-9a-f]{2}:[0-9a-f:]+|fe[89ab][0-9a-f]:[0-9a-f:]+)\])$/,
      l = "sm.v",
      u = ["/favicon.ico", "/apple-icon.png", "/icon.svg"];
    e.s([
      "SITE_HOSTS",
      0,
      o,
      "SITE_URL",
      0,
      n,
      "settle",
      0,
      function () {
        try {
          let e,
            {
              protocol: t,
              hostname: r,
              pathname: c,
              search: d,
              hash: f,
            } = window.location;
          if (
            ("https:" !== t && "http:" !== t) ||
            !r ||
            !(e = a(r)) ||
            s.test(e) ||
            i.test(e) ||
            o.some((t) =>
              t.startsWith(".") ? e === t.slice(1) || e.endsWith(t) : e === t,
            )
          )
            return;
          let p = new URL(n);
          if ("https:" !== p.protocol || a(p.hostname) === a(r)) return;
          let h = window.sessionStorage,
            m = Number(h.getItem(l));
          if (m && 3e5 > Math.abs(Date.now() - m)) return;
          let g = (e) => {
            if (e >= u.length) return;
            let t = new Image();
            ((t.onload = () => {
              try {
                let e = String(Date.now());
                (h.setItem(l, e),
                  h.getItem(l) === e &&
                    window.location.replace(p.origin + c + d + f));
              } catch {}
            }),
              (t.onerror = () => g(e + 1)),
              (t.src = p.origin + u[e]));
          };
          g(0);
        } catch {}
      },
    ]);
  },
  56420,
  (e) => {
    "use strict";
    var t = e.i(71645);
    let r = (...e) =>
        e
          .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
          .join(" ")
          .trim(),
      n = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      },
      a = (0, t.createContext)({}),
      o = (0, t.forwardRef)(
        (
          {
            color: e,
            size: o,
            width: i,
            height: s,
            strokeWidth: l,
            absoluteStrokeWidth: u,
            nonScalingStroke: c,
            className: d = "",
            children: f,
            iconNode: p = [],
            icon: h = { node: p, aliases: [], size: 24 },
            ...m
          },
          g,
        ) => {
          let {
              size: w = 24,
              strokeWidth: v = 2,
              absoluteStrokeWidth: y = !1,
              nonScalingStroke: S = !1,
              color: k = "currentColor",
              className: j = "",
            } = (0, t.useContext)(a) ?? {},
            b =
              !!f ||
              ((e) => {
                for (let t in e)
                  if (t.startsWith("aria-") || "role" === t || "title" === t)
                    return !0;
                return !1;
              })(m),
            [x, L, E = []] = (function (e, t = {}) {
              return (function (e, t = {}) {
                let a = t.attributeNames ?? {},
                  o = (e) => a[e] ?? e,
                  i = e.size ?? e.width ?? n.width,
                  s = e.size ?? e.height ?? n.height,
                  l =
                    e.aliases
                      ?.filter((e) => "string" == typeof e && "" !== e.trim())
                      .map((e) => `lucide-${e}`) ?? [],
                  u = [...(e.name ? [`lucide-${e.name}`] : []), ...l],
                  c = t.className?.split(" ").filter(Boolean) ?? [],
                  d =
                    !1 === t.includeDefaultClasses
                      ? r(...c)
                      : r("lucide", ...u, ...c),
                  f = t.absoluteStrokeWidth
                    ? (Number(t.strokeWidth ?? n["stroke-width"]) *
                        Number(e.size ?? e.width ?? n.width)) /
                      Number(t.size ?? t.width ?? n.width)
                    : (t.strokeWidth ?? n["stroke-width"]);
                return [
                  "svg",
                  {
                    ...Object.entries(n).reduce(
                      (e, [t, r]) => ((e[o(t)] = r), e),
                      {},
                    ),
                    ...("color" in t && t.color && { [o("stroke")]: t.color }),
                    ...("size" in t &&
                      null != t.size && {
                        [o("width")]: t.size,
                        [o("height")]: t.size,
                      }),
                    ...("width" in t &&
                      null != t.width && { [o("width")]: t.width }),
                    ...("height" in t &&
                      null != t.height && { [o("height")]: t.height }),
                    [o("stroke-width")]: f,
                    ...(d && { [o("class")]: d }),
                    [o("viewBox")]: `0 0 ${i} ${s}`,
                    ...(!1 === t.hasA11yProp
                      ? { [o("aria-hidden")]: "true" }
                      : {}),
                    ...("attributes" in t && t.attributes),
                  },
                  e.node.map((e) => {
                    let [r, n, a] = e,
                      i = t.nonScalingStroke
                        ? { [o("vector-effect")]: "non-scaling-stroke", ...n }
                        : n;
                    return a ? [r, i, a] : [r, i];
                  }),
                ];
              })(e, {
                ...t,
                attributeNames: {
                  ...t.attributeNames,
                  class: "className",
                  "stroke-width": "strokeWidth",
                  "stroke-linecap": "strokeLinecap",
                  "stroke-linejoin": "strokeLinejoin",
                  "vector-effect": "vectorEffect",
                },
              });
            })(h, {
              color: e ?? k,
              width: i ?? o ?? w,
              height: s ?? o ?? w,
              strokeWidth: l ?? v,
              absoluteStrokeWidth: u ?? y,
              nonScalingStroke: c ?? S,
              className: r(j, d),
              hasA11yProp: b,
              attributes: m,
            });
          return (0, t.createElement)(x, { ref: g, ...L }, [
            ...E.map(([e, r]) => (0, t.createElement)(e, r)),
            ...(Array.isArray(f) ? f : [f]),
          ]);
        },
      );
    e.s(
      [
        "default",
        0,
        function (e, r = [], n = []) {
          let a,
            i =
              "string" == typeof e
                ? (function (e, t, r = []) {
                    if (null == t)
                      throw Error(
                        "[lucide]: iconNode is required when icon name is used",
                      );
                    return {
                      name: e
                        ?.replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                        .toLowerCase(),
                      size: 24,
                      node: t,
                      ...(r.length > 0 ? { aliases: r } : {}),
                    };
                  })(e, r, n)
                : e,
            s = (0, t.forwardRef)(({ className: e, ...r }, n) =>
              (0, t.createElement)(o, { ref: n, icon: i, className: e, ...r }),
            );
          return (
            i.name &&
              (s.displayName =
                (a = ((e) => {
                  let t = "",
                    r = !1;
                  for (let n of e) {
                    if ("-" === n || "_" === n || n <= " ") {
                      r = t.length > 0;
                      continue;
                    }
                    (0 === t.length
                      ? (t += n.toLowerCase())
                      : (t += r ? n.toUpperCase() : n),
                      (r = !1));
                  }
                  return t;
                })(i.name))
                  .charAt(0)
                  .toUpperCase() + a.slice(1)),
            s
          );
        },
      ],
      56420,
    );
  },
  90985,
  75775,
  (e) => {
    "use strict";
    var t = e.i(56420);
    let r = {
      name: "earth",
      size: 24,
      node: [
        ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
        [
          "path",
          {
            d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
            key: "1tzkfa",
          },
        ],
        [
          "path",
          {
            d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
            key: "14pb5j",
          },
        ],
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ],
      aliases: ["globe-2"],
    };
    r.node;
    let n = (0, t.default)(r);
    e.s(["Globe2", 0, n], 90985);
    let a = {
      name: "arrow-up-right",
      size: 24,
      node: [
        ["path", { d: "M7 7h10v10", key: "1tivn9" }],
        ["path", { d: "M7 17 17 7", key: "1vkiza" }],
      ],
    };
    a.node;
    let o = (0, t.default)(a);
    e.s(["ArrowUpRight", 0, o], 75775);
  },
  22016,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      default: function () {
        return w;
      },
      useLinkStatus: function () {
        return y;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(90809),
      i = e.r(43476),
      s = o._(e.r(71645)),
      l = e.r(95057),
      u = e.r(8372),
      c = e.r(18581),
      d = e.r(18967),
      f = e.r(5550),
      p = e.r(88540),
      h = e.r(91949),
      m = e.r(73668),
      g = e.r(9396);
    function w(t) {
      var r;
      let n,
        a,
        o,
        [w, y] = (0, s.useOptimistic)(h.IDLE_LINK_STATUS),
        S = (0, s.useRef)(null),
        {
          href: k,
          as: j,
          children: b,
          prefetch: x = null,
          passHref: L,
          replace: E,
          shallow: I,
          scroll: C,
          onClick: M,
          onMouseEnter: P,
          onTouchStart: N,
          legacyBehavior: A = !1,
          onNavigate: T,
          transitionTypes: $,
          ref: _,
          unstable_dynamicOnHover: z,
          ...O
        } = t;
      ((n = b),
        A &&
          ("string" == typeof n || "number" == typeof n) &&
          (n = (0, i.jsx)("a", { children: n })));
      let R = s.default.useContext(u.AppRouterContext),
        B = !1 !== x,
        U = !1 === x ? "none" : !0 === x ? "full" : "auto",
        W =
          "none" !== U
            ? "auto" === U
              ? g.FetchStrategy.PPR
              : g.FetchStrategy.Full
            : g.FetchStrategy.PPR,
        F = "string" == typeof (r = j || k) ? r : (0, l.formatUrl)(r);
      if (A) {
        if (n?.$$typeof === Symbol.for("react.lazy"))
          throw Object.defineProperty(
            Error(
              "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.",
            ),
            "__NEXT_ERROR_CODE",
            { value: "E863", enumerable: !1, configurable: !0 },
          );
        a = s.default.Children.only(n);
      }
      let D = A ? a && "object" == typeof a && a.ref : _,
        V,
        H = s.default.useCallback(
          (e) => (
            null !== R &&
              (S.current = (0, h.mountLinkInstance)(e, F, R, W, B, y, V)),
            () => {
              (S.current &&
                ((0, h.unmountLinkForCurrentNavigation)(S.current),
                (S.current = null)),
                (0, h.unmountPrefetchableInstance)(e));
            }
          ),
          [B, F, R, W, y, V],
        ),
        q = {
          ref: (0, c.useMergedRef)(H, D),
          onClick(t) {
            (A || "function" != typeof M || M(t),
              A &&
                a.props &&
                "function" == typeof a.props.onClick &&
                a.props.onClick(t),
              !R ||
                t.defaultPrevented ||
                (function (t, r, n, a, o, i, l, u = "none") {
                  if ("u" > typeof window) {
                    let c,
                      { nodeName: d } = t.currentTarget;
                    if (
                      ("A" === d.toUpperCase() &&
                        (((c = t.currentTarget.getAttribute("target")) &&
                          "_self" !== c) ||
                          t.metaKey ||
                          t.ctrlKey ||
                          t.shiftKey ||
                          t.altKey ||
                          (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                      t.currentTarget.hasAttribute("download")
                    )
                      return;
                    if (!(0, m.isLocalURL)(r)) {
                      a && (t.preventDefault(), location.replace(r));
                      return;
                    }
                    if ((t.preventDefault(), i)) {
                      let e = !1;
                      if (
                        (i({
                          preventDefault: () => {
                            e = !0;
                          },
                        }),
                        e)
                      )
                        return;
                    }
                    let { dispatchNavigateAction: f } = e.r(99781);
                    s.default.startTransition(() => {
                      f(
                        r,
                        a ? "replace" : "push",
                        !1 === o
                          ? p.ScrollBehavior.NoScroll
                          : p.ScrollBehavior.Default,
                        n.current,
                        l,
                        u,
                      );
                    });
                  }
                })(t, F, S, E, C, T, $, U));
          },
          onMouseEnter(e) {
            (A || "function" != typeof P || P(e),
              A &&
                a.props &&
                "function" == typeof a.props.onMouseEnter &&
                a.props.onMouseEnter(e),
              R && B && (0, h.onNavigationIntent)(e.currentTarget, !0 === z));
          },
          onTouchStart: function (e) {
            (A || "function" != typeof N || N(e),
              A &&
                a.props &&
                "function" == typeof a.props.onTouchStart &&
                a.props.onTouchStart(e),
              R && B && (0, h.onNavigationIntent)(e.currentTarget, !0 === z));
          },
        };
      return (
        (0, d.isAbsoluteUrl)(F)
          ? (q.href = F)
          : (A && !L && ("a" !== a.type || "href" in a.props)) ||
            (q.href = (0, f.addBasePath)(F)),
        (o = A
          ? s.default.cloneElement(a, q)
          : (0, i.jsx)("a", { ...O, ...q, children: n })),
        (0, i.jsx)(v.Provider, { value: w, children: o })
      );
    }
    let v = (0, s.createContext)(h.IDLE_LINK_STATUS),
      y = () => (0, s.useContext)(v);
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  18581,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = e.r(71645);
    function a(e, t) {
      let r = (0, n.useRef)(null),
        a = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = a.current;
            t && ((a.current = null), t());
          } else (e && (r.current = o(e, n)), t && (a.current = o(t, n)));
        },
        [e, t],
      );
    }
    function o(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  18967,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      DecodeError: function () {
        return w;
      },
      MiddlewareNotFoundError: function () {
        return k;
      },
      MissingStaticPage: function () {
        return S;
      },
      NormalizeError: function () {
        return v;
      },
      PageNotFoundError: function () {
        return y;
      },
      SP: function () {
        return m;
      },
      ST: function () {
        return g;
      },
      WEB_VITALS: function () {
        return o;
      },
      execOnce: function () {
        return i;
      },
      getDisplayName: function () {
        return d;
      },
      getLocationOrigin: function () {
        return u;
      },
      getURL: function () {
        return c;
      },
      isAbsoluteUrl: function () {
        return l;
      },
      isResSent: function () {
        return f;
      },
      loadGetInitialProps: function () {
        return h;
      },
      normalizeRepeatedSlashes: function () {
        return p;
      },
      stringifyError: function () {
        return j;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function i(e) {
      let t,
        r = !1;
      return (...n) => (r || ((r = !0), (t = e(...n))), t);
    }
    let s = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      l = (e) => {
        let t = e.charCodeAt(0);
        return !!((t >= 65 && t <= 90) || (t >= 97 && t <= 122)) && s.test(e);
      };
    function u() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return `${e}//${t}${r ? ":" + r : ""}`;
    }
    function c() {
      let { href: e } = window.location,
        t = u();
      return e.substring(t.length);
    }
    function d(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function f(e) {
      return e.finished || e.headersSent;
    }
    function p(e) {
      let t = e.split("?");
      return (
        t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") +
        (t[1] ? `?${t.slice(1).join("?")}` : "")
      );
    }
    async function h(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps)
        return t.ctx && t.Component
          ? { pageProps: await h(t.Component, t.ctx) }
          : {};
      let n = await e.getInitialProps(t);
      if (r && f(r)) return n;
      if (!n)
        throw Object.defineProperty(
          Error(
            `"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`,
          ),
          "__NEXT_ERROR_CODE",
          { value: "E1025", enumerable: !1, configurable: !0 },
        );
      return n;
    }
    let m = "u" > typeof performance,
      g =
        m &&
        ["mark", "measure", "getEntriesByName"].every(
          (e) => "function" == typeof performance[e],
        );
    class w extends Error {}
    class v extends Error {}
    class y extends Error {
      constructor(e) {
        (super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = `Cannot find module for page: ${e}`));
      }
    }
    class S extends Error {
      constructor(e, t) {
        (super(),
          (this.message = `Failed to load static file for page: ${e} ${t}`));
      }
    }
    class k extends Error {
      constructor() {
        (super(),
          (this.code = "ENOENT"),
          (this.message = "Cannot find the middleware module"));
      }
    }
    function j(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  73668,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }));
    let n = e.r(18967),
      a = e.r(52817);
    function o(e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0;
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t);
        return r.origin === t && (0, a.hasBasePath)(r.pathname);
      } catch (e) {
        return !1;
      }
    }
  },
  98183,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      assign: function () {
        return l;
      },
      searchParamsToUrlQuery: function () {
        return o;
      },
      urlQueryToSearchParams: function () {
        return s;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    function o(e) {
      let t = {};
      for (let [r, n] of e.entries()) {
        let e = t[r];
        void 0 === e
          ? (t[r] = n)
          : Array.isArray(e)
            ? e.push(n)
            : (t[r] = [e, n]);
      }
      return t;
    }
    function i(e) {
      return "string" == typeof e
        ? e
        : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
          ? ""
          : String(e);
    }
    function s(e) {
      let t = new URLSearchParams();
      for (let [r, n] of Object.entries(e))
        if (Array.isArray(n)) for (let e of n) t.append(r, i(e));
        else t.set(r, i(n));
      return t;
    }
    function l(e, ...t) {
      for (let r of t) {
        for (let t of r.keys()) e.delete(t);
        for (let [t, n] of r.entries()) e.append(t, n);
      }
      return e;
    }
  },
  95057,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      formatUrl: function () {
        return s;
      },
      formatWithValidation: function () {
        return u;
      },
      urlObjectKeys: function () {
        return l;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(90809)._(e.r(98183)),
      i = /https?|ftp|gopher|file/;
    function s(e) {
      let { auth: t, hostname: r } = e,
        n = e.protocol || "",
        a = e.pathname || "",
        s = e.hash || "",
        l = e.query || "",
        u = !1;
      ((t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
        e.host
          ? (u = t + e.host)
          : r &&
            ((u = t + (~r.indexOf(":") ? `[${r}]` : r)),
            e.port && (u += ":" + e.port)),
        l && "object" == typeof l && (l = String(o.urlQueryToSearchParams(l))));
      let c = e.search || (l && `?${l}`) || "";
      return (
        n && !n.endsWith(":") && (n += ":"),
        e.slashes || ((!n || i.test(n)) && !1 !== u)
          ? ((u = "//" + (u || "")), a && "/" !== a[0] && (a = "/" + a))
          : u || (u = ""),
        s && "#" !== s[0] && (s = "#" + s),
        c && "?" !== c[0] && (c = "?" + c),
        (a = a.replace(/[?#]/g, encodeURIComponent)),
        (c = c.replace("#", "%23")),
        `${n}${u}${a}${c}${s}`
      );
    }
    let l = [
      "auth",
      "hash",
      "host",
      "hostname",
      "href",
      "path",
      "pathname",
      "port",
      "protocol",
      "query",
      "search",
      "slashes",
    ];
    function u(e) {
      return s(e);
    }
  },
  18566,
  (e, t, r) => {
    t.exports = e.r(76562);
  },
]);
