"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface AlertCardProps {
  title: string;
  description: string;
  type: "Precio" | "Porcentaje" | "Noticias" | "Dividendos";
  active?: boolean;
}

export function AlertCard({ title, description, type, active = true }: AlertCardProps) {
  const [enabled, setEnabled] = useState(active);

  return (
    <Card className="flex items-start justify-between gap-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <Badge tone="blue">{type}</Badge>
        </div>
        <p className="text-sm font-semibold text-gray-900">{title}</p>
        <p className="text-xs text-gray-600">{description}</p>
      </div>

      <button
        role="switch"
        aria-checked={enabled}
        aria-label={enabled ? "Desactivar alerta" : "Activar alerta"}
        onClick={() => setEnabled((v) => !v)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          enabled ? "bg-blue-600" : "bg-gray-300"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            enabled ? "translate-x-[22px]" : "translate-x-0.5"
          )}
        />
      </button>
    </Card>
  );
}
