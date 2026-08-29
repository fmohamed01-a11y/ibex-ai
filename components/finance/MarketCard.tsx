import { Card } from "@/components/ui/Card";
import { DemoTag } from "@/components/ui/Badge";
import { formatPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Instrument } from "@/lib/types";

interface MarketCardProps {
  instrument: Instrument;
  spark?: { v: number }[];
}

export function MarketCard({ instrument, spark }: MarketCardProps) {
  const positive = instrument.changePercent >= 0;

  return (
    <Card className="min-w-[180px]">
      <div className="mb-2 flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-600">
            {instrument.name}
          </p>
          <p className="text-[11px] text-gray-600/70">{instrument.ticker}</p>
        </div>
        {instrument.state === "DEMO" && <DemoTag />}
      </div>

      <p className="font-data text-xl font-semibold text-gray-900">
        {instrument.value.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
      </p>

      <div className="mt-1 flex items-center justify-between">
        <span
          className={cn(
            "font-data text-sm font-medium",
            positive ? "text-positive-600" : "text-negative-600"
          )}
        >
          {positive ? "▲" : "▼"} {formatPercent(instrument.changePercent)}
        </span>

        {spark && (
          <div className="h-8 w-16">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={spark}>
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke={positive ? "#12805C" : "#C4372B"}
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </Card>
  );
}
