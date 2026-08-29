import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { demoCalendar } from "@/lib/demo-data";

export const metadata = { title: "Calendario | IBEX AI" };

const typeTone = {
  Resultados: "blue",
  Dividendo: "positive",
  Macro: "neutral",
  Evento: "neutral",
} as const;

export default function CalendarioPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">Calendario financiero</h1>
      <p className="mb-6 max-w-2xl text-sm text-gray-600">
        Resultados empresariales, dividendos y datos macroeconómicos relevantes.
      </p>

      <div className="mb-6">
        <Tabs tabs={[{ id: "lista", label: "Lista" }, { id: "calendario", label: "Calendario" }]} />
      </div>

      <div className="divide-y divide-gray-100 rounded-lg border border-gray-100">
        {demoCalendar.map((e, idx) => (
          <div key={idx} className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="font-data w-24 shrink-0 text-xs text-gray-600">{e.date}</span>
              <span className="text-sm text-gray-900">{e.title}</span>
            </div>
            <Badge tone={typeTone[e.type]}>{e.type}</Badge>
          </div>
        ))}
      </div>
    </main>
  );
}
