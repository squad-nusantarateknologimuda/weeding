// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { INikahfixSection1 } from "@/types/nikahfix";

export default function BannerNikahfix({
  data,
  pengantin,
}: {
  data: INikahfixSection1;
  pengantin: string;
}) {
  return (
    <section
      id="nav"
      className="h-[550px] relative flex flex-col justify-end px-6 py-7 gap-4 font-nikahfix"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={data.image}
          alt="banner background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70" />
      </div>

      <div className="relative z-10">
        <Image
          src={`${BASE_URL_NIKAHFIX}/logo/nikahfix.svg`}
          alt="logo"
          width={190}
          height={90}
        />
      </div>

      <div
        className="relative z-10 font-semibold text-[28px] font-nikahfix"
        style={{ color: COLORS_NIKAHFIX.white }}
      >
        <h1>{pengantin}: </h1>
        <h1>Sebelum Hari Pernikahan</h1>
      </div>

      <div className="relative z-10 space-y-3">
        <div
          className="flex items-center gap-2"
          style={{ color: COLORS_NIKAHFIX.white }}
        >
          <div
            style={{
              backgroundColor: COLORS_NIKAHFIX.red,
            }}
            className="py-2 px-4 font-medium rounded-3xl text-[14px] font-nikahfix"
          >
            Coming Soon
          </div>

          <h1 className="font-semibold text-[15px] font-nikahfix">
            {data.tanggal}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {["#getmarried", "#nikahfix", "#wedding", "#romantic"].map((tag) => (
            <div
              key={tag}
              className="py-1 px-2 font-medium rounded-3xl text-[12px] font-nikahfix"
              style={{
                backgroundColor: COLORS_NIKAHFIX.gray,
                color: COLORS_NIKAHFIX.white,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
    </section>
  );
}
