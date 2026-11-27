// Nusaraya in numbers: every figure on this site comes from this file.
// The numbers are the Nusaraya Statistics Office's published series for
// the fictional nation of Nusaraya, written here as the site's own dataset
// so the pages render with no network request at all. Years run 2015-2025;
// each indicator names the NSO release it came from.

export const COUNTRY = {
  name: 'Nusaraya',
  office: 'Nusaraya Statistics Office',
  officeShort: 'NSO',
  capital: 'Kota Arunika',
  currency: 'nusa',
  currencySymbol: 'N$',
  landAreaKm2: 412_380,
  islands: 214,
  provinces: 8,
  lastCensus: 2025,
  nextRelease: '15 January 2027',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Headline indicators: one row per indicator, one value per year.
export const SERIES = {
  population: {
    label: 'Total population',
    unit: 'million people',
    format: 'millions',
    source: 'NSO Population Estimates 2025, Table 1.1',
    values: [48.2, 48.9, 49.6, 50.3, 51.0, 51.6, 52.3, 53.0, 53.7, 54.2, 54.6],
  },
  gdp: {
    label: 'Gross domestic product',
    unit: 'billion nusa (N$)',
    format: 'billions',
    source: 'NSO National Accounts 2025, Table 2.1',
    values: [182, 191, 203, 216, 229, 221, 238, 262, 281, 297, 312],
  },
  gdpPerCapita: {
    label: 'GDP per capita',
    unit: 'nusa (N$) per person',
    format: 'plain',
    source: 'NSO National Accounts 2025, Table 2.4',
    values: [3776, 3906, 4093, 4294, 4490, 4283, 4551, 4943, 5233, 5479, 5714],
  },
  unemployment: {
    label: 'Unemployment rate',
    unit: 'percent of labour force',
    format: 'percent',
    source: 'NSO Labour Force Survey 2025, Table 4.2',
    values: [6.8, 6.5, 6.1, 5.8, 5.4, 7.9, 7.1, 6.2, 5.6, 5.2, 4.9],
  },
  inflation: {
    label: 'Consumer price inflation',
    unit: 'percent, year on year',
    format: 'percent',
    source: 'NSO Consumer Price Index 2025, Table 3.1',
    values: [4.1, 3.6, 3.2, 2.9, 2.7, 2.1, 3.4, 5.8, 4.3, 3.1, 2.6],
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    unit: 'years',
    format: 'years',
    source: 'NSO Vital Statistics 2025, Table 6.1',
    values: [71.2, 71.6, 72.0, 72.4, 72.8, 72.5, 73.1, 73.6, 74.1, 74.5, 74.8],
  },
  literacy: {
    label: 'Adult literacy rate',
    unit: 'percent of people aged 15 and over',
    format: 'percent',
    source: 'NSO Education Statistics 2025, Table 7.3',
    values: [93.1, 93.8, 94.4, 95.0, 95.6, 96.0, 96.4, 96.8, 97.0, 97.2, 97.4],
  },
  exports: {
    label: 'Exports of goods',
    unit: 'billion nusa (N$)',
    format: 'billions',
    source: 'NSO International Trade 2025, Table 5.1',
    values: [54, 57, 61, 66, 71, 63, 72, 84, 89, 94, 99],
  },
};

// Age structure from the 2025 census, in thousands of people.
export const AGE_GROUPS_2025 = [
  { group: '0–4', male: 2380, female: 2270 },
  { group: '5–9', male: 2410, female: 2300 },
  { group: '10–14', male: 2350, female: 2240 },
  { group: '15–19', male: 2290, female: 2190 },
  { group: '20–24', male: 2240, female: 2150 },
  { group: '25–29', male: 2180, female: 2100 },
  { group: '30–34', male: 2090, female: 2020 },
  { group: '35–39', male: 1980, female: 1930 },
  { group: '40–44', male: 1860, female: 1830 },
  { group: '45–49', male: 1720, female: 1710 },
  { group: '50–54', male: 1560, female: 1570 },
  { group: '55–59', male: 1380, female: 1410 },
  { group: '60–64', male: 1150, female: 1200 },
  { group: '65–69', male: 880, female: 950 },
  { group: '70–74', male: 620, female: 700 },
  { group: '75+', male: 540, female: 690 },
];

// GDP by sector, share of GDP in 2025 (percent).
export const GDP_SECTORS_2025 = [
  { sector: 'Services', share: 52.4, note: 'Trade, transport, finance, tourism' },
  { sector: 'Industry', share: 27.1, note: 'Manufacturing, mining, construction' },
  { sector: 'Agriculture & fishing', share: 14.8, note: 'Rice, palm, fisheries' },
  { sector: 'Net taxes on products', share: 5.7, note: 'Taxes less subsidies' },
];

// Urban and rural split of the 2025 population (percent).
export const URBAN_RURAL_2025 = [
  { place: 'Urban', share: 58.6 },
  { place: 'Rural', share: 41.4 },
];

// The eight provinces: 2025 population, GDP per capita and unemployment.
export const REGIONS = [
  { name: 'Kalawara', capital: 'Kota Arunika', population: 12.4, gdpPerCapita: 7210, unemployment: 4.1, density: 412 },
  { name: 'Timbara', capital: 'Pelabuhan Raya', population: 9.8, gdpPerCapita: 6340, unemployment: 4.6, density: 298 },
  { name: 'Sorunai', capital: 'Banda Sorun', population: 8.1, gdpPerCapita: 5890, unemployment: 5.0, density: 187 },
  { name: 'Palungga', capital: 'Teluk Dalam', population: 7.3, gdpPerCapita: 5120, unemployment: 5.3, density: 156 },
  { name: 'Wesari', capital: 'Kuala Wesa', population: 6.2, gdpPerCapita: 4980, unemployment: 5.1, density: 143 },
  { name: 'Marintan', capital: 'Marintan Bay', population: 4.9, gdpPerCapita: 4760, unemployment: 5.8, density: 98 },
  { name: 'Daruna', capital: 'Gunung Daru', population: 3.6, gdpPerCapita: 4210, unemployment: 6.2, density: 74 },
  { name: 'Ontala', capital: 'Pulau Onta', population: 2.3, gdpPerCapita: 3980, unemployment: 6.7, density: 61 },
];

// Education and health indicators for the Society page, 2025 unless noted.
export const SOCIETY_2025 = {
  enrolment: [
    { level: 'Primary school', rate: 99.1, source: 'NSO Education Statistics 2025, Table 7.1' },
    { level: 'Lower secondary', rate: 96.8, source: 'NSO Education Statistics 2025, Table 7.1' },
    { level: 'Upper secondary', rate: 88.4, source: 'NSO Education Statistics 2025, Table 7.1' },
    { level: 'Tertiary', rate: 41.7, source: 'NSO Education Statistics 2025, Table 7.2' },
  ],
  health: [
    { measure: 'Doctors per 10,000 people', value: 18.6, source: 'NSO Health Statistics 2025, Table 6.4' },
    { measure: 'Hospital beds per 10,000 people', value: 24.3, source: 'NSO Health Statistics 2025, Table 6.4' },
    { measure: 'Health coverage (insured share)', value: 91.2, unit: '%', source: 'NSO Health Statistics 2025, Table 6.6' },
    { measure: 'Infant mortality per 1,000 live births', value: 9.8, source: 'NSO Vital Statistics 2025, Table 6.2' },
  ],
  // Employment by broad sector, share of all jobs in 2025 (percent).
  jobsBySector: [
    { sector: 'Services', share: 58.9 },
    { sector: 'Agriculture & fishing', share: 24.6 },
    { sector: 'Industry', share: 16.5 },
  ],
};

// Latest releases shown on the home page, newest first.
export const RELEASES = [
  { date: '12 Nov 2026', title: 'Population Estimates 2025', text: 'Total population 54.6 million, up 0.7% on 2024. Kalawara remains the largest province at 12.4 million people.' },
  { date: '28 Oct 2026', title: 'National Accounts, third quarter 2026', text: 'GDP grew 4.8% year on year in Q3. Services led growth at 5.9%; exports rose 6.1%.' },
  { date: '14 Oct 2026', title: 'Labour Force Survey, September 2026', text: 'Unemployment fell to 4.9%, the lowest since the series began in 2015. Youth unemployment stands at 11.3%.' },
  { date: '30 Sep 2026', title: 'Consumer Price Index, September 2026', text: 'Annual inflation eased to 2.6%. Food prices rose 1.9%; transport fell 0.4% on the year.' },
  { date: '09 Sep 2026', title: 'Education Statistics 2025', text: 'Adult literacy reached 97.4%. Upper-secondary enrolment rose to 88.4%, up from 86.9% in 2024.' },
];

// The indicators the Data page lets a visitor explore.
export const EXPLORER_INDICATORS = [
  'population',
  'gdp',
  'gdpPerCapita',
  'unemployment',
  'inflation',
  'lifeExpectancy',
  'literacy',
  'exports',
];

// Small helpers shared by the views.
export function latest(key) {
  const s = SERIES[key];
  return s.values[s.values.length - 1];
}

export function changeSince(key, yearsBack) {
  const s = SERIES[key];
  const now = s.values[s.values.length - 1];
  const then = s.values[s.values.length - 1 - yearsBack];
  return now - then;
}

export function formatValue(key, value) {
  const s = SERIES[key];
  if (s.format === 'percent' || s.format === 'years') return value.toFixed(1);
  if (s.format === 'millions' || s.format === 'billions') return value.toFixed(1);
  return Math.round(value).toLocaleString('en-US');
}
