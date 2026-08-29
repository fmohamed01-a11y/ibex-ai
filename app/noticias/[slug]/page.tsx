import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { AIInsight } from "@/components/finance";
import { demoNews, findNews } from "@/lib/demo-data";

export function generateStaticParams() {
  return demoNews.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const news = findNews(params.slug);
  return { title: news ? `${news.title} | IBEX AI` : "Noticia | IBEX AI" };
}

export default function ArticuloPage({ params }: { params: { slug: string } }) {
  const news = findNews(params.slug);
  if (!news) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-4 flex items-center gap-2">
        <Badge tone="blue">{news.category}</Badge>
        <span className="text-xs text-gray-600">{news.date}</span>
      </div>
      <h1 className="mb-3 text-2xl font-semibold leading-snug text-navy-950">{news.title}</h1>
      <p className="mb-6 text-base text-gray-600">{news.summary}</p>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-600/70">
        Fuente: {news.source}
      </p>

      <div className="my-8 h-px bg-gray-100" />

      <p className="whitespace-pre-line text-sm leading-relaxed text-gray-900">{news.content}</p>

      {news.related.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {news.related.map((t) => (
            <Link key={t} href={`/empresas/${t.toLowerCase()}`}>
              <Badge tone="neutral" className="hover:bg-blue-100 hover:text-blue-600">
                {t}
              </Badge>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-10">
        <AIInsight prompt="¿Qué significa esto?" content={`Explicado en lenguaje sencillo: ${news.summary}`} />
      </div>
    </main>
  );
}
