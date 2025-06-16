// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { INikahfixSection2 } from "@/types/nikahfix";

export default function NewsNikahfix({ data }: { data: INikahfixSection2 }) {
  return (
    <section
      className=" pt-10 px-6 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <h1 className="font-nikahfix font-semibold text-[24px]">BREAKING NEWS</h1>

      <Image
        src={data.image}
        alt="breaking-news"
        width={300}
        height={300}
        className="w-full  object-cover"
      />

      <div
        dangerouslySetInnerHTML={{ __html: data.text }}
        className="space-y-6 font-nikahfix text-[16px]"
      />
    </section>
  );
}
