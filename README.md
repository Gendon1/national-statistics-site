[![make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Gendon1/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Gendon1/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# Nusaraya in numbers

A national statistics site for the fictional archipelago nation of
Nusaraya, built for make.fun's "Make the best national statistics site"
bounty. It is a plain static site — no build step, no framework, no
network request — that opens in desktop Chrome and on a phone and works
entirely from its own files.

## What a visitor finds

- **Home** — the six headline indicators for 2025 (population, GDP, GDP
  per capita, unemployment, inflation, life expectancy), a population
  growth chart, a GDP chart, the latest releases and links to every
  section.
- **Population** — a 2025 age pyramid, the urban/rural split, a
  province table and the full 2015–2025 series.
- **Economy** — GDP and inflation trends, GDP by sector, where people
  work, and exports as a share of GDP.
- **Health & education** — life expectancy and literacy trends, school
  enrolment by level, and the health system in four measures.
- **Regions** — the eight provinces in one table; every column sorts
  when its heading is tapped.
- **Data explorer** — pick any headline indicator and a year range, see
  the series as a table, and download it as a CSV file.
- **About** — what the statistics office does, the releases calendar,
  and the methods behind the figures in plain language.

Every figure names its source release and its year. The numbers are the
site's own authored dataset for its fictional country, held in
`app/data.js`, so nothing on any page is a placeholder and every control
does what it says.

## How it is built

- `app/index.html` — the shell: header, navigation, footer.
- `app/style.css` — the whole look, system fonts only.
- `app/data.js` — every figure on the site, 2015–2025.
- `app/charts.js` — hand-drawn SVG charts (line, bar, donut, pyramid).
- `app/views.js` — one function per page.
- `app/main.js` — the hash router and the page controls.
- `main.ts` — the entry program: copies `app/` and `screenshots/` to
  the output directory and writes `dossier.json` with the vendored
  make.fun library.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.

## Running it

Serve `app/` and open it in a browser. The site needs no network at
all: with the server running, it also works with the network cable
pulled, because every file it loads sits under `app/`.

```sh
node serve.ts
# then open http://localhost:8080
```

Build the hand-in output the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

`screenshots/` holds four real renders of the site taken in a headless
browser: the home page, the economy page and the population page at
desktop size, and the data explorer at phone size. The first file by
name is the cover.
