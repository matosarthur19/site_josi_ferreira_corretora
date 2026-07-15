import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";

const stats = [
  { value: "2", label: "Estados de atuação: MG e BA" },
  { value: "100%", label: "Atendimento personalizado" },
  { value: "Casa, Apto e Lote", label: "Compra, venda e locação" },
  { value: "CRECI", label: site.creci },
];

export default function Stats() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-14 px-5 md:px-10 lg:grid-cols-4 lg:px-16">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.08}
            className="border-cream text-center first:border-l-0 lg:border-l lg:first:border-l-0"
          >
            <p className="font-serif text-5xl text-graphite sm:text-6xl">{stat.value}</p>
            <p className="mt-3 font-sans text-xs uppercase tracking-[0.2em] text-gold-dark">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
