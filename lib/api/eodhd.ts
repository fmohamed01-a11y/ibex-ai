import "server-only";

const API_URL = "https://eodhd.com/api";

function getApiToken() {
  const token = process.env.EODHD_API_TOKEN;

  if (!token) {
    throw new Error("Falta EODHD_API_TOKEN en .env.local");
  }

  return token;
}

async function eodhdFetch<T>(
  path: string,
  params: Record<string, string> = {}
): Promise<T> {
  const searchParams = new URLSearchParams({
    ...params,
    api_token: getApiToken(),
    fmt: "json",
  });

  const response = await fetch(
    `${API_URL}${path}?${searchParams.toString()}`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error(
      `EODHD API error ${response.status}: ${response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}

export interface RealTimeQuote {
  code: string;
  timestamp: number;
  gmtoffset: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  previousClose: number;
  change: number;
  change_p: number;
}

export async function getRealTimeQuote(
  symbol: string
): Promise<RealTimeQuote> {
  return eodhdFetch<RealTimeQuote>(`/real-time/${symbol}`);
}
