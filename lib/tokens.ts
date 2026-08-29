/**
 * IBEX AI — Design Tokens
 * Fuente de verdad del sistema visual. Cualquier color o tipografía
 * nueva debe derivarse de aquí, no inventarse por página.
 */

export const colors = {
  navy: { 950: "#0A1930", 900: "#0F2545", 800: "#173568" },
  blue: { 600: "#1657FF", 500: "#3D74FF", 100: "#E7EEFF" },
  gray: { 50: "#F6F8FB", 100: "#EEF1F6", 300: "#D7DCE5", 600: "#5B6472", 900: "#131A24" },
  positive: { 600: "#12805C", 100: "#E4F5EE" }, // solo para variación positiva
  negative: { 600: "#C4372B", 100: "#FBE9E7" }, // solo para variación negativa
  white: "#FFFFFF",
} as const;

export const typography = {
  sans: "Inter — texto de interfaz, títulos, cuerpo",
  mono: "IBM Plex Mono — cotizaciones, tickers, cifras (siempre con tabular-nums)",
} as const;

export const radii = { sm: "6px", md: "8px", lg: "12px" } as const;

export const dataStates = [
  "LOADING",
  "SUCCESS",
  "ERROR",
  "DEMO",
  "NO_DATA",
] as const;

export type DataState = (typeof dataStates)[number];
