import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Contacto | IBEX AI" };

export default function ContactoPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="mb-2 text-3xl font-semibold text-navy-950">Hablemos</h1>
      <p className="mb-8 text-sm text-gray-600">
        ¿Tienes alguna pregunta, sugerencia o quieres ponerte en contacto con
        IBEX AI?
      </p>

      <div className="grid gap-8 sm:grid-cols-[1fr_260px]">
        <Card>
          <form className="space-y-4">
            <Input label="Nombre" placeholder="Tu nombre" required />
            <Input type="email" label="Email" placeholder="tu@email.com" required />
            <Input label="Asunto" placeholder="¿En qué podemos ayudarte?" required />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="mensaje" className="text-sm font-medium text-gray-900">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                rows={5}
                required
                className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                placeholder="Escribe tu mensaje..."
              />
            </div>
            <Button type="submit">Enviar mensaje</Button>
          </form>
        </Card>

        <div className="space-y-1 text-sm">
          <p className="font-semibold text-gray-900">Fatiha Mohamed Ahmed</p>
          <p className="text-gray-600">644 157 861</p>
          <p className="text-gray-600">sabfat007lexsu@gmail.com</p>
        </div>
      </div>
    </main>
  );
}
