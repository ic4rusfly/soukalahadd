// chunk: 3on31jhdi7ylq.js
// turbopack module id(s): 90317
// source: https://soukmap.com/_next/static/immutable/chunks/3on31jhdi7ylq.js
(e, t, a) => {
  "use strict";
  Object.defineProperty(a, "__esModule", { value: !0 });
  var s = {
    bindSnapshot: function () {
      return c;
    },
    createAsyncLocalStorage: function () {
      return o;
    },
    createSnapshot: function () {
      return u;
    },
  };
  for (var r in s) Object.defineProperty(a, r, { enumerable: !0, get: s[r] });
  let n = Object.defineProperty(
    Error(
      "Invariant: AsyncLocalStorage accessed in runtime where it is not available",
    ),
    "__NEXT_ERROR_CODE",
    { value: "E504", enumerable: !1, configurable: !0 },
  );
  class l {
    disable() {
      throw n;
    }
    getStore() {}
    run() {
      throw n;
    }
    exit() {
      throw n;
    }
    enterWith() {
      throw n;
    }
    static bind(e) {
      return e;
    }
  }
  let i = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
  function o() {
    return i ? new i() : new l();
  }
  function c(e) {
    return i ? i.bind(e) : l.bind(e);
  }
  function u() {
    return i
      ? i.snapshot()
      : function (e, ...t) {
          return e(...t);
        };
  }
};
