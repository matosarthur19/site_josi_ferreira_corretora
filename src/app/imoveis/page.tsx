import type { Metadata } from "next";
import PropertiesExplorer from "@/components/imoveis/PropertiesExplorer";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Imóveis à Venda e Locação em Ipatinga e Prado",
  description:
    "Explore o portfólio de casas, apartamentos e lotes em Ipatinga (MG) e Prado (BA). Filtre por tipo, cidade, bairro e preço.",
  alternates: {
    canonical: "/imoveis",
  },
};

export default function ImoveisPage() {
  return (
    <>
      <section className="relative flex min-h-[45vh] items-end overflow-hidden bg-graphite pb-16 pt-32 md:pt-40">
        <div className="absolute inset-0 bg-gradient-to-b from-graphite via-graphite to-graphite/90" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Portfólio</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Imóveis selecionados para você
          </h1>
          <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-white/70">
            Casas, apartamentos e lotes cuidadosamente selecionados em Ipatinga e
            Prado.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
          <PropertiesExplorer properties={properties} />
        </div>
      </section>
    </>
  );
}
