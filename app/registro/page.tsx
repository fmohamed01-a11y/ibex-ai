"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/client";

export default function RegistroPage() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegistro(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre,
        },
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess(
      "Cuenta creada correctamente. Revisa tu correo para confirmar tu cuenta."
    );

    setNombre("");
    setEmail("");
    setPassword("");
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10 sm:px-6">
      <Card className="w-full">
        <h1 className="mb-1 text-xl font-semibold text-navy-950">
          Crea tu cuenta
        </h1>

        <p className="mb-6 text-sm text-gray-600">
          Empieza a seguir mercados y crear tu cartera en IBEX AI.
        </p>

        <form className="space-y-4" onSubmit={handleRegistro}>
          <Input
            label="Nombre"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <Input
            type="email"
            label="Correo electrónico"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            label="Contraseña"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
          />

          <label className="flex items-start gap-2 text-xs text-gray-600">
            <input
              type="checkbox"
              required
              className="mt-0.5 rounded border-gray-300"
            />

            <span>
              Acepto los{" "}
              <Link
                href="/terminos"
                className="font-medium text-blue-600 hover:underline"
              >
                Términos
              </Link>{" "}
              y la{" "}
              <Link
                href="/privacidad"
                className="font-medium text-blue-600 hover:underline"
              >
                Política de Privacidad
              </Link>
            </span>
          </label>

          {error && (
            <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-600">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/login"
            className="font-medium text-blue-600 hover:underline"
          >
            Inicia sesión
          </Link>
        </p>
      </Card>
    </main>
  );
}