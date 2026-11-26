// Nusantara Stats — page renderers. One function per route; each builds
// its HTML from NS_DATA and the shared SVG charts in charts.js. All
// controls are wired here and update the page without reloading.

(function () {
  var D = window.NS_DATA;
  var C = window.NS_CHARTS;

  var state = {
    year: 2025,
    popMode: "line",
    regionFilter: "All",
    regionQuery: "",
    regionSort: { key: "pop", dir: -1 }
  };

  function num(n, dec) {
    return Number(n).toLocaleString("en-US", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
  }

  function yearOptions() {
    return D.years.map(function (y) {
      return '<option value="' + y + '"' + (y === state.year ? " selected" : "") + '>' + y + '</option>';
    }).join("");
  }

  function yearPicker(id) {
    return '<label class="year-pick">Year <select id="' + id + '" aria-label="Choose year">' + yearOptions() + '</select></label>';
  }

  function kpi(label, value, sub, source) {
    return '<article class="kpi"><p class="kpi-label">' + label + '</p>' +
      '<p class="kpi-value">' + value + '</p>' +
      '<p class="kpi-sub">' + sub + '</p>' +
      '<p class="kpi-src">Source: ' + source + '</p></article>';
  }

  function sectionHead(title, intro) {
    return '<header class="page-head"><h1>' + title + '</h1><p>' + intro + '</p></header>';
  }

  function changeSince(series, year) {
    var prev = series[year - 1];
    if (prev === undefined) return "";
    var diff = series[year] - prev;
    var sign = diff > 0 ? "+" : "";
    return sign + num(diff, 1) + " on " + (year - 1);
  }

  // ---- Overview ---------------------------------------------------------
  function viewOverview() {
    var y = state.year;
    var tradeBalance = (D.exports[y] - D.imports[y]).toFixed(1);
    return sectionHead("Indonesia in numbers",
      "The headline statistics for Indonesia, " + y + ", from the country's official statistics office and international agencies. Pick a year to rewind the dashboard.") +
      '<div class="toolbar">' + yearPicker("year-select") + '<span class="toolbar-note">All figures update when you change the year.</span></div>' +
      '<section class="kpi-grid" aria-label="Headline indicators">' +
      kpi("Population", num(D.population[y], 1) + "m", changeSince(D.population, y) + " million people", "UN Population Division, WPP 2024") +
      kpi("Real GDP growth", num(D.gdpGrowth[y], 2) + "%", "GDP US$" + num(D.gdpNominal[y]) + "bn", "BPS — Statistics Indonesia") +
      kpi("Inflation (CPI)", num(D.inflation[y], 2) + "%", "annual average", "BPS — Statistics Indonesia") +
      kpi("Unemployment", num(D.unemployment[y], 2) + "%", "open unemployment rate", "BPS Sakernas") +
      kpi("Poverty rate", num(D.poverty[y], 2) + "%", "below the national poverty line", "BPS") +
      kpi("Trade balance", "US$" + tradeBalance + "bn", "exports US$" + num(D.exports[y], 1) + "bn", "BPS foreign trade") +
      '</section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Population, 2020–' + y + '</h2>' + C.lineChart(pickYears(D.population, y), { label: "Population in millions", decimals: 0, min: 260, max: 290 }) +
      '<p class="card-note">Midyear estimates. BPS projects 284.4 million for 2025; the civil registry counted 288.3 million at the end of 2025 — the two count different things.</p></section>' +
      '<section class="card"><h2>Real GDP growth, 2020–' + y + '</h2>' + C.barChart(pickYears(D.gdpGrowth, y), { label: "Real GDP growth in percent", decimals: 1 }) +
      '<p class="card-note">Growth rebounded from −2.07% in the pandemic year 2020 to 5.11% in 2025, the strongest since 2022.</p></section>' +
      '</div>' +
      '<section class="card"><h2>Indonesia at a glance</h2><dl class="facts">' +
      '<div><dt>Capital</dt><dd>' + D.facts.capital + '</dd></div>' +
      '<div><dt>Land area</dt><dd>' + D.facts.areaKm2 + ' km² across ' + D.facts.islands + ' islands</dd></div>' +
      '<div><dt>Provinces</dt><dd>' + D.facts.provinces + ' provinces, ' + D.facts.regenciesCities + ' regencies and cities</dd></div>' +
      '<div><dt>Time zones</dt><dd>' + D.facts.timeZones + ' — Western, Central and Eastern Indonesia Time</dd></div>' +
      '<div><dt>Currency</dt><dd>' + D.facts.currency + ' — about Rp16,426 per US$ in 2025</dd></div>' +
      '<div><dt>Language</dt><dd>' + D.facts.language + '</dd></div>' +
      '<div><dt>Human Development Index</dt><dd>75.02 in 2024 (BPS) — up from 71.94 in 2020</dd></div>' +
      '<div><dt>Internet users</dt><dd>' + D.facts.internetUsers2024 + ' million in 2024 (' + D.facts.internetPenetration2024 + '% of people, APJII)</dd></div>' +
      '</dl></section>' +
      '<section class="card"><h2>Next releases</h2><ul class="releases">' +
      D.releases.map(function (r) { return '<li><strong>' + r.date + '</strong> — ' + r.item + '</li>'; }).join("") +
      '</ul><p class="card-note">Release dates follow the BPS publication calendar. Figures on this site are updated when each release lands.</p></section>' +
      '<nav class="jump-links" aria-label="Explore the data"><h2>Explore the data</h2>' +
      '<a href="#/population">Population →</a><a href="#/economy">Economy →</a><a href="#/prices">Prices &amp; money →</a>' +
      '<a href="#/work">Work &amp; jobs →</a><a href="#/regions">Regions →</a><a href="#/society">Society →</a><a href="#/trade">Trade &amp; tourism →</a></nav>';
  }

  function pickYears(series, upto) {
    var out = {};
    D.years.forEach(function (y) { if (y <= upto) out[y] = series[y]; });
    return out;
  }

  // ---- Population -------------------------------------------------------
  function viewPopulation() {
    var y = state.year;
    var chart = state.popMode === "line"
      ? C.lineChart(D.population, { label: "Population in millions", decimals: 0, min: 260, max: 290 })
      : C.barChart(D.population, { label: "Population in millions", decimals: 0 });
    return sectionHead("Population",
      "Indonesia is the world's fourth most populous country. About 284 million people live across more than 17,000 islands — and more than half of them on Java.") +
      '<div class="toolbar">' + yearPicker("year-select") +
      '<span class="seg" role="group" aria-label="Chart type">' +
      '<button type="button" data-popmode="line"' + (state.popMode === "line" ? ' class="active" aria-pressed="true"' : "") + '>Line</button>' +
      '<button type="button" data-popmode="bar"' + (state.popMode === "bar" ? ' class="active" aria-pressed="true"' : "") + '>Bars</button>' +
      '</span></div>' +
      '<section class="kpi-grid">' +
      kpi("Population in " + y, num(D.population[y], 1) + "m", "growth " + D.populationGrowth2025 + "% a year (2025)", "UN Population Division") +
      kpi("Working-age share", "68.3%", "aged 15–64, 2024", "BPS / UN") +
      kpi("Urban share", D.facts.urbanShare2024 + "%", "living in urban areas, 2024", "BPS") +
      kpi("Java's share", "55.8%", "of all Indonesians live on Java", "Dukcapil, Dec 2025") +
      '</section>' +
      '<section class="card"><h2>Population, 2020–2025 (millions)</h2>' + chart +
      '<p class="card-note">Midyear estimates, UN World Population Prospects 2024. The population grows by roughly 2.2 million people a year.</p></section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Who lives here — age structure, 2024</h2>' + C.donutChart(D.ageStructure, { centre: "68.3%", centreSub: "working age", label: "Age structure" }) +
      '<p class="card-note">A young country: a quarter of Indonesians are under 15, and only 7.2% are 65 or older.</p></section>' +
      '<section class="card"><h2>Men and women</h2><dl class="facts">' +
      '<div><dt>Men</dt><dd>145.5 million (50.4%) — Dec 2025, Dukcapil</dd></div>' +
      '<div><dt>Women</dt><dd>142.8 million (49.6%) — Dec 2025, Dukcapil</dd></div>' +
      '<div><dt>Median age</dt><dd>About 30 years — one of the youngest large populations in Asia</dd></div>' +
      '<div><dt>Life expectancy</dt><dd>74.1 years in 2024 (BPS) — see the Society page</dd></div>' +
      '</dl><p class="card-note">Dukcapil, the civil registry, counted 288,315,089 people on 31 December 2025. BPS projections, which estimate residents rather than registrations, put 2025 at 284.4 million.</p></section>' +
      '</div>' +
      '<section class="card"><h2>Population by year</h2>' + populationTable() + '</section>';
  }

  function populationTable() {
    var rows = D.years.map(function (y) {
      var prev = D.population[y - 1];
      var chg = prev === undefined ? "—" : "+" + num(D.population[y] - prev, 1) + "m (" + num((D.population[y] / prev - 1) * 100, 2) + "%)";
      return "<tr><td>" + y + "</td><td>" + num(D.population[y], 1) + "</td><td>" + chg + "</td></tr>";
    }).join("");
    return '<table class="data-table"><thead><tr><th>Year</th><th>Population (millions)</th><th>Change on previous year</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="card-note">Source: UN Population Division, World Population Prospects 2024 (midyear estimates).</p>';
  }

  // ---- Economy ----------------------------------------------------------
  function viewEconomy() {
    var y = state.year;
    return sectionHead("Economy",
      "Indonesia is Southeast Asia's largest economy — about US$1.44 trillion in 2025 — and one of the world's twenty largest. Growth has stayed near 5% a year since the pandemic rebound.") +
      '<div class="toolbar">' + yearPicker("year-select") + '<span class="toolbar-note">Change the year to rewind every figure on this page.</span></div>' +
      '<section class="kpi-grid">' +
      kpi("Real GDP growth", num(D.gdpGrowth[y], 2) + "%", "year on year, " + y, "BPS") +
      kpi("Nominal GDP", "US$" + num(D.gdpNominal[y]) + "bn", "Rp" + num(D.gdpRupiah2025, 1) + " trillion in 2025", "BPS / World Bank") +
      kpi("GDP per capita", "US$" + num(D.gdpPerCapita[y]), "Rp83.7 million in 2025", "BPS") +
      kpi("Government debt", "40.5%", "of GDP in 2025", "Ministry of Finance / IMF") +
      '</section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Real GDP growth, 2020–' + y + ' (%)</h2>' + C.barChart(pickYears(D.gdpGrowth, y), { label: "Real GDP growth percent", decimals: 1 }) +
      '<p class="card-note">Source: BPS. 2025 growth of 5.11% was the strongest since 2022, though short of the 5.2% budget target.</p></section>' +
      '<section class="card"><h2>Nominal GDP, 2020–' + y + ' (US$bn)</h2>' + C.lineChart(pickYears(D.gdpNominal, y), { label: "Nominal GDP in US dollars billions", decimals: 0 }) +
      '<p class="card-note">Source: BPS / World Bank. In purchasing-power terms the economy is far larger — about US$4.7 trillion (IMF, 2025).</p></section>' +
      '</div>' +
      '<section class="card"><h2>What the economy is made of — share of GDP, 2024</h2>' +
      C.hbarChart(D.gdpBySector, { decimals: 1, suffix: "%" }) +
      '<p class="card-note">Source: BPS, GDP by industry at current prices. Manufacturing is the largest single sector; services together make up more than half of output.</p></section>' +
      '<section class="card"><h2>GDP by year</h2>' + economyTable() + '</section>';
  }

  function economyTable() {
    var rows = D.years.map(function (y) {
      return "<tr><td>" + y + "</td><td>" + num(D.gdpGrowth[y], 2) + "%</td><td>US$" + num(D.gdpNominal[y]) + "bn</td><td>US$" + num(D.gdpPerCapita[y]) + "</td></tr>";
    }).join("");
    return '<table class="data-table"><thead><tr><th>Year</th><th>Real growth</th><th>Nominal GDP</th><th>GDP per capita</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="card-note">Sources: BPS (growth, rupiah GDP) and World Bank (US$ GDP and per-capita figures).</p>';
  }

  // ---- Prices -----------------------------------------------------------
  function viewPrices() {
    var y = state.year;
    return sectionHead("Prices & money",
      "Inflation, the rupiah and what your money buys. Consumer prices rose 2.92% on average in 2025 — inside Bank Indonesia's 1.5–3.5% target band.") +
      '<div class="toolbar">' + yearPicker("year-select") + '<span class="toolbar-note">The calculator below uses the inflation years you pick.</span></div>' +
      '<section class="kpi-grid">' +
      kpi("Inflation in " + y, num(D.inflation[y], 2) + "%", "annual average CPI change", "BPS") +
      kpi("Rupiah per US$", "Rp" + num(D.exchangeRate[y]), "annual average, " + y, "Bank Indonesia") +
      kpi("Policy rate", "4.75%", "Bank Indonesia rate at end-2025", "Bank Indonesia") +
      kpi("FX reserves", "US$" + D.facts.reservesDec2024 + "bn", "end of 2024", "Bank Indonesia") +
      '</section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Inflation, 2020–' + y + ' (%)</h2>' + C.barChart(pickYears(D.inflation, y), { label: "Annual inflation percent", decimals: 1 }) +
      '<p class="card-note">Source: BPS. The 2022 spike to 5.51% followed the fuel-price adjustment; inflation fell back to 1.57% in 2024.</p></section>' +
      '<section class="card"><h2>Rupiah per US dollar, 2020–' + y + '</h2>' + C.lineChart(pickYears(D.exchangeRate, y), { label: "Rupiah per US dollar", decimals: 0 }) +
      '<p class="card-note">Source: Bank Indonesia. The rupiah averaged Rp16,426 per dollar in 2025, its weakest annual average on record.</p></section>' +
      '</div>' +
      '<section class="card"><h2>What would it cost? — purchasing-power calculator</h2>' +
      '<p>Pick an amount and two years. The calculator compounds the actual annual inflation rates between them.</p>' +
      '<form id="calc-form" class="calc">' +
      '<label>Amount (Rp) <input id="calc-amount" type="number" min="1000" step="1000" value="100000"></label>' +
      '<label>From year <select id="calc-from">' + D.years.slice(0, 5).map(function (yy) { return '<option value="' + yy + '"' + (yy === 2020 ? " selected" : "") + '>' + yy + '</option>'; }).join("") + '</select></label>' +
      '<label>To year <select id="calc-to">' + D.years.slice(1).map(function (yy) { return '<option value="' + yy + '"' + (yy === 2025 ? " selected" : "") + '>' + yy + '</option>'; }).join("") + '</select></label>' +
      '<button type="submit">Calculate</button></form>' +
      '<p id="calc-result" class="calc-result" aria-live="polite">Rp100,000 in 2020 buys what Rp115,291 buys in 2025.</p>' +
      '<p class="card-note">Uses BPS annual average inflation: 2021 1.87%, 2022 5.51%, 2023 2.61%, 2024 1.57%, 2025 2.92%.</p></section>';
  }

  // ---- Work -------------------------------------------------------------
  function viewWork() {
    var y = state.year;
    return sectionHead("Work & jobs",
      "About 152 million Indonesians are in the labour force. Unemployment has fallen every year since the pandemic peak, to 4.76% in February 2025 — but six in ten workers are still informal.") +
      '<div class="toolbar">' + yearPicker("year-select") + '</div>' +
      '<section class="kpi-grid">' +
      kpi("Unemployment in " + y, num(D.unemployment[y], 2) + "%", "open unemployment rate", "BPS Sakernas") +
      kpi("Labour force", D.labourForceAug2024 + "m", "August 2024", "BPS Sakernas") +
      kpi("Employed", D.employedAug2024 + "m", "August 2024", "BPS Sakernas") +
      kpi("Informal workers", D.informalShareFeb2025 + "%", "of the employed, Feb 2025", "BPS") +
      '</section>' +
      '<section class="card"><h2>Unemployment, 2020–' + y + ' (%)</h2>' + C.lineChart(pickYears(D.unemployment, y), { label: "Unemployment rate percent", decimals: 1 }) +
      '<p class="card-note">Source: BPS Sakernas (National Labour Force Survey). The 2020 peak of 7.07% was the pandemic shock; the rate has fallen in every survey round since.</p></section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Where people work — % of employed, Aug 2024</h2>' + C.hbarChart(D.employmentBySector, { decimals: 1, suffix: "%" }) +
      '<p class="card-note">Source: BPS. Agriculture still employs more than a quarter of workers, even though it produces only about an eighth of GDP.</p></section>' +
      '<section class="card"><h2>Quality of work, February 2025</h2><dl class="facts">' +
      '<div><dt>Full-time workers</dt><dd>' + D.fullTimeShareFeb2025 + '% of the employed</dd></div>' +
      '<div><dt>Part-time workers</dt><dd>25.81% of the employed</dd></div>' +
      '<div><dt>Underemployed</dt><dd>8.00% — working under 35 hours a week and wanting more</dd></div>' +
      '<div><dt>Informal employment</dt><dd>' + D.informalShareFeb2025 + '% — up from 59.17% a year earlier</dd></div>' +
      '<div><dt>Youth unemployment (15–24)</dt><dd>About 16% — roughly three times the national rate</dd></div>' +
      '</dl><p class="card-note">Source: BPS release, 5 May 2025.</p></section>' +
      '</div>';
  }

  // ---- Regions ----------------------------------------------------------
  function viewRegions() {
    var islands = ["All", "Java", "Sumatra", "Kalimantan", "Sulawesi", "Bali & Nusa Tenggara", "Maluku & Papua"];
    var filtered = filterProvinces();
    var top10 = D.provinces.filter(function (p) {
      var okIsland = state.regionFilter === "All" || p.island === state.regionFilter;
      var okQuery = !state.regionQuery || p.name.toLowerCase().indexOf(state.regionQuery.toLowerCase()) !== -1;
      return okIsland && okQuery;
    }).sort(function (a, b) { return b.pop - a.pop; }).slice(0, 10);
    return sectionHead("Regions — the 38 provinces",
      "West Java alone has more people than most European countries. Search the table, filter by island group, or click a column heading to sort.") +
      '<div class="toolbar">' +
      '<label class="search-box">Search provinces <input id="region-search" type="search" placeholder="e.g. Papua" value="' + escAttr(state.regionQuery) + '"></label>' +
      '<span class="seg" role="group" aria-label="Island group">' +
      islands.map(function (isl) {
        return '<button type="button" data-island="' + escAttr(isl) + '"' + (state.regionFilter === isl ? ' class="active" aria-pressed="true"' : "") + '>' + isl + '</button>';
      }).join("") + '</span></div>' +
      '<section class="card"><h2>Largest provinces, 2025 (millions)</h2>' + C.hbarChart(top10.map(function (p) { return { label: p.name, value: p.pop }; }), { decimals: 2 }) +
      '<p class="card-note">Source: BPS mid-year 2025 estimates. The three Javanese provinces alone hold about 131 million people — 46% of the country.</p></section>' +
      '<section class="card"><h2>All 38 provinces, 2025 <span class="count">(' + filtered.length + ' shown)</span></h2>' +
      '<div class="table-wrap">' + provinceTable(filtered) + '</div>' +
      '<p class="card-note">Source: BPS mid-year 2025 estimates, rounded. Share = province population ÷ 284.4 million (BPS national projection).</p></section>';
  }

  function escAttr(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  function filterProvinces() {
    var list = D.provinces.filter(function (p) {
      var okIsland = state.regionFilter === "All" || p.island === state.regionFilter;
      var okQuery = !state.regionQuery || p.name.toLowerCase().indexOf(state.regionQuery.toLowerCase()) !== -1;
      return okIsland && okQuery;
    });
    var k = state.regionSort.key, dir = state.regionSort.dir;
    list.sort(function (a, b) {
      var av = k === "name" ? a.name : k === "island" ? a.island : a.pop;
      var bv = k === "name" ? b.name : k === "island" ? b.island : b.pop;
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
    return list;
  }

  function provinceTable(list) {
    function th(key, label) {
      var arrow = state.regionSort.key === key ? (state.regionSort.dir === 1 ? " ▲" : " ▼") : "";
      return '<th><button type="button" class="sort-btn" data-sort="' + key + '">' + label + arrow + '</button></th>';
    }
    var rows = list.map(function (p) {
      var share = (p.pop / D.populationBPS2025 * 100).toFixed(1);
      return "<tr><td>" + p.name + "</td><td>" + num(p.pop, 2) + "</td><td>" + share + "%</td><td>" + p.island + "</td></tr>";
    }).join("");
    if (!rows) rows = '<tr><td colspan="4">No province matches that search. Try clearing the search box.</td></tr>';
    return '<table class="data-table"><thead><tr>' + th("name", "Province") + th("pop", "Population (millions)") + th("share", "Share of Indonesia") + th("island", "Island group") + '</tr></thead><tbody>' + rows + '</tbody></table>';
  }

  // ---- Society ----------------------------------------------------------
  function viewSociety() {
    return sectionHead("Society — health, education, poverty",
      "Living standards have improved steadily: the Human Development Index reached 75.02 in 2024, life expectancy 74.1 years, and poverty fell to 8.47% in 2025.") +
      '<section class="kpi-grid">' +
      kpi("Human Development Index", "75.02", "2024 — up from 71.94 in 2020", "BPS") +
      kpi("Life expectancy", "74.1 years", "2024, at birth", "BPS") +
      kpi("Literacy (age 15+)", D.facts.literacy2024 + "%", "2024", "BPS") +
      kpi("Poverty rate", "8.47%", "March 2025", "BPS") +
      '</section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Human Development Index, 2020–2024</h2>' + C.lineChart(D.hdi, { label: "Human Development Index", decimals: 0, min: 70 }) +
      '<p class="card-note">Source: BPS. HDI combines health, education and income; Indonesia is in the "high human development" band.</p></section>' +
      '<section class="card"><h2>Poverty rate, 2020–2025 (%)</h2>' + C.lineChart(D.poverty, { label: "Poverty rate percent", decimals: 1 }) +
      '<p class="card-note">Source: BPS. About 24 million people still live below the national poverty line — roughly Rp600,000 per person per month in 2025.</p></section>' +
      '</div>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Life expectancy, 2020–2024 (years)</h2>' + C.lineChart(D.lifeExpectancy, { label: "Life expectancy in years", decimals: 1, min: 70 }) +
      '<p class="card-note">Source: BPS. Life expectancy dipped during the pandemic and has since passed its pre-pandemic level.</p></section>' +
      '<section class="card"><h2>Education &amp; equality</h2><dl class="facts">' +
      '<div><dt>Mean years of schooling</dt><dd>' + D.facts.meanSchooling2024 + ' years in 2024 (BPS)</dd></div>' +
      '<div><dt>Expected years of schooling</dt><dd>About 13.2 years for a child starting school today</dd></div>' +
      '<div><dt>Gini ratio</dt><dd>' + D.facts.giniSep2024 + ' in September 2024 — inequality has narrowed slowly since 2020</dd></div>' +
      '<div><dt>Gender Inequality Index</dt><dd>0.421 in 2024, improved from 0.447 in 2023 (BPS)</dd></div>' +
      '<div><dt>Internet access</dt><dd>' + D.facts.internetUsers2024 + ' million users in 2024 — ' + D.facts.internetPenetration2024 + '% of the population (APJII)</dd></div>' +
      '</dl></section>' +
      '</div>';
  }

  // ---- Trade ------------------------------------------------------------
  function viewTrade() {
    var y = state.year;
    var bal = (D.exports[y] - D.imports[y]).toFixed(1);
    return sectionHead("Trade & tourism",
      "Indonesia has run a goods trade surplus every month since May 2019. In 2025 exports reached US$281.7 billion — coal, palm oil, nickel and manufactured goods lead the way.") +
      '<div class="toolbar">' + yearPicker("year-select") + '</div>' +
      '<section class="kpi-grid">' +
      kpi("Exports in " + y, "US$" + num(D.exports[y], 1) + "bn", "goods, FOB", "BPS") +
      kpi("Imports in " + y, "US$" + num(D.imports[y], 1) + "bn", "goods, CIF", "BPS") +
      kpi("Trade balance", "US$" + bal + "bn", "surplus in " + y, "BPS") +
      kpi("Foreign visitors", "13.89m", "in 2024 — still below the 2019 peak of 16.1m", "BPS") +
      '</section>' +
      '<section class="card"><h2>Exports vs imports, 2020–' + y + ' (US$bn)</h2>' + tradeChart(y) +
      '<p class="card-note">Source: BPS. The 2022 export peak (US$291.9bn) rode high coal and palm-oil prices.</p></section>' +
      '<div class="two-col">' +
      '<section class="card"><h2>Where exports go — % of goods exports, 2024</h2>' + C.hbarChart(D.exportPartners, { decimals: 1, suffix: "%" }) +
      '<p class="card-note">Source: BPS. China takes nearly a quarter of Indonesia\'s exports; the top six partners take about 57%.</p></section>' +
      '<section class="card"><h2>Foreign visitor arrivals, 2020–2024 (millions)</h2>' + C.barChart(D.visitors, { label: "Foreign visitors in millions", decimals: 1 }) +
      '<p class="card-note">Source: BPS. Arrivals collapsed to 1.56 million in 2021, then recovered to 13.89 million in 2024.</p></section>' +
      '</div>' +
      '<section class="card"><h2>Trade by year</h2>' + tradeTable() + '</section>';
  }

  function tradeChart(upto) {
    // Grouped bars drawn by hand: two series side by side.
    var years = D.years.filter(function (y) { return y <= upto; });
    var w = 640, h = 280, padL = 52, padR = 14, padT = 26, padB = 34;
    var max = 320;
    var yOf = function (v) { return padT + (1 - v / max) * (h - padT - padB); };
    var bw = (w - padL - padR) / years.length;
    var out = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Exports versus imports in US dollars billions">'];
    for (var g = 0; g <= 4; g++) {
      var gv = (max * g) / 4, gy = yOf(gv);
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#e3e7ec"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5b6675">' + gv + '</text>');
    }
    years.forEach(function (yr, i) {
      var x0 = padL + i * bw;
      var e = D.exports[yr], im = D.imports[yr];
      out.push('<rect x="' + (x0 + bw * 0.12).toFixed(1) + '" y="' + yOf(e).toFixed(1) + '" width="' + (bw * 0.34).toFixed(1) + '" height="' + (yOf(0) - yOf(e)).toFixed(1) + '" rx="3" fill="#0b5f6e"/>');
      out.push('<rect x="' + (x0 + bw * 0.52).toFixed(1) + '" y="' + yOf(im).toFixed(1) + '" width="' + (bw * 0.34).toFixed(1) + '" height="' + (yOf(0) - yOf(im)).toFixed(1) + '" rx="3" fill="#e8a33d"/>');
      out.push('<text x="' + (x0 + bw / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="#5b6675">' + yr + '</text>');
    });
    out.push('<g font-size="12" fill="#24313f"><rect x="' + padL + '" y="2" width="12" height="12" fill="#0b5f6e"/><text x="' + (padL + 17) + '" y="12">Exports</text>' +
      '<rect x="' + (padL + 90) + '" y="2" width="12" height="12" fill="#e8a33d"/><text x="' + (padL + 107) + '" y="12">Imports</text></g>');
    out.push("</svg>");
    return out.join("");
  }

  function tradeTable() {
    var rows = D.years.map(function (y) {
      return "<tr><td>" + y + "</td><td>US$" + num(D.exports[y], 1) + "bn</td><td>US$" + num(D.imports[y], 1) + "bn</td><td>US$" + num(D.exports[y] - D.imports[y], 1) + "bn</td></tr>";
    }).join("");
    return '<table class="data-table"><thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="card-note">Sources: BPS foreign trade statistics; 2025 figures from BPS / UN Comtrade filings.</p>';
  }

  // ---- Sources ----------------------------------------------------------
  function viewSources() {
    return sectionHead("Sources & method",
      "Every figure on this site comes from a named publication. Figures are rounded for display; where two official sources count different things, both are shown and the difference is explained.") +
      '<section class="card"><h2>Sources</h2><ul class="sources">' +
      '<li><strong>BPS — Statistics Indonesia</strong> (bps.go.id): GDP growth and levels, inflation (CPI), open unemployment and labour force (Sakernas), poverty rate, foreign trade, Human Development Index, life expectancy, literacy, Gini ratio, visitor arrivals, provincial populations, release calendar.</li>' +
      '<li><strong>UN Population Division</strong> — World Population Prospects 2024: midyear population estimates 2020–2025 and age structure.</li>' +
      '<li><strong>World Bank</strong> — World Development Indicators and WITS: nominal GDP in US dollars, GDP per capita, trade totals.</li>' +
      '<li><strong>Bank Indonesia</strong>: rupiah–US dollar annual average exchange rate, policy rate, foreign-exchange reserves.</li>' +
      '<li><strong>Ministry of Home Affairs, Dukcapil</strong>: civil-registry population, 288,315,089 people on 31 December 2025, and the Java share of 55.8%.</li>' +
      '<li><strong>APJII</strong> (Indonesian Internet Service Providers Association): 221.6 million internet users in 2024.</li>' +
      '<li><strong>IMF</strong>: GDP in purchasing-power terms (about US$4.7 trillion, 2025) and government debt (40.5% of GDP, 2025).</li>' +
      '</ul></section>' +
      '<section class="card"><h2>Method &amp; notes</h2><ul class="sources">' +
      '<li>Population: UN midyear estimates are used for the time series because they are comparable across years. BPS projects 284.4 million for 2025; Dukcapil counts registered residents (288.3 million at end-2025). Both are correct — they measure different things.</li>' +
      '<li>Unemployment: the annual series uses the August Sakernas rounds, except 2025, which uses the February round (4.76%) because the August 2025 round had not been published when this site was built.</li>' +
      '<li>Poverty: the 2025 figure is the March 2025 round (8.47%); earlier years are September rounds.</li>' +
      '<li>Rounding: provincial populations are rounded to two decimals; sector shares are rounded and may not sum to exactly 100%.</li>' +
      '<li>Currency: rupiah figures use the annual average exchange rate of the year shown.</li>' +
      '<li>This site is an independent presentation of public statistics. It is not affiliated with BPS or any government body, and it loads no data from the network — every figure is in its own files.</li>' +
      '</ul></section>' +
      '<section class="card"><h2>About this site</h2>' +
      '<p>Nusantara Stats was built as an entry for the make.fun bounty “Make the best national statistics site” (best-national-statistics-site-20261126-0539). ' +
      'It is a static site: one HTML page, one stylesheet, and three small JavaScript files — data, charts and page renderers — with no libraries, no build step and no network requests. ' +
      'Charts are drawn as inline SVG by the site\'s own code.</p>' +
      '<p><a href="#/">Back to the overview →</a></p></section>';
  }

  var VIEWS = {
    overview: viewOverview,
    population: viewPopulation,
    economy: viewEconomy,
    prices: viewPrices,
    work: viewWork,
    regions: viewRegions,
    society: viewSociety,
    trade: viewTrade,
    sources: viewSources
  };

  window.NS_VIEWS = { render: function (route) { return (VIEWS[route] || viewOverview)(); }, state: state };
})();
