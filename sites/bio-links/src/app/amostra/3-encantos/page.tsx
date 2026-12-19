import { icons } from "../../3-encantos/icons";
import Party from "../../3-encantos/party";
export const metadata = {
  icons,
  title: "3 Encantos | Salão e buffet infantil em Curitiba",
  description: "Conheça o salão, assista aos vídeos e veja festas realizadas pela 3 Encantos em Curitiba.",
  openGraph: {
    locale: "pt_BR",
    images: ["https://link-da-bio-pdac.vercel.app/3-encantos/album/bolo.jpg"],
  },
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Party />;
}
