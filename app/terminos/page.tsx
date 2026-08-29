import { LegalPage, LegalPlaceholder } from "@/components/layout/LegalPage";

export const metadata = { title: "Términos | IBEX AI" };

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y condiciones">
      <p>
        El acceso y uso de IBEX AI implica la aceptación de estos términos. El
        servicio se presta "tal cual", con fines informativos y educativos, sin
        garantía de disponibilidad continua mientras la plataforma evoluciona.
      </p>
      <p>
        La suscripción IBEX AI PRO (9,99 €/mes, precio inicial orientativo) se
        activará una vez conectada una pasarela de pago; hasta entonces no se
        realizan cobros reales.
      </p>
      <LegalPlaceholder />
    </LegalPage>
  );
}
