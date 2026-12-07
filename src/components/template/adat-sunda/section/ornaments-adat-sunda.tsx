import React from "react";

import { COLORS_ADAT_SUNDA } from "@/constans/colors";

/**
 * Decorative Sundanese batik-inspired top/bottom border motif.
 */
export function SundaMotifBorder({ position }: { position: "top" | "bottom" }) {
  const isBottom = position === "bottom";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 z-[1] w-full overflow-hidden opacity-85 ${
        isBottom ? "bottom-0 rotate-180" : "top-0"
      }`}
    >
      <svg
        viewBox="0 0 480 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-full preserve-3d"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H480V14C440 14 428 32 396 32C364 32 352 14 320 14C288 14 276 32 240 32C204 32 192 14 160 14C128 14 116 32 84 32C52 32 40 14 0 14V0Z"
          fill={COLORS_ADAT_SUNDA.primary}
          fillOpacity="0.22"
        />
        <path
          d="M0 6C42 6 54 24 84 24C114 24 126 6 160 6C194 6 206 24 240 24C274 24 286 6 320 6C354 6 366 24 396 24C426 24 438 6 480 6"
          stroke={COLORS_ADAT_SUNDA.gold}
          strokeWidth="1.5"
        />
        <circle cx="84" cy="14" r="3" fill={COLORS_ADAT_SUNDA.primary} fillOpacity="0.45" />
        <circle cx="160" cy="18" r="2.5" fill={COLORS_ADAT_SUNDA.gold} />
        <circle cx="240" cy="14" r="3.5" fill={COLORS_ADAT_SUNDA.primary} fillOpacity="0.55" />
        <circle cx="320" cy="18" r="2.5" fill={COLORS_ADAT_SUNDA.gold} />
        <circle cx="396" cy="14" r="3" fill={COLORS_ADAT_SUNDA.primary} fillOpacity="0.45" />
      </svg>
    </div>
  );
}

/**
 * Sundanese Siger / floral crest divider placed between sections.
 */
export function SundaEmblemDivider({ light = false }: { light?: boolean }) {
  const stroke = light ? COLORS_ADAT_SUNDA.gold : COLORS_ADAT_SUNDA.primary;
  const accent = COLORS_ADAT_SUNDA.gold;

  return (
    <div aria-hidden="true" className="mx-auto flex items-center justify-center gap-3 py-1">
      <span
        className="h-px w-14 opacity-50"
        style={{ backgroundColor: stroke }}
      />
      <svg
        width="64"
        height="32"
        viewBox="0 0 64 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32 3L36 12L46 9L40 18L54 22L38 24L32 29L26 24L10 22L24 18L18 9L28 12L32 3Z"
          stroke={stroke}
          strokeWidth="1.4"
          fill={accent}
          fillOpacity="0.25"
        />
        <circle cx="32" cy="17" r="3" fill={stroke} />
      </svg>
      <span
        className="h-px w-14 opacity-50"
        style={{ backgroundColor: stroke }}
      />
    </div>
  );
}

/**
 * Shared pattern-overlay section wrapper matching the warm bronze Sundanese backdrop.
 */
export function SundaPatternSection({
  backgroundImage,
  children,
  className = "",
}: {
  backgroundImage: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: COLORS_ADAT_SUNDA.primary }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(153, 121, 73, 0.78)" }}
      />
      <div className="relative z-[1]">{children}</div>
    </section>
  );
}
