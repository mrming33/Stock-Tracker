
export interface PricePoint {
  date: string;
  price: number;
}

export interface QuarterlyData {
  quarter: string;
  revenue: number;
  profit: number;
  peRatio: number;
}

export interface StockData {
  companyName: string;
  symbol: string;
  currentPrice: number;
  currency: string;
  priceHistory: PricePoint[];
  financials: QuarterlyData[];
  sources: { title: string; uri: string }[];
}

export interface AppState {
  loading: boolean;
  error: string | null;
  data: StockData | null;
}
