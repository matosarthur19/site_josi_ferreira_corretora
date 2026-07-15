import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Property } from "@/data/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/imoveis/${property.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[14px] border border-transparent transition-colors duration-300 hover:border-gold"
    >
      <Image
        src={property.images[0]}
        alt={`${property.title} - ${property.neighborhood}, ${property.city}`}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/10 to-transparent transition-opacity duration-300 group-hover:from-graphite/95" />

      <span className="absolute left-5 top-5 rounded-[14px] bg-white/90 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite">
        {property.category}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-serif text-2xl text-white">{property.title}</h3>
        <p className="mt-1 font-sans text-sm text-champagne/90">
          {property.neighborhood}, {property.city}
        </p>
        <p className="mt-2 font-sans text-lg font-semibold text-gold">
          {formatPrice(property.price, property.category)}
        </p>

        <span className="mt-4 inline-block translate-y-3 rounded-[14px] border border-white/50 px-5 py-2 font-sans text-xs uppercase tracking-wider text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Ver detalhes
        </span>
      </div>
    </Link>
  );
}
