import type { BioClient } from "./types";

export const vivianeCorreia: BioClient = {
  slug: "viviane-correia",
  name: "Viviane Correia",
  tagline: "Corretora de imóveis · Correia Imóveis SJP",
  avatar: { src: "/viviane-correia/logo.jpg", alt: "Logo de Viviane Correia, corretora de imóveis" },
  favicon: "/viviane-correia/logo.jpg",
  whatsapp: "5541997035942",
  instagram: "vivianecorreia.imoveis.sjp",
  question: "Como posso te ajudar com o seu imóvel?",
  actions: [
    {
      title: "Quero comprar",
      description: "Casas, sobrados e apartamentos em São José dos Pinhais.",
      icon: "search",
      message: "Olá Viviane! Vim pelo link da bio e quero comprar um imóvel. Estou procurando: ",
    },
    {
      title: "Quero alugar",
      description: "Me conta a região e o valor, e eu separo as opções.",
      icon: "key",
      message: "Olá Viviane! Vim pelo link da bio e quero alugar um imóvel. Estou procurando: ",
    },
    {
      title: "Quero vender meu imóvel",
      description: "Anuncie com quem conhece o mercado de SJP.",
      icon: "chart",
      message: "Olá Viviane! Vim pelo link da bio e quero vender meu imóvel. Ele fica no bairro: ",
    },
    {
      title: "Ver imóveis disponíveis",
      description: "Busca completa de venda e aluguel no site.",
      icon: "home",
      href: "https://www.correiaimoveissjp.com.br",
    },
  ],
  gallery: [
    { src: "/viviane-correia/imovel-1.jpg", alt: "Casa térrea com fachada de tijolinho e garagem" },
    { src: "/viviane-correia/imovel-2.jpg", alt: "Sala integrada com cozinha em apartamento decorado" },
    { src: "/viviane-correia/imovel-3.jpg", alt: "Prédio residencial novo com estacionamento" },
  ],
  galleryLabel: "Imóveis da Viviane",
  proof: ["CRECI 48030 PR", "Venda e locação em SJP"],
  theme: {
    bg: "#2b0b0d",
    surface: "#3a1316",
    text: "#f7ede2",
    muted: "#d5bfae",
    border: "#5a2a2c",
    accent: "#d4ae5f",
    onAccent: "#2b0b0d",
    accentSoft: "#4b1e20",
    headingFont: "serif",
    pattern: "sparkle",
  },
};
