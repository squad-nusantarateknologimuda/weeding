"use client";

// ** React
import React from "react";

// ** Components
import InvitationNikahfix from "./section/invitation-nikahfix";
import BannerNikahfix from "./section/banner-nikahfix";
import NewsNikahfix from "./section/news-nikahfix";
import TimelineNikahfix from "./section/timeline-nikahfix";
import DocumenterNikahfix from "./section/documenter-nikahfix";
import BridgeNikahfix from "./section/bridge-nikahfix";
import LoveStoryNikahfix from "./section/lovestory-nikahfix";
import TrendingNikahfix from "./section/trending-nikahfix";
import RSVPNikahfix from "./section/RSVP-nikahfix";
import GiftNikahfix from "./section/gift-nikahfix";
import FooterNikahfix from "./section/footer-nikahfix";

// ** Types
import { INikahfix } from "@/types/nikahfix.type";

// ** UI
import FloatingMusic from "@/components/ui/floating-music";

// ** Hooks
import { useParamsName } from "@/hooks/use-params-name";
import { useInvitation } from "@/hooks/use-invitation";
import { Guest } from "@/types/guest.type";

export default function Nikahfix({
  data,
  guest,
}: {
  data: INikahfix;
  guest: Guest[];
}) {
  const invitation_name = useParamsName();
  const {
    isPlaying,
    toggleMusic,
    pauseMusic,
    playMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  } = useInvitation();

  return (
    <main className={`bg-black h-screens overflow-hidden`}>
      <audio ref={audioRef} src={data.music} loop preload="auto" />

      {/* Floating music control */}
      {openInvitation && (
        <FloatingMusic
          isPlaying={isPlaying}
          toggleMusic={toggleMusic}
          variant="nikahfix"
        />
      )}

      <main
        className="max-w-md  
      mx-auto"
      >
        <InvitationNikahfix
          data={data.pengantin}
          name={invitation_name || []}
          openInvitation={openInvitation}
          handleOpenInvitation={handleOpenInvitation}
        />
        {openInvitation && (
          <>
            <BannerNikahfix data={data.section_1} pengantin={data.pengantin} />

            <NewsNikahfix data={data.section_2} />

            <TimelineNikahfix
              pengantin={data.pengantin}
              data={data.section_3}
            />

            <DocumenterNikahfix
              data={data.section_4}
              pengantin={data.pengantin}
              onVideoSoundChange={(unmuted) =>
                unmuted ? pauseMusic() : playMusic()
              }
            />

            <BridgeNikahfix data={data.section_5} />

            {data.section_6.show && (
              <LoveStoryNikahfix data={data.section_6.cerita} />
            )}

            <TrendingNikahfix data={data.section_7} />

            <RSVPNikahfix
              guest={guest}
              id={data.name}
              name={invitation_name || []}
            />

            <GiftNikahfix data={data.gift} />

            <FooterNikahfix name={data.pengantin} />
          </>
        )}
      </main>
    </main>
  );
}
