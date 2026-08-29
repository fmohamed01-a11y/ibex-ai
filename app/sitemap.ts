import type { MetadataRoute } from "next";

const routes = [
  "", "mercados", "ibex-35", "empresas", "noticias", "mi-cartera",
  "seguimiento", "alertas", "dividendos", "calendario", "buscar",
  "ibex-ai", "pro", "sobre-nosotros", "contacto", "legal", "privacidad",
  "cookies", "riesgos", "terminos", "afiliados",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://ibexai.com/${route}`,
    lastModified: new Date(),
  }));
}
