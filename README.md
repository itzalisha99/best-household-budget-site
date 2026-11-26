[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/itzalisha99/best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/itzalisha99/best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HomeLedger — the household budget that pays for itself

A working household budget site for one real-feeling family — the Alvarez household (2 adults, 2 children, 1 dog) — with their actual November 2026 numbers. It runs entirely offline in a browser, on desktop and on a phone, from static files with no build step and no network request.

## What it does

- **Dashboard** — money in ($7,030), spent ($6,553), left to spend ($477, $119 a day for the last 4 days), savings rate (11%), budget health score (85/100), top-6 category spending, an 11-month spending chart, December bills coming up, savings goals and the latest spending.
- **Budget** — 25 categories in 7 groups (Housing, Food, Transport, Family, Health, Home, Fun, Savings), $6,768 planned. Every planned amount is tappable: change it and every total updates at once, saved in the browser.
- **Transactions** — 64 real November transactions with an add form (spending or income), category filter and live search. Added items count everywhere at once.
- **Bills & subscriptions** — 12 monthly bills ($3,613.20) with due days and tap-to-mark-paid, plus 8 subscriptions ($101.42/mo, $1,217 a year) and a December bill calendar.
- **Savings goals** — 6 goals ($13,010 saved toward $29,800) with +$25 / +$50 / +$100 top-up buttons that really move the numbers.
- **Reports** — 11 months of income vs spending, a top-5 spending donut, totals and 5 written insights drawn from the household's own figures.
- **Calculators** — 4 live tools: 50/30/20 split, debt payoff plan, emergency-fund target, grocery saver. Answers update as you type.
- **Household** — who spends what, 4 cash envelopes, and a demo reset.

Everything is stored in the browser (localStorage). Nothing leaves the device and no account is needed.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in desktop Chrome or on a phone. Or open `app/index.html` through any static file server.

## Layout

- `app/index.html`, `app/style.css` — page and styles (system fonts only)
- `app/data.js` — the household's data: 25 categories, 64 transactions, 12 bills, 8 subscriptions, 6 goals, 11 months of history, 5 house money rules
- `app/views.js` — every page, rendered from the data
- `app/main.js` — hash router and all interactivity
- `screenshots/` — 4 real renders of the site (dashboard, budget, reports, phone dashboard)
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the output and writes `dossier.json`
- `vendor/makefun-frontend.ts` — vendored make.fun library, unchanged

## License

MIT — see `LICENSE`.
