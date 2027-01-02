"use client";

import { CalendarDays, FileText, Gift, Heart, Images, MessageCircle } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import FloatingMusic from "@/components/ui/floating-music";
import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { useInvitation } from "@/hooks/use-invitation";
import { useParamsName } from "@/hooks/use-params-name";
import { BotanicalBlueDataType } from "@/types/botanical-blue.type";
import { Guest } from "@/types/guest.type";

import ClosingBotanicalBlue from "./section/closing-botanical-blue";
import CoverBotanicalBlue from "./section/cover-botanical-blue";
import EventBotanicalBlue from "./section/event-botanical-blue";
import GalleryBotanicalBlue from "./section/gallery-botanical-blue";
import GiftBotanicalBlue from "./section/gift-botanical-blue";
import HeroBotanicalBlue from "./section/hero-botanical-blue";
import QuoteCoupleBotanicalBlue from "./section/quote-couple-botanical-blue";
import WishesBotanicalBlue from "./section/wishes-botanical-blue";

const NAV_ITEMS = [
  { id: "hero", label: "Beranda", icon: FileText },
  { id: "couple", label: "Mempelai", icon: Heart },
  { id: "event", label: "Acara", icon: CalendarDays },
  { id: "gallery", label: "Galeri", icon: Images },
  { id: "gift", label: "Hadiah", icon: Gift },
  { id: "wishes", label: "Ucapan", icon: MessageCircle },
] as const;

type NavSectionId = (typeof NAV_ITEMS)[number]["id"];

/**
 * Simple Rustic Wedding Ngunduh Mantu template (`botanical-blue`) inspired by simple-rustic-3:
 * split ambient botanical-blue stage on desktop paired with an editorial ivory/cream/sage invitation stream.
 */
export default function BotanicalBlue({
  data,
  guest,
}: {
  data: BotanicalBlueDataType;
  guest: Guest[];
}) {
  const invitationName = useParamsName();
  const [activeSection, setActiveSection] = useState<NavSectionId>("hero");
  const {
    isPlaying,
    toggleMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  } = useInvitation();

  useEffect(() => {
    if (!openInvitation) return;

    const sectionElements = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id as NavSectionId);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.2, 0.5] }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [openInvitation]);

  const scrollToSection = (sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="min-h-dvh w-full lg:flex"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.botanicalBlue }}
    >
      <audio ref={audioRef} src={data.music} loop preload="auto" />

      <CoverBotanicalBlue
        cover={data.cover}
        pengantin={data.pengantin}
        eventLabel={data.event_label}
        tamu={invitationName || []}
        openInvitation={openInvitation}
        handleOpenInvitation={handleOpenInvitation}
      />

      {/* Desktop Fixed Left Ambient Stage */}
      <aside className="relative hidden overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-1 lg:flex-col lg:justify-between lg:p-12">
        <Image
          src={data.cover.image}
          alt={data.pengantin}
          fill
          sizes="(min-width: 1024px) 60vw, 0px"
          className="object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, rgba(13, 54, 99, 0.88) 0%, rgba(13, 54, 99, 0.72) 50%, rgba(36, 42, 39, 0.9) 100%)",
          }}
        />

        <div className="relative z-10 max-w-md">
          <p className="font-sans-pro text-xs font-semibold uppercase tracking-[0.28em] text-[#98BFEA]">
            {data.event_label}
          </p>
          <h1 className="mt-3 font-newsreader text-5xl font-medium tracking-wide text-[#FAF6EE]">
            {data.pengantin}
          </h1>
          <p className="mt-4 font-sans-pro text-sm leading-relaxed text-[#FAF6EE]/80">
            {data.cover.subtitle}
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3 text-xs text-[#DDE5DD]/85">
          <span className="inline-block h-px w-10 bg-[#98BFEA]/60" />
          <span className="font-sans-pro tracking-wider">
            {data.ngunduh_mantu.tanggal}
          </span>
        </div>
      </aside>

      {/* Main Mobile-First Scrollable Invitation Column */}
      <main
        className="relative mx-auto min-h-dvh w-full max-w-[480px] overflow-x-hidden shadow-2xl lg:mx-0 lg:w-[460px] lg:shrink-0"
        style={{ backgroundColor: COLORS_BOTANICAL_BLUE.ivory }}
      >
        {openInvitation && (
          <>
            <FloatingMusic
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
              variant="botanical-blue"
              className="fixed bottom-20 left-4 z-[9999] lg:left-[calc(100%-444px)]"
            />

            <div className="animate-in fade-in duration-700">
              <HeroBotanicalBlue
                hero={data.hero}
                pengantin={data.pengantin}
                eventLabel={data.event_label}
                targetDate={data.tanggal_pernikahan}
                tamu={invitationName || []}
              />

              <QuoteCoupleBotanicalBlue
                quote={data.quote}
                couple={data.bridge_groom}
              />

              <EventBotanicalBlue
                event={data.ngunduh_mantu}
                akad={data.akad_nikah}
                pengantin={data.pengantin}
                targetDate={data.tanggal_pernikahan}
              />

              <GalleryBotanicalBlue gallery={data.gallery} />

              <GiftBotanicalBlue gift={data.gift} />

              <WishesBotanicalBlue
                id={data.name || "fauzan-siti"}
                pengantin={data.pengantin}
                tamu={invitationName || []}
                guest={guest}
              />

              <ClosingBotanicalBlue
                closing={data.closing}
                pengantin={data.pengantin}
              />
            </div>

            {/* Bottom Floating Pill Navigation Bar (centered icon pill with active #0D3663 capsule) */}
            <nav
              aria-label="Navigasi Seksi Undangan"
              className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center justify-center rounded-full border border-[#8B6F56]/20 bg-white/95 p-2 text-center shadow-lg backdrop-blur-md lg:left-[calc(100%-230px)]"
            >
              <ul className="flex items-center justify-center gap-1.5">
                {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                  const isActive = activeSection === id;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(id)}
                        aria-label={label}
                        title={label}
                        className={`flex cursor-pointer items-center justify-center rounded-full transition-all duration-200 ${
                          isActive
                            ? "bg-[#0D3663] px-5 py-2 text-white shadow-sm"
                            : "px-3.5 py-2 text-[#0D3663] hover:bg-[#F4EDE1]"
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </>
        )}
      </main>
    </div>
  );
}
