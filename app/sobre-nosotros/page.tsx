export const metadata = { title: "Sobre nosotros | IBEX AI" };

export default function SobreNosotrosPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="mb-6 text-3xl font-semibold text-navy-950">
        Hacemos que la Bolsa sea más fácil de entender.
      </h1>
      <p className="mb-4 text-sm leading-relaxed text-gray-900">
        IBEX AI es una plataforma de información y educación financiera creada
        para reunir en un único lugar información sobre mercados, empresas,
        noticias, dividendos y herramientas de inteligencia artificial.
      </p>
      <p className="mb-8 text-sm leading-relaxed text-gray-600">
        IBEX AI no es un banco, bróker, asesor financiero ni entidad de
        inversión, salvo que en el futuro obtenga las autorizaciones
        correspondientes.
      </p>

      <div className="rounded-lg border border-gray-100 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Fundadora</p>
        <p className="mt-1 text-sm font-medium text-gray-900">Fatiha Mohamed Ahmed</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
          Fecha de creación
        </p>
        <p className="mt-1 text-sm text-gray-900">28 de agosto de 2026</p>
      </div>
    </main>
  );
}
