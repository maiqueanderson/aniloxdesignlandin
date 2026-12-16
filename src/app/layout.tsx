import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], display: "swap" });

const SITE = "https://www.aniloxdesign.com.br";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Agência de Marketing Digital em Lauro de Freitas/BA | Anilox Design",
    template: "%s | Anilox Design",
  },
  description:
    "Anilox Design: há mais de 10 anos, agência de marketing digital e design gráfico em Lauro de Freitas/BA. Gestão de redes sociais, tráfego pago, identidade visual e sites para negócios de Lauro, Salvador e região. Planos a partir de R$ 149,90/mês, sem contrato longo.",
  keywords: [
    "agência de marketing digital Lauro de Freitas",
    "marketing digital Salvador",
    "gestão de redes sociais Lauro de Freitas",
    "social media Lauro de Freitas",
    "tráfego pago Bahia",
    "design gráfico Lauro de Freitas",
    "Anilox Design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Anilox Design — Marketing Digital em Lauro de Freitas/BA",
    description:
      "Muito além de posts bonitos: conteúdo, design e tráfego pago para transformar presença digital em clientes. Planos a partir de R$ 149,90/mês.",
    url: SITE,
    siteName: "Anilox Design",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Anilox Design — agência de marketing digital em Lauro de Freitas/BA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anilox Design — Marketing Digital em Lauro de Freitas/BA",
    description: "Gestão de redes sociais, tráfego pago, design e sites. Planos a partir de R$ 149,90/mês, sem contrato longo.",
    images: ["/og.svg"],
  },
  robots: { index: true, follow: true },
  verification: { google: "3-MUZJ7RevzJWOuG7W5J5Qm3V6RagMx8Gc40zSEdgqo" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#agencia`,
      name: "Anilox Design",
      description:
        "Há mais de 10 anos, agência de marketing digital e design gráfico em Lauro de Freitas/BA: gestão de redes sociais, tráfego pago, identidade visual, landing pages e sites.",
      url: SITE,
      telephone: "+55-71-99728-4970",
      priceRange: "R$ 149,90–R$ 199,00/mês",
      address: { "@type": "PostalAddress", addressLocality: "Lauro de Freitas", addressRegion: "BA", addressCountry: "BR" },
      areaServed: [
        { "@type": "City", name: "Lauro de Freitas" },
        { "@type": "City", name: "Salvador" },
        { "@type": "City", name: "Camaçari" },
        { "@type": "City", name: "Feira de Santana" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      sameAs: ["https://www.instagram.com/anilox_oficial/"],
      makesOffer: [
        { "@type": "Offer", name: "Plano Básico de marketing digital", price: "149.90", priceCurrency: "BRL" },
        { "@type": "Offer", name: "Plano Profissional de marketing digital", price: "199.00", priceCurrency: "BRL" },
      ],
    },
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Anilox Design", inLanguage: "pt-BR" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
