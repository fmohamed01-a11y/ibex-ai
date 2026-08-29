import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type Tone = "info" | "success" | "warning" | "danger";

const toneStyles: Record<Tone, string> = {
  info: "border-blue-100 bg-blue-100/50 text-navy-950",
  success: "border-positive-100 bg-positive-100 text-positive-600",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  danger: "border-negative-100 bg-negative-100 text-negative-600",
};

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
  title: string;
}

export function Alert({ tone = "info", title, children, className, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn("rounded-lg border px-4 py-3 text-sm", toneStyles[tone], className)}
      {...props}
    >
      <p className="font-semibold">{title}</p>
      {children && <p className="mt-1 text-[13px] opacity-90">{children}</p>}
    </div>
  );
}

/** Aviso de riesgo estándar, reutilizable en toda la plataforma (sección 29 del brief). */
export function RiskDisclaimer() {
  return (
    <Alert tone="info" title="Aviso importante">
      La información proporcionada por IBEX AI tiene fines informativos y
      educativos. No constituye asesoramiento financiero, recomendación de
      inversión, oferta o solicitud para comprar o vender activos
      financieros. Los mercados implican riesgo y las rentabilidades pasadas
      no garantizan resultados futuros.
    </Alert>
  );
}

interface ToastProps {
  title: string;
  description?: string;
  tone?: Tone;
}

export function Toast({ title, description, tone = "info" }: ToastProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex w-80 flex-col gap-0.5 rounded-lg border bg-white px-4 py-3 shadow-pop",
        tone === "danger" ? "border-negative-100" : "border-gray-100"
      )}
    >
      <p className="text-sm font-semibold text-gray-900">{title}</p>
      {description && <p className="text-xs text-gray-600">{description}</p>}
    </div>
  );
}
