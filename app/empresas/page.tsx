import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Table, Thead, Th, Tr } from "@/components/ui/Table";
import { StockRow } from "@/components/finance";
import { demoStocks } from "@/lib/demo-data";

export const metadata = { title: "Empresas | IBEX AI" };

export default function EmpresasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">Empresas</h1>
      <p className="mb-6 max-w-2xl text-sm text-gray-600">
        Busca por nombre, ticker o sector y accede a la ficha completa de cada
        compañía.
      </p>

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px]">
        <Input placeholder="Buscar por nombre, ticker o sector..." aria-label="Buscar empresa" />
        <Select
          aria-label="Filtrar por sector"
          options={[
            { value: "todos", label: "Todos los sectores" },
            { value: "banca", label: "Banca" },
            { value: "energia", label: "Energía" },
            { value: "consumo", label: "Consumo" },
            { value: "telecom", label: "Telecomunicaciones" },
          ]}
        />
      </div>

      <Table>
        <Thead>
          <Tr>
            <Th>Empresa</Th>
            <Th>Ticker</Th>
            <Th>Precio</Th>
            <Th>Cambio</Th>
            <Th>%</Th>
          </Tr>
        </Thead>
        <tbody>
          {demoStocks.map((s) => (
            <StockRow key={s.ticker} instrument={s} />
          ))}
        </tbody>
      </Table>

      <p className="mt-4 text-xs text-gray-600">
        ¿No encuentras una empresa?{" "}
        <Link href="/contacto" className="font-medium text-blue-600 hover:underline">
          Escríbenos
        </Link>
        .
      </p>
    </main>
  );
}
