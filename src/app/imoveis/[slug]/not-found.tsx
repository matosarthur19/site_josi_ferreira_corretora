import Link from "next/link";

export default function PropertyNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">404</p>
      <h1 className="mt-4 font-serif text-4xl text-graphite">Imóvel não encontrado</h1>
      <p className="mt-4 max-w-md font-sans text-sm text-ink/60">
        Este imóvel pode ter sido vendido ou não está mais disponível. Confira outras
        opções do portfólio.
      </p>
      <Link
        href="/imoveis"
        className="mt-8 rounded-[14px] bg-gold px-8 py-3.5 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-graphite"
      >
        Ver todos os imóveis
      </Link>
    </div>
  );
}
