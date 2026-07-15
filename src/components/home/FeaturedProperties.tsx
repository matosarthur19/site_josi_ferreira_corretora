import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import PropertyCard from "@/components/ui/PropertyCard";
import { properties } from "@/data/properties";

export default function FeaturedProperties() {
  const featured = properties.slice(0, 3);

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">
              Portfólio
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-graphite sm:text-5xl">
              Imóveis em destaque
            </h2>
          </div>
          <Link
            href="/imoveis"
            className="group flex items-center gap-2 font-sans text-sm font-semibold text-graphite transition-colors hover:text-gold"
          >
            Ver todos os imóveis
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property, index) => (
            <Reveal key={property.slug} delay={index * 0.1}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
