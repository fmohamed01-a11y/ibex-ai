import { MarketCard } from "@/components/finance";
import { Badge } from "@/components/ui/Badge";
import { demoIndices } from "@/lib/demo-data";

export const metadata = { title: "Mercados | IBEX AI" };

export default function MercadosPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Badge tone="blue" className="mb-3">Dashboard</Badge>
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">Mercados</h1>
      <p className="mb-8 max-w-2xl text-sm text-gray-600">
        Panorama de los principales índices y divisas. Los datos se mostrarán en
        tiempo real en cuanto se conecte un proveedor financiero.
      </p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {demoIndices.map((i) => (
          <MarketCard key={i.ticker} instrument={i} />
        ))}
      </div>
    </main>
  );
}
