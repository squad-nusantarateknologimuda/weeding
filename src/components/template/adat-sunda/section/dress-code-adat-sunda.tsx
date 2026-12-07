import Image from "next/image";
import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { AdatSundaDressCodeType } from "@/types/adat-sunda.type";

/**
 * Dress Code guidance card styled in warm Sundanese cream and gold.
 */
export default function DressCodeAdatSunda({
  data,
}: {
  data: AdatSundaDressCodeType;
}) {
  return (
    <section
      className="px-6 py-12 text-center"
      style={{ backgroundColor: COLORS_ADAT_SUNDA.cream }}
    >
      <AnimatedZoom type="zoomInUp">
        <h2 className="mb-3 font-britany text-[28px] text-[#333333]">
          Dress Code
        </h2>
        <div
          className="mx-auto mb-6 h-px w-[60px]"
          style={{ backgroundColor: COLORS_ADAT_SUNDA.gold }}
        />
      </AnimatedZoom>

      <AnimatedZoom delay={0.15} type="zoomIn">
        <div
          className="mx-auto mb-5 h-44 w-44 overflow-hidden rounded-b-lg rounded-t-[88px] border-[3px]"
          style={{ borderColor: COLORS_ADAT_SUNDA.gold }}
        >
          <Image
            src={data.image}
            alt="Dress Code Adat Sunda"
            width={176}
            height={176}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </AnimatedZoom>

      <AnimatedZoom delay={0.25} type="zoomInUp">
        <p className="mx-auto max-w-xs text-[13px] leading-[1.75] text-[#555555]">
          {data.description}
        </p>
      </AnimatedZoom>
    </section>
  );
}
