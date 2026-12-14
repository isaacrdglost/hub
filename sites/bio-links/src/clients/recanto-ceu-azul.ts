import type { BioClient } from "./types";

const ask = (tipo: string): string =>
  `Olá! Vim pelo link da bio e quero um orçamento de ${tipo}.\n\nData do evento: \nNúmero de pessoas: \nServiços que quero contratar: `;

export const recantoCeuAzul: BioClient = {
  slug: "recanto-ceu-azul",
  name: "Recanto Céu Azul",
  tagline: "Chácara para eventos · São José dos Pinhais",
  avatar: { src: "/recanto-ceu-azul/logo-bio.png", alt: "Logo do Recanto Céu Azul" },
  favicon: "/recanto-ceu-azul/logo-bio.png",
  monogram: "CA",
  whatsapp: "5541987108920",
  instagram: "recantoceuazuloficial",
  question: "Qual é o seu evento?",
  actions: [
    {
      title: "Casamento",
      description: "Cerimônia no gazebo e festa no salão.",
      icon: "rings",
      message: ask("casamento"),
    },
    {
      title: "15 anos ou aniversário",
      description: "Espaço para a família toda.",
      icon: "cake",
      message: ask("15 anos ou aniversário"),
    },
    {
      title: "Formatura",
      description: "Salão amplo para a turma e os convidados.",
      icon: "cap",
      message: ask("formatura"),
    },
    {
      title: "Evento de empresa",
      description: "Confraternizações e encontros corporativos.",
      icon: "briefcase",
      message: ask("evento de empresa"),
    },
    {
      title: "Conhecer o espaço",
      description: "Fotos, estrutura e perguntas frequentes.",
      icon: "home",
      href: "https://isaac-paginas-de-conversao.vercel.app/amostra/recanto-ceu-azul",
    },
  ],
  gallery: [
    { src: "/recanto-ceu-azul/gazebo.jpg", alt: "Gazebo de madeira para cerimônia ao ar livre" },
    { src: "/recanto-ceu-azul/casamento-jardim.jpg", alt: "Noivos comemorando no jardim" },
    { src: "/recanto-ceu-azul/painel-15-anos.jpg", alt: "Painel de flores de uma festa de 15 anos" },
    { src: "/recanto-ceu-azul/mesa-posta.jpg", alt: "Mesa posta com arranjo de flores no salão" },
  ],
  galleryLabel: "Eventos no Recanto Céu Azul",
  proof: ["4,7 no Google · 332 avaliações", "Até 400 convidados", "Um evento por dia"],
  address: {
    label: "Rua Francisco Burakowski, 1688 · Miringuava",
    mapsQuery: "Recanto Céu Azul, Rua Francisco Burakowski 1688, São José dos Pinhais",
  },
  theme: {
    bg: "#f4f3ea",
    surface: "#fdfcf7",
    text: "#22251a",
    muted: "#55584a",
    border: "#dedbc8",
    accent: "#505926",
    onAccent: "#ffffff",
    accentSoft: "#e9e8d6",
    highlight: "#bea500",
    headingFont: "serif",
    pattern: "leaves",
  },
};
