import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { DemoTag } from "@/components/ui/Badge";
import { Table, Thead, Th, Tr } from "@/components/ui/Table";
import { StockRow, PriceChart } from "@/components/finance";
import { demoPriceHistory, demoStocks } from "@/lib/demo-data";
import { formatPercent } from "@/lib/utils";

export const metadata = { title: "IBEX 35 | IBEX AI" };

export default function Ibex35Page() {
  const gainers = [...demoStocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 3);
  const losers = [...demoStocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-600">IBEX 35</p>
          <p className="font-data text-4xl font-semibold text-gray-900">11.842,30</p>
          <p className="font-data mt-1 text-sm font-medium text-positive-600">
            ▲ {formatPercent(0.53)} · +62,40
          </p>
        </div>
        <DemoTag />
      </div>

      <Card className="mb-10">
        <CardHeader>
          <CardTitle>Histórico</CardTitle>
          <div className="flex gap-4 text-xs text-gray-600">
            <span>Máx. semana: <span className="font-data text-gray-900">11.842,30</span></span>
            <span>Mín. semana: <span className="font-data text-gray-900">11.705,00</span></span>
          </div>
        </CardHeader>
        <PriceChart data={demoPriceHistory} positive />
      </Card>

      <div className="mb-10 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Mayores subidas
          </h2>
          <div className="space-y-2">
            {gainers.map((s) => (
              <div key={s.ticker} className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-2.5">
                <span className="text-sm font-medium text-gray-900">{s.name}</span>
                <span className="font-data text-sm font-medium text-positive-600">
                  ▲ {formatPercent(s.changePercent)}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Mayores bajadas
          </h2>
          <div className="space-y-2">
            {losers.map((s) => (
              <div key={s.ticker} className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-2.5">
                <span className="text-sm font-medium text-gray-900">{s.name}</span>
                <span className="font-data text-sm font-medium text-negative-600">
                  ▼ {formatPercent(s.changePercent)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
          Componentes del IBEX 35
        </h2>
        <Table>
          <Thead>
            <Tr>
              <Th>Empresa</Th>
              <Th>Ticker</Th>
              <Th>Precio</Th>
              <Th>Cambio</Th>
              <Th>%</Th>
            </Tr>
          </Thead>
          <tbody>
            {demoStocks.map((s) => (
              <StockRow key={s.ticker} instrument={s} />
            ))}
          </tbody>
        </Table>
      </div>
    </main>
  );
}
