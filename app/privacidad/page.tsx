import { LegalPage, LegalPlaceholder } from "@/components/layout/LegalPage";

export const metadata = { title: "Privacidad | IBEX AI" };

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        En IBEX AI protegemos los datos personales de los usuarios. La cartera
        y la información privada de cada usuario nunca son visibles para otros
        usuarios.
      </p>
      <p>
        No se exponen claves API, secretos ni credenciales en el frontend. Los
        datos se tratan conforme a la normativa de protección de datos
        aplicable.
      </p>
      <LegalPlaceholder />
    </LegalPage>
  );
}
