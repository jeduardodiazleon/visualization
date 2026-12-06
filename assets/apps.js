/*
  Catalog of visualizers. To add one, copy an entry, change the fields and push.
  The order here is the order in the gallery.

  embed:     Looker Studio embed URL
             (Archivo > Insertar informe > Habilitar la inserción > copy the URL)
  link:      normal report URL, used for "Open in Looker Studio"
  height:    iframe height in px for the tallest page of the report
  thumbnail: screenshot of the dashboard, 16:9 (for example 1280 x 720), in assets/thumbs/
  status:    "live" or "draft" (draft entries are listed but marked as in preparation)
*/
window.APPS = [
  {
    id: "spain-financial-radar",
    title: "Spain Financial Stability Radar",
    summary:
      "Where risks to the Spanish financial system are building up: banks against Europe, credit quality, household and corporate debt, the credit-to-GDP gap, housing and an NPL stress-scenario simulator. Bilingual (English / Spanish).",
    page: "spain-financial-radar/",
    thumbnail: "assets/thumbs/spain-financial-radar.jpg",
    status: "draft",
    tool: "Python + ECharts",
    source: "Banco de España, ECB",
    coverage: "2003 to latest quarter",
    refresh: "Quarterly",
    pages: ["Radar", "Banks vs Europe", "Credit quality", "Households & firms", "Credit cycle", "Housing", "Scenarios"],
    topics: ["Finance", "Financial stability", "Spain"],
  },
  {
    id: "coopac-financial-system",
    title: "Coopac Financial System",
    summary:
      "Balance sheet, income statement and ranking of Peruvian savings and credit cooperatives supervised by the SBS, month by month since December 2021.",
    embed:
      "https://lookerstudio.google.com/embed/reporting/7292a2cb-b6e3-4b29-985b-2306d3020803/page/tEnnC",
    link: "https://lookerstudio.google.com/reporting/7292a2cb-b6e3-4b29-985b-2306d3020803",
    height: 1040,
    thumbnail: "assets/thumbs/coopac-financial-system.jpg",
    status: "live",
    tool: "Looker Studio + BigQuery",
    source: "SBS, Peru",
    coverage: "Dec 2021 to latest month",
    refresh: "Daily, 06:00 UTC",
    pages: ["Balance sheet", "Income statement", "Ranking"],
    topics: ["Finance", "Cooperatives", "Peru"],
    notes: [
      "Figures in thousands of soles (S/). The currency filter separates local currency, foreign currency and the total.",
      "Income statement series are year-to-date; the trend charts annualize them as value × 12 / month.",
      "The ranking excludes tier aggregates and orders cooperatives by the selected indicator.",
      "Data are scraped from SBS financial statements, loaded to BigQuery and refreshed every day at 06:00 UTC."
    ]
  },
  {
    id: "peruvian-financial-system",
    title: "Peruvian Financial System",
    summary:
      "Balance sheet, income statement, loans, asset quality, funding, solvency, ratios and risk ratings of banks, financieras and other SBS-supervised entities.",
    embed:
      "https://lookerstudio.google.com/embed/reporting/d4f33087-4fe4-45fb-ad68-5c9330b2fbf5",
    link: "https://lookerstudio.google.com/reporting/d4f33087-4fe4-45fb-ad68-5c9330b2fbf5",
    height: 1040,
    thumbnail: "assets/thumbs/peruvian-financial-system.jpg",
    status: "live",
    tool: "Looker Studio + BigQuery",
    source: "SBS, Peru",
    coverage: "Monthly, to latest month",
    refresh: "Daily, 06:20 UTC",
    pages: ["Balance sheet", "Income statement", "Loans", "Asset quality", "Funding", "Operations & market", "Solvency", "Ratios", "Risk ratings"],
    topics: ["Finance", "Banking", "Peru"],
    notes: [
      "Amounts in millions of soles (S/ millions); rates and ratios in %.",
      "Net income trend is annualized as value × 12 / month.",
      "Ratios correspond to the previous month, as published by the SBS.",
      "Data are scraped from SBS reports in Google Drive, loaded to BigQuery and refreshed every day at 06:20 UTC."
    ]
  }
];
