import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "IBEX AI PRO | IBEX AI" };

const features = [
  "Más alertas de precio, porcentaje, noticias y dividendos",
  "Análisis de IA ampliados en empresas, noticias y cartera",
  "Herramientas avanzadas de análisis de cartera",
  "Datos históricos ampliados",
  "Seguimiento avanzado de empresas e índices",
  "Experiencia sin publicidad",
];

export default function ProPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <h1 className="text-3xl font-semibold text-navy-950">IBEX AI PRO</h1>
      <p className="mt-2 text-base text-gray-600">Más herramientas para entender mejor los mercados.</p>

      <Card className="mx-auto mt-10 max-w-md text-left">
        <div className="mb-4 flex items-baseline justify-between">
          <p className="text-sm font-semibold text-gray-900">Plan PRO</p>
          <p className="font-data text-2xl font-semibold text-navy-950">
            9,99 € <span className="text-sm font-normal text-gray-600">/mes</span>
          </p>
        </div>
        <ul className="mb-6 space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-900">
              <span className="mt-0.5 text-positive-600">✓</span>
              {f}
            </li>
          ))}
        </ul>
        <Button className="w-full">Suscribirme a PRO</Button>
        <p className="mt-3 text-center text-[11px] text-gray-600">
          Cancela cuando quieras. El cobro real se activará al conectar la
          pasarela de pagos.
        </p>
      </Card>
    </main>
  );
}
