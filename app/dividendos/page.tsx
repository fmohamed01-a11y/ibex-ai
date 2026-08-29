import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { DividendCard } from "@/components/finance";
import { demoDividends } from "@/lib/demo-data";

export const metadata = { title: "Dividendos | IBEX AI" };

export default function DividendosPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">Dividendos</h1>
      <p className="mb-6 max-w-2xl text-sm text-gray-600">
        Próximos pagos, fechas ex-dividendo y rentabilidad de las principales
        empresas del IBEX 35.
      </p>

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px]">
        <Input placeholder="Buscar empresa..." aria-label="Buscar dividendo" />
        <Select
          aria-label="Ordenar por"
          options={[
            { value: "fecha", label: "Fecha ex-dividendo" },
            { value: "rentabilidad", label: "Rentabilidad" },
            { value: "estado", label: "Estado" },
          ]}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {demoDividends.map((d) => (
          <DividendCard key={d.ticker} {...d} />
        ))}
      </div>
    </main>
  );
}
