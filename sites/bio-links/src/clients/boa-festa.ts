import type { BioClient } from "./types";

export const boaFesta: BioClient = {
  slug: "boa-festa",
  name: "Salão de Festas Boa Festa",
  tagline: "Fazenda Rio Grande · eventos das 10h às 21h",
  avatar: { src: "/boa-festa/logo.png", alt: "Logo do Salão de Festas Boa Festa" },
  favicon: "/boa-festa/logo.png",
  whatsapp: "5541996961097",
  instagram: "boafesta_fazenda",
  question: "Qual festa você quer fazer?",
  actions: [
    {
      title: "Aniversário",
      description: "Decoração, doces e o salão prontos pra festa. Peça seu orçamento.",
      icon: "cake",
      message: "Oi Fabi! Vim pelo link da bio e quero um orçamento de aniversário. A data que eu pensei é: ",
    },
    {
      title: "Chá de bebê ou chá revelação",
      description: "Um espaço preparado com carinho pra esse momento.",
      icon: "baby",
      message: "Oi Fabi! Vim pelo link da bio e quero um orçamento de chá de bebê/chá revelação. A data que eu pensei é: ",
    },
    {
      title: "Evento corporativo ou reunião",
      description: "Espaço para treinamentos, reuniões e confraternizações.",
      icon: "briefcase",
      message: "Oi Fabi! Vim pelo link da bio e quero um orçamento para evento corporativo/reunião. A data que eu pensei é: ",
    },
    {
      title: "Consultar uma data",
      description: "Veja se o dia que você quer ainda está livre.",
      icon: "calendar",
      message: "Oi Fabi! Vim pelo link da bio e queria saber se vocês têm a data livre: ",
    },
  ],
  gallery: [
    { src: "/boa-festa/festa-1.jpg", alt: "Mesa de aniversário com tema Hello Kitty no Salão Boa Festa" },
    { src: "/boa-festa/festa-2.jpg", alt: "Decoração de primeiro aniversário com tema safári" },
    { src: "/boa-festa/festa-3.jpg", alt: "Mesa de aniversário de 3 anos com balões coloridos" },
  ],
  galleryLabel: "Festas no salão",
  proof: ["4,8 no Google", "117 avaliações", "8 anos de festas"],
  quote: {
    text: "Já é a terceira festa da minha filha. Salão sempre impecável, e a Fabi é uma querida.",
    author: "Cliente no Google",
  },
  address: {
    label: "Av. Venezuela, 901 · Fazenda Rio Grande",
    mapsQuery: "Salão de Festas Boa Festa, Av. Venezuela, 901, Fazenda Rio Grande, PR",
  },
  theme: {
    bg: "#fcf6fa",
    surface: "#ffffff",
    text: "#22122a",
    muted: "#56435f",
    border: "#e9d0e2",
    accent: "#c81d74",
    onAccent: "#ffffff",
    accentSoft: "#f5dcef",
    headingFont: "rounded",
    pattern: "confetti",
  },
};
