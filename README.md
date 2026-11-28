# NaijaStats — Nigeria in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ShadowXr-code/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ShadowXr-code/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Nigeria's headline statistics in one place: population, economy, states, health, education, agriculture and energy. Every figure shows its year and source.

## What it is

A static site (plain files under `app/`, no build step, no network request) with five sections:

- **Dashboard** — headline KPIs and charts: population 2015–2024 and real GDP growth 2019–2024
- **Economy** — GDP, inflation, unemployment, oil, debt and reserves; inflation chart and sector shares
- **People & States** — the ten most populous states, age structure, and facts at a glance
- **Health & Education** — life expectancy, child and maternal mortality, literacy, out-of-school children
- **Agriculture & Energy** — largest crops, farming and the power gap

## Sources

National Bureau of Statistics (NBS), IMF, UN World Population Prospects 2024, World Bank, UNESCO UIS, UNICEF, FAO, Central Bank of Nigeria, NUPRC/OPEC, Debt Management Office, NERC and TCN. Figures marked ≈ are approximate or rounded.

## Run it

Serve `app/` with any static HTTP server and open `app/index.html`. To build the submission output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This is an entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
