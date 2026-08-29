import { LegalPage, LegalPlaceholder } from "@/components/layout/LegalPage";

export const metadata = { title: "Aviso legal | IBEX AI" };

export default function LegalPageRoute() {
  return (
    <LegalPage title="Aviso legal">
      <p>
        IBEX AI (IBEXAI.COM) es una plataforma de información y educación
        financiera. No es un banco, bróker, asesor financiero ni entidad de
        inversión, salvo que en el futuro obtenga las autorizaciones
        correspondientes.
      </p>
      <p>Titular: Fatiha Mohamed Ahmed. Contacto: sabfat007lexsu@gmail.com.</p>
      <LegalPlaceholder />
    </LegalPage>
  );
}
