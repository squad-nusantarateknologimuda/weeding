"use client";

import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { openGoogleMaps, parseDetailDate } from "@/lib/utils";
import {
  AdatSundaCeremonyType,
  AdatSundaDateVenueType,
} from "@/types/adat-sunda.type";
import { SundaEmblemDivider } from "./ornaments-adat-sunda";

function EventCard({
  title,
  ceremony,
  backgroundImage,
}: {
  title: string;
  ceremony: AdatSundaCeremonyType;
  backgroundImage: string;
}) {
  const { day, date, monthName, year, time } = parseDetailDate(
    ceremony.tanggal
  );
  const displayTime = ceremony.waktu || (time ? `${time} WIB` : "");

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/[0.88]"
      />

      <div className="relative z-[1] px-6 py-12 text-center">
        <AnimatedZoom type="zoomInUp">
          <h2 className="mb-2 font-britany text-[30px] text-[#333333]">
            {title}
          </h2>
          <div
            className="mx-auto mb-4 mt-3 h-px w-[60px]"
            style={{ backgroundColor: COLORS_ADAT_SUNDA.gold }}
          />

          <p className="mb-1 font-britany text-[18px] text-black">{day}</p>
          <p
            className="mb-1 font-newsreader text-[56px] font-bold leading-none"
            style={{ color: COLORS_ADAT_SUNDA.primary }}
          >
            {date}
          </p>
          <div className="mb-3.5 flex justify-center gap-5 text-[14px] text-[#555555]">
            <span>{monthName}</span>
            <span>{year}</span>
          </div>

          {displayTime && (
            <div className="mb-4 flex items-center justify-center gap-1.5 text-[14px] text-[#555555]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#555555"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span>{displayTime}</span>
            </div>
          )}

          <p className="mb-1.5 text-[11px] uppercase tracking-[2px] text-[#888888]">
            Lokasi Acara
          </p>
          <p className="mb-4 text-[13px] leading-[1.65] text-[#666666]">
            {ceremony.lokasi}
          </p>

          <button
            type="button"
            onClick={() => openGoogleMaps(ceremony.map)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: COLORS_ADAT_SUNDA.gold }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Google Maps
          </button>
        </AnimatedZoom>
      </div>
    </div>
  );
}

/**
 * Akad Nikah and Resepsi ceremony cards separated by a Sundanese divider.
 */
export default function EventAdatSunda({
  data,
  backgroundImage,
}: {
  data?: AdatSundaDateVenueType;
  backgroundImage: string;
}) {
  if (!data || (!data.akad && !data.resepsi)) {
    return null;
  }

  return (
    <section className="bg-white">
      <div className="pt-6">
        <SundaEmblemDivider />
      </div>

      {data.akad && (
        <EventCard
          title="Akad Nikah"
          ceremony={data.akad}
          backgroundImage={backgroundImage}
        />
      )}

      {data.akad && data.resepsi && (
        <div className="bg-white py-2">
          <SundaEmblemDivider />
        </div>
      )}

      {data.resepsi && (
        <EventCard
          title="Resepsi"
          ceremony={data.resepsi}
          backgroundImage={backgroundImage}
        />
      )}
    </section>
  );
}
