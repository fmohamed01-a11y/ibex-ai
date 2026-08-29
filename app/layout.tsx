import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ibexai.com"),
  title: {
    default: "IBEX AI | Tu radar financiero",
    template: "%s",
  },
  description:
    "IBEX AI reúne mercados, noticias, empresas, dividendos y herramientas de inteligencia artificial para ayudarte a entender mejor la Bolsa.",
  openGraph: {
    title: "IBEX AI | Tu radar financiero",
    description:
      "IBEX AI reúne mercados, noticias, empresas, dividendos y herramientas de inteligencia artificial para ayudarte a entender mejor la Bolsa.",
    siteName: "IBEX AI",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "IBEX AI | Tu radar financiero",
    description:
      "IBEX AI reúne mercados, noticias, empresas, dividendos y herramientas de inteligencia artificial para ayudarte a entender mejor la Bolsa.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${plexMono.variable} font-sans antialiased`}>
        <Header />
        <div className="pb-14 sm:pb-0">{children}</div>
        <Footer />
        <MobileTabBar />
      </body>
    </html>
  );
}
