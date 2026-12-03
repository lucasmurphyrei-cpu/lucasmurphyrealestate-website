/**
 * County market stats pulled from RapidStats monthly reports.
 *
 * To update: replace the values after running your monthly
 * automation workflow (automate_monthly_report.py).
 * Each county key matches the county `name` prop in the page components.
 */

export interface MarketStat {
  label: string;
  value: string;
  change: string; // e.g. "+4.0% YoY"
  direction: "up" | "down" | "flat";
}

export interface CountyMarketData {
  dataMonth: string; // e.g. "January 2026"
  videoUrl?: string; // YouTube market update video for the month
  stats: MarketStat[];
}

const countyMarketData: Record<string, CountyMarketData> = {
  "Waukesha County": {
    dataMonth: "November 2026",
    stats: [
      { label: "Median Price", value: "$525,000", change: "-0.9% YoY", direction: "down" },
      { label: "Days on Market", value: "12 days", change: "+9.1% YoY", direction: "up" },
      { label: "Sale-to-List Ratio", value: "98.1%", change: "-0.6% YoY", direction: "down" },
      { label: "Months' Supply", value: "2.7 months", change: "+20.8% YoY", direction: "up" },
      { label: "Inventory", value: "689 homes", change: "+11.3% YoY", direction: "up" },
      { label: "New Listings", value: "—", change: "—", direction: "flat" },
    ],
  },
  "Milwaukee County": {
    dataMonth: "November 2026",
    stats: [
      { label: "Median Price", value: "$300,000", change: "+7.1% YoY", direction: "up" },
      { label: "Days on Market", value: "13 days", change: "+8.3% YoY", direction: "up" },
      { label: "Sale-to-List Ratio", value: "97.4%", change: "-0.7% YoY", direction: "down" },
      { label: "Months' Supply", value: "2.5 months", change: "+6.2% YoY", direction: "up" },
      { label: "Inventory", value: "1,140 homes", change: "+9.3% YoY", direction: "up" },
      { label: "New Listings", value: "—", change: "—", direction: "flat" },
    ],
  },
  "Ozaukee County": {
    dataMonth: "November 2026",
    stats: [
      { label: "Median Price", value: "$530,000", change: "+23.3% YoY", direction: "up" },
      { label: "Days on Market", value: "14 days", change: "+27.3% YoY", direction: "up" },
      { label: "Sale-to-List Ratio", value: "97.5%", change: "-0.4% YoY", direction: "down" },
      { label: "Months' Supply", value: "3.5 months", change: "+9.9% YoY", direction: "up" },
      { label: "Inventory", value: "201 homes", change: "+18.2% YoY", direction: "up" },
      { label: "New Listings", value: "—", change: "—", direction: "flat" },
    ],
  },
  "Washington County": {
    dataMonth: "November 2026",
    stats: [
      { label: "Median Price", value: "$485,000", change: "+12.9% YoY", direction: "up" },
      { label: "Days on Market", value: "16 days", change: "+6.7% YoY", direction: "up" },
      { label: "Sale-to-List Ratio", value: "97.4%", change: "+1.5% YoY", direction: "up" },
      { label: "Months' Supply", value: "3.6 months", change: "+35.7% YoY", direction: "up" },
      { label: "Inventory", value: "246 homes", change: "-0.4% YoY", direction: "down" },
      { label: "New Listings", value: "—", change: "—", direction: "flat" },
    ],
  },
};

export default countyMarketData;
