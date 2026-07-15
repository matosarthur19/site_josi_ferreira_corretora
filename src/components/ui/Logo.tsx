import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex flex-col leading-none" aria-label={`${site.name} - Página inicial`}>
      <span
        className={`font-serif text-2xl tracking-wide ${light ? "text-white" : "text-graphite"}`}
      >
        {site.name}
      </span>
      <span
        className={`mt-1 text-[10px] font-sans uppercase tracking-[0.28em] ${
          light ? "text-champagne/80" : "text-gold-dark"
        }`}
      >
        Corretora de Imóveis
      </span>
    </Link>
  );
}
