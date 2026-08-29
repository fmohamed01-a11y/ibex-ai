import { NewsCard } from "@/components/finance";
import { Badge } from "@/components/ui/Badge";
import { demoNews } from "@/lib/demo-data";

export const metadata = { title: "Noticias | IBEX AI" };

const categories = ["Mercados", "IBEX 35", "Empresas", "Economía", "Internacional", "Dividendos", "Tecnología"];

export default function NoticiasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">Noticias</h1>
      <p className="mb-6 max-w-2xl text-sm text-gray-600">
        Actualidad de mercados y empresas, sin invención: cada noticia incluye su
        fuente original.
      </p>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Badge key={c} tone="neutral" className="cursor-pointer hover:bg-blue-100 hover:text-blue-600">
            {c}
          </Badge>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {demoNews.map((n) => (
          <NewsCard key={n.slug} {...n} />
        ))}
      </div>
    </main>
  );
}
