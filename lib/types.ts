import type { DataState } from "./tokens";

export interface Instrument {
  name: string;
  ticker: string;
  value: number;
  change: number; // absoluto
  changePercent: number;
  state?: DataState;
}

export interface PricePoint {
  t: string; // fecha/hora corta
  v: number; // valor
}
