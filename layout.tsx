import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Professionelle Asllani | Garten & Hauspflege in Dortmund",
  description:
    "Ihr zuverlässiger Partner für Gartenpflege, Renovierungen, Reinigung in Dortmund. Zuverlässig · Gründlich · Flexibel - für Privat & Gewerbe.",
  keywords: [
    "Gartenpflege Dortmund",
    "Hauspflege Dortmund",
    "Rasenmähen",
    "Hecken schneiden",
    "Renovierung",
    "Reinigung",
    "Hausmeisterservice",
    "Professionelle Asllani",
  ],
  authors: [{ name: "Professionelle Asllani" }],
  openGraph: {
    title: "Professionelle Asllani | Garten & Hauspflege in Dortmund",
    description:
      "Ihr zuverlässiger Partner für Gartenpflege, Renovierungen, Reinigung in Dortmund.",
    type: "website",
    locale: "de_DE",
    siteName: "Professionelle Asllani",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
