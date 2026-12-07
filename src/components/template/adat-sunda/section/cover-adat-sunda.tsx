"use client";

import React from "react";

import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { formatName } from "@/lib/utils";
import { AdatSundaInvitationType } from "@/types/adat-sunda.type";

/**
 * Full-screen Sundanese wedding cover screen with guest greeting and open button.
 */
export default function CoverAdatSunda({
  data,
  pengantin,
  tamu,
  openInvitation,
  handleOpenInvitation,
}: {
  data: AdatSundaInvitationType;
  pengantin: string;
  tamu: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}) {
  const parts = pengantin.split("&").map((part) => part.trim());
  const firstName = parts[0] || pengantin;
  const secondName = parts[1] || "";

  return (
    <div
      className={`fixed inset-y-0 left-1/2 z-[998] flex w-full max-w-[480px] -translate-x-1/2 flex-col items-center justify-end overflow-hidden transition-opacity duration-700 ${
        openInvitation ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ backgroundColor: COLORS_ADAT_SUNDA.primary }}
      aria-hidden={openInvitation}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${data.image}")` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(153,121,73,0.22) 0%, rgba(153,121,73,0.9) 76%)",
        }}
      />

      <div className="relative z-10 w-full px-6 pb-14 text-center">
        <p className="mb-2.5 font-sans-pro text-[11px] uppercase tracking-[3px] text-white/85">
          The Wedding Of
        </p>

        <h1 className="mb-4 font-britany text-[42px] leading-[1.15] text-white">
          {firstName}
          {secondName && (
            <>
              <span className="my-1 block text-[26px] text-white/75">&amp;</span>
              {secondName}
            </>
          )}
        </h1>

        <p className="mb-1 text-[12px] text-white/75">Kepada Yth.</p>
        <p className="mb-1 text-[16px] font-semibold text-white">
          {formatName(tamu)}
        </p>
        <p className="mb-7 text-[10px] text-white/55">
          *Mohon maaf jika ada kesalahan penulisan nama / gelar.
        </p>

        <button
          type="button"
          onClick={handleOpenInvitation}
          className="inline-flex cursor-pointer items-center gap-2 rounded px-8 py-3 font-sans-pro text-[14px] font-semibold tracking-wider text-white transition-opacity hover:opacity-90 active:scale-95"
          style={{ backgroundColor: COLORS_ADAT_SUNDA.gold }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="8" width="18" height="13" rx="2" />
            <path d="M8 8V6a4 4 0 018 0v2" />
          </svg>
          Buka Undangan
        </button>
      </div>
    </div>
  );
}
