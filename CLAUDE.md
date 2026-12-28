# Still Waiting: project spec and working rules

A static, bilingual tracker of Pennsylvania disability bills that keep coming back, with Disabled veterans' bills in their own category.

## Commands

```
npm test                                             # data rules and pure logic
git clone --depth 1 https://github.com/phila-urban-future/pa-legislature /tmp/pal
python3 scripts/build_bills.py /tmp/pal              # rebuild js/bills.js and the CSV
python3 scripts/check_updates.py /tmp/pal            # list new memos and bills to review
python3 -m http.server 8080                          # local preview
node .github/a11y/axe-check.mjs                      # accessibility check (install steps in the file header)
```

## Where things live

```
data/tracked.json   which bills belong to which proposal, and how each was matched (by hand)
js/bills.js         GENERATED bill facts. Never edit by hand.
js/data.js          curated text, sources, new-session memos, verified date
js/i18n.js          interface text, English and Spanish
js/core.js          pure functions; js/app.js is DOM wiring only
data/reviewed.txt   memo or bill IDs reviewed and left out
```

## Rules

1. **No source, no fact.** Update `verified` in `js/data.js` and the README together.
2. **Same title doesn't mean same proposal.** Read the sponsor memo when a title is vague.
3. **Nonpartisan.** Name sponsors as the public record does, with no party labels, praise or blame. Never endorse a bill. The message template asks questions and takes no side.
4. **Don't claim disability bills fail more often.** Proposals here were chosen because they repeat.
5. **"None found" isn't "never filed."** Records start in 2015-16.
6. Both languages, identity-first language, official names verbatim, no em dashes in interface copy.
7. WCAG 2.2 AA. No build step, no frameworks. Every outside host is in the CSP meta tag.

## Workflow

Work on a branch and open a pull request. A push to `main` goes live on GitHub Pages.
