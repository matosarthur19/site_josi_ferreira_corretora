import { CalendarCheck, Home, MessagesSquare, Search } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const steps = [
  { icon: Search, title: "Escolha", description: "Explore o portfólio e encontre imóveis com o seu perfil." },
  { icon: MessagesSquare, title: "Converse", description: "Fale diretamente comigo pelo WhatsApp e tire suas dúvidas." },
  { icon: CalendarCheck, title: "Visite", description: "Agende uma visita presencial no seu tempo, sem pressa." },
  { icon: Home, title: "Feche negócio", description: "Conduzo toda a negociação com segurança até as chaves." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <Reveal className="text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">
            Processo
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-graphite sm:text-5xl">
            Como funciona
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              delay={index * 0.1}
              className="relative flex flex-col items-center text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40">
                <step.icon className="h-8 w-8 text-gold" strokeWidth={1.25} />
              </div>
              <span className="mt-6 font-serif text-sm text-gold-dark">
                0{index + 1}
              </span>
              <h3 className="mt-2 font-serif text-2xl text-graphite">{step.title}</h3>
              <p className="mt-3 max-w-[220px] font-sans text-sm leading-relaxed text-ink/70">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
