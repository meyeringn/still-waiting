#!/usr/bin/env python3
"""Weekly check. Compares the site with the latest Urban Future data and lists what a person should review.
Prints Markdown, or nothing if there is nothing new. It never changes the site.

    python3 scripts/check_updates.py /tmp/pa-legislature
"""
import re, subprocess, sys, tomllib
from pathlib import Path

SRC, ROOT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
YEAR = "2027"
WORDS = re.compile(r"disabilit|disabled|wheelchair|paratransit|\bdeaf|hard of hearing|hearing aid|\bblind|visually impaired|low vision|sign language|autis|braille|service (?:animal|dog)|special education|\bIEP\b|direct support prof|prosthe|accessibility", re.I)

# The subject of each tracked proposal. A broader memo can cover the same ground without mentioning
# disability, so these also search the opening of the memo. One pattern per id in data/tracked.json.
SUBJECTS = {
    "office": r"office (?:for|of) (?:people|persons|individuals) with disabilit",
    "civil-service": r"civil service (?:exam|test|preference|reform)|(?:additional|extra) points",
    "braille-ballots": r"braille|accessible (?:absentee|mail-in|ballot)",
    "hearing-aids": r"hearing aid|hearing loss",
    "dsp-rates": r"direct support prof|market index|home and community-based",
    "placard-words": r"handicapped|parking placard",
    "wheelchair-care": r"wheelchair|mobility device|right to repair",
    "interrogation": r"interrogat|custodial question|false confession",
    "vet-pensions": r"(?:blind|amputee|paraly[sz]ed)\W+(?:\w+\W+){0,4}veteran|veterans?\W+(?:\w+\W+){0,3}pension",
    "vet-licenses": r"(?=.*(?:hunting|fishing) licen[sc]e)(?=.*(?:veteran|military|reciproc))",
}
SUBJECTS = {k: re.compile(v, re.I) for k, v in SUBJECTS.items()}
OPENING = 80  # words of memo text to read; later paragraphs are background and wander

site = (ROOT / "js/data.js").read_text()
seen = {l.strip() for l in (ROOT / "data/reviewed.txt").read_text().splitlines() if l.strip() and not l.startswith("#")}
seen |= set(re.findall(r"\bid: (\d{5})", site)) | set(re.findall(r'memo\("\w+", (\d{5})\)', site))
out = []


def scan(folder, key, title_of, url_of, text_of=lambda d: ""):
    for f in sorted((SRC / folder / YEAR).glob("*.toml")) if (SRC / folder / YEAR).is_dir() else []:
        d = tomllib.loads(f.read_text())
        ident = key(d)
        if ident in seen:
            continue
        opening = " ".join((title_of(d) + " " + text_of(d)).split()[:OPENING])
        about = [k for k, r in SUBJECTS.items() if r.search(opening)]
        if about or WORDS.search(title_of(d) or ""):
            # Titles are other people's text: strip Markdown and @mentions before quoting them.
            title = re.sub(r"[\[\]<>`@*_|]", "", " ".join(title_of(d).split()))[:240]
            why = f" [may relate to: {', '.join(about)}]" if about else ""
            out.append(f"- `{ident}` {title} ({url_of(d)}){why}")


scan("memos", lambda d: str(d["memo_id"]), lambda d: d.get("title", ""), lambda d: d["url"], lambda d: d.get("text", ""))
scan("bills", lambda d: d["bill_id"], lambda d: f"{d.get('cosponsorship_memo_title') or ''} {d.get('title') or ''}", lambda d: d["url"])
if out:
    print("New memos or bills that mention disability or share a tracked proposal's subject. Add the ones that belong to `js/data.js`, "
          "or list the ID in `data/reviewed.txt` to skip it.\n\n" + "\n".join(out[:80]))
    if len(out) > 80:
        print(f"\n...and {len(out) - 80} more.")
