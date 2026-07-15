export const site = {
  name: "Josi Ferreira",
  fullName: "Josi Ferreira Corretora | Corretora de Imóveis",
  tagline: "Corretora de Imóveis - MG e BA",
  creci: "MG 53087 / BA 34236",
  phoneDisplay: "(31) 9 9958-7788",
  whatsappNumber: "5531999587788",
  instagramHandle: "@josiferreiracorretora",
  instagramUrl: "https://www.instagram.com/josiferreiracorretora/",
  region: "Ipatinga, MG e Prado, BA",
  // TODO: substituir por domínio real assim que o site for publicado
  url: "https://www.josiferreiraimoveis.com.br",
};

export function whatsappLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${site.whatsappNumber}&text=${encoded}`;
}

export const defaultWhatsappMessage =
  "Olá, Josi! Vim pelo site e gostaria de saber mais sobre os imóveis disponíveis.";
