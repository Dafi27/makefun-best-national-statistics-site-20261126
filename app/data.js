// Nusantara Stats — Indonesia in Numbers.
// All figures are real published statistics, rounded for display.
// Sources: BPS — Statistics Indonesia; UN Population Division (World
// Population Prospects 2024); World Bank WDI and WITS; Bank Indonesia;
// Ministry of Home Affairs (Dukcapil); APJII. Full source list lives on
// the Sources page of the site. Figures marked "est." are estimates.

window.NS_DATA = {
  country: "Indonesia",
  years: [2020, 2021, 2022, 2023, 2024, 2025],
  // Midyear population, millions (UN Population Division, WPP 2024).
  population: { 2020: 274.0, 2021: 276.4, 2022: 278.8, 2023: 281.2, 2024: 283.5, 2025: 285.7 },
  // BPS mid-year projection for 2025, and Dukcapil civil-registry count.
  populationBPS2025: 284.4,
  populationDukcapilDec2025: 288.3,
  populationGrowth2025: 0.79,
  // Real GDP growth, % year on year (BPS).
  gdpGrowth: { 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03, 2025: 5.11 },
  // Nominal GDP, US$ billion (BPS / World Bank).
  gdpNominal: { 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1396, 2025: 1443 },
  // GDP per capita, current US$ (BPS / World Bank).
  gdpPerCapita: { 2020: 3900, 2021: 4330, 2022: 4780, 2023: 4870, 2024: 4958, 2025: 5083 },
  // GDP at current prices 2025, Rp trillion (BPS, released 5 Feb 2026).
  gdpRupiah2025: 23821.1,
  gdpPerCapitaRupiah2025: 83.7,
  // Consumer price inflation, annual average % (BPS).
  inflation: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57, 2025: 2.92 },
  // Rupiah per US dollar, annual average (Bank Indonesia / BPS).
  exchangeRate: { 2020: 14577, 2021: 14269, 2022: 15352, 2023: 15416, 2024: 15859, 2025: 16426 },
  // Open unemployment rate, % of labour force (BPS, August rounds;
  // 2025 is the February round).
  unemployment: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91, 2025: 4.76 },
  // Poverty rate, % of population below the national poverty line (BPS).
  poverty: { 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57, 2025: 8.47 },
  // Goods exports and imports, US$ billion, FOB exports / CIF imports (BPS).
  exports: { 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 261.8, 2025: 281.7 },
  imports: { 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 221.9, 2025: 241.8 },
  // Human Development Index (BPS).
  hdi: { 2020: 71.94, 2021: 72.29, 2022: 73.37, 2023: 74.39, 2024: 75.02 },
  // Life expectancy at birth, years (BPS).
  lifeExpectancy: { 2020: 71.78, 2021: 71.87, 2022: 73.21, 2023: 73.93, 2024: 74.08 },
  // Foreign visitor arrivals, millions (BPS).
  visitors: { 2020: 4.05, 2021: 1.56, 2022: 5.47, 2023: 11.68, 2024: 13.89 },
  // Labour market, August 2024 (BPS Sakernas).
  labourForceAug2024: 152.11,
  employedAug2024: 144.64,
  unemployedAug2024: 7.47,
  informalShareFeb2025: 59.4,
  fullTimeShareFeb2025: 66.19,
  // Employment by sector, % of employed, August 2024 (BPS, rounded).
  employmentBySector: [
    { label: "Agriculture, forestry & fishing", value: 28.2 },
    { label: "Wholesale & retail trade", value: 19.3 },
    { label: "Manufacturing", value: 13.6 },
    { label: "Construction", value: 8.9 },
    { label: "Transport & storage", value: 4.7 },
    { label: "Accommodation & food", value: 6.9 },
    { label: "Other services", value: 18.4 }
  ],
  // GDP by sector, % of GDP at current prices, 2024 (BPS, rounded).
  gdpBySector: [
    { label: "Manufacturing", value: 18.7 },
    { label: "Wholesale & retail trade", value: 12.9 },
    { label: "Agriculture, forestry & fishing", value: 12.5 },
    { label: "Construction", value: 9.9 },
    { label: "Mining & quarrying", value: 8.9 },
    { label: "Transport & storage", value: 5.3 },
    { label: "Information & communication", value: 4.7 },
    { label: "Finance & insurance", value: 4.3 },
    { label: "Public administration", value: 3.6 },
    { label: "All other sectors", value: 19.2 }
  ],
  // Age structure, % of population, 2024 (BPS / UN, rounded).
  ageStructure: [
    { label: "Aged 0–14", value: 24.5 },
    { label: "Aged 15–64 (working age)", value: 68.3 },
    { label: "Aged 65 and over", value: 7.2 }
  ],
  // Export destinations, % of goods exports, 2024 (BPS, rounded).
  exportPartners: [
    { label: "China", value: 22.9 },
    { label: "United States", value: 10.3 },
    { label: "Japan", value: 7.9 },
    { label: "India", value: 6.5 },
    { label: "Singapore", value: 4.9 },
    { label: "Malaysia", value: 4.2 },
    { label: "Rest of the world", value: 43.3 }
  ],
  // Provinces: 2025 population, millions (BPS mid-year estimates,
  // rounded to two decimals) and island group.
  provinces: [
    { name: "West Java", pop: 50.76, island: "Java" },
    { name: "East Java", pop: 42.09, island: "Java" },
    { name: "Central Java", pop: 38.23, island: "Java" },
    { name: "North Sumatra", pop: 15.59, island: "Sumatra" },
    { name: "Banten", pop: 12.43, island: "Java" },
    { name: "Jakarta", pop: 10.56, island: "Java" },
    { name: "South Sulawesi", pop: 9.36, island: "Sulawesi" },
    { name: "Lampung", pop: 9.16, island: "Sumatra" },
    { name: "South Sumatra", pop: 8.84, island: "Sumatra" },
    { name: "Riau", pop: 6.87, island: "Sumatra" },
    { name: "West Sumatra", pop: 5.76, island: "Sumatra" },
    { name: "West Nusa Tenggara", pop: 5.66, island: "Bali & Nusa Tenggara" },
    { name: "East Nusa Tenggara", pop: 5.66, island: "Bali & Nusa Tenggara" },
    { name: "Aceh", pop: 5.55, island: "Sumatra" },
    { name: "Bali", pop: 4.36, island: "Bali & Nusa Tenggara" },
    { name: "South Kalimantan", pop: 4.29, island: "Kalimantan" },
    { name: "East Kalimantan", pop: 3.99, island: "Kalimantan" },
    { name: "Yogyakarta", pop: 3.76, island: "Java" },
    { name: "Jambi", pop: 3.68, island: "Sumatra" },
    { name: "Central Sulawesi", pop: 3.12, island: "Sulawesi" },
    { name: "Southeast Sulawesi", pop: 2.82, island: "Sulawesi" },
    { name: "Central Kalimantan", pop: 2.80, island: "Kalimantan" },
    { name: "North Sulawesi", pop: 2.73, island: "Sulawesi" },
    { name: "Riau Islands", pop: 2.20, island: "Sumatra" },
    { name: "Bengkulu", pop: 2.09, island: "Sumatra" },
    { name: "Maluku", pop: 1.99, island: "Maluku & Papua" },
    { name: "West Sulawesi", pop: 1.57, island: "Sulawesi" },
    { name: "Central Papua", pop: 1.42, island: "Maluku & Papua" },
    { name: "North Maluku", pop: 1.41, island: "Maluku & Papua" },
    { name: "Gorontalo", pop: 1.25, island: "Sulawesi" },
    { name: "Papua", pop: 1.17, island: "Maluku & Papua" },
    { name: "North Kalimantan", pop: 0.73, island: "Kalimantan" },
    { name: "Southwest Papua", pop: 0.63, island: "Maluku & Papua" },
    { name: "West Papua", pop: 0.59, island: "Maluku & Papua" },
    { name: "South Papua", pop: 0.55, island: "Maluku & Papua" },
    { name: "Highland Papua", pop: 1.48, island: "Maluku & Papua" },
    { name: "Bangka Belitung Islands", pop: 1.52, island: "Sumatra" },
    { name: "West Kalimantan", pop: 5.91, island: "Kalimantan" }
  ],
  // Country facts.
  facts: {
    capital: "Jakarta (new capital Nusantara under construction)",
    areaKm2: "1,904,569",
    islands: "17,000+",
    provinces: 38,
    regenciesCities: 514,
    timeZones: 3,
    currency: "Rupiah (IDR)",
    language: "Bahasa Indonesia",
    literacy2024: 96.9,
    meanSchooling2024: 9.01,
    giniSep2024: 0.381,
    internetUsers2024: 221.6,
    internetPenetration2024: 79.5,
    reservesDec2024: 155.7,
    urbanShare2024: 58.6
  },
  // Release calendar (BPS publication schedule, 2026).
  releases: [
    { date: "5 Feb 2026", item: "GDP, Q4 2025 and full-year 2025 — growth 5.11%" },
    { date: "2 Mar 2026", item: "Inflation, February 2026 (CPI)" },
    { date: "1 Apr 2026", item: "Foreign trade, February 2026" },
    { date: "5 May 2026", item: "GDP, Q1 2026 and labour market, February 2026" },
    { date: "15 Jul 2026", item: "Poverty profile, March 2026" },
    { date: "5 Aug 2026", item: "GDP, Q2 2026 and labour market, August 2026" }
  ]
};
