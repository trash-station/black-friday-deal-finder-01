# Real Deal Radar

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/trash-station/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/trash-station/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Static site](https://img.shields.io/badge/site-static%20HTML%2FCSS%2FJS-orange)](app/index.html)

**36 Black Friday and Cyber Monday deals, each price found in a named tracker and checked on 28 Nov 2026 — with an honest verdict on whether it is really a deal.**

Most deal sites just reprint the "was" price the store shows. This one checks it: every deal lists the product, the store, a link to the store, the sale price, the usual price, the discount, and when the price was checked — plus a verdict computed from the two prices by one rule for every deal (30%+ off is REAL DEAL, 15–29% is GOOD, under 15% is MODEST). Two deals were also checked against their 90-day Amazon average. Searchable and filterable by category, store, discount and verdict, on desktop and phone.

## Run it

No build step, no network, no install. Any static server works:

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly in a browser. The site is plain HTML, CSS and ES modules; all 36 deals live in `app/data.js`, so the same data always draws the same page.

## What is inside

- **All deals** — 36 verified deals across Audio, Computing, TV, Smart home, Gaming and Home & kitchen, from Amazon, Best Buy, Walmart, Kohl's, SharkNinja and Lenovo. Search, category pills, store, minimum discount, verdict and sort controls — all working.
- **Deal detail** — one deal in full: the price maths, why it earned its verdict, and how it was checked, with a warning that prices move by the hour.
- **Top 10** — the 10 realest deals, ranked by discount.
- **Sources & methods** — the check, step by step: which trackers reported each price, what "usual price" means, and what we did not do.

## Screenshots

| View | File |
| --- | --- |
| Home, desktop | `screenshots/1-home.jpg` |
| Audio filter, desktop | `screenshots/2-audio.jpg` |
| Deal detail, desktop | `screenshots/3-deal.jpg` |
| Home, phone | `screenshots/4-home-phone.jpg` |

Retake them with `node shots.mjs` (headless Chromium, JPEG quality 82).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `buildDossier`.

---

Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty ($250, top 20 share it). Not affiliated with Amazon, Best Buy, Walmart, Kohl's, SharkNinja, Lenovo or any store named here. Prices as checked 28 Nov 2026 — check the live price at the store before you pay.
