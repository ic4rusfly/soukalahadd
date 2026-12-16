// chunk: 3qisnfbkl8c3v.js
// turbopack module id(s): 82604
// source: https://soukmap.com/_next/static/immutable/chunks/3qisnfbkl8c3v.js
(e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: !0 });
  var n = {
    HTML_LIMITED_BOT_UA_RE: function () {
      return l.HTML_LIMITED_BOT_UA_RE;
    },
    HTML_LIMITED_BOT_UA_RE_STRING: function () {
      return i;
    },
    getBotType: function () {
      return s;
    },
    isBot: function () {
      return c;
    },
  };
  for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
  let l = e.r(26935),
    u = /Googlebot(?!-)|Googlebot$/i,
    i = l.HTML_LIMITED_BOT_UA_RE.source;
  function o(e) {
    return l.HTML_LIMITED_BOT_UA_RE.test(e);
  }
  function c(e) {
    return u.test(e) || o(e);
  }
  function s(e) {
    return u.test(e) ? "dom" : o(e) ? "html" : void 0;
  }
};
