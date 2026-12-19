"use client";

import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import FadeMotion from "@/components/animation/fade-motion";
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";
import { COLORS_ADAT_JAWA } from "@/constans/colors";
import { formatName, parseDetailDate } from "@/lib/utils";
import { AdatJawaInvitationType } from "@/types/adat-jawa.type";

/**
 * Ornate Javanese Gunungan crest rendered above the cover card.
 */
function JavaneseCrest() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto -mt-12 mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-lg"
      style={{
        backgroundColor: COLORS_ADAT_JAWA.maroon,
        borderColor: COLORS_ADAT_JAWA.gold,
      }}
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 4C15.5 9.5 10.5 14 9 22.5C12.2 21 15 21 18 23.5C21 21 23.8 21 27 22.5C25.5 14 20.5 9.5 18 4Z"
          stroke={COLORS_ADAT_JAWA.gold}
          strokeWidth="1.6"
          fill={COLORS_ADAT_JAWA.gold}
          fillOpacity="0.24"
        />
        <path
          d="M18 9V28M12 26.5H24M14 29.5H22"
          stroke={COLORS_ADAT_JAWA.gold}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="18" cy="15" r="2" fill={COLORS_ADAT_JAWA.cream} />
      </svg>
    </div>
  );
}

/**
 * Corner golden filigree accent for the cover card.
 */
function CardCornerAccent({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const classes = {
    tl: "top-2.5 left-2.5",
    tr: "top-2.5 right-2.5 rotate-90",
    bl: "bottom-2.5 left-2.5 -rotate-90",
    br: "bottom-2.5 right-2.5 rotate-180",
  }[position];

  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none absolute ${classes}`}
    >
      <path
        d="M3 16V5C3 3.9 3.9 3 5 3H16"
        stroke={COLORS_ADAT_JAWA.gold}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="7" cy="7" r="1.5" fill={COLORS_ADAT_JAWA.gold} />
    </svg>
  );
}

/**
 * Royal Javanese cover screen ("START" gate) before entering the interactive main room.
 */
export default function InvitationAdatJawa({
  tamu,
  openInvitation,
  handleOpenInvitation,
  data,
  pengantin,
  tanggal_pernikahan,
}: {
  tamu: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
  data: AdatJawaInvitationType;
  pengantin: string;
  tanggal_pernikahan: string;
}) {
  const { day, date, monthName, year } = parseDetailDate(tanggal_pernikahan);

  return (
    <section
      className="relative flex h-screen flex-col items-center justify-center overflow-hidden px-5 text-center"
      style={{ color: COLORS_ADAT_JAWA.white }}
    >
      <ImageBackground isDark opacity={0.68} url={data.image} />

      {/* Warm royal Javanese radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.18) 0%, rgba(45, 16, 12, 0.62) 65%, rgba(18, 8, 5, 0.88) 100%)",
        }}
      />

      {!openInvitation && (
        <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center gap-7">
          <AnimatedZoom type="zoomInUp" delay={0.35}>
            <div
              className="relative w-full rounded-2xl border-2 px-7 pb-7 pt-6 shadow-2xl"
              style={{
                background:
                  "linear-gradient(180deg, #FFFDF5 0%, #FFF5DC 100%)",
                borderColor: COLORS_ADAT_JAWA.gold,
                boxShadow:
                  "0 20px 50px rgba(0, 0, 0, 0.45), 0 0 0 4px rgba(128, 0, 0, 0.25)",
              }}
            >
              {/* Inner hairline border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-xl border"
                style={{ borderColor: "rgba(212, 175, 55, 0.45)" }}
              />

              <CardCornerAccent position="tl" />
              <CardCornerAccent position="tr" />
              <CardCornerAccent position="bl" />
              <CardCornerAccent position="br" />

              <JavaneseCrest />

              <div className="relative space-y-2.5">
                <Text
                  size={12}
                  font="sans-pro"
                  className="font-semibold uppercase tracking-[0.28em]"
                  color={COLORS_ADAT_JAWA.brown}
                >
                  The Wedding Of
                </Text>

                <Text
                  className="font-bold leading-tight"
                  size={36}
                  font="javanese"
                  color={COLORS_ADAT_JAWA.maroon}
                >
                  {pengantin}
                </Text>

                <div className="flex items-center justify-center gap-3 py-1">
                  <span
                    className="h-px w-10"
                    style={{ backgroundColor: COLORS_ADAT_JAWA.gold }}
                  />
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: COLORS_ADAT_JAWA.brown }}
                  >
                    {day}, {date} {monthName} {year}
                  </span>
                  <span
                    className="h-px w-10"
                    style={{ backgroundColor: COLORS_ADAT_JAWA.gold }}
                  />
                </div>

                <FadeMotion enableBlur delay={0.75}>
                  <div
                    className="mt-3 rounded-xl border px-4 py-3.5"
                    style={{
                      backgroundColor: "rgba(212, 175, 55, 0.1)",
                      borderColor: "rgba(212, 175, 55, 0.4)",
                    }}
                  >
                    <Text
                      size={12}
                      font="sans-pro"
                      color={COLORS_ADAT_JAWA.brown}
                      className="uppercase tracking-[0.18em]"
                    >
                      Kepada Yth. Bapak/Ibu/Saudara/i
                    </Text>
                    <Text
                      size={22}
                      className="mt-1 font-bold"
                      font="javanese"
                      color={COLORS_ADAT_JAWA.black}
                    >
                      {formatName(tamu)}
                    </Text>
                  </div>
                </FadeMotion>

                <p
                  className="pt-1 text-[10px]"
                  style={{ color: "rgba(96, 56, 20, 0.65)" }}
                >
                  *Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar
                </p>
              </div>
            </div>
          </AnimatedZoom>

          <AnimatedZoom type="zoomIn" delay={1.05}>
            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 px-9 py-3.5 font-javanese text-[18px] font-bold tracking-wide text-white shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background:
                  "linear-gradient(135deg, #D4AF37 0%, #C77C28 55%, #800000 100%)",
                borderColor: "#F5DEB3",
                boxShadow: "0 10px 28px rgba(212, 175, 55, 0.45)",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:rotate-6"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>Buka Undangan</span>
            </button>
          </AnimatedZoom>
        </div>
      )}
    </section>
  );
}
