import type { BioClient } from "./types";

export const arianeDecoracao: BioClient = {
  slug: "ariane-decoracao",
  name: "Ariane Decoração e Salão",
  tagline: "Salão de festas e decoração no Xaxim, Curitiba",
  avatar: { src: "/ariane-decoracao/logo-nome.png", alt: "Logo de Ariane Decoração e Salão" },
  favicon: "/ariane-decoracao/logo-nome.png",
  whatsapp: "5541999002016",
  instagram: "ariane.decoracao",
  question: "O que você precisa pra sua festa?",
  actions: [
    {
      title: "Salão e decoração",
      description: "O espaço e a mesa decorada, tudo pronto no dia.",
      icon: "star",
      message: "Oi Ariane! Vim pelo link da bio e quero um orçamento do salão com decoração. A data que eu pensei é: ",
    },
    {
      title: "Alugar o salão",
      description: "Espaço amplo no Xaxim pra aniversário, chá e confraternização.",
      icon: "calendar",
      message: "Oi Ariane! Vim pelo link da bio e quero um orçamento pra alugar o salão. A data que eu pensei é: ",
    },
    {
      title: "Contratar a decoração",
      description: "Mesa temática montada no salão ou no local da sua festa.",
      icon: "cake",
      message: "Oi Ariane! Vim pelo link da bio e quero um orçamento de decoração. O tema e a data que eu pensei são: ",
    },
    {
      title: "Consultar uma data",
      description: "Veja se o dia que você quer ainda está livre.",
      icon: "calendar",
      message: "Oi Ariane! Vim pelo link da bio e queria saber se o salão está livre no dia: ",
    },
  ],
  gallery: [
    { src: "/ariane-decoracao/salao.jpg", alt: "Salão de festas da Ariane com mesas arrumadas e decoração ao fundo" },
    { src: "/ariane-decoracao/festa-1.jpg", alt: "Mesa de chá de bebê com tema de cerejas e balões" },
    { src: "/ariane-decoracao/festa-2.jpg", alt: "Mesa de bolo com arco de flores brancas e folhagem" },
    { src: "/ariane-decoracao/festa-3.jpg", alt: "Decoração de aniversário de 60 anos em dourado e rosé" },
  ],
  galleryLabel: "Festas e decorações da Ariane",
  proof: ["5,0 no Google", "72 avaliações", "11,6 mil seguidores"],
  address: {
    label: "Rua Ayrton Pizzatto Gusi, 751 · Xaxim",
    mapsQuery: "Rua Ayrton Pizzatto Gusi, 751, Xaxim, Curitiba, PR",
  },
  theme: {
    bg: "#fdf8f2",
    surface: "#ffffff",
    text: "#2a1712",
    muted: "#5e4a42",
    border: "#ecdccf",
    accent: "#a8322d",
    onAccent: "#ffffff",
    accentSoft: "#f6e1da",
    headingFont: "rounded",
    pattern: "balloons",
  },
};
