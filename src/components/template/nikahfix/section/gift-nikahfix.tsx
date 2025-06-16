"use client";

// ** Import React
import React, { useState } from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { INikahfixGift } from "@/types/nikahfix";

export default function GiftNikahfix({ data }: { data: INikahfixGift }) {
  const [copied, setCopied] = useState(false);

  const handleCopyClick = () => {
    navigator.clipboard.writeText(data.rekening);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      className="px-6 pt-28 h-screen  space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <Image
        src={`${BASE_URL_NIKAHFIX}/icons/gift.svg`}
        alt="gift"
        width={72}
        height={84}
        className="mx-auto"
      />

      <div className="space-y-2">
        <h1 className="text-center font-nikahfix text-[24px] font-semibold">
          WEEDING GIFT
        </h1>

        <p className="text-center text-[16px]">
          Terima kasih telah menambah semangat kegembiraan pernikahan kami
          dengan kehadiran dan hadiah indah Anda.
        </p>
      </div>

      <div className="bg-[url('/assets/images/nikahfix/contens/bg-card.png')] bg-no-repeat bg-center bg-contain max-w-[310px] h-[184px] mx-auto py-5 px-6 flex flex-col justify-between">
        <Image
          src={`${BASE_URL_NIKAHFIX}/logo/bca.svg`}
          alt="bg-card"
          width={80}
          height={41}
        />

        <div className="space-y-1">
          <h1 className="font-bold text-shadow-md text-[16px]">
            {data.rekening}
          </h1>

          <button
            onClick={handleCopyClick}
            className="bg-white/30 text-white font-semibold text-[12px] py-1 px-3 shadow-lg rounded-3xl"
          >
            {copied ? "Tersalin!" : "Salin Rekening"}
          </button>
        </div>

        <div className="flex justify-between font-medium">
          <h1 className=" text-[14px]">an {data.an}</h1>

          <p className="text-[12px]">20/06</p>
        </div>
      </div>
    </section>
  );
}
