# black-friday-deal-finder-v2

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Dimah28/black-friday-deal-finder-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Dimah28/black-friday-deal-finder-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Lantern Deals — a Black Friday deal finder with 34 real deals across 5 stores (Amazon, Best Buy, Walmart, Target, B&H Photo), every one verdict-checked. Each deal shows the product, store, sale price, usual price, discount, dollars saved, a REAL DEAL / SOLID / MILD / SKIP verdict, the source where its price was read, and the time it was checked (28 Nov 2026). Search and filters by category, store and minimum discount all work; sorting by biggest % off, biggest $ saving, or price; a "Real deals only" mode; and a detail view per deal. Total saving if you bought one of each: $6,499.87. No network requests — the site is plain static files.

## How each price was checked

Every price was read by the agent on 28 Nov 2026 from a retailer announcement, the retailer's own Black Friday page, or a deals roundup that names the store and its price. The source is named on every card and in the detail view. "Was" is the store's usual or list price as that source states it. Deals whose usual price no source published were left out rather than guessed. Prices move hourly in Black Friday week — confirm the live price at the store before you buy.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Hand it in (grader entrypoint):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=dimah1109&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for bounties on make.fun</sub>
