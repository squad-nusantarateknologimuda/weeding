// ** Import React
import React from "react";

// ** Import Next
import { Metadata } from "next";

// ** Import Components
import BaseTempalte from "@/components/template/base";

// ** Import Types
import { getDataCustomer, getDataGuest } from "@/actions/supbase.action";
import { Guest } from "@/types/guest.type";
import { redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string }>;
}): Promise<Metadata> {
  const { key } = await params;
  const findUser = await getDataCustomer(key);

  if (!findUser || !findUser.data.metadata) {
    return {
      title: "Undangan Pernikahan",
      description: "Undangan Pernikahan Digital",
      metadataBase: new URL("https://wedesignku.com"),
    };
  }

  return {
    title: findUser.data.metadata.title,
    description: findUser.data.metadata.description,
    metadataBase: new URL("https://wedesignku.com"),
    openGraph: {
      title: findUser.data.metadata.title,
      description: findUser.data.metadata.description,
      type: "website",
      locale: "id_ID",
      siteName: "wedesignku",
      url: "https://wedesignku.com/",
      images: [
        {
          url: findUser.data.metadata.image,
          width: 1200,
          height: 630,
          alt: findUser.data.metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: findUser.data.metadata.title,
      description: findUser.data.metadata.description,
      images: [
        {
          url: findUser.data.metadata.image,
          width: 1200,
          height: 630,
          alt: findUser.data.metadata.title,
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

export default async function Home({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;

  const data = await getDataCustomer(key);

  const guest = await getDataGuest(key);

  if (!data) return redirect("/");

  return (
    <div>
      <BaseTempalte
        data={data?.data as { template: string }}
        guest={guest as Guest[]}
      />
    </div>
  );
}
