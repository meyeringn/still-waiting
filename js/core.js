/* Pure functions, no DOM. */
(function (root) {
  "use strict";
  var api = {
    /* One entry per session: the furthest any of its bills got. */
    bySession: function (sessions, bills) {
      return sessions.map(function (s) {
        var list = bills.filter(function (b) { return b.session === s; });
        return { session: s, bills: list, stage: list.reduce(function (m, b) { return Math.max(m, b.stage); }, 0) };
      });
    },
    sessionCount: function (bills) {
      return bills.map(function (b) { return b.session; }).filter(function (s, i, a) { return a.indexOf(s) === i; }).length;
    },
    furthest: function (bills) { return bills.reduce(function (m, b) { return Math.max(m, b.stage); }, 0); },
    totals: function (data, bills) {
      var all = data.proposals.reduce(function (a, p) { return a.concat(bills[p.id]); }, []);
      return { proposals: data.proposals.length, bills: all.length, laws: all.filter(function (b) { return b.stage === 4; }).length };
    },
    formatDate: function (iso, lang) {
      var p = iso.split("-").map(Number);
      return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(p[0], p[1] - 1, p[2])));
    },
    fill: function (s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }); },
    /* The link holds only the language. */
    langFromHash: function (hash) { return /(^#|&)lang=es(&|$)/.test(hash || "") ? "es" : "en"; }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SW_CORE = api;
})(this);
