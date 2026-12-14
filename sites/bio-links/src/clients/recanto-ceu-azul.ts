import type { BioClient } from "./types";

const ask = (tipo: string): string =>
  `Olá! Vim pelo link da bio e quero um orçamento de ${tipo}.\n\nData do evento: \nNúmero de pessoas: \nServiços que quero contratar: `;

export const recantoCeuAzul: BioClient = {
  slug: "recanto-ceu-azul",
  name: "Recanto Céu Azul",
  tagline: "Chácara para eventos · São José dos Pinhais",
  avatar: { src: "/recanto-ceu-azul/folha.png", alt: "Folha do logo do Recanto Céu Azul" },
  favicon: "/recanto-ceu-azul/folha.png",
  monogram: "CA",
  whatsapp: "5541987108920",
  instagram: "recantoceuazuloficial",
  facebook: "RecantoCeuAzul",
  casamentos: "https://www.casamentos.com.br/chacara-casamento/recanto-ceu-azul--e122556",
  google: {
    score: 4.7,
    count: 332,
    url: "https://maps.google.com/maps?cid=14169365746073509280",
    reviewUrl: "https://maps.google.com/maps?cid=14169365746073509280",
  },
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
  proof: ["Até 400 convidados", "Um evento por dia"],
  address: {
    label: "Rua Francisco Burakowski, 1688 · Miringuava",
    mapsQuery: "Recanto Céu Azul, Rua Francisco Burakowski 1688, São José dos Pinhais",
  },
  theme: {
    bg: "#b3ad5f",
    surface: "#fbf8ec",
    text: "#1f210d",
    muted: "#33351a",
    border: "#d9d3ae",
    accent: "#505926",
    onAccent: "#ffffff",
    accentSoft: "#efebcf",
    highlight: "#ffd25a",
    headingFont: "serif",
    pattern: "vines",
  },
};
