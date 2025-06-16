// ** Import React
import React from "react";

// ** Import Next
import { Metadata } from "next";

// ** Import Components
import BaseTempalte from "@/components/template/base";
import { DB } from "@/data/db";

// ** Import Constants

export async function generateMetadata(): Promise<Metadata> {
  const findUser = DB.find((user) => user.name === "riska-dan-boby");

  if (!findUser || !findUser.metadata) {
    return {
      title: "Undangan Pernikahan",
      description: "Undangan Pernikahan Digital",
      metadataBase: new URL("https://wedesignku.com"),
    };
  }

  return {
    title: findUser.metadata.title,
    description: findUser.metadata.description,
    metadataBase: new URL("https://wedesignku.com"),
    openGraph: {
      title: findUser.metadata.title,
      description: findUser.metadata.description,
      type: "website",
      locale: "id_ID",
      siteName: "wedesignku",
      url: "https://wedesignku.com/",
      images: [
        {
          url: findUser.metadata.image,
          width: 1200,
          height: 630,
          alt: findUser.metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: findUser.metadata.title,
      description: findUser.metadata.description,
      images: [
        {
          url: findUser.metadata.image,
          width: 1200,
          height: 630,
          alt: findUser.metadata.title,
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
}

export default async function Home() {
  const findUser = DB.find((user) => user.name === "riska-dan-boby");
  return (
    <div>
      <BaseTempalte data={findUser as { template: string }} />
    </div>
  );
}
