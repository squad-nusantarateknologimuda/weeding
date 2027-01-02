"use client";

import React from "react";

import { BASE_URL_BOTANICAL_BLUE } from "@/constans/base";
import { cn } from "@/lib/utils";

/**
 * Centered rustic eucalyptus & botanical-blue floral horizontal divider.
 */
export function BotanicalDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center py-2", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_URL_BOTANICAL_BLUE}/botanical-divider.svg`}
        alt=""
        aria-hidden="true"
        className="h-12 w-56 object-contain select-none"
      />
    </div>
  );
}

/**
 * Minimal corner botanical foliage accent positioned inside rustic cards.
 */
export function BotanicalCornerOrnament({
  position = "top-left",
  className,
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const positionClasses: Record<typeof position, string> = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 -scale-x-100",
    "bottom-left": "bottom-0 left-0 -scale-y-100",
    "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
  };

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`${BASE_URL_BOTANICAL_BLUE}/botanical-corner.svg`}
      alt=""
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute h-24 w-24 select-none opacity-80 sm:h-28 sm:w-28",
        positionClasses[position],
        className
      )}
    />
  );
}

/**
 * Upper rustic botanical arch illustration used on event and closing cards.
 */
export function RusticArchOrnament({ className }: { className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`${BASE_URL_BOTANICAL_BLUE}/rustic-arch-ornament.svg`}
      alt=""
      aria-hidden="true"
      className={cn("pointer-events-none mx-auto h-32 w-52 select-none object-contain", className)}
    />
  );
}
