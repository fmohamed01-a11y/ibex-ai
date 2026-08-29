import { Button } from "@/components/ui/Button";
import { Table, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { DemoTag } from "@/components/ui/Badge";
import { PortfolioSummary } from "@/components/finance";
import { demoPortfolio } from "@/lib/demo-data";
import { cn, formatEUR, formatPercent } from "@/lib/utils";

export const metadata = { title: "Mi cartera | IBEX AI" };

export default function MiCarteraPage() {
  const currentValue = demoPortfolio.reduce((sum, p) => sum + p.quantity * p.currentPrice, 0);
  const initialInvestment = demoPortfolio.reduce((sum, p) => sum + p.quantity * p.buyPrice, 0);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-semibold text-navy-950">Mi cartera</h1>
          <p className="text-sm text-gray-600">
            Visible solo para ti. Ningún otro usuario puede ver esta información.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DemoTag />
          <Button size="sm">Añadir posición</Button>
        </div>
      </div>

      <div className="mb-8">
        <PortfolioSummary currentValue={currentValue} initialInvestment={initialInvestment} />
      </div>

      <Table>
        <Thead>
          <Tr>
            <Th>Empresa</Th>
            <Th>Ticker</Th>
            <Th>Cantidad</Th>
            <Th>Precio de compra</Th>
            <Th>Precio actual</Th>
            <Th>Beneficio / Pérdida</Th>
          </Tr>
        </Thead>
        <tbody>
          {demoPortfolio.map((p) => {
            const pl = p.quantity * (p.currentPrice - p.buyPrice);
            const positive = pl >= 0;
            return (
              <Tr key={p.ticker}>
                <Td className="font-medium text-navy-950">{p.company}</Td>
                <Td className="font-data text-gray-600">{p.ticker}</Td>
                <Td className="font-data">{p.quantity}</Td>
                <Td className="font-data">{formatEUR(p.buyPrice)}</Td>
                <Td className="font-data">{formatEUR(p.currentPrice)}</Td>
                <Td className={cn("font-data font-medium", positive ? "text-positive-600" : "text-negative-600")}>
                  {positive ? "+" : ""}
                  {formatEUR(pl)} ({formatPercent(((p.currentPrice - p.buyPrice) / p.buyPrice) * 100)})
                </Td>
              </Tr>
            );
          })}
        </tbody>
      </Table>
    </main>
  );
}
