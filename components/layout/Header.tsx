"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PremiumBadge } from "@/components/finance/PremiumBadge";
import { TickerStrip } from "@/components/finance/TickerStrip";
import { demoIndices } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/mercados", label: "Mercados" },
  { href: "/ibex-35", label: "IBEX 35" },
  { href: "/empresas", label: "Empresas" },
  { href: "/noticias", label: "Noticias" },
  { href: "/dividendos", label: "Dividendos" },
  { href: "/calendario", label: "Calendario" },
  { href: "/ibex-ai", label: "IBEX AI" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <TickerStrip instruments={demoIndices} />
      <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-navy-950 text-xs font-bold text-white">
              IA
            </span>
            <div>
              <p className="text-sm font-semibold leading-none text-navy-950">IBEX AI</p>
              <p className="text-[11px] leading-none text-gray-600">Tu radar financiero</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm font-medium text-gray-600 transition-colors hover:text-navy-950",
                  pathname === l.href && "text-navy-950"
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <Link href="/buscar" aria-label="Buscar" className="text-gray-600 hover:text-navy-950">
              ⌕
            </Link>
            <Link href="/pro">
              <PremiumBadge />
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="sm">Iniciar sesión</Button>
            </Link>
            <Link href="/registro">
              <Button size="sm">Crear cuenta</Button>
            </Link>
          </div>

          <button
            className="text-xl text-navy-950 lg:hidden"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-gray-100 px-4 py-3 lg:hidden">
            {[...navLinks, { href: "/mi-cartera", label: "Mi cartera" }, { href: "/perfil", label: "Perfil" }].map(
              (l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded px-2 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100"
                >
                  {l.label}
                </Link>
              )
            )}
          </nav>
        )}
      </header>
    </>
  );
}
