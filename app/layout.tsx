import { SocialLinks } from "./social";
import { Footer } from "./footer";
import { ConsultationDialog } from "./consultation-dialog";
import "./globals.css";

export const metadata = {
  title: "Vellora | Modern Exterior Cladding",
  description: "Explore Vellora WPC louvers and HPL panels for contemporary façades.",
  icons: { icon: "/logo.png" },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}<Footer/><SocialLinks/><ConsultationDialog/></body></html>;
}
