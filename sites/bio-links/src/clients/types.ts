export type IconName = "cake" | "baby" | "briefcase" | "calendar" | "home" | "key" | "chart" | "search" | "camera" | "star" | "rings" | "cap";

export interface BioAction {
  title: string;
  description: string;
  icon: IconName;
  /** Opens WhatsApp with this text ready to send. */
  message?: string;
  /** External link, used when the action is not a WhatsApp message. */
  href?: string;
}

export interface BioTheme {
  /** Page background. */
  bg: string;
  /** Cards and secondary buttons. */
  surface: string;
  text: string;
  muted: string;
  border: string;
  /** Primary button and highlights. */
  accent: string;
  /** Text on top of the accent color. */
  onAccent: string;
  /** Soft tint behind icons. */
  accentSoft: string;
  /** Second brand color for small details: photo ring, pill outlines and the main button. */
  highlight?: string;
  headingFont: "rounded" | "serif";
  /** Background texture drawn from the client's work. Each client gets one no other client uses. */
  pattern: "confetti" | "blueprint" | "balloons" | "skyline" | "streets" | "vines";
}

export interface BioClient {
  slug: string;
  name: string;
  tagline: string;
  avatar?: { src: string; alt: string };
  /** Shown in place of a photo when there is none, and in the tab icon. */
  monogram?: string;
  /** Tab icon. Use the logo when there is one; without it the tab shows the initials. */
  favicon?: string;
  whatsapp: string;
  instagram: string;
  /** Facebook profile path, e.g. "viviane.correia.sjp". */
  facebook?: string;
  /** Casamentos.com.br listing URL, shown as an icon next to the other profiles. */
  casamentos?: string;
  /** Google rating, shown under the tagline. `reviewUrl` adds an "Avaliar no Google" link at the bottom. */
  google?: { score: number; count: number; url: string; reviewUrl?: string };
  /** Highlighted link to the client's website, shown above the actions. */
  site?: { title: string; description: string; href: string };
  /** Extra people the visitor can message directly, listed after the main actions. */
  team?: { name: string; phone: string }[];
  question: string;
  actions: BioAction[];
  gallery?: { src: string; alt: string }[];
  /** Screen reader label for the photo strip, e.g. "Festas no salão". */
  galleryLabel?: string;
  proof?: string[];
  quote?: { text: string; author: string };
  address?: { label: string; mapsQuery: string };
  theme: BioTheme;
}
