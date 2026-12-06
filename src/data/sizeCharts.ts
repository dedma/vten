export type ChartCategoryKey = 'tees' | 'long-sleeves' | 'sweatpants';

export interface SizeChartRow {
  size: 'M' | 'L' | 'XL';
  in: string[];
  cm: string[];
}

export interface SizeChartSpec {
  key: ChartCategoryKey;
  tabLabel: string;
  pageTitle: string;
  sublabel: string;
  gsmTag: string;
  headers: string[];
  rows: SizeChartRow[];
  note: string;
}

export const SIZE_CHARTS: Record<ChartCategoryKey, SizeChartSpec> = {
  tees: {
    key: 'tees',
    tabLabel: 'TEES',
    pageTitle: 'Heavyweight Oversized Tees',
    sublabel: '280 GSM Boxy Drop-Shoulder',
    gsmTag: '280 GSM',
    headers: ['SIZE', 'CHEST', 'LENGTH', 'SHOULDER', 'SLEEVE'],
    rows: [
      { size: 'M', in: ['44"', '28"', '21"', '9.5"'], cm: ['112 cm', '71 cm', '53.5 cm', '24 cm'] },
      { size: 'L', in: ['46"', '29"', '22"', '10"'], cm: ['117 cm', '73.5 cm', '56 cm', '25.5 cm'] },
      { size: 'XL', in: ['48"', '30"', '23"', '10.5"'], cm: ['122 cm', '76 cm', '58.5 cm', '26.5 cm'] },
    ],
    note: 'All measurements are in inches. Measurements may vary by ±0.5 inch.',
  },
  'long-sleeves': {
    key: 'long-sleeves',
    tabLabel: 'LONG-SLEEVES',
    pageTitle: 'Boxy Long Full Sleeve T-Shirt',
    sublabel: '260 GSM Heavyweight Cotton',
    gsmTag: '260 GSM',
    headers: ['SIZE', 'CHEST', 'LENGTH', 'SLEEVE LENGTH'],
    rows: [
      { size: 'M', in: ['42"', '25"', '24"'], cm: ['106.5 cm', '63.5 cm', '61 cm'] },
      { size: 'L', in: ['44"', '26"', '25"'], cm: ['112 cm', '66 cm', '63.5 cm'] },
      { size: 'XL', in: ['46"', '27"', '26"'], cm: ['117 cm', '68.5 cm', '66 cm'] },
    ],
    note: 'All measurements are in inches. Measurements may vary by ±0.5 inch.',
  },
  sweatpants: {
    key: 'sweatpants',
    tabLabel: 'SWEATPANTS',
    pageTitle: 'Baggy Sweatpants',
    sublabel: '380–400 GSM Wide-Leg Fleece',
    gsmTag: '380–400 GSM',
    headers: ['SIZE', 'WAIST', 'LENGTH', 'LEG OPENING'],
    rows: [
      { size: 'M', in: ['28–32"', '41"', '22"'], cm: ['71–81.5 cm', '104 cm', '56 cm'] },
      { size: 'L', in: ['32–34"', '42"', '23"'], cm: ['81.5–86.5 cm', '106.5 cm', '58.5 cm'] },
      { size: 'XL', in: ['34–38"', '43"', '24"'], cm: ['86.5–96.5 cm', '109 cm', '61 cm'] },
    ],
    note: 'All measurements are in inches. Measurements may vary by ±0.5 inch. Updated with a longer length and wider leg opening.',
  },
};

export const SIZE_CHART_LIST: SizeChartSpec[] = [
  SIZE_CHARTS['long-sleeves'],
  SIZE_CHARTS.sweatpants,
  SIZE_CHARTS.tees,
];
