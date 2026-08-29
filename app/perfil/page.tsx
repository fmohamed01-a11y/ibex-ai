import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { PremiumBadge } from "@/components/finance";

export const metadata = { title: "Perfil | IBEX AI" };

export default function PerfilPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-semibold text-navy-950">Perfil</h1>

      <Card className="mb-6">
        <div className="mb-4 flex items-center justify-between">
          <CardTitle>Datos de la cuenta</CardTitle>
          <PremiumBadge />
        </div>
        <form className="space-y-4">
          <Input label="Nombre" defaultValue="" placeholder="Tu nombre" />
          <Input type="email" label="Correo electrónico" placeholder="tu@email.com" />
          <Button type="submit" size="sm">Guardar cambios</Button>
        </form>
      </Card>

      <Card className="mb-6">
        <CardTitle className="mb-4">Seguridad</CardTitle>
        <form className="space-y-4">
          <Input type="password" label="Contraseña actual" placeholder="••••••••" />
          <Input type="password" label="Nueva contraseña" placeholder="••••••••" />
          <Button variant="secondary" type="submit" size="sm">Actualizar contraseña</Button>
        </form>
      </Card>

      <Card>
        <CardTitle className="mb-2">Suscripción</CardTitle>
        <p className="mb-4 text-sm text-gray-600">
          Actualmente tienes el plan gratuito. Mejora a PRO para desbloquear más
          alertas y análisis de IA ampliados.
        </p>
        <Button size="sm">Ver planes PRO</Button>
      </Card>
    </main>
  );
}
