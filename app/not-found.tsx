import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="font-data text-sm text-gray-600">Error 404</p>
      <h1 className="mt-2 text-2xl font-semibold text-navy-950">
        No hemos encontrado esta página
      </h1>
      <p className="mt-2 text-sm text-gray-600">
        Puede que el enlace esté roto o que la página se haya movido.
      </p>
      <Link href="/" className="mt-6">
        <Button>Volver al inicio</Button>
      </Link>
    </main>
  );
}
