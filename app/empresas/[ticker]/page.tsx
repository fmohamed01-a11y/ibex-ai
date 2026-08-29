import { notFound } from "next/navigation";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge, DemoTag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PriceChart, AIInsight, NewsCard } from "@/components/finance";
import { demoStocks, findCompany, demoPriceHistory, demoNews } from "@/lib/demo-data";
import { formatPercent } from "@/lib/utils";

export function generateStaticParams() {
  return demoStocks.map((s) => ({ ticker: s.ticker.toLowerCase() }));
}

export function generateMetadata({ params }: { params: { ticker: string } }) {
  const company = findCompany(params.ticker);
  return { title: company ? `${company.name} | IBEX AI` : "Empresa | IBEX AI" };
}

export default function EmpresaPage({ params }: { params: { ticker: string } }) {
  const company = findCompany(params.ticker);
  if (!company) notFound();

  const positive = company.changePercent >= 0;
  const related = demoNews.filter((n) => n.related.includes(company.ticker));

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <Badge tone="neutral">{company.market}</Badge>
            <Badge tone="blue">{company.sector}</Badge>
          </div>
          <h1 className="text-2xl font-semibold text-navy-950">{company.name}</h1>
          <p className="font-data text-sm text-gray-600">{company.ticker}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Añadir a seguimiento</Button>
          <Button variant="secondary" size="sm">Añadir a cartera</Button>
          <Button size="sm">Analizar con IBEX AI</Button>
        </div>
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <p className="font-data text-3xl font-semibold text-gray-900">
                {company.value.toLocaleString("es-ES", { maximumFractionDigits: 2 })} €
              </p>
              <p className={`font-data text-sm font-medium ${positive ? "text-positive-600" : "text-negative-600"}`}>
                {positive ? "▲" : "▼"} {formatPercent(company.changePercent)} ({company.change > 0 ? "+" : ""}
                {company.change.toFixed(2)})
              </p>
            </div>
            <DemoTag />
          </CardHeader>
          <PriceChart data={demoPriceHistory} positive={positive} />
        </Card>

        <Card>
          <CardTitle className="mb-4">Datos clave</CardTitle>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-600">Capitalización</dt>
              <dd className="font-data text-gray-900">{company.marketCap}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">PER</dt>
              <dd className="font-data text-gray-900">{company.per}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Volumen</dt>
              <dd className="font-data text-gray-900">{company.volume}</dd>
            </div>
          </dl>
        </Card>
      </div>

      <div className="mb-8">
        <AIInsight
          prompt={`Analiza ${company.name}`}
          content={`${company.name} cotiza en ${company.market} dentro del sector ${company.sector}. En la última sesión ${positive ? "sube" : "baja"} un ${Math.abs(company.changePercent).toFixed(2)}%. Esta información es orientativa y no sustituye un análisis financiero profesional.`}
        />
      </div>

      {related.length > 0 && (
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Noticias relacionadas
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {related.map((n) => (
              <NewsCard key={n.slug} {...n} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
