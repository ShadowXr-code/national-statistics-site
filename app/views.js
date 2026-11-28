// views.js — one renderer per section of NaijaStats.
// Each view returns HTML; drawCharts() runs after the HTML is in the page.

import {
  SITE, HEADLINE, POPULATION_SERIES, GDP_GROWTH_SERIES, INFLATION_SERIES,
  SECTORS, ECONOMY_FACTS, STATES, AGE_STRUCTURE, PEOPLE_FACTS,
  HEALTH_FACTS, EDUCATION_FACTS, CROPS, AGRI_ENERGY_FACTS, SOURCES,
} from "./data.js";
import { drawLineChart, drawBarChart, drawDonut } from "./charts.js";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function kpiCards(rows) {
  return `<div class="kpi-grid">${rows
    .map(
      (r) => `<div class="kpi"><div class="k-label">${esc(r.label)}</div>
      <div class="k-value">${esc(r.value)}</div>
      <div class="k-note">${esc(r.note || r.year || "")}</div>
      <div class="k-src">Source: ${esc(r.source)}</div></div>`,
    )
    .join("")}</div>`;
}

function factTable(rows) {
  return `<table class="fact-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>${rows
    .map(
      (r) => `<tr><td>${esc(r.label)}</td><td class="value">${esc(r.value)}</td>
      <td>${esc(r.year)}</td><td class="src">${esc(r.source)}</td></tr>`,
    )
    .join("")}</tbody></table>`;
}

function barList(rows, unit) {
  const max = Math.max(...rows.map((r) => r.value));
  return `<ul class="bar-list">${rows
    .map(
      (r) => `<li><span class="b-label">${esc(r.label)}${r.capital ? `<small>Capital: ${esc(r.capital)}</small>` : ""}</span>
      <span class="b-track"><span class="b-fill" style="display:block;width:${((r.value / max) * 100).toFixed(1)}%"></span></span>
      <span class="b-value">${esc(String(r.value))}${unit ? " " + esc(unit) : ""}</span></li>`,
    )
    .join("")}</ul>`;
}

function sourceLine(text) {
  return `<p class="src">Source: ${esc(text)}</p>`;
}

export function renderDashboard() {
  return `
  <div class="page-head">
    <h1>${esc(SITE.country)} in numbers</h1>
    <p>The headline statistics for ${esc(SITE.country)} — population, economy, prices and jobs — with every figure's year and source. Pick a section below, or use the navigation above.</p>
  </div>
  ${kpiCards(HEADLINE)}
  <div class="two-col">
    <section class="panel">
      <h2>${esc(POPULATION_SERIES.title)}</h2>
      <p class="panel-sub">${esc(POPULATION_SERIES.unit)} · ${esc(POPULATION_SERIES.source)}</p>
      <div class="chart-wrap"><canvas class="chart" id="chart-population" aria-label="Line chart of Nigeria's population, 2015 to 2024"></canvas></div>
      ${sourceLine(POPULATION_SERIES.source + ". Population grows about 2.4% a year, so Nigeria adds roughly 5 million people every year.")}
    </section>
    <section class="panel">
      <h2>${esc(GDP_GROWTH_SERIES.title)}</h2>
      <p class="panel-sub">${esc(GDP_GROWTH_SERIES.unit)} · ${esc(GDP_GROWTH_SERIES.source)}</p>
      <div class="chart-wrap"><canvas class="chart" id="chart-gdp" aria-label="Bar chart of real GDP growth, 2019 to 2024"></canvas></div>
      ${sourceLine(GDP_GROWTH_SERIES.source + ". Growth dipped in 2020, the COVID year, then recovered to 3.4% in 2024.")}
    </section>
  </div>
  <section class="panel">
    <h2>Explore the sections</h2>
    <p class="panel-sub">Each section is a page of its own, reached from the navigation or from here.</p>
    <div class="section-links">
      <a href="#/economy"><strong>Economy</strong><span>GDP, inflation, jobs, oil and debt</span></a>
      <a href="#/people"><strong>People &amp; States</strong><span>Population, age and the biggest states</span></a>
      <a href="#/health-education"><strong>Health &amp; Education</strong><span>Life expectancy, literacy and schooling</span></a>
      <a href="#/agriculture-energy"><strong>Agriculture &amp; Energy</strong><span>Crops, power and the land</span></a>
    </div>
  </section>
  <section class="panel">
    <h2>Where the figures come from</h2>
    <p class="panel-sub">Every figure on this site names its source and year. The main sources are:</p>
    <ul class="source-list">${SOURCES.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </section>`;
}

export function renderEconomy() {
  return `
  <div class="page-head">
    <h1>Economy</h1>
    <p>How big Nigeria's economy is, how fast it grows, what prices do, and where the money comes from. Figures in naira where the source reports naira; dollars where the IMF reports dollars.</p>
  </div>
  <section class="panel">
    <h2>Key economic indicators</h2>
    <p class="panel-sub">Each figure shows its year and source.</p>
    ${factTable(ECONOMY_FACTS)}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>${esc(INFLATION_SERIES.title)}</h2>
      <p class="panel-sub">${esc(INFLATION_SERIES.unit)} · ${esc(INFLATION_SERIES.source)}</p>
      <div class="chart-wrap"><canvas class="chart" id="chart-inflation" aria-label="Bar chart of average inflation, 2020 to 2024"></canvas></div>
      ${sourceLine(INFLATION_SERIES.source + ". " + (INFLATION_SERIES.note || ""))}
    </section>
    <section class="panel">
      <h2>${esc(SECTORS.title)}</h2>
      <p class="panel-sub">${esc(SECTORS.unit)} · ${esc(SECTORS.source)}</p>
      <div class="chart-wrap"><canvas class="chart" id="chart-sectors" aria-label="Donut chart of GDP shares by sector"></canvas></div>
      ${sourceLine(SECTORS.source + ". " + (SECTORS.note || ""))}
    </section>
  </div>
  <section class="panel">
    <h2>Sector shares</h2>
    <p class="panel-sub">Agriculture is still the single biggest part of the economy, ahead of trade and information &amp; communication.</p>
    ${barList(SECTORS.rows, "%")}
    ${sourceLine(SECTORS.source)}
  </section>`;
}

export function renderPeople() {
  return `
  <div class="page-head">
    <h1>People &amp; States</h1>
    <p>Nigeria is Africa's most populous country — about 233 million people in 2024 — spread across 36 states and the Federal Capital Territory, in 774 local government areas.</p>
  </div>
  ${kpiCards([
    { label: "Population", value: "232.7m", note: "mid-2024 estimate", source: "UN World Population Prospects 2024" },
    { label: "Median age", value: "18.1 years", note: "2024", source: "UN World Population Prospects 2024" },
    { label: "Urban population", value: "≈54%", note: "2024", source: "UN World Population Prospects 2024" },
  ])}
  <section class="panel">
    <h2>${esc(STATES.title)}</h2>
    <p class="panel-sub">${esc(STATES.unit)} · ${esc(STATES.source)}</p>
    ${barList(STATES.rows, "m")}
    ${sourceLine(STATES.source + ". Lagos, the commercial capital, is the most populous state; Kano is second.")}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>${esc(AGE_STRUCTURE.title)}</h2>
      <p class="panel-sub">${esc(AGE_STRUCTURE.unit)} · ${esc(AGE_STRUCTURE.source)}</p>
      ${barList(AGE_STRUCTURE.rows, "%")}
      ${sourceLine(AGE_STRUCTURE.source + ". With a median age of 18, more than two in five Nigerians are children.")}
    </section>
    <section class="panel">
      <h2>People at a glance</h2>
      <p class="panel-sub">The facts a visitor usually asks for first.</p>
      ${factTable(PEOPLE_FACTS)}
    </section>
  </div>`;
}

export function renderHealthEducation() {
  return `
  <div class="page-head">
    <h1>Health &amp; Education</h1>
    <p>How long Nigerians live, how healthy children are, and how many children are in school — the human side of the numbers.</p>
  </div>
  <div class="two-col">
    <section class="panel">
      <h2>Health</h2>
      <p class="panel-sub">Life expectancy and child survival.</p>
      ${factTable(HEALTH_FACTS)}
      ${sourceLine("World Bank, UN IGME, UN MMEIG and WHO. Mortality figures are estimates from UN models.")}
    </section>
    <section class="panel">
      <h2>Education</h2>
      <p class="panel-sub">Literacy and schooling.</p>
      ${factTable(EDUCATION_FACTS)}
      ${sourceLine("UNESCO UIS, UNICEF and NUC. Literacy figures are from the most recent available surveys.")}
    </section>
  </div>
  <section class="panel">
    <h2>What the numbers mean</h2>
    <p class="panel-sub">Life expectancy of 52.7 years is among the lowest in the world, and about 18 million children are out of school — the largest number of any country. Both figures are why health and education dominate Nigeria's development debate.</p>
    <p class="src">Sources: World Bank (2023), UNICEF (2024), UNESCO UIS (2018).</p>
  </section>`;
}

export function renderAgricultureEnergy() {
  return `
  <div class="page-head">
    <h1>Agriculture &amp; Energy</h1>
    <p>Farming still employs about a third of Nigerians and grows about a quarter of GDP — and Nigeria is the world's biggest grower of cassava and yam. Power, meanwhile, is the economy's best-known bottleneck.</p>
  </div>
  <section class="panel">
    <h2>${esc(CROPS.title)}</h2>
    <p class="panel-sub">${esc(CROPS.unit)} · ${esc(CROPS.source)}</p>
    ${barList(CROPS.rows, "m t")}
    ${sourceLine(CROPS.source + ". Nigeria grows more cassava and yam than any other country.")}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Farming &amp; power</h2>
      <p class="panel-sub">The figures behind the story.</p>
      ${factTable(AGRI_ENERGY_FACTS)}
    </section>
    <section class="panel">
      <h2>The power gap</h2>
      <p class="panel-sub">Installed capacity is about 13,000 MW, but average generation is only about 4,500 MW — roughly a third of what the plants could produce. About 40% of Nigerians have no grid electricity at all.</p>
      <p class="src">Sources: NERC, TCN (2024, approximate), World Bank (2023).</p>
    </section>
  </div>`;
}

/** Draw every chart on the current page, after the HTML is inserted. */
export function drawCharts(route) {
  const byId = (id) => document.getElementById(id);
  if (route === "" || route === undefined) {
    const pop = byId("chart-population");
    if (pop) drawLineChart(pop, POPULATION_SERIES);
    const gdp = byId("chart-gdp");
    if (gdp) drawBarChart(gdp, GDP_GROWTH_SERIES);
  } else if (route === "economy") {
    const inf = byId("chart-inflation");
    if (inf) drawBarChart(inf, INFLATION_SERIES);
    const sec = byId("chart-sectors");
    if (sec) drawDonut(sec, SECTORS.rows);
  }
}

export const VIEWS = {
  "": renderDashboard,
  economy: renderEconomy,
  people: renderPeople,
  "health-education": renderHealthEducation,
  "agriculture-energy": renderAgricultureEnergy,
};
