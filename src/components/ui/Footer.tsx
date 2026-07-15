import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import InstagramIcon from "./icons/InstagramIcon";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contato" className="bg-graphite text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-10 md:py-24 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-16">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs font-sans text-sm leading-relaxed text-white/70">
            Atendimento personalizado para compra, venda e locação de imóveis em
            Ipatinga (MG) e Prado (BA).
          </p>
          <p className="mt-6 font-sans text-xs uppercase tracking-[0.2em] text-champagne/80">
            CRECI {site.creci}
          </p>
        </div>

        <div>
          <h3 className="font-serif text-lg text-champagne">Contato</h3>
          <ul className="mt-5 space-y-4 font-sans text-sm text-white/80">
            <li>
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`tel:+${site.whatsappNumber}`}
                className="flex items-center gap-3 transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} />
                Ligar agora
              </a>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>

          <nav className="mt-8 flex flex-col gap-3 font-sans text-sm text-white/60">
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <Link href="/imoveis" className="transition-colors hover:text-gold">
              Imóveis
            </Link>
            <Link href="/#sobre" className="transition-colors hover:text-gold">
              Sobre
            </Link>
          </nav>
        </div>

        <div>
          <h3 className="font-serif text-lg text-champagne">Área de atuação</h3>
          <p className="mt-5 font-sans text-sm text-white/70">{site.region}</p>
          <div className="mt-5 overflow-hidden rounded-[14px] border border-white/10">
            <iframe
              title="Mapa da área de atuação em Ipatinga"
              src="https://www.google.com/maps?q=Ipatinga,+MG&output=embed"
              className="h-48 w-full grayscale invert-0"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 font-sans text-xs text-white/50 md:px-10 lg:px-16">
          © {new Date().getFullYear()} {site.fullName}. Todos os direitos reservados. CRECI{" "}
          {site.creci}.
        </p>
      </div>
    </footer>
  );
}
