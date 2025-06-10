// ** Import React
import React from "react";

// ** Import Next
import { Metadata } from "next";

// ** Import Components
import BaseTempalte from "@/components/template/base";

// ** Import Constants
import { userDummay } from "@/constans/data-dummy";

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

export default async function Home() {
  const findUser = userDummay.find((user) => user.id === 3);
  return (
    <div>
      <BaseTempalte data={findUser} />
    </div>
  );
}
