"use client";

import { useState } from "react";
import {
  Button,
  Input,
  Select,
  Tabs,
  Card,
  CardHeader,
  CardTitle,
  Badge,
  DemoTag,
  Table,
  Thead,
  Th,
  Tr,
  Td,
  Modal,
  Tooltip,
  CardSkeleton,
  EmptyState,
  ErrorState,
  Alert,
  RiskDisclaimer,
} from "@/components/ui";
import {
  MarketCard,
  StockRow,
  PriceChart,
  PortfolioSummary,
  AIInsight,
  NewsCard,
  DividendCard,
  AlertCard,
} from "@/components/finance";
import { demoIndices, demoStocks, demoPriceHistory } from "@/lib/demo-data";

const colorSwatches = [
  { name: "Navy 950", hex: "#0A1930", className: "bg-navy-950" },
  { name: "Blue 600", hex: "#1657FF", className: "bg-blue-600" },
  { name: "Gray 600", hex: "#5B6472", className: "bg-gray-600" },
  { name: "Gray 100", hex: "#EEF1F6", className: "bg-gray-100" },
  { name: "Positive 600", hex: "#12805C", className: "bg-positive-600" },
  { name: "Negative 600", hex: "#C4372B", className: "bg-negative-600" },
];

export default function DesignSystemShowcase() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white pb-24">
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-12">
        {/* Intro */}
        <section>
          <Badge tone="blue" className="mb-3">Design System</Badge>
          <h1 className="mb-2 text-2xl font-semibold text-gray-900">
            Sistema visual de IBEX AI
          </h1>
          <p className="max-w-2xl text-sm text-gray-600">
            Base de tokens y componentes reutilizables sobre la que se construirá toda
            la plataforma: mercados, empresas, noticias, cartera, alertas y IBEX AI PRO.
            Las cifras financieras siempre en mono con numerales tabulares; verde solo
            para subidas, rojo solo para bajadas.
          </p>
        </section>

        {/* Color */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Color
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {colorSwatches.map((c) => (
              <div key={c.name}>
                <div className={`h-16 w-full rounded-lg border border-gray-100 ${c.className}`} />
                <p className="mt-1.5 text-xs font-medium text-gray-900">{c.name}</p>
                <p className="font-data text-[11px] text-gray-600">{c.hex}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tipografía */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Tipografía
          </h2>
          <div className="space-y-3">
            <p className="text-3xl font-semibold text-gray-900">Inter — Interfaz y titulares</p>
            <p className="font-data text-3xl text-gray-900">IBEX 35 · 11.842,30 · IBM Plex Mono</p>
            <p className="text-sm text-gray-600">
              Inter para texto de interfaz; IBM Plex Mono con numerales tabulares para
              cualquier cifra financiera, de modo que precios y variaciones no se desplacen
              al actualizarse.
            </p>
          </div>
        </section>

        {/* Botones, inputs, selects, tabs */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Controles
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primario</Button>
                <Button variant="secondary">Secundario</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Eliminar</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Pequeño</Button>
                <Button size="md">Medio</Button>
                <Button size="lg">Grande</Button>
              </div>
              <Tabs
                tabs={[
                  { id: "resumen", label: "Resumen" },
                  { id: "historico", label: "Histórico" },
                  { id: "noticias", label: "Noticias" },
                ]}
              />
            </div>
            <div className="space-y-4">
              <Input label="Buscar empresa" placeholder="Telefónica, TEF..." />
              <Input label="Precio objetivo" placeholder="0,00 €" error="Introduce un valor válido" />
              <Select
                label="Ordenar por"
                options={[
                  { value: "nombre", label: "Nombre" },
                  { value: "variacion", label: "Variación %" },
                  { value: "volumen", label: "Volumen" },
                ]}
              />
              <div className="flex items-center gap-3">
                <Tooltip content="Explicación generada por IBEX AI">
                  <Button variant="secondary" size="sm">Con tooltip</Button>
                </Tooltip>
                <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
                  Abrir modal
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* MarketCards */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Mercados — MarketCard
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {demoIndices.map((i) => (
              <MarketCard key={i.ticker} instrument={i} />
            ))}
          </div>
        </section>

        {/* Tabla de empresas */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Empresas — StockRow
          </h2>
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
        </section>

        {/* Gráfico + cartera */}
        <section className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>IBEX 35 — Histórico (semana)</CardTitle>
              <DemoTag />
            </CardHeader>
            <PriceChart data={demoPriceHistory} positive />
          </Card>
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              Mi cartera — PortfolioSummary
            </h2>
            <PortfolioSummary currentValue={18420.5} initialInvestment={16000} />
          </div>
        </section>

        {/* AI Insight + Noticias */}
        <section className="grid gap-6 md:grid-cols-2">
          <AIInsight
            prompt="Explícame esta noticia"
            content="Telefónica sube tras anunciar resultados por encima de lo esperado en su división de fibra. El mercado interpreta la mejora del margen operativo como una señal positiva, aunque los analistas mantienen cautela sobre la deuda del grupo."
          />
          <AIInsight prompt="¿Qué está pasando hoy?" content="" loading />
        </section>

        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Noticias — NewsCard
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <NewsCard
              slug="telefonica-resultados"
              title="Telefónica supera las previsiones de beneficio del segundo trimestre"
              summary="La compañía mejora su margen operativo gracias al crecimiento en fibra y ciberseguridad."
              source="IBEX AI Noticias"
              date="28 ago 2026"
              category="Empresas"
            />
            <NewsCard
              slug="ibex-cierre-semana"
              title="El IBEX 35 cierra la semana con ligeras subidas"
              summary="El selectivo español avanza apoyado por el sector bancario y energético."
              source="IBEX AI Noticias"
              date="28 ago 2026"
              category="IBEX 35"
            />
          </div>
        </section>

        {/* Dividendos + Alertas */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              Dividendos — DividendCard
            </h2>
            <DividendCard
              company="Iberdrola"
              ticker="IBE"
              amount={0.221}
              exDate="03/09/2026"
              payDate="10/09/2026"
              yieldPercent={4.12}
              status="Próximo"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              Alertas — AlertCard
            </h2>
            <AlertCard
              title="Telefónica por encima de 4,50 €"
              description="Alerta de precio · TEF"
              type="Precio"
            />
          </div>
        </section>

        {/* Estados de interfaz */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Estados de interfaz
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <CardSkeleton />
            <EmptyState
              title="Todavía no sigues ninguna empresa"
              description="Añade empresas a tu lista de seguimiento para verlas aquí."
              action={{ label: "Explorar empresas", onClick: () => {} }}
            />
            <ErrorState
              description="No hemos podido conectar con el proveedor de datos."
              onRetry={() => {}}
            />
          </div>
        </section>

        {/* Avisos */}
        <section className="space-y-3">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-gray-600">
            Avisos
          </h2>
          <Alert tone="success" title="Alerta configurada correctamente">
            Te avisaremos cuando Telefónica alcance el precio indicado.
          </Alert>
          <RiskDisclaimer />
        </section>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Añadir a seguimiento">
        <p className="mb-4 text-sm text-gray-600">
          Recibirás actualizaciones de precio y noticias relevantes de esta empresa.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
          <Button onClick={() => setModalOpen(false)}>Confirmar</Button>
        </div>
      </Modal>
    </main>
  );
}
