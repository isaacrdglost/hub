import { DM_Serif_Display, Fredoka, Nunito_Sans } from "next/font/google";

export const body = Nunito_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
export const rounded = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-rounded", display: "swap" });
export const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });
