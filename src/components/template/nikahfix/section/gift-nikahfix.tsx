"use client";

// ** Import React
import React, { useState } from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { INikahfixGift } from "@/types/nikahfix.type";

// ** Import Animation
import AnimatedMotion from "@/components/animation/animated-motion";

export default function GiftNikahfix({ data }: { data: INikahfixGift[] }) {
  const [copied, setCopied] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(0);

  const handleCopyClick = (rekening: string, index: number) => {
    navigator.clipboard.writeText(rekening);
    setCopied(true);
    setCopiedIndex(index);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      className="px-6 pt-28 h-screen  space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedMotion duration={2}>
        <Image
          src={`${BASE_URL_NIKAHFIX}/icons/gift.svg`}
          alt="gift"
          width={72}
          height={84}
          className="mx-auto"
        />
      </AnimatedMotion>

      <div className="space-y-2">
        <AnimatedMotion duration={2}>
          <h1 className="text-center font-nikahfix text-[24px] font-semibold">
            WEEDING GIFT
          </h1>
        </AnimatedMotion>

        <AnimatedMotion duration={2}>
          <p className="text-center text-[16px]">
            Terima kasih telah menambah semangat kegembiraan pernikahan kami
            dengan kehadiran dan hadiah indah Anda.
          </p>
        </AnimatedMotion>
      </div>

      {data.map((item, index) => (
        <AnimatedMotion duration={2 + index * 0.1} key={index}>
          <div className="max-w-[310px] h-[190px] mx-auto py-5 px-6 flex flex-col justify-between rounded-[30px] bg-gradient-to-r from-gray-600 to-red-800 shadow-xl text-slate-100 ">
            <h1 className="text-[18px] font-bold font-nikahfix text-gray-200">
              Bank {item.bank}
            </h1>

            <div className="space-y-1">
              <h1 className="font-mono font-bold tracking-wider text-[19px] text-white">
                {item.rekening}
              </h1>

              <button
                onClick={() => handleCopyClick(item.rekening, index)}
                className="bg-white/20 backdrop-blur-sm text-white font-semibold text-[12px] py-1.5 px-4 shadow-lg rounded-full hover:bg-white/30 transition-colors"
              >
                {copied && copiedIndex === index
                  ? "Tersalin!"
                  : "Salin Rekening"}
              </button>
            </div>

            <div className="flex justify-between items-end font-medium">
              <h1 className="text-[14px]  tracking-wide text-gray-300">
                an {item.an}
              </h1>

              <p className="text-[12px] font-mono text-gray-300">20/06</p>
            </div>
          </div>
        </AnimatedMotion>
      ))}
    </section>
  );
}
