import Image from "next/image";
import { site } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

const facts = [
  { label: "CRECI", value: site.creci },
  { label: "Atuação", value: "Ipatinga (MG) e Prado (BA)" },
  { label: "Especialização", value: "Imóveis residenciais" },
];

export default function About() {
  return (
    <section id="sobre" className="scroll-mt-24 bg-champagne py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">
        <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] lg:order-1">
          <Image
            src="/imagens/foto-2.png"
            alt="Josi Ferreira, corretora de imóveis"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 45vw, 90vw"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:order-2">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">
            Sobre
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-graphite sm:text-5xl">
            Transformando sonhos em conquistas
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-ink/75">
            Josi Ferreira construiu uma trajetória baseada em confiança, transparência
            e proximidade com cada cliente, atuando entre Ipatinga (MG) e Prado (BA).
            Seu propósito é simples: transformar a compra, venda ou locação de um
            imóvel em uma experiência tranquila e segura, do primeiro contato até a
            entrega das chaves.
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="border-l border-gold/40 pl-4">
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-gold-dark">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-sans text-sm text-graphite">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-[14px] border border-graphite px-8 py-3.5 font-sans text-sm font-semibold tracking-wide text-graphite transition-colors duration-300 hover:bg-graphite hover:text-white"
          >
            Conheça minha história
          </a>
        </Reveal>
      </div>
    </section>
  );
}
