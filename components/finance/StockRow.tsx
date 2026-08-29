import { Td, Tr } from "@/components/ui/Table";
import { cn, formatPercent } from "@/lib/utils";
import type { Instrument } from "@/lib/types";
import Link from "next/link";

interface StockRowProps {
  instrument: Instrument;
}

export function StockRow({ instrument }: StockRowProps) {
  const positive = instrument.changePercent >= 0;

  return (
    <Tr>
      <Td>
        <Link href={`/empresas/${instrument.ticker.toLowerCase()}`} className="font-medium text-navy-950 hover:text-blue-600">
          {instrument.name}
        </Link>
      </Td>
      <Td className="font-data text-gray-600">{instrument.ticker}</Td>
      <Td className="font-data">
        {instrument.value.toLocaleString("es-ES", { maximumFractionDigits: 2 })} €
      </Td>
      <Td className={cn("font-data", positive ? "text-positive-600" : "text-negative-600")}>
        {positive ? "+" : ""}
        {instrument.change.toFixed(2)}
      </Td>
      <Td className={cn("font-data font-medium", positive ? "text-positive-600" : "text-negative-600")}>
        {positive ? "▲" : "▼"} {formatPercent(instrument.changePercent)}
      </Td>
    </Tr>
  );
}
