import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Table, Thead, Th, Tr } from "@/components/ui/Table";
import { StockRow } from "@/components/finance";
import { getRealTimeQuote } from "@/lib/api/eodhd";
import type { Instrument } from "@/lib/types";

export const metadata = {
  title: "Empresas | IBEX AI",
};

const companies = [
  {
    name: "Telefónica",
    ticker: "TEF",
    symbol: "TEF.MC",
    sector: "Telecomunicaciones",
  },
  {
    name: "Iberdrola",
    ticker: "IBE",
    symbol: "IBE.MC",
    sector: "Energía",
  },
  {
    name: "Inditex",
    ticker: "ITX",
    symbol: "ITX.MC",
    sector: "Consumo",
  },
  {
    name: "Banco Santander",
    ticker: "SAN",
    symbol: "SAN.MC",
    sector: "Banca",
  },
  {
    name: "Repsol",
    ticker: "REP",
    symbol: "REP.MC",
    sector: "Energía",
  },
  {
    name: "BBVA",
    ticker: "BBVA",
    symbol: "BBVA.MC",
    sector: "Banca",
  },
];

async function getCompanies(): Promise<Instrument[]> {
  const results = await Promise.all(
    companies.map(async (company) => {
      try {
        const quote = await getRealTimeQuote(company.symbol);

        return {
          name: company.name,
          ticker: company.ticker,
          value: quote.close,
          change: quote.change,
          changePercent: quote.change_p,
        };
      } catch {
        return null;
      }
    })
  );

  return results.filter(
    (company): company is Instrument => company !== null
  );
}

export default async function EmpresasPage() {
  const stocks = await getCompanies();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold text-navy-950">
        Empresas
      </h1>

      <p className="mb-6 max-w-2xl text-sm text-gray-600">
        Consulta las principales empresas del IBEX 35 y accede a la ficha
        individual de cada compañía.
      </p>

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px]">
        <Input
          placeholder="Buscar por nombre, ticker o sector..."
          aria-label="Buscar empresa"
        />

        <Select
          aria-label="Filtrar por sector"
          options={[
            { value: "todos", label: "Todos los sectores" },
            { value: "banca", label: "Banca" },
            { value: "energia", label: "Energía" },
            { value: "consumo", label: "Consumo" },
            {
              value: "telecom",
              label: "Telecomunicaciones",
            },
          ]}
        />
      </div>

      {stocks.length > 0 ? (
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
            {stocks.map((stock) => (
              <StockRow
                key={stock.ticker}
                instrument={stock}
              />
            ))}
          </tbody>
        </Table>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-sm text-gray-600">
          No se han podido obtener datos de mercado en este momento.
          Comprueba que EODHD esté disponible y que
          <code className="mx-1 rounded bg-gray-100 px-1">
            EODHD_API_TOKEN
          </code>
          esté configurado correctamente.
        </div>
      )}

      <p className="mt-4 text-xs text-gray-600">
        ¿No encuentras una empresa?{" "}
        <Link
          href="/contacto"
          className="font-medium text-blue-600 hover:underline"
        >
          Escríbenos
        </Link>
        .
      </p>
    </main>
  );
}