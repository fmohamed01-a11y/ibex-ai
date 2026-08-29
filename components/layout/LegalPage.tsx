import { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="mb-6 text-2xl font-semibold text-navy-950">{title}</h1>
      <div className="space-y-4 text-sm leading-relaxed text-gray-900">{children}</div>
    </main>
  );
}

export function LegalPlaceholder() {
  return (
    <p className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-xs text-gray-600">
      Este texto es un contenido de referencia y debe ser revisado y redactado
      por un profesional legal antes del lanzamiento comercial de IBEX AI.
    </p>
  );
}
