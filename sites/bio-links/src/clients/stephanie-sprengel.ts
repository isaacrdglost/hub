import type { BioClient } from "./types";

export const stephanieSprengel: BioClient = {
  slug: "stephanie-sprengel",
  name: "Stephanie Sprengel",
  tagline: "Corretora de imóveis · Foco em Pinhais",
  avatar: { src: "/stephanie-sprengel/rosto.jpg", alt: "Foto de Stephanie Sprengel" },
  monogram: "SS",
  whatsapp: "5541997488335",
  instagram: "stephanie.sprengel.corretora",
  question: "Qual é o seu próximo passo?",
  actions: [
    {
      title: "Quero comprar um imóvel",
      description: "Me conta a região e o valor, e eu separo as opções certas pra você.",
      icon: "search",
      message:
        "Olá Stephanie! Vim pelo link da bio e quero comprar um imóvel.\n\nRegião: \nFaixa de valor: \nQuando pretendo comprar: ",
    },
    {
      title: "Quero vender meu imóvel",
      description: "Negociação segura e estratégica, do anúncio à assinatura.",
      icon: "key",
      message:
        "Olá Stephanie! Vim pelo link da bio e quero vender meu imóvel.\n\nBairro ou condomínio: \nTipo de imóvel: \nValor que imagino: ",
    },
    {
      title: "Quero alugar",
      description: "Casas e apartamentos pra morar com tranquilidade.",
      icon: "home",
      message:
        "Olá Stephanie! Vim pelo link da bio e quero alugar um imóvel.\n\nRegião: \nValor por mês: \nQuando pretendo mudar: ",
    },
    {
      title: "Ver imóveis em vídeo",
      description: "Visite por dentro comigo no Instagram.",
      icon: "camera",
      href: "https://www.instagram.com/stephanie.sprengel.corretora/",
    },
  ],
  gallery: [
    { src: "/stephanie-sprengel/imovel-1.jpg", alt: "Stephanie na cozinha integrada de uma casa à venda" },
    { src: "/stephanie-sprengel/imovel-2.jpg", alt: "Espaço gourmet de uma casa térrea em condomínio" },
    { src: "/stephanie-sprengel/imovel-3.jpg", alt: "Sala decorada de um apartamento" },
  ],
  galleryLabel: "Imóveis apresentados pela Stephanie",
  proof: ["Casa Encontra Imobiliária · CRECI J-11052", "15 anos de bagagem corporativa", "Engenharia e MBA"],
  theme: {
    bg: "#f5eddf",
    surface: "#fdf8ee",
    text: "#172231",
    muted: "#555249",
    border: "#e2d5be",
    accent: "#233a58",
    onAccent: "#fdf8ee",
    accentSoft: "#ebe0cb",
    highlight: "#d9a441",
    headingFont: "serif",
    pattern: "streets",
  },
};
