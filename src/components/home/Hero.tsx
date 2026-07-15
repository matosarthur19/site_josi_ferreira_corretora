import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";

const badges = ["CRECI " + site.creci, "Compra", "Venda", "Locação"];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-graphite pt-28 pb-16 md:pt-32">
      <Image
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=60"
        alt=""
        fill
        priority
        className="object-cover opacity-15"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/95 to-graphite/80" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-10 lg:px-16">
        <div className="order-2 lg:order-1">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">
            {site.tagline}
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-wide text-white sm:text-5xl lg:text-6xl">
            O imóvel certo está mais perto do que você imagina.
          </h1>
          <p className="mt-6 max-w-lg font-sans text-base leading-relaxed text-white/75">
            Encontre casas, apartamentos e lotes com atendimento personalizado,
            segurança e acompanhamento em todas as etapas da negociação.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/imoveis"
              className="rounded-[14px] bg-gold px-8 py-3.5 font-sans text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-graphite"
            >
              Ver Imóveis
            </Link>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] border border-white/40 px-8 py-3.5 font-sans text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              WhatsApp
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {badges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 font-sans text-xs uppercase tracking-wider text-white/60"
              >
                <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={1.5} />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[14px] border border-white/10 shadow-2xl shadow-black/40 lg:max-w-none">
            <Image
              src="/imagens/foto-1.png"
              alt="Josi Ferreira, corretora de imóveis"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/50 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
