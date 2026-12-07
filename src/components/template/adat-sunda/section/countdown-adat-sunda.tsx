"use client";

import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { useCountdown } from "@/hooks/use-countdown";
import { parseDetailDate } from "@/lib/utils";

/**
 * Save The Date countdown banner overlaid on the Sundanese wedding background.
 */
export default function CountdownAdatSunda({
  targetDate,
  backgroundImage,
}: {
  targetDate: string;
  backgroundImage: string;
}) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);
  const { day, date, monthName, year } = parseDetailDate(targetDate);

  const items = [
    { label: "Hari", value: days },
    { label: "Jam", value: hours },
    { label: "Menit", value: minutes },
    { label: "Detik", value: seconds },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-14 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/50"
      />

      <div className="relative z-[2]">
        <AnimatedZoom type="zoomInUp">
          <p className="mb-2 text-[11px] uppercase tracking-[3px] text-white/75">
            Save The Date
          </p>
          <p className="mb-7 text-[15px] tracking-wider text-white/95">
            {day}, {date} {monthName} {year}
          </p>
        </AnimatedZoom>

        <div className="mb-4 flex justify-center gap-5">
          {items.map((item) => (
            <div key={item.label} className="min-w-[56px] text-center">
              <span
                className="block font-newsreader text-[36px] font-bold leading-none"
                style={{ color: COLORS_ADAT_SUNDA.gold }}
              >
                {item.value.toString().padStart(2, "0")}
              </span>
              <span className="mt-1.5 block text-[10px] uppercase tracking-wider text-white/70">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
