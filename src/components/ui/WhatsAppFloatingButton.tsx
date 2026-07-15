"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site";

export default function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const isPropertyDetail = /^\/imoveis\/[^/]+$/.test(pathname);

  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed bottom-6 right-5 z-50 h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 md:bottom-8 md:right-8 md:flex ${
        isPropertyDetail ? "hidden" : "flex"
      }`}
    >
      <MessageCircle className="h-7 w-7" strokeWidth={1.75} />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20" />
    </a>
  );
}
