import Image from "next/image";
import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { AdatSundaLoveStoryType } from "@/types/adat-sunda.type";
import { SundaPatternSection } from "./ornaments-adat-sunda";

const STORY_TITLES = ["Awal Pertemuan", "Merangkai Kisah", "Menuju Pelaminan"];

/**
 * Love Story timeline section rendered on the bronze Sundanese pattern backdrop.
 */
export default function LoveStoryAdatSunda({
  data,
  backgroundImage,
}: {
  data?: AdatSundaLoveStoryType;
  backgroundImage: string;
}) {
  if (!data || !data.cerita?.length) {
    return null;
  }

  return (
    <SundaPatternSection
      backgroundImage={backgroundImage}
      className="px-6 py-12"
    >
      <AnimatedZoom type="zoomInUp">
        <p className="mb-7 text-center text-[11px] uppercase tracking-[3px] text-white/75">
          Love Story
        </p>
      </AnimatedZoom>

      {data.image && (
        <AnimatedZoom delay={0.1} type="zoomIn">
          <div
            className="mb-8 overflow-hidden rounded-lg border-2"
            style={{ borderColor: "rgba(214, 183, 136, 0.65)" }}
          >
            <Image
              src={data.image}
              alt="Love Story"
              width={432}
              height={260}
              className="h-52 w-full object-cover"
            />
          </div>
        </AnimatedZoom>
      )}

      <div className="relative pl-7">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[6px] top-0 w-[2px]"
          style={{ backgroundColor: "rgba(214, 183, 136, 0.45)" }}
        />

        {data.cerita.map((story, index) => (
          <AnimatedZoom key={index} delay={index * 0.12} type="zoomInUp">
            <div className="relative mb-7 last:mb-0">
              <span
                aria-hidden="true"
                className="absolute -left-6 top-[1px] text-[11px]"
                style={{ color: COLORS_ADAT_SUNDA.gold }}
              >
                ♥
              </span>
              <p
                className="mb-1.5 text-[11px] font-bold uppercase tracking-wider"
                style={{ color: COLORS_ADAT_SUNDA.gold }}
              >
                {STORY_TITLES[index] || `Babak ${index + 1}`}
              </p>
              <p className="text-[13px] leading-[1.75] text-white/85">
                {story}
              </p>
            </div>
          </AnimatedZoom>
        ))}
      </div>
    </SundaPatternSection>
  );
}
