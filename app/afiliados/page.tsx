import { LegalPage, LegalPlaceholder } from "@/components/layout/LegalPage";

export const metadata = { title: "Afiliados | IBEX AI" };

export default function AfiliadosPage() {
  return (
    <LegalPage title="Afiliados">
      <p>
        IBEX AI prepara espacios para futuras colaboraciones y programas de
        afiliación financiera. Cualquier relación comercial se identificará
        siempre de forma clara y visible para el usuario.
      </p>
      <p>Actualmente no existen acuerdos de afiliación activos.</p>
      <LegalPlaceholder />
    </LegalPage>
  );
}
