import { Card } from "@/components/ui/Card";
import { cn, formatEUR, formatPercent } from "@/lib/utils";

interface PortfolioSummaryProps {
  currentValue: number;
  initialInvestment: number;
}

export function PortfolioSummary({ currentValue, initialInvestment }: PortfolioSummaryProps) {
  const diff = currentValue - initialInvestment;
  const diffPercent = (diff / initialInvestment) * 100;
  const positive = diff >= 0;

  const stats = [
    { label: "Valor actual", value: formatEUR(currentValue) },
    { label: "Inversión inicial", value: formatEUR(initialInvestment) },
    {
      label: "Beneficio / Pérdida",
      value: `${positive ? "+" : ""}${formatEUR(diff)}`,
      tone: positive ? "positive" : "negative",
    },
    {
      label: "Rentabilidad",
      value: formatPercent(diffPercent),
      tone: positive ? "positive" : "negative",
    },
  ] as const;

  return (
    <Card>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-600">
              {s.label}
            </p>
            <p
              className={cn(
                "font-data mt-1 text-lg font-semibold",
                "tone" in s && s.tone === "positive" && "text-positive-600",
                "tone" in s && s.tone === "negative" && "text-negative-600",
                !("tone" in s) && "text-gray-900"
              )}
            >
              {s.value}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
