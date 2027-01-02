"use client";

import { ArrowRight, MailOpen } from "lucide-react";
import Image from "next/image";
import React from "react";

import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { formatName } from "@/lib/utils";
import { BotanicalBlueDataType } from "@/types/botanical-blue.type";

interface CoverBotanicalBlueProps {
  cover: BotanicalBlueDataType["cover"];
  pengantin: string;
  eventLabel: string;
  tamu: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}

/**
 * Full-screen opening cover inspired by simple-rustic-3: deep botanical-blue
 * twilight gradient over rustic imagery, upper-right couple heading, and bottom-left guest plate.
 */
export default function CoverBotanicalBlue({
  cover,
  pengantin,
  eventLabel,
  tamu,
  openInvitation,
  handleOpenInvitation,
}: CoverBotanicalBlueProps) {
  if (openInvitation) return null;

  const formattedGuest = formatName(tamu).trim();

  return (
    <section
      aria-label="Cover Undangan Ngunduh Mantu"
      className="fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#0D3663]"
    >
      {/* Background atmospheric rustic image */}
      <Image
        src={cover.image}
        alt={`Undangan Ngunduh Mantu ${pengantin}`}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Botanical-blue twilight editorial overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(170deg, rgba(13, 54, 99, 0.62) 0%, rgba(13, 54, 99, 0.78) 52%, rgba(9, 34, 65, 0.94) 100%)",
        }}
      />

      {/* Framed inner card column on desktop, full viewport on mobile */}
      <div className="relative z-10 mx-auto flex h-dvh w-full max-w-[480px] flex-col justify-between px-7 py-10 sm:px-9 sm:py-12">
        {/* Top-right couple lockup (faithful to simple-rustic-3 asymmetric alignment) */}
        <div className="ml-auto max-w-[85%] text-right">
          <p className="font-sans-pro text-[11px] font-medium uppercase tracking-[0.26em] text-[#98BFEA]">
            {eventLabel}
          </p>
          <h1 className="mt-2 font-newsreader text-4xl font-medium tracking-wide text-[#FAF6EE] sm:text-5xl">
            {pengantin}
          </h1>
          <p className="mt-3 ml-auto max-w-[260px] font-sans-pro text-xs leading-relaxed text-[#FAF6EE]/80">
            {cover.subtitle}
          </p>
        </div>

        {/* Center subtle rustic botanical emblem */}
        <div className="my-auto flex items-center justify-center">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full border border-[#98BFEA]/35 bg-[#FAF6EE]/10 backdrop-blur-[2px]"
            aria-hidden="true"
          >
            <MailOpen className="h-7 w-7 stroke-[1.4] text-[#FAF6EE]" />
          </div>
        </div>

        {/* Bottom row: Guest name plate (left) + Open button (right) */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div
            className="rounded-xl border px-4 py-3 backdrop-blur-sm"
            style={{
              borderColor: "rgba(152, 191, 234, 0.3)",
              backgroundColor: "rgba(250, 246, 238, 0.08)",
            }}
          >
            <p className="font-sans-pro text-[11px] tracking-wide text-[#98BFEA]">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="mt-1 font-newsreader text-lg font-medium text-[#FAF6EE] sm:text-xl">
              {formattedGuest || "Tamu Undangan"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenInvitation}
            className="group inline-flex cursor-pointer items-center justify-center gap-2.5 self-end rounded-full px-6 py-3 font-sans-pro text-sm font-medium shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#98BFEA]"
            style={{
              backgroundColor: COLORS_BOTANICAL_BLUE.ivory,
              color: COLORS_BOTANICAL_BLUE.botanicalBlue,
            }}
          >
            <span>{cover.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
