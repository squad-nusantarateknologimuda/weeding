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
import { DB } from "@/data/db";
import { NikahfixResponse } from "@/types/nikahfix.type";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string }>;
}): Promise<Metadata> {
  const { key } = await params;
  let findUser = await getDataCustomer(key);

  // * Fallback to dummy data if database is not available
  if (!findUser) {
    const dummyData = DB.find((item) => item.name === key);
    if (dummyData) {
      findUser = {
        id: 0,
        name: dummyData.name,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        data: dummyData as any,
      } as any;
    }
  }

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
          width: 328,
          height: 200,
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
          width: 328,
          height: 200,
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

  let data = await getDataCustomer(key);
  let guest = await getDataGuest(key);

  // * Fallback to dummy data if database is not available or data not found
  if (!data) {
    const dummyData = DB.find((item) => item.name === key);
    if (dummyData) {
      // * Transform dummy data based on template type
      let transformedData: any = {
        ...dummyData,
        music: (dummyData as any).music || "", // * Add default music if not present
      };

      // * Transform gift to array format
      if (!Array.isArray(dummyData.gift)) {
        transformedData.gift = [
          {
            bank: "",
            an: (dummyData.gift as { an?: string })?.an || "",
            rekening: (dummyData.gift as { rekening?: string })?.rekening || "",
            type: "bank" as const,
          },
        ];
      }

      // * Transform section_6 based on template type
      if (
        dummyData.template === "Nikahfix" &&
        Array.isArray(dummyData.section_6)
      ) {
        transformedData.section_6 = {
          show: dummyData.section_6.length > 0,
          cerita: dummyData.section_6,
        };
      } else if (dummyData.template === "MobileElegant") {
        // * MobileElegant section_6 is already in correct format (gallery array)
        transformedData.section_6 = dummyData.section_6 || [];
      }

      data = {
        id: 0,
        name: dummyData.name,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        data: transformedData,
      } as any;
      guest = guest || [];
    } else {
      return redirect("/");
    }
  }

  return (
    <div>
      <BaseTempalte
        data={data?.data as { template: string }}
        guest={guest as Guest[]}
      />
    </div>
  );
}
