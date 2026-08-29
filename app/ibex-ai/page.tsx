import { Card } from "@/components/ui/Card";
import { AIInsight } from "@/components/finance";

export const metadata = { title: "IBEX AI | IBEX AI" };

const useCases = [
  { context: "En noticias", prompt: "Explícame esta noticia" },
  { context: "En empresas", prompt: "Analiza esta empresa" },
  { context: "En mercados", prompt: "¿Qué está pasando hoy?" },
  { context: "En cartera", prompt: "Explícame el movimiento de mi cartera" },
];

export default function IbexAiPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">IBEX AI Insight</h1>
      <p className="mb-8 max-w-2xl text-sm text-gray-600">
        La inteligencia artificial de IBEX AI te ayuda a entender lo que ves:
        explica, resume, contextualiza y compara. Nunca garantiza resultados ni
        se presenta como un asesor financiero personalizado.
      </p>

      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {useCases.map((u) => (
          <Card key={u.context}>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-600">
              {u.context}
            </p>
            <p className="text-sm text-gray-900">“{u.prompt}”</p>
          </Card>
        ))}
      </div>

      <AIInsight
        prompt="¿Qué está pasando hoy?"
        content="El IBEX 35 se mantiene estable con ligeras subidas, impulsado por el sector bancario. Los inversores están a la espera de nuevos datos macroeconómicos que podrían influir en el corto plazo."
      />
    </main>
  );
}
