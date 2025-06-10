import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "react-hot-toast";

// ** Import Constants
import {
  FONT_NIKAHFIX,
  FONT_NIKAHFIX_2,
  FONT_NEWSREADER,
  FONT_BLACKSWORD,
  FONT_ROYALEXQUISITE,
  FONT_JAVANESE,
  FONT_PHOTOGRAPH,
  FONT_SANSPRO,
  FONT_GHOST,
  FONT_SINGLET,
  FONT_TIMES,
  FONT_BRITANY,
  FONT_WALLYOZ,
  FONT_BEBAS_NEUE,
  FONT_LIBRE,
  FONT_SCHIB,
  FONT_MINNION,
  FONT_ABE,
  FONT_PARADISE,
} from "@/constans/fonts";
import LoadingWrapper from "@/components/loading-wrapper";

export const metadata: Metadata = {
  title: "Undangan Pernikahan Cindra & Dian - 21 Juni 2025",
  description:
    "Dengan memohon ridho dan rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara pernikahan Cindra Mustika & Dian Septiorini yang akan diselenggarakan pada Sabtu, 21 Juni 2025 di Gedung Gelanggang Remaja Pulogadung, Jakarta Timur.",
  keywords:
    "undangan pernikahan, wedding invitation, Cindra Mustika, Dian Septiorini, pernikahan 2025, jakarta timur",
  authors: [{ name: "Cindra & Dian" }],
  openGraph: {
    title: "Undangan Pernikahan Cindra & Dian - 21 Juni 2025",
    description:
      "Dengan memohon ridho dan rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara pernikahan Cindra Mustika & Dian Septiorini yang akan diselenggarakan pada Sabtu, 21 Juni 2025 di Gedung Gelanggang Remaja Pulogadung, Jakarta Timur.",
    type: "website",
    locale: "id_ID",
    siteName: "Undangan Pernikahan Cindra & Dian",
    url: "https://wedesignku.com/",
    images: [
      {
        url: "/assets/images/cindra/contents/gallery/GALERI 6.webp",
        width: 1200,
        height: 630,
        alt: "Undangan Pernikahan Cindra & Dian",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Undangan Pernikahan Cindra & Dian - 21 Juni 2025",
    description:
      "Dengan memohon ridho dan rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara pernikahan Cindra Mustika & Dian Septiorini yang akan diselenggarakan pada Sabtu, 21 Juni 2025 di Gedung Gelanggang Remaja Pulogadung, Jakarta Timur.",
    images: [
      {
        url: "/assets/images/cindra/contents/gallery/GALERI 6.webp",
        width: 1200,
        height: 630,
        alt: "Undangan Pernikahan Cindra & Dian",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "wedesignku.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "light only" }}>
      <head>
        <meta name="color-scheme" content="light"></meta>
      </head>
      <body
        style={{
          colorScheme: "light only",
        }}
        className={`antialiased text-black ${FONT_NIKAHFIX.variable} ${FONT_NIKAHFIX_2.variable} ${FONT_NEWSREADER.variable} ${FONT_BLACKSWORD.variable} ${FONT_ROYALEXQUISITE.variable} ${FONT_JAVANESE.variable} ${FONT_PHOTOGRAPH.variable} ${FONT_SANSPRO.variable} ${FONT_GHOST.variable} ${FONT_SINGLET.variable} ${FONT_TIMES.variable} ${FONT_BRITANY.variable} ${FONT_WALLYOZ.variable} ${FONT_BEBAS_NEUE.variable} ${FONT_LIBRE.variable} ${FONT_SCHIB.variable} ${FONT_MINNION.variable} 
         ${FONT_ABE.variable} ${FONT_PARADISE.variable}`}
      >
        <LoadingWrapper>{children}</LoadingWrapper>

        <Toaster />
      </body>
    </html>
  );
}
