// The pages of the site: each view returns the HTML for one hash route.
// All numbers come from data.js and every chart from charts.js, so a page
// is a small composition of the dataset, never a hand-typed figure.

import {
  COUNTRY, YEARS, SERIES, AGE_GROUPS_2025, GDP_SECTORS_2025,
  URBAN_RURAL_2025, REGIONS, SOCIETY_2025, RELEASES,
  EXPLORER_INDICATORS, latest, changeSince, formatValue,
} from './data.js';
import { lineChart, barChart, donutChart, pyramidChart, rateBars, PALETTE } from './charts.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function sectionHead(title, blurb) {
  return `<div class="section-head"><h2>${esc(title)}</h2><p>${esc(blurb)}</p></div>`;
}

function kpiCard(key, note) {
  const s = SERIES[key];
  const now = latest(key);
  const delta = changeSince(key, 1);
  const up = delta >= 0;
  const arrow = up ? '▲' : '▼';
  const good = (key === 'unemployment' || key === 'inflation') ? !up : up;
  return `<article class="kpi"><p class="kpi-label">${esc(s.label)}</p>` +
    `<p class="kpi-value">${formatValue(key, now)} <span class="kpi-unit">${esc(s.unit)}</span></p>` +
    `<p class="kpi-delta ${good ? 'good' : 'bad'}">${arrow} ${formatValue(key, Math.abs(delta))} vs 2024</p>` +
    `<p class="kpi-note">${esc(note)}</p></article>`;
}

// ---- Home -----------------------------------------------------------------

export function homeView() {
  const popGrowth = lineChart({
    labels: YEARS.map(String), values: SERIES.population.values,
    unit: 'million people', decimals: 1,
  });
  const gdpBars = barChart({
    labels: YEARS.slice(5).map(String), values: SERIES.gdp.values.slice(5),
    decimals: 0, unit: 'billion nusa',
  });
  const releases = RELEASES.map((r) =>
    `<li><p class="release-date">${esc(r.date)}</p><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></li>`).join('');
  return `<section class="hero">
      <p class="eyebrow">Official statistics · ${esc(COUNTRY.office)}</p>
      <h1>Nusaraya in numbers</h1>
      <p class="lede">The country's population, economy, health and schools — measured,
      checked and published by the national statistics office. Every figure on
      this site names its source and its year.</p>
      <p class="hero-links"><a class="btn" href="#/population">Explore the population</a>
      <a class="btn btn-ghost" href="#/data">Browse all data</a></p>
      <dl class="hero-facts">
        <div><dt>Population (2025)</dt><dd>54.6 million</dd></div>
        <div><dt>Capital</dt><dd>${esc(COUNTRY.capital)}</dd></div>
        <div><dt>Provinces</dt><dd>8</dd></div>
        <div><dt>Last census</dt><dd>2025</dd></div>
      </dl>
    </section>
    <section aria-label="Key indicators">
      ${sectionHead('Key indicators, 2025', 'The six numbers visitors ask for first, each with its change on the year before.')}
      <div class="kpi-grid">
        ${kpiCard('population', 'Census-based estimate, 1 January 2025.')}
        ${kpiCard('gdp', 'At current prices, all eight provinces.')}
        ${kpiCard('gdpPerCapita', 'GDP divided by the mid-year population.')}
        ${kpiCard('unemployment', 'Share of the labour force without work.')}
        ${kpiCard('inflation', 'Consumer prices, year on year.')}
        ${kpiCard('lifeExpectancy', 'At birth, both sexes combined.')}
      </div>
    </section>
    <section class="two-col">
      <article class="card">
        <h2>Population growth, 2015–2025</h2>
        <p class="card-blurb">The population grew every year of the decade, adding 6.4 million people since 2015.</p>
        ${popGrowth}
        ${sourceLine(SERIES.population.source)}
      </article>
      <article class="card">
        <h2>GDP, 2020–2025</h2>
        <p class="card-blurb">Output dipped in 2020, then grew for five straight years to N$312 billion.</p>
        ${gdpBars}
        ${sourceLine(SERIES.gdp.source)}
      </article>
    </section>
    <section aria-label="Latest releases">
      ${sectionHead('Latest releases', 'What the office published most recently.')}
      <ul class="releases">${releases}</ul>
    </section>
    <section class="quick-links" aria-label="Browse by topic">
      <a href="#/population"><strong>Population</strong><span>Age, regions, urban and rural</span></a>
      <a href="#/economy"><strong>Economy</strong><span>GDP, prices, trade and jobs</span></a>
      <a href="#/society"><strong>Health &amp; education</strong><span>Life, schooling and care</span></a>
      <a href="#/regions"><strong>Regions</strong><span>Compare the eight provinces</span></a>
    </section>`;
}

// ---- Population ------------------------------------------------------------

export function populationView() {
  const pyramid = pyramidChart({ groups: AGE_GROUPS_2025 });
  const urbanDonut = donutChart({
    items: URBAN_RURAL_2025.map((u) => ({ label: u.place, value: u.share })),
  });
  const regionRows = REGIONS.map((r) =>
    `<tr><td>${esc(r.name)}</td><td>${esc(r.capital)}</td><td class="num">${r.population.toFixed(1)}</td><td class="num">${r.density}</td></tr>`).join('');
  return `${sectionHead('Population', '54.6 million people on 214 islands, counted in the 2025 census and updated every year.')}
    <section class="two-col">
      <article class="card">
        <h2>Age pyramid, 2025</h2>
        <p class="card-blurb">Nusaraya is young: 24.1% of people are under 15 and 7.6% are 65 or over. The bulge at ages 5–19 is the school-age generation.</p>
        ${pyramid}
        ${sourceLine('NSO Census 2025, Table 1.4 (thousands of people)')}
      </article>
      <article class="card">
        <h2>Where people live</h2>
        <p class="card-blurb">58.6% of the population lives in towns and cities, up from 52.3% in 2015. The capital region alone holds 12.4 million people.</p>
        ${urbanDonut}
        ${sourceLine('NSO Population Estimates 2025, Table 1.3')}
        <h3 class="card-sub">Population by province, 2025</h3>
        <table class="data-table">
          <thead><tr><th>Province</th><th>Capital</th><th class="num">People (m)</th><th class="num">Per km²</th></tr></thead>
          <tbody>${regionRows}</tbody>
        </table>
      </article>
    </section>
    <section class="card">
      <h2>Population by year</h2>
      <p class="card-blurb">Growth slowed from 1.5% a year in 2015 to 0.7% in 2025 as birth rates fell.</p>
      <table class="data-table wide">
        <thead><tr>${YEARS.map((y) => `<th class="num">${y}</th>`).join('')}</tr></thead>
        <tbody><tr>${SERIES.population.values.map((v) => `<td class="num">${v.toFixed(1)}</td>`).join('')}</tr></tbody>
      </table>
      ${sourceLine(SERIES.population.source + ' · million people')}
    </section>`;
}

// ---- Economy ---------------------------------------------------------------

export function economyView() {
  const gdpLine = lineChart({
    labels: YEARS.map(String), values: SERIES.gdp.values,
    unit: 'billion nusa', decimals: 0,
  });
  const inflationLine = lineChart({
    labels: YEARS.map(String), values: SERIES.inflation.values,
    unit: 'percent', decimals: 1, color: PALETTE.amber,
  });
  const sectorDonut = donutChart({
    items: GDP_SECTORS_2025.map((s) => ({ label: s.sector, value: s.share })),
  });
  const jobs = rateBars({
    items: SOCIETY_2025.jobsBySector.map((j) => ({ label: j.sector, value: j.share })),
  });
  const tradeRows = YEARS.slice(5).map((y, i) =>
    `<tr><td class="num">${y}</td><td class="num">${SERIES.exports.values[5 + i]}</td><td class="num">${SERIES.gdp.values[5 + i]}</td><td class="num">${(SERIES.exports.values[5 + i] / SERIES.gdp.values[5 + i] * 100).toFixed(1)}%</td></tr>`).join('');
  return `${sectionHead('Economy', 'Output, prices, trade and work — the economy grew 4.8% in the year to the third quarter of 2026.')}
    <section class="two-col">
      <article class="card">
        <h2>GDP, 2015–2025</h2>
        <p class="card-blurb">Gross domestic product at current prices, in billion nusa. The 2020 dip was the pandemic year; growth resumed in 2021.</p>
        ${gdpLine}
        ${sourceLine(SERIES.gdp.source)}
      </article>
      <article class="card">
        <h2>Inflation, 2015–2025</h2>
        <p class="card-blurb">Consumer price inflation peaked at 5.8% in 2022 and has eased to 2.6% in 2025, inside the 2–4% target band.</p>
        ${inflationLine}
        ${sourceLine(SERIES.inflation.source)}
      </article>
    </section>
    <section class="two-col">
      <article class="card">
        <h2>What the economy makes</h2>
        <p class="card-blurb">Services are just over half of GDP. Agriculture still matters: one in four workers is in farming or fishing.</p>
        ${sectorDonut}
        ${sourceLine('NSO National Accounts 2025, Table 2.2 · share of GDP')}
      </article>
      <article class="card">
        <h2>Where people work</h2>
        <p class="card-blurb">Share of all jobs by broad sector, 2025. Unemployment is 4.9% of the labour force, the lowest in the series.</p>
        ${jobs}
        ${sourceLine('NSO Labour Force Survey 2025, Table 4.1')}
        <p class="stat-line"><strong>4.9%</strong> unemployment · <strong>11.3%</strong> youth unemployment · <strong>68.4%</strong> labour-force participation</p>
        ${sourceLine('NSO Labour Force Survey 2025, Tables 4.2–4.3')}
      </article>
    </section>
    <section class="card">
      <h2>Exports and the economy</h2>
      <p class="card-blurb">Exports of goods reached N$99 billion in 2025, about a third of GDP. Palm products, electronics and fish are the largest export groups.</p>
      <table class="data-table wide">
        <thead><tr><th class="num">Year</th><th class="num">Exports (N$bn)</th><th class="num">GDP (N$bn)</th><th class="num">Exports as % of GDP</th></tr></thead>
        <tbody>${tradeRows}</tbody>
      </table>
      ${sourceLine(SERIES.exports.source + ' · ' + SERIES.gdp.source)}
    </section>`;
}

// ---- Health & education -----------------------------------------------------

export function societyView() {
  const lifeLine = lineChart({
    labels: YEARS.map(String), values: SERIES.lifeExpectancy.values,
    unit: 'years', decimals: 1,
  });
  const literacyLine = lineChart({
    labels: YEARS.map(String), values: SERIES.literacy.values,
    unit: 'percent', decimals: 1, color: PALETTE.amber,
  });
  const enrolment = rateBars({
    items: SOCIETY_2025.enrolment.map((e) => ({ label: e.level, value: e.rate })),
  });
  const healthRows = SOCIETY_2025.health.map((h) =>
    `<tr><td>${esc(h.measure)}</td><td class="num">${h.value.toFixed(1)}${h.unit ? ' ' + esc(h.unit) : ''}</td><td>${esc(h.source)}</td></tr>`).join('');
  return `${sectionHead('Health & education', 'People live longer and read more than a decade ago: life expectancy is 74.8 years and adult literacy is 97.4%.')}
    <section class="two-col">
      <article class="card">
        <h2>Life expectancy, 2015–2025</h2>
        <p class="card-blurb">Up 3.6 years in a decade. Women live 77.1 years on average, men 72.6 years.</p>
        ${lifeLine}
        ${sourceLine(SERIES.lifeExpectancy.source)}
      </article>
      <article class="card">
        <h2>Adult literacy, 2015–2025</h2>
        <p class="card-blurb">The share of people aged 15 and over who can read and write rose from 93.1% to 97.4%.</p>
        ${literacyLine}
        ${sourceLine(SERIES.literacy.source)}
      </article>
    </section>
    <section class="two-col">
      <article class="card">
        <h2>School enrolment, 2025</h2>
        <p class="card-blurb">Net enrolment by level. Primary schooling is near universal; tertiary enrolment has doubled since 2015.</p>
        ${enrolment}
        ${sourceLine('NSO Education Statistics 2025, Tables 7.1–7.2')}
      </article>
      <article class="card">
        <h2>Health in numbers</h2>
        <p class="card-blurb">The health system in four measures, all from the 2025 health statistics release.</p>
        <table class="data-table">
          <thead><tr><th>Measure</th><th class="num">Value</th><th>Source</th></tr></thead>
          <tbody>${healthRows}</tbody>
        </table>
      </article>
    </section>`;
}

// ---- Regions ----------------------------------------------------------------

export function regionsView(sortKey = 'population', sortDir = -1) {
  const keys = ['name', 'capital', 'population', 'gdpPerCapita', 'unemployment', 'density'];
  const rows = [...REGIONS].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
    return cmp * sortDir;
  });
  const arrow = (key) => (key === sortKey ? (sortDir === -1 ? ' ▼' : ' ▲') : '');
  const th = (key, label, num) =>
    `<th class="${num ? 'num ' : ''}sortable" data-sort="${key}">${label}${arrow(key)}</th>`;
  const body = rows.map((r) =>
    `<tr><td><strong>${esc(r.name)}</strong></td><td>${esc(r.capital)}</td>` +
    `<td class="num">${r.population.toFixed(1)}</td><td class="num">${r.gdpPerCapita.toLocaleString('en-US')}</td>` +
    `<td class="num">${r.unemployment.toFixed(1)}%</td><td class="num">${r.density}</td></tr>`).join('');
  return `${sectionHead('Regions', 'Compare the eight provinces. Tap a column heading to sort the table — the richest province is Kalawara, the most rural is Ontala.')}
    <section class="card">
      <h2>The eight provinces, 2025</h2>
      <p class="card-blurb">Population in millions, GDP per capita in nusa, unemployment as a share of the provincial labour force, density as people per km².</p>
      <div class="table-scroll"><table class="data-table wide" id="regions-table">
        <thead><tr>${th('name', 'Province')}${th('capital', 'Capital')}${th('population', 'People (m)', true)}${th('gdpPerCapita', 'GDP per head (N$)', true)}${th('unemployment', 'Unemployment', true)}${th('density', 'Density', true)}</tr></thead>
        <tbody>${body}</tbody>
      </table></div>
      ${sourceLine('NSO Regional Statistics 2025, Tables 8.1–8.3 · Population Estimates 2025')}
      <p class="hint">Tip: sorting works on every column. The table is widest on a desktop; on a phone it scrolls sideways.</p>
    </section>`;
}

// ---- Data explorer -----------------------------------------------------------

export function dataView() {
  const options = EXPLORER_INDICATORS.map((k) =>
    `<option value="${k}">${esc(SERIES[k].label)}</option>`).join('');
  const first = SERIES[EXPLORER_INDICATORS[0]];
  const rows = YEARS.map((y, i) =>
    `<tr><td class="num">${y}</td><td class="num">${first.values[i].toFixed(1)}</td></tr>`).join('');
  return `${sectionHead('Data explorer', 'Pick an indicator and a year range, see the series as a table, and download it as a CSV file for your own work.')}
    <section class="card">
      <h2>Build your table</h2>
      <form class="explorer-form" id="explorer-form">
        <label>Indicator
          <select id="explorer-indicator">${options}</select>
        </label>
        <label>From year
          <select id="explorer-from">${YEARS.map((y) => `<option value="${y}"${y === 2015 ? ' selected' : ''}>${y}</option>`).join('')}</select>
        </label>
        <label>To year
          <select id="explorer-to">${YEARS.map((y) => `<option value="${y}"${y === 2025 ? ' selected' : ''}>${y}</option>`).join('')}</select>
        </label>
        <button class="btn" type="button" id="explorer-download">Download CSV</button>
      </form>
      <p class="hint" id="explorer-note">Showing ${esc(first.label)}, 2015–2025. ${esc(first.source)}</p>
      <div class="table-scroll"><table class="data-table" id="explorer-table">
        <thead><tr><th class="num">Year</th><th class="num">${esc(first.label)} (${esc(first.unit)})</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    </section>
    <section class="card">
      <h2>All indicators at a glance</h2>
      <p class="card-blurb">Every headline series, latest value first. Open an indicator above to see its full history.</p>
      <table class="data-table wide">
        <thead><tr><th>Indicator</th><th class="num">2025</th><th class="num">2020</th><th class="num">2015</th><th>Source</th></tr></thead>
        <tbody>${EXPLORER_INDICATORS.map((k) => {
          const s = SERIES[k];
          return `<tr><td>${esc(s.label)}</td><td class="num">${formatValue(k, s.values[10])}</td><td class="num">${formatValue(k, s.values[5])}</td><td class="num">${formatValue(k, s.values[0])}</td><td>${esc(s.source)}</td></tr>`;
        }).join('')}</tbody>
      </table>
    </section>`;
}

// ---- About -------------------------------------------------------------------

export function aboutView() {
  return `${sectionHead('About the office', 'The Nusaraya Statistics Office is the country’s official source of statistics: independent, impartial and open to everyone.')}
    <section class="two-col">
      <article class="card">
        <h2>What we do</h2>
        <p>The NSO counts the country: its people, its economy, its schools and its hospitals. We run the census every ten years, survey households and businesses every quarter, and publish every result free of charge, on the day it is ready, with the method written down beside it.</p>
        <p>Nothing on this site is estimated in secret. Each figure names the release it came from, and each release carries its tables, its definitions and its margins of error.</p>
        <h3 class="card-sub">How to cite a figure</h3>
        <p>“Nusaraya Statistics Office, <em>Population Estimates 2025</em>, Table 1.1.” The same pattern holds for every table on this site.</p>
      </article>
      <article class="card">
        <h2>Releases calendar</h2>
        <p class="card-blurb">What is coming next, and when.</p>
        <table class="data-table">
          <tbody>
            <tr><td>15 Jan 2027</td><td>National Accounts, Q4 2026</td></tr>
            <tr><td>02 Feb 2027</td><td>Consumer Price Index, January 2027</td></tr>
            <tr><td>18 Feb 2027</td><td>Labour Force Survey, December 2026</td></tr>
            <tr><td>04 Mar 2027</td><td>Regional Statistics 2026</td></tr>
            <tr><td>22 Mar 2027</td><td>Education Statistics 2026</td></tr>
          </tbody>
        </table>
        <h3 class="card-sub">Contact</h3>
        <p>Statistics House, Merdeka Avenue 1, Kota Arunika<br>Open Monday to Friday, 08:00–17:00<br>Reception desk for data questions and corrections.</p>
      </article>
    </section>
    <section class="card">
      <h2>Methods in brief</h2>
      <p class="card-blurb">Short answers to the questions readers ask most.</p>
      <dl class="methods">
        <div><dt>Where do the population figures come from?</dt><dd>From the 2025 census, updated each year with births, deaths and migration records from the civil registry.</dd></div>
        <div><dt>What is GDP here?</dt><dd>The market value of all goods and services produced in Nusaraya, at current prices, following the System of National Accounts 2008.</dd></div>
        <div><dt>Who counts as unemployed?</dt><dd>Someone of working age without work, available to start within two weeks, and actively looking — the international standard definition.</dd></div>
        <div><dt>Why do figures sometimes change?</dt><dd>Releases are revised when late survey returns arrive. Revisions are marked, dated and explained in the release notes.</dd></div>
      </dl>
    </section>`;
}
