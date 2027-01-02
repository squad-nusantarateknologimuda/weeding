"use client";

import React from "react";

import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { BotanicalBlueDataType } from "@/types/botanical-blue.type";

import {
  BotanicalCornerOrnament,
  BotanicalDivider,
  RusticArchOrnament,
} from "./ornaments-botanical-blue";

interface ClosingBotanicalBlueProps {
  closing: BotanicalBlueDataType["closing"];
  pengantin: string;
}

/**
 * Warm gratitude closing section & subtle rustic signature footer with bottom navbar spacing.
 */
export default function ClosingBotanicalBlue({
  closing,
  pengantin,
}: ClosingBotanicalBlueProps) {
  return (
    <footer
      className="relative overflow-hidden px-6 pt-12 pb-24 text-center"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.cream }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#8B6F56]/25 bg-[#FAF6EE] px-6 py-9 shadow-xs">
        <BotanicalCornerOrnament position="top-left" />
        <BotanicalCornerOrnament position="top-right" />

        <div className="relative z-10">
          <RusticArchOrnament className="mb-1 h-24 w-44" />

          <p className="font-sans-pro text-[11px] font-semibold uppercase tracking-[0.22em] text-[#596C60]">
            Wassalamu&apos;alaikum Wr. Wb.
          </p>
          <h2 className="mt-1.5 font-newsreader text-3xl font-medium text-[#0D3663]">
            {closing.heading}
          </h2>

          <p className="mx-auto mt-3 max-w-xs font-sans-pro text-xs leading-relaxed text-[#5B615D]">
            {closing.message}
          </p>

          {closing.subMessage && (
            <p className="mt-4 font-sans-pro text-[11px] font-medium text-[#8B6F56]">
              {closing.subMessage}
            </p>
          )}

          <BotanicalDivider className="mt-4" />

          <p className="font-photograph text-4xl leading-none text-[#0D3663]">
            {pengantin}
          </p>
        </div>
      </div>

      <p className="mt-6 font-sans-pro text-[11px] tracking-wide text-[#5B615D]/80">
        Undangan Ngunduh Mantu • {pengantin}
      </p>
    </footer>
  );
}
