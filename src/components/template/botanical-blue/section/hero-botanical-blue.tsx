"use client";

import Image from "next/image";
import React, { useMemo } from "react";

import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { useCountdown } from "@/hooks/use-countdown";
import { formatName } from "@/lib/utils";
import { BotanicalBlueDataType } from "@/types/botanical-blue.type";

interface HeroBotanicalBlueProps {
  hero: BotanicalBlueDataType["hero"];
  pengantin: string;
  eventLabel: string;
  targetDate: string;
  tamu: string[];
}

/**
 * Editorial rustic hero section with upper couple/date header and a bottom-faded
 * backdrop where the guest plate and circular countdown badges hang directly over the image.
 */
export default function HeroBotanicalBlue({
  hero,
  pengantin,
  eventLabel,
  targetDate,
  tamu,
}: HeroBotanicalBlueProps) {
  const hasValidTargetDate = useMemo(() => {
    if (!targetDate || !targetDate.trim()) return false;
    return !Number.isNaN(new Date(targetDate).getTime());
  }, [targetDate]);

  const countdown = useCountdown(hasValidTargetDate ? targetDate : "2099-01-01T00:00:00");
  const guestDisplay = formatName(tamu).trim() || "Tamu Undangan";

  const countdownUnits = [
    { label: "Hari", value: hasValidTargetDate ? String(countdown.days).padStart(2, "0") : "00" },
    { label: "Jam", value: hasValidTargetDate ? String(countdown.hours).padStart(2, "0") : "00" },
    { label: "Menit", value: hasValidTargetDate ? String(countdown.minutes).padStart(2, "0") : "00" },
    { label: "Detik", value: hasValidTargetDate ? String(countdown.seconds).padStart(2, "0") : "00" },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-8"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.ivory }}
    >
      {/* Top Header: Event & Couple Title (left) + Date (right) */}
      <div className="relative z-10 px-7 pb-3">
        <p className="font-sans-pro text-xs font-medium tracking-[0.18em] text-[#596C60]">
          {eventLabel}
        </p>
        <h2 className="mt-1 font-newsreader text-4xl font-semibold tracking-tight text-[#0D3663] sm:text-[42px]">
          {pengantin}
        </h2>

        <div className="mt-3 text-right">
          {hero.dateDay && hero.dateMonth && hero.dateYear ? (
            <div className="font-newsreader text-sm leading-snug text-[#242A27]">
              {hero.dateWeekday && (
                <span className="block text-xs text-[#596C60]">{hero.dateWeekday}</span>
              )}
              <span className="font-medium">
                {hero.dateDay} &bull; {hero.dateMonth} &bull; {hero.dateYear}
              </span>
            </div>
          ) : (
            <span className="font-newsreader text-xs italic text-[#5B615D]">
              {hero.dateText}
            </span>
          )}
        </div>
      </div>

      {/* Full-bleed Hero Image with Hanging Guest + Countdown Backdrop */}
      <div className="relative h-[530px] w-full overflow-hidden">
        <Image
          src={hero.image}
          alt={`Hero Undangan Ngunduh Mantu ${pengantin}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 460px"
          className="object-cover object-[50%_26%]"
        />

        {/* Smooth top fade blending header into photo */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28"
          style={{
            background: `linear-gradient(to bottom, ${COLORS_BOTANICAL_BLUE.ivory} 15%, rgba(250, 246, 238, 0.45) 60%, transparent 100%)`,
          }}
        />

        {/* Generous soft bottom fade creating clean hanging backdrop for guest & countdown */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%]"
          style={{
            background: `linear-gradient(to top, ${COLORS_BOTANICAL_BLUE.ivory} 26%, rgba(250, 246, 238, 0.88) 58%, rgba(250, 246, 238, 0.35) 82%, transparent 100%)`,
          }}
        />

        {/* Hanging Guest Greeting + Horizontal Rule + Circular Countdown */}
        <div className="absolute inset-x-0 bottom-7 z-10 px-7 text-left">
          <p className="font-sans-pro text-xs leading-relaxed text-[#242A27]">
            Kepada:
            <br />
            Yth. Bapak/Ibu/Saudara/i
          </p>

          <p className="mt-1 font-newsreader text-2xl font-bold leading-tight text-[#0D3663] sm:text-[28px]">
            {guestDisplay}
          </p>

          <div
            className="my-3.5 h-[2px] w-4/5"
            style={{ backgroundColor: COLORS_BOTANICAL_BLUE.botanicalBlue }}
          />

          <div className="flex items-center gap-3.5">
            {countdownUnits.map((unit) => (
              <div key={unit.label} className="flex flex-col items-center">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full font-newsreader text-lg font-medium text-[#FAF6EE] shadow-md"
                  style={{ backgroundColor: COLORS_BOTANICAL_BLUE.botanicalBlue }}
                >
                  {unit.value}
                </span>
                <span className="mt-1.5 font-sans-pro text-[11px] font-medium text-[#242A27]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {!hasValidTargetDate && (
            <p className="mt-2.5 font-sans-pro text-[11px] italic text-[#8B6F56]">
              Hitung mundur akan aktif setelah tanggal acara dikonfirmasi.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
