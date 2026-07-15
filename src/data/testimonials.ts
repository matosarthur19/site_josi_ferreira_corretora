export type Testimonial = {
  name: string;
  city: string;
  quote: string;
  photo: string;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=200&q=80`;

/**
 * Depoimentos de exemplo (placeholder). Substituir por depoimentos reais de clientes.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Fernanda Ribeiro",
    city: "Ipatinga, MG",
    quote:
      "A Josi conduziu toda a negociação com uma transparência que eu nunca tinha visto antes. Me senti segura em cada etapa do processo.",
    photo: unsplash("1573496359142-b8d87734a5a2"),
  },
  {
    name: "Ricardo Almeida",
    city: "Ipatinga, MG",
    quote:
      "Atendimento rápido, personalizado e extremamente profissional. Encontramos o imóvel ideal em menos de um mês.",
    photo: unsplash("1519085360753-af0119f7cbe7"),
  },
  {
    name: "Camila e Bruno Torres",
    city: "Prado, BA",
    quote:
      "Compramos nossa primeira casa com a orientação da Josi e não poderia ter sido uma experiência melhor. Recomendamos de olhos fechados.",
    photo: unsplash("1544005313-94ddf0286df2"),
  },
];
