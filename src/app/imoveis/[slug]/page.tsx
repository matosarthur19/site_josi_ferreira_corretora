import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bath, BedDouble, Car, MessageCircle, Ruler } from "lucide-react";
import PropertyGallery from "@/components/imoveis/PropertyGallery";
import PropertyCard from "@/components/ui/PropertyCard";
import Reveal from "@/components/ui/Reveal";
import {
  formatPrice,
  getPropertyBySlug,
  getRelatedProperties,
  properties,
} from "@/data/properties";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: "Imóvel não encontrado" };
  }

  const description = `${property.title} em ${property.neighborhood}, ${property.city}. ${property.bedrooms ? `${property.bedrooms} quartos, ` : ""}${property.area}m². ${formatPrice(property.price, property.category)}.`;

  return {
    title: `${property.title} - ${property.neighborhood}, ${property.city}`,
    description,
    alternates: {
      canonical: `/imoveis/${property.slug}`,
    },
    openGraph: {
      title: property.title,
      description,
      images: [{ url: property.images[0] }],
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const related = getRelatedProperties(slug);
  const message = `Olá! Tenho interesse no imóvel ${property.title}. Gostaria de mais informações.`;
  const mapQuery = encodeURIComponent(`${property.neighborhood}, ${property.city}, MG`);

  return (
    <>
      <div className="pt-24 md:pt-28">
        <div className="mx-auto max-w-7xl px-5 pb-24 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark">
                {property.category} · {property.type}
              </p>
              <h1 className="mt-3 font-serif text-3xl leading-tight text-graphite sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-2 font-sans text-sm text-ink/60">
                {property.neighborhood}, {property.city} - MG
              </p>

              <div className="mt-8">
                <PropertyGallery images={property.images} title={property.title} />
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6 border-y border-cream py-8 sm:grid-cols-4">
                {property.bedrooms && (
                  <div className="flex flex-col items-center gap-2 text-center">
                    <BedDouble className="h-6 w-6 text-gold" strokeWidth={1.25} />
                    <span className="font-sans text-sm text-graphite">
                      {property.bedrooms} quartos
                    </span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Bath className="h-6 w-6 text-gold" strokeWidth={1.25} />
                    <span className="font-sans text-sm text-graphite">
                      {property.bathrooms} banheiros
                    </span>
                  </div>
                )}
                {property.parkingSpaces && (
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Car className="h-6 w-6 text-gold" strokeWidth={1.25} />
                    <span className="font-sans text-sm text-graphite">
                      {property.parkingSpaces} vagas
                    </span>
                  </div>
                )}
                <div className="flex flex-col items-center gap-2 text-center">
                  <Ruler className="h-6 w-6 text-gold" strokeWidth={1.25} />
                  <span className="font-sans text-sm text-graphite">{property.area} m²</span>
                </div>
              </div>

              <div className="mt-12">
                <h2 className="font-serif text-2xl text-graphite">Sobre o imóvel</h2>
                <p className="mt-4 font-sans text-base leading-relaxed text-ink/75">
                  {property.description}
                </p>
              </div>

              <div className="mt-12">
                <h2 className="font-serif text-2xl text-graphite">Características</h2>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 font-sans text-sm text-ink/75"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <h2 className="font-serif text-2xl text-graphite">Localização</h2>
                <div className="mt-5 overflow-hidden rounded-[14px] border border-cream">
                  <iframe
                    title={`Mapa de ${property.neighborhood}, ${property.city}`}
                    src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                    className="h-72 w-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-[14px] border border-cream p-8">
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold-dark">
                  {property.category}
                </p>
                <p className="mt-3 font-serif text-3xl text-graphite">
                  {formatPrice(property.price, property.category)}
                </p>
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2 rounded-[14px] bg-gold px-6 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-graphite"
                >
                  <MessageCircle className="h-4 w-4" />
                  Falar sobre este imóvel
                </a>
                <p className="mt-4 text-center font-sans text-xs text-ink/50">
                  Resposta rápida pelo WhatsApp
                </p>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <Reveal className="mt-24">
              <h2 className="font-serif text-3xl text-graphite">Imóveis relacionados</h2>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <PropertyCard key={item.slug} property={item} />
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream bg-white/95 p-4 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <p className="font-serif text-lg text-graphite">
            {formatPrice(property.price, property.category)}
          </p>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-[14px] bg-gold px-5 py-3 font-sans text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Falar sobre este imóvel
          </a>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}
