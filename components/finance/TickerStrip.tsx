import { cn, formatPercent } from "@/lib/utils";
import type { Instrument } from "@/lib/types";

interface TickerStripProps {
  instruments: Instrument[];
}

/**
 * Franja de cotizaciones en movimiento continuo, siempre visible en la
 * cabecera. Es el "pulso" de la plataforma: el radar financiero nunca
 * se detiene. Elemento firma de la identidad IBEX AI.
 */
export function TickerStrip({ instruments }: TickerStripProps) {
  const loop = [...instruments, ...instruments];

  return (
    <div className="grid-texture overflow-hidden border-b border-navy-900 bg-navy-950 py-2">
      <div className="flex w-max animate-ticker gap-8">
        {loop.map((i, idx) => {
          const positive = i.changePercent >= 0;
          return (
            <span
              key={`${i.ticker}-${idx}`}
              className="font-data flex shrink-0 items-center gap-2 text-xs text-white/90"
            >
              <span className="font-semibold text-white">{i.ticker}</span>
              <span>{i.value.toLocaleString("es-ES", { maximumFractionDigits: 2 })}</span>
              <span className={cn(positive ? "text-positive-600" : "text-negative-600")}>
                {positive ? "▲" : "▼"} {formatPercent(i.changePercent)}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
