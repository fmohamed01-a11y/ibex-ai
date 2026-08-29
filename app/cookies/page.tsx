import { LegalPage, LegalPlaceholder } from "@/components/layout/LegalPage";

export const metadata = { title: "Cookies | IBEX AI" };

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <p>
        IBEX AI utiliza cookies técnicas necesarias para el funcionamiento de
        la plataforma y, en su caso, cookies analíticas o publicitarias, que
        se identificarán claramente cuando se activen.
      </p>
      <LegalPlaceholder />
    </LegalPage>
  );
}
