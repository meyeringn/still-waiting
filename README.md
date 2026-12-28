# Still Waiting

**Live:** https://meyeringn.github.io/still-waiting/

[![Share card for Still Waiting: a waiting-room number board reading 10 proposals tracked, 56 bills filed since 2015, 0 became law.](og-image.png)](https://meyeringn.github.io/still-waiting/)

Pennsylvania's legislature starts over every two years. A bill that doesn't pass is gone, and its supporters have to file it again. Still Waiting follows disability proposals that keep coming back: how many sessions each has been filed in, how far it got every time, and whether a sponsor has announced it for 2027-28.

It's built for Disabled Pennsylvanians first, and for the advocates, reporters and staff who work with them. English and Spanish.

## What it shows

- **10 proposals**, each filed in at least three sessions since 2015-16. Disabled veterans' bills have their own category.
- **Every bill and every step**, linked to its official page.
- **Coming up:** sponsor memos for the 2027-28 session.
- **A neutral message** you can copy and send to your legislators. It asks where they stand and takes no side.

## How proposals were chosen

We grouped disability bills with similar official titles across sessions, then picked proposals that came back at least three times. That means this **isn't a sample of all disability bills**, and the "0 became law" figure describes only these proposals. Don't use it to say disability bills fail more often than others.

Two bills can share a title and do different things. HB 2337 (2021) has the same official title as the parking placard wording bills, but its sponsor memo is about renewing placards, so it's left out. Each bill records how it was matched: `memo` (a sponsor memo was read) or `title` (matched by official title). See [`data/tracked.json`](data/tracked.json).

## Limits

- Records start with 2015-16. Some proposals may be older.
- Bill wording can change between sessions.
- An idea can pass inside a larger bill, a budget or a regulation. [Tell us](https://github.com/meyeringn/still-waiting/issues/new?template=data-error.yml) if we missed one.
- Listing a bill isn't an endorsement.

## Data sources

- Bill records: [Center for Philadelphia's Urban Future, pa-legislature](https://github.com/phila-urban-future/pa-legislature) (CC BY 4.0), collected from the Pennsylvania General Assembly.
- Sponsor memos and bill pages: [palegis.us](https://www.palegis.us/)
- **Data last verified:** December 26, 2026

A weekly check looks for new 2027-28 memos and bills that mention disability or share a tracked proposal's subject, and opens an issue for a person to review. It never changes the site by itself.

## Privacy

No account, no cookies. The message you write stays in your browser. GoatCounter counts page visits by path only.

## License

Code: [MIT](LICENSE). Data: [CC BY 4.0](LICENSE-DATA.md).

Built by Nico Meyering as a personal project. It doesn't speak for any board or commission he serves on.
