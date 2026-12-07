"use client";

import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { useCopy } from "@/hooks/use-copy";
import { AdatSundaGiftType } from "@/types/adat-sunda.type";

/**
 * Wedding Gift section with bronze-gold gradient bank cards and copy-to-clipboard action.
 */
export default function GiftAdatSunda({ data }: { data: AdatSundaGiftType[] }) {
  const { copied, copiedIndex, handleCopy } = useCopy();

  return (
    <section className="bg-white px-6 py-12 text-center">
      <AnimatedZoom type="zoomInUp">
        <h2 className="mb-2.5 font-britany text-[28px] text-[#333333]">
          Wedding Gift
        </h2>
        <p className="mb-5 text-[13px] leading-[1.75] text-[#666666]">
          Doa Restu Anda merupakan karunia yang sangat berarti bagi kami.
          <br />
          <br />
          Dan jika memberi adalah ungkapan tanda kasih, Anda dapat memberi
          melalui di bawah ini.
        </p>
      </AnimatedZoom>

      <div className="space-y-3.5">
        {data.map((item, index) => (
          <AnimatedZoom key={index} delay={index * 0.12} type="zoomInUp">
            <div
              className="relative overflow-hidden rounded-xl p-5 text-left"
              style={{
                background: `linear-gradient(135deg, ${COLORS_ADAT_SUNDA.gold} 0%, ${COLORS_ADAT_SUNDA.primary} 100%)`,
              }}
            >
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-[90px] w-[90px] rounded-full bg-white/10"
              />
              <p className="mb-1.5 text-[15px] font-bold text-white">
                {item.bank}
              </p>
              <p className="mb-1 font-mono text-[18px] font-bold tracking-[2px] text-white">
                {item.rekening}
              </p>
              <p className="mb-3.5 text-[13px] text-white/80">a.n {item.an}</p>

              <button
                type="button"
                onClick={() => handleCopy(item.rekening, index)}
                className="cursor-pointer rounded bg-white/90 px-4 py-2 text-[12px] font-bold transition-opacity hover:opacity-85"
                style={{ color: COLORS_ADAT_SUNDA.primary }}
              >
                {copied && copiedIndex === index ? "Tersalin!" : "Salin Nomor"}
              </button>
            </div>
          </AnimatedZoom>
        ))}
      </div>
    </section>
  );
}
