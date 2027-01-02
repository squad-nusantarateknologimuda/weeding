"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";

export type TemplateMediaTheme =
  | "nikahfix"
  | "cream-floral"
  | "mobile-elegant"
  | "moonlight-elegance"
  | "adat-sunda"
  | "adat-jawa"
  | "botanical-blue";

const FLOATING_MUSIC_STYLES: Record<TemplateMediaTheme, string> = {
  nikahfix:
    "bg-black/85 text-white border-[#D92028]/70 hover:bg-black",
  "cream-floral":
    "bg-[#FFF7EA]/95 text-[#5C4621] border-[#BB9C64] hover:bg-[#FFF0D6]",
  "mobile-elegant":
    "bg-white/95 text-rose-600 border-rose-300 hover:bg-rose-50",
  "moonlight-elegance":
    "bg-slate-900/90 text-purple-100 border-purple-400/50 hover:bg-slate-800",
  "adat-sunda":
    "bg-[#997949]/95 text-white border-[#D6B788] hover:bg-[#7A5E36]",
  "adat-jawa":
    "bg-[#800000]/95 text-[#FFF8DC] border-[#D4AF37] hover:bg-[#660000]",
  "botanical-blue":
    "bg-[#FAF6EE]/95 text-[#0D3663] border-[#596C60]/60 hover:bg-[#F4EDE1]",
};

/**
 * Floating ON/OFF music toggle button themed to each wedding invitation template.
 */
export default function FloatingMusic({
  isPlaying,
  toggleMusic,
  variant = "nikahfix",
  className = "fixed bottom-6 right-4 z-[9999]",
}: {
  isPlaying: boolean;
  toggleMusic: () => void;
  variant?: TemplateMediaTheme;
  className?: string;
}) {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Matikan musik undangan" : "Nyalakan musik undangan"}
        aria-pressed={isPlaying}
        className={`flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-semibold shadow-xl backdrop-blur-lg transition-all duration-300 hover:scale-105 active:scale-95 ${FLOATING_MUSIC_STYLES[variant]}`}
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-4 w-4 animate-pulse" />
            <span>Musik: ON</span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4 opacity-75" />
            <span>Musik: OFF</span>
          </>
        )}
      </button>
    </div>
  );
}
