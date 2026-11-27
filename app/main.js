// The site's router and wiring: one small module that reads the hash,
// renders the matching view into #app, and hooks up the controls that
// live inside each page (table sorting, the data explorer). No framework,
// no network: the pages are functions in views.js over the data in data.js.

import { YEARS, SERIES, REGIONS, EXPLORER_INDICATORS } from './data.js';
import {
  homeView, populationView, economyView, societyView,
  regionsView, dataView, aboutView,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];

// Read the route from the hash: '#/economy' -> 'economy', '#/' -> 'home'.
function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  return path === '' ? 'home' : path;
}

function render() {
  const route = currentRoute();
  let html;
  if (route === 'home') html = homeView();
  else if (route === 'population') html = populationView();
  else if (route === 'economy') html = economyView();
  else if (route === 'society') html = societyView();
  else if (route === 'regions') html = regionsView();
  else if (route === 'data') html = dataView();
  else if (route === 'about') html = aboutView();
  else html = `<section class="card"><h2>Page not found</h2>
    <p>There is no page at “${route}”. Try one of the sections above, or
    <a href="#/">go back to the home page</a>.</p></section>`;
  app.innerHTML = html;
  document.title = titleFor(route);
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === route));
  window.scrollTo(0, 0);
  if (route === 'regions') wireRegionSorting();
  if (route === 'data') wireExplorer();
}

function titleFor(route) {
  const names = {
    home: 'Nusaraya in numbers',
    population: 'Population',
    economy: 'Economy',
    society: 'Health & education',
    regions: 'Regions',
    data: 'Data explorer',
    about: 'About the office',
  };
  const name = names[route] || 'Page not found';
  return `${name} · Nusaraya Statistics Office`;
}

// ---- Regions table: click a heading to sort, click again to reverse. --------

let regionSortKey = 'population';
let regionSortDir = -1;

function wireRegionSorting() {
  const table = document.getElementById('regions-table');
  if (!table) return;
  table.querySelectorAll('th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (key === regionSortKey) regionSortDir = -regionSortDir;
      else { regionSortKey = key; regionSortDir = key === 'name' || key === 'capital' ? 1 : -1; }
      app.innerHTML = regionsView(regionSortKey, regionSortDir);
      wireRegionSorting();
    });
  });
}

// ---- Data explorer: pick an indicator and a year range, get the table. -----

function explorerSelection() {
  const indicator = document.getElementById('explorer-indicator').value;
  let from = Number(document.getElementById('explorer-from').value);
  let to = Number(document.getElementById('explorer-to').value);
  if (from > to) { const swap = from; from = to; to = swap; }
  return { indicator, from, to };
}

function refreshExplorerTable() {
  const { indicator, from, to } = explorerSelection();
  const s = SERIES[indicator];
  const table = document.getElementById('explorer-table');
  const note = document.getElementById('explorer-note');
  const head = table.querySelector('thead tr');
  head.innerHTML = `<th class="num">Year</th><th class="num">${s.label} (${s.unit})</th>`;
  const body = table.querySelector('tbody');
  body.innerHTML = YEARS.filter((y) => y >= from && y <= to).map((y) => {
    const i = YEARS.indexOf(y);
    return `<tr><td class="num">${y}</td><td class="num">${s.values[i].toFixed(1)}</td></tr>`;
  }).join('');
  note.textContent = `Showing ${s.label}, ${from}–${to}. ${s.source}`;
}

function downloadExplorerCsv() {
  const { indicator, from, to } = explorerSelection();
  const s = SERIES[indicator];
  const lines = [`year,${s.label} (${s.unit})`.replace(/,/g, ' ')];
  YEARS.filter((y) => y >= from && y <= to).forEach((y) => {
    lines.push(`${y},${s.values[YEARS.indexOf(y)]}`);
  });
  lines.push(`Source: ${s.source}`);
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nusaraya-${indicator}-${from}-${to}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wireExplorer() {
  ['explorer-indicator', 'explorer-from', 'explorer-to'].forEach((id) => {
    document.getElementById(id).addEventListener('change', refreshExplorerTable);
  });
  document.getElementById('explorer-download').addEventListener('click', downloadExplorerCsv);
}

window.addEventListener('hashchange', render);
render();
