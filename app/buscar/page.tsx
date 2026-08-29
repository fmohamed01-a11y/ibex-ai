"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/StateViews";
import Link from "next/link";
import { demoStocks, demoNews, demoIndices } from "@/lib/demo-data";

export default function BuscarPage() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const companies = useMemo(
    () => (q ? demoStocks.filter((s) => s.name.toLowerCase().includes(q) || s.ticker.toLowerCase().includes(q)) : []),
    [q]
  );
  const indices = useMemo(
    () => (q ? demoIndices.filter((i) => i.name.toLowerCase().includes(q) || i.ticker.toLowerCase().includes(q)) : []),
    [q]
  );
  const news = useMemo(
    () => (q ? demoNews.filter((n) => n.title.toLowerCase().includes(q)) : []),
    [q]
  );

  const hasResults = companies.length + indices.length + news.length > 0;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="mb-4 text-2xl font-semibold text-navy-950">Buscar</h1>
      <Input
        autoFocus
        placeholder="Busca una empresa, índice, noticia o dividendo..."
        aria-label="Buscador global"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {!q && (
        <p className="mt-4 text-sm text-gray-600">
          Empieza a escribir para buscar en toda la plataforma.
        </p>
      )}

      {q && !hasResults && (
        <div className="mt-8">
          <EmptyState
            title="Sin resultados"
            description={`No hemos encontrado nada para "${query}".`}
          />
        </div>
      )}

      {indices.length > 0 && (
        <div className="mt-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Índices</p>
          <div className="space-y-1">
            {indices.map((i) => (
              <div key={i.ticker} className="flex items-center justify-between rounded px-2 py-2 hover:bg-gray-50">
                <span className="text-sm text-gray-900">{i.name}</span>
                <Badge tone="neutral">{i.ticker}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {companies.length > 0 && (
        <div className="mt-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Empresas</p>
          <div className="space-y-1">
            {companies.map((c) => (
              <Link
                key={c.ticker}
                href={`/empresas/${c.ticker.toLowerCase()}`}
                className="flex items-center justify-between rounded px-2 py-2 hover:bg-gray-50"
              >
                <span className="text-sm text-gray-900">{c.name}</span>
                <Badge tone="neutral">{c.ticker}</Badge>
              </Link>
            ))}
          </div>
        </div>
      )}

      {news.length > 0 && (
        <div className="mt-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Noticias</p>
          <div className="space-y-1">
            {news.map((n) => (
              <Link key={n.slug} href={`/noticias/${n.slug}`} className="block rounded px-2 py-2 hover:bg-gray-50">
                <span className="text-sm text-gray-900">{n.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
