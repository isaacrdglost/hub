import type { BioClient } from "./types";

export const thiagoBond: BioClient = {
  slug: "thiago-bond",
  name: "Thiago Bond",
  tagline: "Corretor de imóveis · Hauer, Boqueirão e Xaxim",
  avatar: { src: "/thiago-bond/rosto.jpg", alt: "Foto de Thiago Bond" },
  monogram: "TB",
  whatsapp: "5541996235763",
  instagram: "thiagobond.corretor",
  question: "Seu imóvel merece uma estratégia. Como posso te ajudar?",
  actions: [
    {
      title: "Quero vender meu imóvel",
      description: "Plano de venda em 90 dias, com estratégia além do anúncio.",
      icon: "key",
      message: "Olá Thiago! Vim pelo link da bio e quero vender meu imóvel. Ele fica no bairro: ",
    },
    {
      title: "Quero avaliar meu imóvel",
      description: "Descubra quanto o seu imóvel vale hoje no mercado.",
      icon: "chart",
      message: "Olá Thiago! Vim pelo link da bio e quero uma avaliação do meu imóvel. Ele fica no bairro: ",
    },
    {
      title: "Quero comprar no Hauer, Boqueirão ou Xaxim",
      description: "Me conta o que você procura e eu separo as opções.",
      icon: "search",
      message: "Olá Thiago! Vim pelo link da bio e quero comprar um imóvel. Estou procurando: ",
    },
    {
      title: "Ver imóveis vendidos",
      description: "Casos reais, como o imóvel vendido em 57 dias.",
      icon: "home",
      href: "https://www.instagram.com/thiagobond.corretor/",
    },
  ],
  proof: ["Plano de venda em 90 dias", "Vendido em 57 dias"],
  theme: {
    bg: "#0f0e0c",
    surface: "#1a1815",
    text: "#f4efe6",
    muted: "#b3a99a",
    border: "#2f2a22",
    accent: "#c9a55a",
    onAccent: "#15130f",
    accentSoft: "#2a2419",
    headingFont: "serif",
    pattern: "blueprint",
  },
};
