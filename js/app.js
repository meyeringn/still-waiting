/* DOM wiring only. */
(function () {
  "use strict";
  var D = window.SW_DATA, B = window.SW_BILLS, C = window.SW_CORE, T = window.SW_TEXT;
  var lang = C.langFromHash(location.hash), filter = "all";
  var $ = function (id) { return document.getElementById(id); };
  var t = function (k, v) { return C.fill(T[lang][k], v || {}); };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k]; else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }

  /* Four-step meter. Decorative: the label beside it carries the meaning. */
  function meter(stage) {
    var m = el("span", { class: "meter", "aria-hidden": "true" });
    for (var i = 1; i <= 4; i++) m.appendChild(el("i", { class: i <= stage ? "on" : null }));
    return m;
  }

  function trackCell(s) {
    var vote = s.bills.map(function (b) { return b.vote && b.stage === 3 ? b.vote : null; }).filter(Boolean);
    return el("li", { class: "cell cell--" + s.stage }, [
      el("span", { class: "cell__s", text: s.session }), s.stage ? meter(s.stage) : null,
      el("span", { class: "cell__t", text: t("s" + s.stage) }),
      s.bills.length ? el("span", { class: "cell__b", lang: "en", text: s.bills.map(function (b) { return b.id; }).join(", ") }) : null,
      vote.length ? el("span", { class: "cell__v", text: t("vote", { v: vote.join(", ") }) }) : null
    ]);
  }

  function nextCell(p) {
    var kids = [el("span", { class: "cell__s", text: D.nextSession })];
    if (!p.next) kids.push(el("span", { class: "cell__t", text: t("nextNone") }));
    else p.next.forEach(function (n) {
      kids.push(el("a", { href: n.url, class: "cell__t" }, [t(n.chamber) + ": " + t("nextYes", { date: C.formatDate(n.date, lang) })]));
    });
    return el("li", { class: "cell cell--next" }, kids);
  }

  function billBlock(b) {
    return el("li", {}, [
      el("h4", {}, [el("span", { lang: "en", text: b.id }), " (" + b.session + "): " + t("s" + b.stage)]),
      el("p", { text: t("sponsor") + ": " + b.sponsor + ". " + b.cosponsors + " " + t("cos") + "." }),
      el("ol", { class: "steps", lang: "en" }, b.actions.map(function (a) { return el("li", { text: a }); })),
      b.match === "title" ? el("p", { class: "small", text: t("matchTitle") }) : null,
      el("p", {}, [el("a", { href: b.url, text: t("official", { id: b.id }) })])
    ]);
  }

  function ticket(p) {
    var bills = B[p.id], n = C.sessionCount(bills), last = bills.filter(function (b) { return b.session === "2025-26"; })[0];
    var area = el("textarea", { id: "msg-" + p.id, rows: "13" });
    area.value = t("msg", { n: n, title: p.title[lang].replace(/^./, function (c) { return c.toLowerCase(); }), id: last.id });
    var status = el("p", { role: "status", class: "status" });
    var copy = el("button", { type: "button", class: "btn", text: t("copy"), "aria-describedby": "h-" + p.id });
    copy.addEventListener("click", function () {
      var done = function (ok) { status.textContent = ""; setTimeout(function () { status.textContent = t(ok ? "copied" : "copyFail"); }, 50); };
      if (!navigator.clipboard) { area.select(); done(false); return; }
      navigator.clipboard.writeText(area.value).then(function () { done(true); }, function () { area.select(); done(false); });
    });
    return el("article", { class: "ticket", "aria-labelledby": "h-" + p.id }, [
      el("p", { class: "stub" }, [el("strong", { text: String(n) }), " ", el("span", { text: t("stub") })]),
      el("div", { class: "ticket__body" }, [
        el("h3", { id: "h-" + p.id, text: p.title[lang] }),
        el("p", {}, [el("strong", { text: t("would") + ": " }), p.would[lang] + " ", el("a", { href: p.source, "aria-describedby": "h-" + p.id, text: t("source") })]),
        el("p", { class: "tracklabel", id: "t-" + p.id, text: t("track") }),
        el("ol", { class: "track", "aria-labelledby": "t-" + p.id + " h-" + p.id }, C.bySession(D.sessions, bills).map(trackCell).concat(nextCell(p))),
        p.related ? el("p", { class: "small" }, [p.related.text[lang] + " ", el("a", { href: p.related.url, "aria-describedby": "h-" + p.id, text: t("relatedLink", { date: C.formatDate(p.related.date, lang) }) })]) : null,
        el("details", {}, [el("summary", { "aria-describedby": "h-" + p.id, text: t("billsN", { n: bills.length }) }), el("ol", { class: "bills" }, bills.map(billBlock))]),
        el("details", {}, [
          el("summary", { "aria-describedby": "h-" + p.id, text: t("ask") }),
          el("p", { text: t("askHelp") }), el("label", { for: "msg-" + p.id, text: t("msgLabel") }), area,
          el("div", { class: "actions" }, [copy, el("a", { class: "btn btn--line", href: D.findLegislator, text: t("find") })]), status
        ])
      ])
    ]);
  }

  function comingItem(c) {
    return el("li", {}, [
      el("p", { class: "memo__t", id: "c-" + c.id, text: c.text[lang] }),
      el("p", { class: "small" }, [t(c.chamber) + ", " + C.formatDate(c.date, lang) + (c.former ? "; " + t("former", { id: c.former }) : "") + ". ",
        el("a", { href: c.url, "aria-describedby": "c-" + c.id, text: t("opens") })])
    ]);
  }

  function put(id, nodes) { var n = $(id); n.textContent = ""; nodes.forEach(function (x) { n.appendChild(x); }); }

  function applyFilter() {
    ["disability", "veterans"].forEach(function (g) {
      document.querySelectorAll('[data-group="' + g + '"]').forEach(function (n) { n.hidden = filter !== "all" && filter !== g; });
    });
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = t("docTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    $("langBtn").textContent = t("langBtn"); $("langBtn").lang = T[lang].langBtnLang;
    var tot = C.totals(D, B);
    $("nProposals").textContent = tot.proposals; $("nBills").textContent = tot.bills; $("nLaws").textContent = tot.laws;
    ["disability", "veterans"].forEach(function (g) {
      var mine = function (x) { return x.group === g; };
      put("list-" + g, D.proposals.filter(mine).map(ticket));
      put("coming-" + g, D.coming.filter(mine).map(comingItem));
    });
    put("key", [1, 2, 3, 4].map(function (i) { return el("li", {}, [meter(i), el("strong", { text: t("s" + i) }), el("span", { text: t("k" + i) })]); }));
    $("verified").textContent = C.formatDate(D.verified, lang);
    applyFilter();
  }

  $("langBtn").addEventListener("click", function () {
    lang = lang === "en" ? "es" : "en";
    history.replaceState(null, "", lang === "es" ? "#lang=es" : location.pathname);
    render();
  });
  document.querySelectorAll('input[name="show"]').forEach(function (r) {
    r.addEventListener("change", function () { filter = r.value; applyFilter(); });
  });
  render();
})();
