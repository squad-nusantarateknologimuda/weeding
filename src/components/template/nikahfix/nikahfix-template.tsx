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
import { GuestResponse, INikahfix } from "@/types/nikahfix";

// ** UI
import FloatingMusic from "@/components/ui/floating-music";

// ** Hooks
import { useParamsName } from "@/hooks/use-params-name";
import { useInvitation } from "@/hooks/use-invitation";

// ** Lib
import { scroller } from "react-scroll";

export default function Nikahfix({
  data,
  guest,
}: {
  data: INikahfix;
  guest: GuestResponse[];
}) {
  const invitation_name = useParamsName();
  const {
    isPlaying,
    toggleMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  } = useInvitation(true, () => {
    scroller.scrollTo("invitation", {
      duration: 1000,
      delay: 100,
      smooth: true,
    });
  });

  return (
    <main className={`bg-black h-screens`}>
      <audio
        ref={audioRef}
        src="/assets/music/cindra/DC.mp3"
        loop
        preload="auto"
      />

      {/* Floating music control */}
      {openInvitation && (
        <FloatingMusic isPlaying={isPlaying} toggleMusic={toggleMusic} />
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

            <TimelineNikahfix data={data.section_3} />

            <DocumenterNikahfix
              data={data.section_4}
              pengantin={data.pengantin}
            />

            <BridgeNikahfix data={data.section_5} />

            <LoveStoryNikahfix data={data.section_6} />

            <TrendingNikahfix data={data.section_7} />

            <RSVPNikahfix
              guest={guest}
              id={data.name}
              name={invitation_name || []}
            />

            <GiftNikahfix data={data.gift} />

            <FooterNikahfix />
          </>
        )}
      </main>
    </main>
  );
}
