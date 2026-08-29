import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { DemoTag } from "@/components/ui/Badge";
import { MarketCard, PriceChart, AIInsight, NewsCard } from "@/components/finance";
import { demoIndices, demoPriceHistory, demoNews } from "@/lib/demo-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl">
              Entiende la Bolsa. No te pierdas lo importante.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              IBEX AI reúne mercados, empresas, noticias, dividendos y herramientas
              de inteligencia artificial en una experiencia financiera sencilla y
              moderna.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ibex-35">
                <Button size="lg">Explorar IBEX 35</Button>
              </Link>
              <Link href="/mi-cartera">
                <Button variant="secondary" size="lg">Crear mi cartera</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vista previa de la plataforma */}
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              Mercados en directo
            </h2>
            <Link href="/mercados" className="text-xs font-medium text-blue-600 hover:underline">
              Ver todos los mercados →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {demoIndices.map((i) => (
              <MarketCard key={i.ticker} instrument={i} />
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>IBEX 35 — esta semana</CardTitle>
              <DemoTag />
            </CardHeader>
            <PriceChart data={demoPriceHistory} positive height={220} />
            <div className="mt-4">
              <Link href="/ibex-35">
                <Button variant="secondary" size="sm">Ver ficha del IBEX 35</Button>
              </Link>
            </div>
          </Card>

          <AIInsight
            prompt="¿Qué está pasando hoy?"
            content="El IBEX 35 avanza ligeramente apoyado en banca y energía, en línea con el resto de bolsas europeas. La atención del mercado sigue puesta en los próximos datos macroeconómicos de la eurozona."
          />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              Últimas noticias
            </h2>
            <Link href="/noticias" className="text-xs font-medium text-blue-600 hover:underline">
              Ver todas las noticias →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {demoNews.map((n) => (
              <NewsCard key={n.slug} {...n} />
            ))}
          </div>
        </div>

        <Card className="flex flex-col items-start justify-between gap-4 bg-navy-950 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold">IBEX AI PRO</p>
            <p className="mt-1 text-sm text-white/70">
              Más alertas, análisis de IA ampliados y datos históricos extendidos.
            </p>
          </div>
          <Link href="/pro">
            <Button variant="secondary" size="sm">Descubrir PRO</Button>
          </Link>
        </Card>
      </section>
    </main>
  );
}
