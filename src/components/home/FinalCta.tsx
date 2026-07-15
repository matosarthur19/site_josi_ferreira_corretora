import Image from "next/image";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-graphite py-28 md:py-36">
      <Image
        src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=60"
        alt=""
        fill
        className="object-cover opacity-25 blur-sm"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-graphite/80" />

      <Reveal className="relative mx-auto max-w-2xl px-5 text-center md:px-10">
        <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
          Vamos encontrar o imóvel ideal para você?
        </h2>
        <p className="mt-6 font-sans text-base leading-relaxed text-white/75">
          Fale agora comigo pelo WhatsApp e comece hoje mesmo a sua busca com quem
          entende do mercado imobiliário de Ipatinga e Prado.
        </p>
        <a
          href={whatsappLink(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-[14px] bg-gold px-10 py-4 font-sans text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-graphite"
        >
          Falar no WhatsApp
        </a>
      </Reveal>
    </section>
  );
}
