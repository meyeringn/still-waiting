"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const D = require("../js/data.js"), B = require("../js/bills.js"), C = require("../js/core.js"), T = require("../js/i18n.js");
const official = /^https:\/\/www\.palegis\.us\//;

test("every proposal has bills in at least three sessions, both languages and an official source", () => {
  assert.deepEqual(D.proposals.map((p) => p.id).sort(), Object.keys(B).sort());
  for (const p of D.proposals) {
    assert.ok(C.sessionCount(B[p.id]) >= 3, p.id);
    assert.ok(B[p.id].some((b) => b.session === "2025-26"), p.id + " needs a 2025-26 bill");
    assert.ok(["disability", "veterans"].includes(p.group));
    assert.match(p.source, official);
    for (const f of [p.title, p.would]) assert.ok(f.en && f.es, p.id);
    if (p.related) {
      assert.match(p.related.url, official); assert.match(p.related.date, /^\d{4}-\d\d-\d\d$/);
      assert.ok(p.related.text.en && p.related.text.es, p.id);
    }
    for (const n of p.next || []) { assert.match(n.url, official); assert.match(n.date, /^2026-12-\d\d$/); }
  }
});
test("no bill is listed twice, and each has an official link, steps and a match basis", () => {
  const all = Object.values(B).flat();
  assert.equal(new Set(all.map((b) => b.url)).size, all.length);
  for (const b of all) {
    assert.match(b.url, official);
    assert.ok(b.actions.length && D.sessions.includes(b.session) && ["memo", "title"].includes(b.match));
    assert.ok(b.stage < 3 || b.stage > 4 || b.actions.some((a) => /final passage/.test(a)));
  }
});
test("memos: official links, both languages, no duplicates", () => {
  assert.equal(new Set(D.coming.map((c) => c.id)).size, D.coming.length);
  for (const c of D.coming) { assert.match(c.url, official); assert.ok(c.text.en && c.text.es); }
});
test("interface text exists in both languages, with no em dashes", () => {
  assert.deepEqual(Object.keys(T.en).sort(), Object.keys(T.es).sort());
  assert.ok(!JSON.stringify([T, D]).includes("\u2014"));
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  for (const [, k] of html.matchAll(/data-i18n="(\w+)"/g)) assert.ok(T.en[k], k);
});
test("the static numbers in the page match the data", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8"), t = C.totals(D, B);
  assert.ok(html.includes(`id="nProposals">${t.proposals}<`) && html.includes(`id="nBills">${t.bills}<`) && html.includes(`id="nLaws">${t.laws}<`));
  assert.ok(html.includes(`${t.proposals} proposals tracked, ${t.bills} bills filed since 2015, ${t.laws} became law`));
  const readme = fs.readFileSync(path.join(__dirname, "../README.md"), "utf8");
  assert.ok(readme.includes(`Data last verified:** ${C.formatDate(D.verified, "en")}`));
});
test("core helpers", () => {
  assert.equal(C.langFromHash("#lang=es"), "es"); assert.equal(C.langFromHash("#lang=esx"), "en");
  assert.equal(C.fill("{a} b", { a: "x" }), "x b");
  assert.equal(C.formatDate("2026-12-01", "en"), "December 1, 2026");
  assert.equal(C.furthest(B["vet-licenses"]), 3);
});
