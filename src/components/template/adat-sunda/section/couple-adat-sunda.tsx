"use client";

import Image from "next/image";
import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { openLink } from "@/lib/utils";
import {
  AdatSundaBrideGroomType,
  AdatSundaPersonType,
} from "@/types/adat-sunda.type";
import { SundaEmblemDivider, SundaMotifBorder } from "./ornaments-adat-sunda";

function PersonCard({
  person,
  roleLabel,
  parentPrefix,
}: {
  person: AdatSundaPersonType;
  roleLabel: string;
  parentPrefix: string;
}) {
  const lines = person.desc.split("\n");

  return (
    <AnimatedZoom type="zoomIn">
      <div className="mb-8">
        <div
          className="mx-auto mb-3.5 h-[210px] w-[160px] overflow-hidden rounded-b-[8px] rounded-t-[80px] border-[3px]"
          style={{ borderColor: COLORS_ADAT_SUNDA.gold }}
        >
          <Image
            src={person.image}
            alt={person.name || roleLabel}
            width={160}
            height={210}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <h3
          className="mb-1 font-britany text-[32px]"
          style={{ color: COLORS_ADAT_SUNDA.primary }}
        >
          {person.name}
        </h3>

        {person.fullName && (
          <p className="mb-1.5 text-[14px] font-semibold text-[#333333]">
            {person.fullName}
          </p>
        )}

        <p className="mb-0.5 text-[12px] text-[#888888]">{parentPrefix}</p>
        <p className="text-[13px] leading-[1.6] text-[#555555]">
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        {person.instagram && (
          <button
            type="button"
            onClick={() => openLink(person.instagram!)}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded px-4 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: COLORS_ADAT_SUNDA.gold }}
          >
            Instagram
          </button>
        )}
      </div>
    </AnimatedZoom>
  );
}

/**
 * Bride & Groom section in warm Sundanese cream card styling with arched portraits.
 */
export default function CoupleAdatSunda({
  data,
}: {
  data: AdatSundaBrideGroomType;
}) {
  return (
    <section
      className="relative overflow-hidden px-6 pb-12 pt-14 text-center"
      style={{ backgroundColor: COLORS_ADAT_SUNDA.cream }}
    >
      <SundaMotifBorder position="top" />
      <SundaMotifBorder position="bottom" />

      <div className="relative z-[2]">
        <AnimatedZoom type="zoomInUp">
          <div className="mb-8">
            <p
              className="mb-3 text-[11px] font-bold uppercase tracking-[3px]"
              style={{ color: COLORS_ADAT_SUNDA.primary }}
            >
              Bride &amp; Groom
            </p>
            <p className="text-[13px] leading-[1.85] text-[#555555]">
              Dengan memohon Rahmat dan Ridho Allah SWT, kami mengundang Anda
              untuk turut berbahagia dalam acara pernikahan kami.
            </p>
          </div>
        </AnimatedZoom>

        <div className="mb-7">
          <SundaEmblemDivider />
        </div>

        <PersonCard
          person={data.wanita}
          roleLabel="Mempelai Wanita"
          parentPrefix="Putri dari"
        />

        <div className="my-4 font-britany text-[28px]" style={{ color: COLORS_ADAT_SUNDA.primary }}>
          &amp;
        </div>

        <PersonCard
          person={data.pria}
          roleLabel="Mempelai Pria"
          parentPrefix="Putra dari"
        />
      </div>
    </section>
  );
}
