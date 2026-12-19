import { icons } from "./icons";
import Party from "./party";
export const metadata = {
  icons,
  title: "3 Encantos | Orçamentos e visitas",
  description: "Consulte uma data para sua festa e conheça a 3 Encantos no Alto Boqueirão, em Curitiba.",
  openGraph: {
    locale: "pt_BR",
    images: ["https://link-da-bio-pdac.vercel.app/3-encantos/album/frutinhas.jpg"],
  },
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Party bio />;
}
