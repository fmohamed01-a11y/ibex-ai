import Link from "next/link";

const columns = [
  {
    title: "Producto",
    links: [
      { href: "/mercados", label: "Mercados" },
      { href: "/ibex-35", label: "IBEX 35" },
      { href: "/empresas", label: "Empresas" },
      { href: "/noticias", label: "Noticias" },
      { href: "/mi-cartera", label: "Mi cartera" },
      { href: "/seguimiento", label: "Seguimiento" },
      { href: "/dividendos", label: "Dividendos" },
      { href: "/calendario", label: "Calendario" },
      { href: "/pro", label: "IBEX AI PRO" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { href: "/sobre-nosotros", label: "Sobre nosotros" },
      { href: "/contacto", label: "Contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal", label: "Aviso legal" },
      { href: "/privacidad", label: "Privacidad" },
      { href: "/cookies", label: "Cookies" },
      { href: "/terminos", label: "Términos" },
      { href: "/riesgos", label: "Riesgos" },
      { href: "/afiliados", label: "Afiliados" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-navy-950 text-[10px] font-bold text-white">
                IA
              </span>
              <p className="text-sm font-semibold text-navy-950">IBEX AI</p>
            </div>
            <p className="text-xs text-gray-600">Tu radar financiero.</p>
            <p className="mt-3 text-xs text-gray-600">644 157 861</p>
            <p className="text-xs text-gray-600">sabfat007lexsu@gmail.com</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-900">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-xs text-gray-600 hover:text-navy-950">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-gray-100 pt-6">
          <p className="max-w-3xl text-[11px] leading-relaxed text-gray-600">
            IBEX AI es una plataforma de información y educación financiera. No es un
            banco, bróker ni asesor financiero, y no ofrece asesoramiento de inversión.
            La información tiene fines informativos y educativos; los mercados
            implican riesgo y las rentabilidades pasadas no garantizan resultados
            futuros.
          </p>
          <p className="mt-3 text-[11px] text-gray-600">
            © {new Date().getFullYear()} IBEX AI. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
