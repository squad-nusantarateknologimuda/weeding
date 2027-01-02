"use client";

import { CalendarCheck2, CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";
import React from "react";
import toast from "react-hot-toast";

import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { openGoogleMaps } from "@/lib/utils";
import {
  BotanicalBlueAkadType,
  BotanicalBlueEventDetailType,
} from "@/types/botanical-blue.type";

import {
  BotanicalCornerOrnament,
  BotanicalDivider,
  RusticArchOrnament,
} from "./ornaments-botanical-blue";

interface EventBotanicalBlueProps {
  event: BotanicalBlueEventDetailType;
  akad?: BotanicalBlueAkadType;
  pengantin: string;
  targetDate: string;
}

/**
 * Ngunduh Mantu event schedule card styled with simple-rustic-3's dashed inner
 * framing, optional Akad Nikah milestone summary, Google Calendar export, and Google Maps link.
 */
export default function EventBotanicalBlue({
  event,
  akad,
  pengantin,
  targetDate,
}: EventBotanicalBlueProps) {
  const hasMapUrl = Boolean(event.map && event.map.trim().startsWith("http"));
  const parsedDate = targetDate ? new Date(targetDate) : null;
  const hasValidCalendarDate = Boolean(parsedDate && !Number.isNaN(parsedDate.getTime()));

  const handleSaveToCalendar = () => {
    if (!hasValidCalendarDate || !parsedDate) {
      toast("Tanggal acara Ngunduh Mantu akan segera dikonfirmasi.");
      return;
    }

    const pad = (n: number) => String(n).padStart(2, "0");
    const formatICS = (d: Date) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
        d.getUTCHours()
      )}${pad(d.getUTCMinutes())}00Z`;

    const endDate = new Date(parsedDate.getTime() + 3 * 60 * 60 * 1000);
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `Ngunduh Mantu — ${pengantin}`,
      dates: `${formatICS(parsedDate)}/${formatICS(endDate)}`,
      location: `${event.lokasi}, ${event.alamat}`,
      details: `Undangan ${event.title} ${pengantin}.`,
    });

    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, "_blank", "noopener,noreferrer");
  };

  const handleOpenMaps = () => {
    if (!hasMapUrl) {
      toast("Tautan Google Maps akan segera ditambahkan.");
      return;
    }
    openGoogleMaps(event.map);
  };

  return (
    <section
      id="event"
      className="px-6 py-12"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.ivory }}
    >
      <div className="mb-7 text-center">
        <p className="font-sans-pro text-[11px] font-semibold uppercase tracking-[0.24em] text-[#596C60]">
          Rangkaian Acara
        </p>
        <h2 className="mt-1 font-newsreader text-3xl font-medium text-[#0D3663]">
          Jadwal &amp; Lokasi
        </h2>
        <BotanicalDivider />
      </div>

      {/* Akad Nikah Milestone Banner (when provided) */}
      {akad && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-[#596C60]/25 bg-[#F4EDE1] px-4 py-3 text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#596C60]/15 text-[#45554C]">
              <CalendarCheck2 className="h-4 w-4" />
            </span>
            <div>
              <p className="font-newsreader text-sm font-semibold text-[#0D3663]">
                {akad.title}
              </p>
              <p className="font-sans-pro text-xs text-[#5B615D]">
                {akad.tanggal} &bull; {akad.waktu}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Rustic Framed Ngunduh Mantu Event Card */}
      <div
        className="relative overflow-hidden rounded-3xl border border-[#8B6F56]/30 p-3 shadow-sm"
        style={{ backgroundColor: COLORS_BOTANICAL_BLUE.cream }}
      >
        <BotanicalCornerOrnament position="top-left" />
        <BotanicalCornerOrnament position="bottom-right" />

        <div className="relative z-10 rounded-2xl border border-dashed border-[#596C60]/40 bg-[#FAF6EE]/85 px-5 py-8 text-center backdrop-blur-[1px]">
          <RusticArchOrnament className="mb-2 h-24 w-44" />

          <h3 className="font-newsreader text-2xl font-medium text-[#0D3663]">
            {event.title}
          </h3>

          <div className="mt-5 space-y-3 text-sm text-[#242A27]">
            <div className="rounded-xl bg-[#F4EDE1] px-4 py-3">
              <p className="font-newsreader text-base font-medium text-[#0D3663]">
                {event.tanggal}
              </p>
              <p className="mt-1 inline-flex items-center justify-center gap-1.5 font-sans-pro text-xs text-[#596C60]">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{event.waktu}</span>
              </p>
            </div>

            <div className="px-2 pt-1">
              <p className="inline-flex items-center justify-center gap-1.5 font-sans-pro text-xs font-semibold uppercase tracking-wider text-[#8B6F56]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Tempat Pelaksanaan</span>
              </p>
              <p className="mt-1.5 font-newsreader text-lg font-medium text-[#242A27]">
                {event.lokasi}
              </p>
              <p className="mt-1 font-sans-pro text-xs leading-relaxed text-[#5B615D]">
                {event.alamat}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleSaveToCalendar}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#596C60]/40 bg-white px-4 py-2.5 font-sans-pro text-xs font-medium text-[#45554C] transition-colors hover:bg-[#596C60] hover:text-white"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Simpan Tanggal</span>
            </button>

            <button
              type="button"
              onClick={handleOpenMaps}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans-pro text-xs font-medium text-white shadow-sm transition-colors hover:opacity-95"
              style={{
                backgroundColor: hasMapUrl
                  ? COLORS_BOTANICAL_BLUE.botanicalBlue
                  : COLORS_BOTANICAL_BLUE.softBrown,
              }}
            >
              <Navigation className="h-4 w-4" />
              <span>{hasMapUrl ? "Navigasi Google Maps" : "Lokasi Google Maps"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
