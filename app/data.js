// NaijaStats data: Nigeria's headline statistics.
// Every figure carries its year and its source, shown on the page beside it.
// Figures marked approximate are rounded or projected values; the page says so.

export const SITE = {
  name: "NaijaStats",
  tagline: "Nigeria in numbers",
  country: "Nigeria",
  updated: "November 2026",
};

export const HEADLINE = [
  { label: "Population", value: "232.7m", note: "mid-2024 estimate", source: "UN World Population Prospects 2024" },
  { label: "GDP", value: "$253bn", note: "nominal, 2024", source: "IMF World Economic Outlook" },
  { label: "GDP per person", value: "$1,090", note: "nominal, 2024", source: "IMF World Economic Outlook" },
  { label: "Inflation (CPI)", value: "22.97%", note: "May 2025, year on year", source: "National Bureau of Statistics" },
  { label: "Real GDP growth", value: "3.4%", note: "2024", source: "National Bureau of Statistics" },
  { label: "Unemployment", value: "4.3%", note: "Q3 2024", source: "National Bureau of Statistics" },
];

export const POPULATION_SERIES = {
  title: "Population, 2015–2024",
  unit: "millions",
  source: "UN World Population Prospects 2024",
  points: [
    { year: "2015", value: 183.5 },
    { year: "2016", value: 188.7 },
    { year: "2017", value: 194.0 },
    { year: "2018", value: 199.3 },
    { year: "2019", value: 204.6 },
    { year: "2020", value: 209.9 },
    { year: "2021", value: 215.4 },
    { year: "2022", value: 220.9 },
    { year: "2023", value: 226.2 },
    { year: "2024", value: 232.7 },
  ],
};

export const GDP_GROWTH_SERIES = {
  title: "Real GDP growth, 2019–2024",
  unit: "% per year",
  source: "National Bureau of Statistics",
  points: [
    { year: "2019", value: 2.2 },
    { year: "2020", value: -1.8 },
    { year: "2021", value: 3.6 },
    { year: "2022", value: 3.3 },
    { year: "2023", value: 2.9 },
    { year: "2024", value: 3.4 },
  ],
};

export const INFLATION_SERIES = {
  title: "Average inflation (CPI), 2020–2024",
  unit: "% per year",
  source: "National Bureau of Statistics",
  note: "The CPI was rebased in January 2025, so 2025 figures are not directly comparable.",
  points: [
    { year: "2020", value: 13.2 },
    { year: "2021", value: 17.0 },
    { year: "2022", value: 18.8 },
    { year: "2023", value: 24.7 },
    { year: "2024", value: 33.2 },
  ],
};

export const SECTORS = {
  title: "Share of GDP by sector, 2024",
  unit: "% of GDP",
  source: "National Bureau of Statistics (approximate shares)",
  note: "Shares are approximate and rounded; they add to about 100%.",
  rows: [
    { label: "Agriculture", value: 24.6 },
    { label: "Information & communication", value: 16.6 },
    { label: "Trade", value: 14.5 },
    { label: "Manufacturing", value: 9.4 },
    { label: "Crude petroleum & gas", value: 5.5 },
    { label: "Real estate", value: 5.3 },
    { label: "Other services", value: 24.1 },
  ],
};

export const ECONOMY_FACTS = [
  { label: "Nominal GDP", value: "$253bn", year: "2024", source: "IMF" },
  { label: "GDP per person", value: "$1,090", year: "2024", source: "IMF" },
  { label: "Real GDP growth", value: "3.4%", year: "2024", source: "NBS" },
  { label: "Inflation (CPI)", value: "22.97%", year: "May 2025", source: "NBS" },
  { label: "Unemployment", value: "4.3%", year: "Q3 2024", source: "NBS" },
  { label: "Crude oil output", value: "≈1.5m barrels/day", year: "2025", source: "NUPRC / OPEC" },
  { label: "Naira per US dollar", value: "≈₦1,530", year: "2025", source: "CBN official window" },
  { label: "Public debt", value: "₦121.7trn", year: "Q1 2024", source: "Debt Management Office" },
  { label: "External reserves", value: "≈$40bn", year: "2025", source: "CBN" },
];

export const STATES = {
  title: "Most populous states",
  unit: "millions of people",
  source: "National Bureau of Statistics, 2022 projections (approximate)",
  rows: [
    { label: "Lagos", value: 15.4, capital: "Ikeja" },
    { label: "Kano", value: 14.1, capital: "Kano" },
    { label: "Kaduna", value: 9.0, capital: "Kaduna" },
    { label: "Katsina", value: 8.6, capital: "Katsina" },
    { label: "Oyo", value: 8.3, capital: "Ibadan" },
    { label: "Rivers", value: 7.3, capital: "Port Harcourt" },
    { label: "Bauchi", value: 7.3, capital: "Bauchi" },
    { label: "Jigawa", value: 6.5, capital: "Dutse" },
    { label: "Benue", value: 6.3, capital: "Makurdi" },
    { label: "Anambra", value: 6.1, capital: "Awka" },
  ],
};

export const AGE_STRUCTURE = {
  title: "Age structure, 2024",
  unit: "% of population",
  source: "UN World Population Prospects 2024",
  rows: [
    { label: "Aged 0–14", value: 43 },
    { label: "Aged 15–64", value: 54 },
    { label: "Aged 65+", value: 3 },
  ],
};

export const PEOPLE_FACTS = [
  { label: "Population", value: "232.7m", year: "2024", source: "UN" },
  { label: "Annual population growth", value: "2.4%", year: "2024", source: "UN" },
  { label: "Median age", value: "18.1 years", year: "2024", source: "UN" },
  { label: "Living in towns and cities", value: "≈54%", year: "2024", source: "UN" },
  { label: "States + FCT", value: "36 + 1", year: "—", source: "Federal Republic of Nigeria" },
  { label: "Local government areas", value: "774", year: "—", source: "Federal Republic of Nigeria" },
  { label: "Official language", value: "English", year: "—", source: "Constitution" },
  { label: "Major languages", value: "500+", year: "—", source: "Ethnologue (approx.)" },
];

export const HEALTH_FACTS = [
  { label: "Life expectancy", value: "52.7 years", year: "2023", source: "World Bank" },
  { label: "Infant mortality", value: "≈54 per 1,000", year: "2023", source: "UN IGME" },
  { label: "Under-5 mortality", value: "≈101 per 1,000", year: "2023", source: "UN IGME" },
  { label: "Maternal mortality", value: "≈1,047 per 100,000", year: "2020", source: "UN MMEIG" },
  { label: "Health spending", value: "≈3.9% of GDP", year: "2021", source: "World Bank" },
  { label: "Doctors per 10,000", value: "≈4", year: "2021", source: "WHO (approx.)" },
];

export const EDUCATION_FACTS = [
  { label: "Adult literacy", value: "≈62%", year: "2018", source: "UNESCO UIS" },
  { label: "Youth literacy (15–24)", value: "≈75%", year: "2018", source: "UNESCO UIS" },
  { label: "Children out of school", value: "≈18.3m", year: "2024", source: "UNICEF" },
  { label: "Primary school age", value: "6–11 years", year: "—", source: "UBE Act" },
  { label: "Universities", value: "270+", year: "2024", source: "NUC (approx.)" },
];

export const CROPS = {
  title: "Largest crops by output, 2023",
  unit: "million tonnes",
  source: "FAO (approximate)",
  rows: [
    { label: "Cassava", value: 63 },
    { label: "Yam", value: 50 },
    { label: "Maize", value: 12 },
    { label: "Rice (paddy)", value: 8.3 },
    { label: "Sorghum", value: 6.6 },
    { label: "Millet", value: 5.0 },
  ],
};

export const AGRI_ENERGY_FACTS = [
  { label: "Agriculture's share of GDP", value: "24.6%", year: "2024", source: "NBS" },
  { label: "People working in agriculture", value: "≈35%", year: "2024", source: "NBS (approx.)" },
  { label: "Installed power capacity", value: "≈13,000 MW", year: "2024", source: "NERC" },
  { label: "Average power generated", value: "≈4,500 MW", year: "2024", source: "TCN (approx.)" },
  { label: "Access to electricity", value: "≈60%", year: "2023", source: "World Bank" },
  { label: "Arable land", value: "≈34m hectares", year: "2022", source: "FAO (approx.)" },
];

export const SOURCES = [
  "National Bureau of Statistics (NBS) — GDP, CPI, unemployment",
  "IMF World Economic Outlook — GDP, GDP per person",
  "UN World Population Prospects 2024 — population, age structure",
  "World Bank — life expectancy, electricity access, health spending",
  "UN IGME / UN MMEIG — child and maternal mortality",
  "UNESCO UIS — literacy",
  "UNICEF — out-of-school children",
  "FAO — crop production",
  "Central Bank of Nigeria — exchange rate, reserves",
  "NUPRC / OPEC — crude oil output",
  "Debt Management Office — public debt",
  "NERC / TCN — power capacity and generation",
];
