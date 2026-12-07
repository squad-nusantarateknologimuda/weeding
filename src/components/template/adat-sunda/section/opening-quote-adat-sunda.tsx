import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { SundaEmblemDivider, SundaMotifBorder } from "./ornaments-adat-sunda";

const DEFAULT_QUOTE =
  '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."';

/**
 * Opening quote section displaying couple initials and Quranic verse.
 */
export default function OpeningQuoteAdatSunda({
  backgroundImage,
  brideName,
  groomName,
  quoteText = DEFAULT_QUOTE,
  quoteRef = "Q.S Ar-Rum : 21",
}: {
  backgroundImage: string;
  brideName: string;
  groomName: string;
  quoteText?: string;
  quoteRef?: string;
}) {
  const firstInitial = brideName.trim().charAt(0).toUpperCase() || "C";
  const secondInitial = groomName.trim().charAt(0).toUpperCase() || "A";

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-white px-6 pb-16 pt-20 text-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
      />
      <SundaMotifBorder position="top" />
      <SundaMotifBorder position="bottom" />

      <div className="relative z-[2]">
        <AnimatedZoom type="zoomIn">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span
              className="font-newsreader text-[40px] font-bold"
              style={{ color: COLORS_ADAT_SUNDA.primary }}
            >
              {firstInitial}
            </span>
            <SundaEmblemDivider />
            <span
              className="font-newsreader text-[40px] font-bold"
              style={{ color: COLORS_ADAT_SUNDA.primary }}
            >
              {secondInitial}
            </span>
          </div>
        </AnimatedZoom>

        <AnimatedZoom delay={0.15} type="zoomInUp">
          <p className="mb-2 text-[13px] italic leading-[1.85] text-[#555555]">
            {quoteText}
          </p>
          <p className="text-[12px] text-[#888888]">{quoteRef}</p>
        </AnimatedZoom>
      </div>
    </section>
  );
}
