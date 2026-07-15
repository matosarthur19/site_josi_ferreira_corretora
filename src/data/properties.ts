export type Property = {
  slug: string;
  title: string;
  category: "Venda" | "Locação";
  type: "Casa" | "Apartamento" | "Lote";
  city: string;
  neighborhood: string;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  area: number;
  images: string[];
  description: string;
  features: string[];
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

/**
 * Dados de exemplo (placeholder) para demonstrar o layout.
 * Substituir por imóveis reais antes da publicação.
 */
export const properties: Property[] = [
  {
    slug: "casa-alto-padrao-cidade-nobre",
    title: "Casa Alto Padrão na Cidade Nobre",
    category: "Venda",
    type: "Casa",
    city: "Ipatinga",
    neighborhood: "Cidade Nobre",
    price: 3850000,
    bedrooms: 4,
    bathrooms: 5,
    parkingSpaces: 4,
    area: 420,
    images: [
      unsplash("1600585154340-be6161a56a0c"),
      unsplash("1600607687939-ce8a6c25118c"),
      unsplash("1600210492486-724fe5c67fb0"),
      unsplash("1600566753086-00f18fb6b3ea"),
    ],
    description:
      "Residência assinada em condomínio fechado na Cidade Nobre, com projeto arquitetônico contemporâneo, integração total entre áreas internas e externas, piscina aquecida e vista privilegiada para a cidade.",
    features: [
      "Piscina aquecida",
      "Automação residencial",
      "Área gourmet integrada",
      "Closet e suíte master",
      "Segurança 24h",
      "Paisagismo assinado",
    ],
  },
  {
    slug: "apartamento-luxo-veneza",
    title: "Apartamento de Luxo na Veneza",
    category: "Venda",
    type: "Apartamento",
    city: "Ipatinga",
    neighborhood: "Veneza",
    price: 2190000,
    bedrooms: 3,
    bathrooms: 4,
    parkingSpaces: 3,
    area: 185,
    images: [
      unsplash("1512917774080-9991f1c4c750"),
      unsplash("1560184611-ff3e53f00e8f"),
      unsplash("1600596542815-ffad4c1539a9"),
      unsplash("1554995207-c18c203602cb"),
    ],
    description:
      "Cobertura duplex na região mais desejada da Veneza, acabamento premium, terraço com vista panorâmica da cidade e infraestrutura de lazer completa no empreendimento.",
    features: [
      "Terraço com vista panorâmica",
      "Varanda gourmet",
      "Lazer completo no condomínio",
      "Portaria 24h",
      "3 vagas cobertas",
      "Acabamento premium",
    ],
  },
  {
    slug: "cobertura-duplex-prado",
    title: "Cobertura Duplex em Prado",
    category: "Venda",
    type: "Apartamento",
    city: "Prado",
    neighborhood: "Centro",
    price: 2750000,
    bedrooms: 4,
    bathrooms: 5,
    parkingSpaces: 4,
    area: 260,
    images: [
      unsplash("1613977257363-707ba9348227"),
      unsplash("1600585154526-990dced4db0d"),
      unsplash("1523217582562-09d0def993a6"),
      unsplash("1600607687939-ce8a6c25118c"),
    ],
    description:
      "Cobertura ampla com piscina privativa, localizada em um dos condomínios mais valorizados do Centro de Prado. Perfeita para quem busca amplitude, privacidade e vista aberta para o mar.",
    features: [
      "Piscina privativa",
      "Vista para o mar",
      "Espaço gourmet completo",
      "4 suítes",
      "Depósito privativo",
      "Condomínio clube",
    ],
  },
  {
    slug: "casa-condominio-prado",
    title: "Casa em Condomínio Fechado em Prado",
    category: "Venda",
    type: "Casa",
    city: "Prado",
    neighborhood: "Cidade Nova",
    price: 1290000,
    bedrooms: 3,
    bathrooms: 3,
    parkingSpaces: 2,
    area: 210,
    images: [
      unsplash("1580587771525-78b9dba3b914"),
      unsplash("1600047509807-ba8f99d2cdde"),
      unsplash("1502672260266-1c1ef2d93688"),
      unsplash("1600210492486-724fe5c67fb0"),
    ],
    description:
      "Casa térrea em condomínio fechado com excelente infraestrutura de lazer, projeto funcional e acabamento de alto padrão, ideal para famílias que buscam segurança e conforto.",
    features: [
      "Condomínio com lazer completo",
      "Quintal privativo",
      "Área de serviço independente",
      "Churrasqueira",
      "2 vagas cobertas",
      "Segurança 24h",
    ],
  },
  {
    slug: "apartamento-garden-horto",
    title: "Apartamento Garden no Horto",
    category: "Locação",
    type: "Apartamento",
    city: "Ipatinga",
    neighborhood: "Horto",
    price: 6800,
    bedrooms: 3,
    bathrooms: 2,
    parkingSpaces: 2,
    area: 140,
    images: [
      unsplash("1502005229762-cf1b2da7c5d6"),
      unsplash("1505843513577-22bb7d21e455"),
      unsplash("1600596542815-ffad4c1539a9"),
      unsplash("1560184611-ff3e53f00e8f"),
    ],
    description:
      "Apartamento garden com quintal privativo, planta moderna e ampla iluminação natural, em uma das regiões mais bem avaliadas do Horto para se viver.",
    features: [
      "Quintal privativo",
      "Living integrado",
      "Armários planejados",
      "Academia no condomínio",
      "2 vagas",
      "Pet friendly",
    ],
  },
  {
    slug: "lote-condominio-prado",
    title: "Lote em Condomínio Boutique",
    category: "Venda",
    type: "Lote",
    city: "Prado",
    neighborhood: "Reserva do Vale",
    price: 890000,
    area: 1000,
    images: [
      unsplash("1571055107559-3e67626fa8be"),
      unsplash("1613977257363-707ba9348227"),
      unsplash("1600585154340-be6161a56a0c"),
    ],
    description:
      "Lote plano em condomínio boutique cercado por natureza preservada, ideal para projetar a casa dos sonhos com total liberdade arquitetônica, a poucos minutos do centro de Prado.",
    features: [
      "Topografia plana",
      "Condomínio boutique",
      "Área verde preservada",
      "Infraestrutura completa",
      "Fácil acesso à rodovia",
      "Segurança 24h",
    ],
  },
];

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export function getRelatedProperties(slug: string, limit = 3) {
  const current = getPropertyBySlug(slug);
  return properties
    .filter((property) => property.slug !== slug && property.type === current?.type)
    .concat(properties.filter((property) => property.slug !== slug && property.type !== current?.type))
    .slice(0, limit);
}

export function formatPrice(value: number, category: Property["category"]) {
  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
  return category === "Locação" ? `${formatted}/mês` : formatted;
}
