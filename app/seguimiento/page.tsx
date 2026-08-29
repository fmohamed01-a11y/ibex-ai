import { Button } from "@/components/ui/Button";
import { MarketCard } from "@/components/finance";
import { EmptyState } from "@/components/ui/StateViews";
import { demoWatchlist } from "@/lib/demo-data";

export const metadata = { title: "Seguimiento | IBEX AI" };

export default function SeguimientoPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-semibold text-navy-950">Seguimiento</h1>
          <p className="text-sm text-gray-600">Empresas e índices que sigues de cerca.</p>
        </div>
        <Button size="sm">Añadir</Button>
      </div>

      {demoWatchlist.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {demoWatchlist.map((i) => (
            <MarketCard key={i.ticker} instrument={i} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Todavía no sigues ninguna empresa"
          description="Añade empresas o índices para verlos aquí, con precio, noticias y dividendos."
          action={{ label: "Explorar empresas", onClick: () => {} }}
        />
      )}
    </main>
  );
}
