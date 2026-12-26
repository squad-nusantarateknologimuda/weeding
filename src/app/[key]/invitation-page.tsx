import React from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";

import BaseTempalte from "@/components/template/base";
import { getDataCustomer, getDataGuest } from "@/actions/supbase.action";
import { DB } from "@/data/db";
import { Guest } from "@/types/guest.type";

interface GenericCustomerResponse {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  data: {
    template: string;
    metadata?: {
      title: string;
      description: string;
      image: string;
    };
    music?: string;
    gift?: unknown;
    section_6?: unknown;
    [key: string]: unknown;
  };
}

/**
 * Resolve dummy customer data from local DB and normalize template shapes when Supabase has no record.
 */
function buildDummyCustomerResponse(key: string): GenericCustomerResponse | null {
  const dummyData = DB.find((item) => item.name === key);
  if (!dummyData) {
    return null;
  }

  const transformedData: Record<string, unknown> = {
    ...dummyData,
    music: (dummyData as Record<string, unknown>).music || "",
  };

  if (dummyData.gift && !Array.isArray(dummyData.gift)) {
    const giftObj = dummyData.gift as Record<string, unknown>;
    transformedData.gift = [
      {
        bank: "",
        an: (giftObj.an as string) || "",
        rekening: (giftObj.rekening as string) || "",
        type: "bank" as const,
      },
    ];
  }

  if (dummyData.template === "Nikahfix" && Array.isArray(dummyData.section_6)) {
    transformedData.section_6 = {
      show: dummyData.section_6.length > 0,
      cerita: dummyData.section_6,
    };
  } else if (dummyData.template === "MobileElegant") {
    transformedData.section_6 = dummyData.section_6 || [];
  }

  const now = new Date().toISOString();
  return {
    id: 0,
    name: dummyData.name,
    created_at: now,
    updated_at: now,
    data: transformedData as GenericCustomerResponse["data"],
  };
}

/**
 * Build OpenGraph/Twitter metadata for an invitation key from Supabase or dummy DB.
 */
export async function generateInvitationMetadata(key: string): Promise<Metadata> {
  const customerData = await getDataCustomer(key);
  const findUser =
    (customerData as GenericCustomerResponse | null) ??
    buildDummyCustomerResponse(key);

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

/**
 * Server component rendering the wedding template for a given invitation key.
 */
export async function InvitationPageView({
  customerKey,
}: {
  customerKey: string;
}) {
  const customerData = await getDataCustomer(customerKey);
  const data =
    (customerData as GenericCustomerResponse | null) ??
    buildDummyCustomerResponse(customerKey);
  const guest = (await getDataGuest(customerKey)) ?? [];

  if (!data) return redirect("/");

  return (
    <div>
      <BaseTempalte
        data={{ ...data.data, name: customerKey } as { template: string }}
        guest={guest as Guest[]}
      />
    </div>
  );
}
