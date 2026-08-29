"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Inicio", icon: "⌂" },
  { href: "/mercados", label: "Mercados", icon: "▤" },
  { href: "/buscar", label: "Buscar", icon: "⌕" },
  { href: "/mi-cartera", label: "Cartera", icon: "◈" },
  { href: "/perfil", label: "Perfil", icon: "◍" },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-gray-100 bg-white/95 backdrop-blur sm:hidden">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium text-gray-600",
            pathname === item.href && "text-blue-600"
          )}
        >
          <span className="text-base leading-none">{item.icon}</span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
