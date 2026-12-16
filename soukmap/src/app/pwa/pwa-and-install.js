// chunk: 3j3ehhjzvuc6g.js
// turbopack module id(s): 7877, 53834, 69226, 29538, 59686, 39986
// source: https://soukmap.com/_next/static/immutable/chunks/3j3ehhjzvuc6g.js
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
      "aria-label": o("Install SoukMap", "Installer SoukMap", "تثبيت SoukMap"),
      children: [
        (0, t.jsx)(u, { size: 44 }),
        (0, t.jsxs)("p", {
          className: "install-text",
          children: [
            (0, t.jsx)("strong", {
              children: w
                ? o(
                    "Add SoukMap to your phone",
                    "Ajoutez SoukMap à votre téléphone",
                    "أضف SoukMap إلى هاتفك",
                  )
                : o("Install SoukMap", "Installer SoukMap", "ثبّت SoukMap"),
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
                            "Show me how to install SoukMap",
                            "Voir comment installer SoukMap",
                            "أرني طريقة تثبيت SoukMap",
                          )
                        : o(
                            "Install SoukMap",
                            "Installer SoukMap",
                            "تثبيت SoukMap",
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
                    let t = o(e instanceof HTMLScriptElement ? e.src : e.href);
                    t &&
                      (t.pathname.startsWith("/_next/static/") && a.add(t.href),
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
};
