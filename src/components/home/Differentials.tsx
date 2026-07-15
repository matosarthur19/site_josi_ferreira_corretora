import { Handshake, MessagesSquare, ShieldCheck, MapPinned } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const items = [
  {
    icon: Handshake,
    title: "Atendimento Personalizado",
    description:
      "Cada cliente recebe uma jornada única, com escuta atenta e soluções sob medida.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança na Negociação",
    description:
      "Documentação, contratos e etapas legais conduzidos com total transparência.",
  },
  {
    icon: MapPinned,
    title: "Conhecimento da Região",
    description:
      "Experiência aprofundada em Ipatinga (MG) e em Prado (BA), com atendimento próximo em ambas as regiões.",
  },
  {
    icon: MessagesSquare,
    title: "Atendimento Rápido pelo WhatsApp",
    description:
      "Respostas ágeis e diretas, do primeiro contato até a assinatura do contrato.",
  },
];

export default function Differentials() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <Reveal className="max-w-xl">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">
            Diferenciais
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-graphite sm:text-5xl">
            Uma experiência pensada em cada detalhe
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1} className="group">
              <item.icon
                className="h-8 w-8 text-gold transition-transform duration-300 group-hover:-translate-y-1"
                strokeWidth={1.25}
              />
              <h3 className="mt-6 font-serif text-xl text-graphite">{item.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink/70">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
