import { Button } from "@/components/ui/Button";
import { AlertCard } from "@/components/finance";
import { Alert } from "@/components/ui/Alert";

export const metadata = { title: "Alertas | IBEX AI" };

export default function AlertasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-semibold text-navy-950">Alertas</h1>
          <p className="text-sm text-gray-600">
            Avisos de precio, variación porcentual, noticias y dividendos.
          </p>
        </div>
        <Button size="sm">Nueva alerta</Button>
      </div>

      <Alert tone="info" title="Las alertas todavía no envían notificaciones reales" className="mb-6">
        En esta versión puedes configurarlas y previsualizarlas. El envío por email y
        push se activará cuando se conecte el backend de notificaciones.
      </Alert>

      <div className="grid gap-4 md:grid-cols-2">
        <AlertCard title="Telefónica por encima de 4,50 €" description="Alerta de precio · TEF" type="Precio" />
        <AlertCard title="Iberdrola sube o baja más de 3%" description="Alerta porcentual · IBE" type="Porcentaje" />
        <AlertCard title="Noticias sobre Inditex" description="Alerta de noticias · ITX" type="Noticias" active={false} />
        <AlertCard title="Próximo dividendo de Repsol" description="Alerta de dividendos · REP" type="Dividendos" />
      </div>
    </main>
  );
}
