import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface DividendCardProps {
  company: string;
  ticker: string;
  amount: number;
  exDate: string;
  payDate: string;
  yieldPercent: number;
  status: "Próximo" | "Pagado" | "Anunciado";
}

const statusTone = {
  Próximo: "blue",
  Pagado: "positive",
  Anunciado: "neutral",
} as const;

export function DividendCard({
  company,
  ticker,
  amount,
  exDate,
  payDate,
  yieldPercent,
  status,
}: DividendCardProps) {
  return (
    <Card>
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">{company}</p>
          <p className="font-data text-xs text-gray-600">{ticker}</p>
        </div>
        <Badge tone={statusTone[status]}>{status}</Badge>
      </div>
      <dl className="grid grid-cols-2 gap-y-2 text-xs">
        <dt className="text-gray-600">Dividendo</dt>
        <dd className="font-data text-right text-gray-900">{amount.toFixed(3)} €</dd>
        <dt className="text-gray-600">Fecha ex-dividendo</dt>
        <dd className="font-data text-right text-gray-900">{exDate}</dd>
        <dt className="text-gray-600">Fecha de pago</dt>
        <dd className="font-data text-right text-gray-900">{payDate}</dd>
        <dt className="text-gray-600">Rentabilidad</dt>
        <dd className="font-data text-right text-positive-600">{yieldPercent.toFixed(2)}%</dd>
      </dl>
    </Card>
  );
}
