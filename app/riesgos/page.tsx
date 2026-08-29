import { LegalPage } from "@/components/layout/LegalPage";
import { RiskDisclaimer } from "@/components/ui/Alert";

export const metadata = { title: "Riesgos | IBEX AI" };

export default function RiesgosPage() {
  return (
    <LegalPage title="Aviso de riesgo">
      <RiskDisclaimer />
      <p>
        Toda la información mostrada en IBEX AI —mercados, empresas, noticias,
        dividendos y contenido generado por IBEX AI Insight— tiene fines
        exclusivamente informativos y educativos.
      </p>
    </LegalPage>
  );
}
