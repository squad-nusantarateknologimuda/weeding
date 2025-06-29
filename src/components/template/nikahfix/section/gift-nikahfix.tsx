"use client";

// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** Import Hooks
import { useCopy } from "@/hooks/use-copy";

// ** Import Types
import { INikahfixGift } from "@/types/nikahfix.type";

export default function GiftNikahfix({ data }: { data: INikahfixGift[] }) {
  const { copied, handleCopy, copiedIndex } = useCopy();

  return (
    <section
      className="px-6 pt-28 h-screen  space-y-14 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="space-y-4">
        <AnimatedZoom>
          <Image
            src={`${BASE_URL_NIKAHFIX}/icons/gift.svg`}
            alt="gift"
            width={72}
            height={84}
            className="mx-auto"
          />
        </AnimatedZoom>

        <div className="space-y-2">
          <AnimatedZoom>
            <h1 className="text-center font-nikahfix text-[24px] font-semibold">
              WEEDING GIFT
            </h1>
          </AnimatedZoom>

          <AnimatedZoom>
            <p className="text-center text-[16px]">
              Terima kasih telah menambah semangat kegembiraan pernikahan kami
              dengan kehadiran dan hadiah indah Anda.
            </p>
          </AnimatedZoom>
        </div>
      </div>

      {data.map((item, index) => (
        <AnimatedZoom delay={0.8 + index * 0.1} key={index}>
          <div className="max-w-[310px] h-[190px] mx-auto py-5 px-6 flex flex-col justify-between rounded-[30px] bg-gradient-to-r from-gray-600 to-red-800 shadow-xl text-slate-100 ">
            <h1 className="text-[18px] font-bold font-nikahfix text-gray-200">
              {item.type === "bank" ? "Bank -" : "E-Wallet -"} {item.bank}
            </h1>

            <div className="space-y-1">
              <h1 className="font-mono font-bold tracking-wider text-[19px] text-white">
                {item.rekening.replace(/(.{4})/g, "$1-").replace(/-$/, "")}
              </h1>

              <button
                onClick={() => handleCopy(item.rekening, index)}
                className="bg-white/20 backdrop-blur-sm text-white font-semibold text-[12px] py-1.5 px-4 shadow-lg rounded-full hover:bg-white/30 transition-colors"
              >
                {copied && copiedIndex === index
                  ? "Tersalin!"
                  : item.type === "bank"
                  ? "Salin Rekening"
                  : "Salin Nomer"}
              </button>
            </div>

            <div className="flex justify-between items-end font-medium">
              <h1 className="text-[14px]  tracking-wide text-gray-300">
                an {item.an}
              </h1>

              <p className="text-[12px] font-mono text-gray-300">20/06</p>
            </div>
          </div>
        </AnimatedZoom>
      ))}
    </section>
  );
}
