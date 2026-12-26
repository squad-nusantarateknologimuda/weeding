"use client";

import React from "react";

import FloatingMusic from "@/components/ui/floating-music";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { useInvitation } from "@/hooks/use-invitation";
import { useParamsName } from "@/hooks/use-params-name";
import { AdatSundaDataType } from "@/types/adat-sunda.type";
import { Guest } from "@/types/guest.type";

import ClosingAdatSunda from "./section/closing-adat-sunda";
import CountdownAdatSunda from "./section/countdown-adat-sunda";
import CoupleAdatSunda from "./section/couple-adat-sunda";
import CoverAdatSunda from "./section/cover-adat-sunda";
import DressCodeAdatSunda from "./section/dress-code-adat-sunda";
import EventAdatSunda from "./section/event-adat-sunda";
import GalleryAdatSunda from "./section/gallery-adat-sunda";
import GiftAdatSunda from "./section/gift-adat-sunda";
import LoveStoryAdatSunda from "./section/love-story-adat-sunda";
import OpeningQuoteAdatSunda from "./section/opening-quote-adat-sunda";
import RSVPAdatSunda from "./section/rsvp-adat-sunda";

/**
 * Mobile-first Sundanese traditional wedding invitation template.
 */
export default function AdatSunda({
  data,
  guest,
}: {
  data: AdatSundaDataType;
  guest: Guest[];
}) {
  const invitationName = useParamsName();
  const {
    isPlaying,
    toggleMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  } = useInvitation();

  const backgroundImage = data.invitation?.image || "";
  const dateVenue = data.date_venue ?? data.akad_resepsi;
  const loveStory = data.love_story ?? data.cerita_cintaku;
  const gallery = data.gallery ?? [];
  const gift = data.gift ?? [];
  const quoteText = data.quote?.text ?? data.referensi_cinta?.arti;
  const quoteRef =
    data.quote?.ref ?? (data.referensi_cinta ? "Q.S Ar-Rum : 21" : undefined);

  return (
    <div
      className="min-h-screen w-full"
      style={{ backgroundColor: COLORS_ADAT_SUNDA.primary }}
    >
      <main className="mx-auto min-h-screen max-w-[480px] overflow-x-hidden bg-white shadow-2xl">
        <audio ref={audioRef} src={data.music} loop preload="auto" />

        {openInvitation && (
          <FloatingMusic
            isPlaying={isPlaying}
            toggleMusic={toggleMusic}
            variant="adat-sunda"
          />
        )}

        <CoverAdatSunda
          data={data.invitation}
          pengantin={data.pengantin}
          tamu={invitationName || []}
          openInvitation={openInvitation}
          handleOpenInvitation={handleOpenInvitation}
        />

        {openInvitation && (
          <div className="animate-in fade-in duration-700">
            <OpeningQuoteAdatSunda
              backgroundImage={backgroundImage}
              brideName={data.bridge_groom.wanita.name}
              groomName={data.bridge_groom.pria.name}
              quoteText={quoteText}
              quoteRef={quoteRef}
            />

            <CoupleAdatSunda data={data.bridge_groom} />

            <CountdownAdatSunda
              targetDate={data.tanggal_pernikahan}
              backgroundImage={backgroundImage}
            />

            {dateVenue && (
              <EventAdatSunda
                data={dateVenue}
                backgroundImage={backgroundImage}
              />
            )}

            {data.dress_code && <DressCodeAdatSunda data={data.dress_code} />}

            {loveStory && (
              <LoveStoryAdatSunda
                data={loveStory}
                backgroundImage={backgroundImage}
              />
            )}

            {gallery.length > 0 && (
              <GalleryAdatSunda
                data={gallery}
                backgroundImage={backgroundImage}
              />
            )}

            {gift.length > 0 && <GiftAdatSunda data={gift} />}

            <RSVPAdatSunda
              id={data.name}
              name={invitationName || []}
              guest={guest || []}
            />

            <ClosingAdatSunda
              brideImage={data.bridge_groom.wanita.image}
              groomImage={data.bridge_groom.pria.image}
              pengantin={data.pengantin}
            />
          </div>
        )}
      </main>
    </div>
  );
}
