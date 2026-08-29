import type { Instrument, PricePoint } from "./types";

// Todos los valores de este archivo son DEMO — no proceden de ninguna
// API financiera real. Sirven únicamente para construir la interfaz
// mientras no exista un FinancialDataProvider conectado.

export const demoIndices: Instrument[] = [
  { name: "IBEX 35", ticker: "IBEX", value: 11842.3, change: 62.4, changePercent: 0.53, state: "DEMO" },
  { name: "Euro Stoxx 50", ticker: "SX5E", value: 5102.8, change: -18.2, changePercent: -0.36, state: "DEMO" },
  { name: "S&P 500", ticker: "SPX", value: 6421.5, change: 34.1, changePercent: 0.53, state: "DEMO" },
  { name: "Nasdaq", ticker: "NDX", value: 22840.1, change: 112.6, changePercent: 0.49, state: "DEMO" },
  { name: "DAX", ticker: "DAX", value: 19230.7, change: -45.3, changePercent: -0.24, state: "DEMO" },
  { name: "EUR/USD", ticker: "EURUSD", value: 1.0842, change: -0.0021, changePercent: -0.19, state: "DEMO" },
];

export interface CompanyProfile {
  name: string;
  ticker: string;
  market: string;
  sector: string;
  value: number;
  change: number;
  changePercent: number;
  marketCap: string;
  per: number;
  volume: string;
}

export const demoStocks: CompanyProfile[] = [
  { name: "Telefónica", ticker: "TEF", market: "IBEX 35", sector: "Telecomunicaciones", value: 4.28, change: 0.06, changePercent: 1.42, marketCap: "24.100 M€", per: 11.4, volume: "18,2 M" },
  { name: "Iberdrola", ticker: "IBE", market: "IBEX 35", sector: "Energía", value: 12.94, change: -0.11, changePercent: -0.84, marketCap: "83.600 M€", per: 16.8, volume: "9,4 M" },
  { name: "Inditex", ticker: "ITX", market: "IBEX 35", sector: "Consumo", value: 47.62, change: 0.38, changePercent: 0.8, marketCap: "148.900 M€", per: 22.1, volume: "5,1 M" },
  { name: "Banco Santander", ticker: "SAN", market: "IBEX 35", sector: "Banca", value: 5.03, change: -0.04, changePercent: -0.79, marketCap: "79.200 M€", per: 7.9, volume: "31,7 M" },
  { name: "Repsol", ticker: "REP", market: "IBEX 35", sector: "Energía", value: 13.45, change: 0.14, changePercent: 1.05, marketCap: "16.800 M€", per: 8.2, volume: "6,3 M" },
  { name: "BBVA", ticker: "BBVA", market: "IBEX 35", sector: "Banca", value: 9.87, change: -0.05, changePercent: -0.5, marketCap: "62.400 M€", per: 8.6, volume: "22,9 M" },
];

export function findCompany(ticker: string) {
  return demoStocks.find((s) => s.ticker.toLowerCase() === ticker.toLowerCase());
}

export const demoPriceHistory: PricePoint[] = [
  { t: "L", v: 11720 },
  { t: "M", v: 11780 },
  { t: "X", v: 11705 },
  { t: "J", v: 11810 },
  { t: "V", v: 11842 },
];

export interface NewsItem {
  slug: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  date: string;
  category: string;
  related: string[];
}

export const demoNews: NewsItem[] = [
  {
    slug: "telefonica-resultados",
    title: "Telefónica supera las previsiones de beneficio del segundo trimestre",
    summary: "La compañía mejora su margen operativo gracias al crecimiento en fibra y ciberseguridad.",
    content:
      "Telefónica ha presentado resultados del segundo trimestre por encima de lo esperado por el consenso de analistas. La compañía destaca el crecimiento en fibra óptica en España y Brasil, así como la expansión de su división de ciberseguridad y cloud. El margen EBITDA mejora respecto al trimestre anterior, mientras la deuda neta se mantiene estable.",
    source: "IBEX AI Noticias",
    date: "28 ago 2026",
    category: "Empresas",
    related: ["TEF"],
  },
  {
    slug: "ibex-cierre-semana",
    title: "El IBEX 35 cierra la semana con ligeras subidas",
    summary: "El selectivo español avanza apoyado por el sector bancario y energético.",
    content:
      "El IBEX 35 ha cerrado la semana con una revalorización moderada, impulsado principalmente por los valores bancarios y energéticos. Los inversores siguen atentos a los próximos datos macroeconómicos de la eurozona y a las decisiones de política monetaria del Banco Central Europeo.",
    source: "IBEX AI Noticias",
    date: "28 ago 2026",
    category: "IBEX 35",
    related: ["SAN", "BBVA", "REP"],
  },
  {
    slug: "iberdrola-dividendo",
    title: "Iberdrola confirma la fecha de su próximo dividendo",
    summary: "La eléctrica mantiene su política de remuneración al accionista para este ejercicio.",
    content:
      "Iberdrola ha confirmado el calendario de su próximo pago de dividendo, en línea con su política de remuneración al accionista de los últimos ejercicios. La compañía reitera su compromiso con las inversiones en renovables y redes eléctricas para los próximos años.",
    source: "IBEX AI Noticias",
    date: "27 ago 2026",
    category: "Dividendos",
    related: ["IBE"],
  },
];

export function findNews(slug: string) {
  return demoNews.find((n) => n.slug === slug);
}

export interface DividendItem {
  company: string;
  ticker: string;
  amount: number;
  exDate: string;
  payDate: string;
  yieldPercent: number;
  status: "Próximo" | "Pagado" | "Anunciado";
}

export const demoDividends: DividendItem[] = [
  { company: "Iberdrola", ticker: "IBE", amount: 0.221, exDate: "03/09/2026", payDate: "10/09/2026", yieldPercent: 4.12, status: "Próximo" },
  { company: "Banco Santander", ticker: "SAN", amount: 0.11, exDate: "08/09/2026", payDate: "01/11/2026", yieldPercent: 3.85, status: "Anunciado" },
  { company: "Repsol", ticker: "REP", amount: 0.35, exDate: "12/08/2026", payDate: "20/08/2026", yieldPercent: 6.4, status: "Pagado" },
  { company: "Telefónica", ticker: "TEF", amount: 0.15, exDate: "15/09/2026", payDate: "22/09/2026", yieldPercent: 5.1, status: "Próximo" },
];

export interface CalendarEvent {
  date: string;
  title: string;
  type: "Resultados" | "Dividendo" | "Macro" | "Evento";
  company?: string;
}

export const demoCalendar: CalendarEvent[] = [
  { date: "01 sep 2026", title: "PMI manufacturero eurozona", type: "Macro" },
  { date: "03 sep 2026", title: "Fecha ex-dividendo Iberdrola", type: "Dividendo", company: "IBE" },
  { date: "05 sep 2026", title: "Resultados trimestrales Inditex", type: "Resultados", company: "ITX" },
  { date: "10 sep 2026", title: "Reunión de política monetaria BCE", type: "Macro" },
  { date: "15 sep 2026", title: "Fecha ex-dividendo Telefónica", type: "Dividendo", company: "TEF" },
];

export const demoWatchlist: Instrument[] = [
  { name: "Telefónica", ticker: "TEF", value: 4.28, change: 0.06, changePercent: 1.42, state: "DEMO" },
  { name: "Iberdrola", ticker: "IBE", value: 12.94, change: -0.11, changePercent: -0.84, state: "DEMO" },
];

export interface PortfolioPosition {
  company: string;
  ticker: string;
  quantity: number;
  buyPrice: number;
  currentPrice: number;
}

export const demoPortfolio: PortfolioPosition[] = [
  { company: "Telefónica", ticker: "TEF", quantity: 500, buyPrice: 3.95, currentPrice: 4.28 },
  { company: "Inditex", ticker: "ITX", quantity: 80, buyPrice: 42.1, currentPrice: 47.62 },
  { company: "Banco Santander", ticker: "SAN", quantity: 900, buyPrice: 4.7, currentPrice: 5.03 },
];
