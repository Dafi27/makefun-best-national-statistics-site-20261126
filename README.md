# Nusantara Stats — Indonesia in numbers

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-22%2B-brightgreen.svg)](https://nodejs.org)
[![No dependencies](https://img.shields.io/badge/dependencies-none-blue.svg)](package.json)

A working national statistics site for **Indonesia**, built as an entry for the
make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

Nusantara Stats presents Indonesia's headline statistics — population, economy,
prices, work, regions, society and trade — as a static site that runs in a web
browser from its own files, on a desktop and on a phone, with no network
requests. Every figure is real and named with its source and year: BPS —
Statistics Indonesia, the UN Population Division, the World Bank, Bank
Indonesia, Dukcapil and APJII, among others. The full source list and method
notes live on the site's Sources page.

Nine sections, each reached by a link in the top navigation:

- **Overview** — headline indicators for a chosen year, with population and
  GDP-growth charts and a release calendar
- **Population** — 2020–2025 series with a line/bar toggle, age structure and
  the two official population counts explained
- **Economy** — GDP growth and levels, GDP by sector, and a year-by-year table
- **Prices & money** — inflation, the rupiah, and a purchasing-power
  calculator built on the real annual inflation rates
- **Work & jobs** — unemployment, labour force, and employment by sector
- **Regions** — all 38 provinces in a searchable, filterable, sortable table,
  with a largest-provinces chart that follows the filter
- **Society** — HDI, life expectancy, literacy, poverty and inequality
- **Trade & tourism** — exports vs imports, export partners, visitor arrivals
- **Sources** — every source, and the method notes behind each figure

## Highlights (2025)

- Population **285.7 million** (UN midyear estimate; BPS projects 284.4m)
- Real GDP growth **5.11%**; nominal GDP **US$1,443 billion**
- Inflation **2.92%**; unemployment **4.76%**; poverty **8.47%**
- Goods exports **US$281.7 billion**, trade surplus **US$39.9 billion**

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in a desktop browser or on a phone. There is no
build step: `app/` is plain HTML, CSS and JavaScript, charts are inline SVG
drawn by the site's own code, and no library is used.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored
`buildDossier` from `vendor/makefun-frontend.ts`. It never deletes the output
directory itself, only its children, so running it twice writes identical
bytes.

## Layout

```text
main.ts                  hand-in program
serve.ts                 local static server (development only)
LICENSE                  MIT
README.md                this file
shots.json               what each screenshot shows
app/
  index.html             shell: header, navigation, footer
  style.css              the whole design (system fonts only)
  data.js                every figure, with its source
  charts.js              hand-rolled SVG line, bar and donut charts
  views.js               one renderer per section, plus the controls
  main.js                hash router and control wiring
vendor/
  makefun-frontend.ts    kit copy, unchanged
screenshots/
  1-overview.jpg         overview, desktop 1280×1000
  2-economy.jpg          economy, desktop 1280×1000
  3-regions.jpg          regions, desktop 1280×1000
  4-overview-phone.jpg   overview, phone 390×844
```

## About make.fun

Built for the make.fun bounty linked above. If you want to build entries of
your own, start here: https://make.fun/r/n99wbh60
