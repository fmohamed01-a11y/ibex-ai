import { Card, CardTitle } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { DemoTag, Badge } from "@/components/ui/Badge";

export const metadata = { title: "Admin | IBEX AI" };

const stats = [
  { label: "Usuarios", value: "—" },
  { label: "Usuarios PRO", value: "—" },
  { label: "Ingresos (mes)", value: "—" },
];

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Alert tone="warning" title="Ruta protegida" className="mb-8">
        Este panel debe estar restringido exclusivamente a usuarios con rol de
        administrador. La protección de ruta y autorización real se implementará
        junto con el sistema de autenticación.
      </Alert>

      <h1 className="mb-6 text-2xl font-semibold text-navy-950">Administración</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-600">{s.label}</p>
            <p className="font-data mt-1 text-2xl font-semibold text-gray-900">{s.value}</p>
            <p className="mt-1 text-[11px] text-gray-600">Sin datos reales todavía</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <CardTitle>Ingresos</CardTitle>
            <DemoTag />
          </div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Suscripciones — sin datos</li>
            <li>Publicidad — sin datos</li>
            <li>Afiliación — sin datos</li>
          </ul>
        </Card>

        <Card>
          <CardTitle className="mb-3">Contenido</CardTitle>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Noticias publicadas — sin conectar fuente</li>
            <li>Empresas en base de datos — 6 (demo)</li>
            <li>Fuentes editoriales — sin conectar</li>
          </ul>
        </Card>

        <Card>
          <CardTitle className="mb-3">Sistema</CardTitle>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center justify-between">
              <span>Proveedor de datos financieros</span>
              <Badge tone="neutral">No conectado</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Pasarela de pagos</span>
              <Badge tone="neutral">No conectado</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Notificaciones (email/push)</span>
              <Badge tone="neutral">No conectado</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-3">Errores y logs</CardTitle>
          <p className="text-sm text-gray-600">Sin errores registrados.</p>
        </Card>
      </div>
    </main>
  );
}
