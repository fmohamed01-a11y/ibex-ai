# IBEX AI — Design System

Base visual y librería de componentes de **IBEX AI, Tu radar financiero**.
Next.js 14 (App Router) + TypeScript + Tailwind CSS + Recharts.

## Cómo verlo

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` — la página principal (`app/page.tsx`) es el
showcase completo del Design System (color, tipografía, componentes UI y
componentes financieros, todos con datos DEMO).

## Estructura

```text
app/
  layout.tsx      — fuentes (Inter + IBM Plex Mono), metadata
  globals.css      — tokens base, utilidades .font-data / .grid-texture
  page.tsx         — showcase del Design System
components/
  ui/              — Button, Input, Select, Tabs, Card, Badge, Table,
                     Modal, Tooltip, Skeleton, EmptyState/ErrorState, Alert
  finance/         — MarketCard, StockRow, PriceChart, PortfolioSummary,
                     AIInsight, NewsCard, DividendCard, AlertCard,
                     PremiumBadge, TickerStrip
lib/
  tokens.ts        — colores, tipografía, radios y estados de datos
                     (LOADING / SUCCESS / ERROR / DEMO / NO_DATA)
  types.ts         — tipos compartidos (Instrument, PricePoint)
  demo-data.ts      — datos DEMO etiquetados, nunca reales
  utils.ts          — cn(), formatEUR(), formatPercent()
```

## Decisiones de diseño

- **Color**: navy profundo + azul tecnológico como base; verde solo para
  variaciones positivas, rojo solo para negativas — nunca como color
  corporativo.
- **Tipografía**: Inter para interfaz; **IBM Plex Mono con numerales
  tabulares** para cualquier cifra financiera (precios, tickers,
  porcentajes), para que los datos no "bailen" al actualizarse y para dar
  una textura de terminal financiero sin caer en la estética casino.
- **TickerStrip**: franja de cotizaciones en movimiento continuo en la
  cabecera — el elemento firma de la marca, el "pulso" del radar
  financiero, siempre visible.
- **Datos DEMO**: todo dato no real lleva la etiqueta `DemoTag` visible
  (sección 9/35/36 del brief). Los componentes financieros aceptan un
  campo `state` (`DEMO`, `LOADING`, `ERROR`, `NO_DATA`) para conectarse
  después a datos reales sin rehacer el diseño.

## Rutas ya construidas

Todas las rutas del brief, navegables entre sí con datos DEMO consistentes:

```text
/                  /empresas          /alertas           /login
/mercados          /empresas/[ticker] /dividendos        /registro
/ibex-35           /noticias          /calendario        /perfil
/design-system     /noticias/[slug]   /buscar            /sobre-nosotros
/mi-cartera        /ibex-ai           /pro               /contacto
/seguimiento       /admin             /legal /privacidad /cookies
                                       /riesgos /terminos /afiliados
```

`app/layout.tsx` monta `Header` (con `TickerStrip`), `Footer` y
`MobileTabBar` de forma global, así que cualquier página nueva hereda la
navegación automáticamente.

## Próximos pasos sugeridos

1. Conectar `lib/demo-data.ts` a una capa `FinancialDataProvider` real
   (sección 35 del brief) y sustituir los `DemoTag` por datos en vivo.
2. Autenticación real (NextAuth u otro proveedor) y proteger `/admin`,
   `/mi-cartera`, `/seguimiento`, `/alertas` y `/perfil` en servidor.
3. Conectar el formulario de `/contacto` a un backend de email.
4. Conectar Stripe u otro proveedor de pagos para `/pro`.
5. Revisión legal real de `/legal`, `/privacidad`, `/cookies`, `/riesgos`,
   `/terminos` y `/afiliados` (llevan un aviso de contenido de referencia).
