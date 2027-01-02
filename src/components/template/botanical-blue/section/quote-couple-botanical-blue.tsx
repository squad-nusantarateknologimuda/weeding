"use client";

import { Instagram } from "lucide-react";
import Image from "next/image";
import React from "react";

import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { openLink } from "@/lib/utils";
import { BotanicalBlueDataType, BotanicalBluePersonType } from "@/types/botanical-blue.type";

import { BotanicalDivider } from "./ornaments-botanical-blue";

interface QuoteCoupleBotanicalBlueProps {
  quote: BotanicalBlueDataType["quote"];
  couple: BotanicalBlueDataType["bridge_groom"];
}

function CoupleProfileCard({
  person,
  roleLabel,
  align,
}: {
  person: BotanicalBluePersonType;
  roleLabel: string;
  align: "left" | "right";
}) {
  const isRightAligned = align === "right";

  return (
    <div
      className={`flex flex-col items-center gap-5 sm:flex-row sm:items-center ${
        isRightAligned ? "sm:flex-row-reverse sm:text-right" : "sm:text-left"
      } text-center`}
    >
      <div className="relative shrink-0">
        <div className="relative h-44 w-44 overflow-hidden rounded-2xl border-4 border-[#FAF6EE] bg-[#E9DFCE] shadow-md outline outline-1 outline-[#8B6F56]/30">
          <Image
            src={person.image}
            alt={person.fullName || person.name}
            fill
            sizes="176px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="flex-1 space-y-1.5">
        <p className="font-sans-pro text-[10px] font-semibold uppercase tracking-[0.22em] text-[#596C60]">
          {roleLabel}
        </p>
        <h3 className="font-photograph text-4xl leading-none text-[#0D3663] sm:text-[42px]">
          {person.name}
        </h3>
        <p className="font-newsreader text-base font-medium text-[#242A27]">
          {person.fullName}
        </p>
        <p className="font-sans-pro text-xs leading-relaxed text-[#5B615D]">
          {person.desc}
        </p>

        {person.instagram && (
          <div className={`pt-1.5 ${isRightAligned ? "sm:flex sm:justify-end" : ""}`}>
            <button
              type="button"
              onClick={() =>
                openLink(`https://www.instagram.com/${person.instagram!.replace(/^@/, "")}`)
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#596C60]/35 bg-[#FAF6EE] px-3.5 py-1.5 font-sans-pro text-xs font-medium text-[#45554C] transition-colors hover:bg-[#596C60] hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{person.instagram}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Botanical-blue quote band connected directly beneath the hero fade, followed by
 * staggered groom-first couple profiles (matching Ngunduh Mantu etiquette).
 */
export default function QuoteCoupleBotanicalBlue({
  quote,
  couple,
}: QuoteCoupleBotanicalBlueProps) {
  return (
    <section id="couple" style={{ backgroundColor: COLORS_BOTANICAL_BLUE.cream }}>
      {/* Deep Botanical-Blue Quote Band seamlessly meeting hero bottom */}
      <div
        className="px-7 py-9 text-center text-[#FAF6EE]"
        style={{ backgroundColor: COLORS_BOTANICAL_BLUE.botanicalBlue }}
      >
        <div className="mx-auto max-w-sm">
          <p className="font-newsreader text-sm italic leading-relaxed text-[#FAF6EE]/95">
            &ldquo;{quote.text}&rdquo;
          </p>
          <p className="mt-3 font-sans-pro text-xs font-semibold uppercase tracking-[0.2em] text-[#98BFEA]">
            — {quote.ref} —
          </p>
        </div>
      </div>

      {/* Mempelai Intro & Groom-First Staggered Profiles for Ngunduh Mantu */}
      <div className="relative px-6 py-12">
        <div className="mb-8 text-center">
          <p className="font-sans-pro text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6F56]">
            Assalamu&apos;alaikum Wr. Wb.
          </p>
          <h2 className="mt-2 font-newsreader text-2xl font-medium text-[#0D3663]">
            Mempelai Berbahagia
          </h2>
          <p className="mt-2 font-sans-pro text-xs leading-relaxed text-[#5B615D]">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara
            Ngunduh Mantu putra-putri kami:
          </p>
        </div>

        <div className="relative space-y-6">
          <CoupleProfileCard
            person={couple.pria}
            roleLabel="Mempelai Pria"
            align="left"
          />

          <div className="relative flex items-center justify-center py-1" aria-hidden="true">
            <span className="font-newsreader text-7xl font-light italic text-[#0D3663]/20 select-none">
              &amp;
            </span>
          </div>

          <CoupleProfileCard
            person={couple.wanita}
            roleLabel="Mempelai Wanita"
            align="right"
          />
        </div>

        <BotanicalDivider className="mt-8 pb-0" />
      </div>
    </section>
  );
}
