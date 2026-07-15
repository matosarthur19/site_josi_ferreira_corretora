import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import WhatsAppFloatingButton from "@/components/ui/WhatsAppFloatingButton";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Corretora de imóveis em Ipatinga (MG) e Prado (BA). Atendimento personalizado para compra, venda e locação de casas, apartamentos e lotes. CRECI " +
    site.creci +
    ".",
  keywords: [
    "corretora de imóveis Ipatinga",
    "imóveis Ipatinga MG",
    "corretora de imóveis Prado Bahia",
    "casas à venda Ipatinga",
    "apartamentos Prado BA",
    "Josi Ferreira corretora",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.fullName,
    title: `${site.fullName} | ${site.tagline}`,
    description:
      "Encontre casas, apartamentos e lotes com atendimento personalizado, segurança e acompanhamento em todas as etapas da negociação.",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} | ${site.tagline}`,
    description:
      "Encontre casas, apartamentos e lotes com atendimento personalizado, segurança e acompanhamento em todas as etapas da negociação.",
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.fullName,
  description:
    "Corretora de imóveis em Ipatinga (MG) e Prado (BA), atuando na compra, venda e locação de imóveis.",
  url: site.url,
  telephone: `+${site.whatsappNumber}`,
  areaServed: [
    { "@type": "Place", name: "Ipatinga, MG" },
    { "@type": "Place", name: "Prado, BA" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ipatinga",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  sameAs: [site.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
