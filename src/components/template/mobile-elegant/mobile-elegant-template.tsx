"use client";

// ** Import React
import React from "react";

// ** Import Templates
import InvitationMobileElegant from "./section/invitation-mobile-elegant";
import BannerMobileElegant from "./section/banner-mobile-elegant";
import MessageMobileElegant from "./section/message-mobile-elegant";
import TimelineMobileElegant from "./section/timeline-mobile-elegant";
import BrideGroomMobileElegant from "./section/bride-groom-mobile-elegant";
import GalleryMobileElegant from "./section/gallery-mobile-elegant";
import GiftMobileElegant from "./section/gift-mobile-elegant";
import RSVPMobileElegant from "./section/rsvp-mobile-elegant";
import FooterMobileElegant from "./section/footer-mobile-elegant";
import VideoMobileElegant from "./section/video-mobile-elegant";

// ** Types
import { IMobileElegant } from "@/types/mobile-elegant.type";
import { Guest } from "@/types/guest.type";

// ** UI
import FloatingMusic from "@/components/ui/floating-music";

// ** Hooks
import { useParamsName } from "@/hooks/use-params-name";
import { useInvitation } from "@/hooks/use-invitation";

export default function MobileElegant({
  data,
  guest,
}: {
  data: IMobileElegant;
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
    <main className="min-h-screen bg-white">
      <audio ref={audioRef} src={data.music} loop preload="auto" />

      {/* Floating music control */}
      {openInvitation && (
        <FloatingMusic
          isPlaying={isPlaying}
          toggleMusic={toggleMusic}
          variant="mobile-elegant"
        />
      )}

      <InvitationMobileElegant
        pengantin={data.pengantin}
        name={invitation_name || []}
        openInvitation={openInvitation}
        handleOpenInvitation={handleOpenInvitation}
      />

      {openInvitation && (
        <>
          <BannerMobileElegant data={data.section_1} pengantin={data.pengantin} />

          <MessageMobileElegant data={data.section_2} />

          <TimelineMobileElegant data={data.section_3} />

          {data.section_4?.video && (
            <VideoMobileElegant
              data={data.section_4}
              onVideoSoundChange={(unmuted) =>
                unmuted ? pauseMusic() : playMusic()
              }
            />
          )}

          <BrideGroomMobileElegant data={data.section_5} />

          {data.section_6 && data.section_6.length > 0 && (
            <GalleryMobileElegant data={data.section_6} />
          )}

          <GiftMobileElegant data={data.gift} />

          <RSVPMobileElegant
            id={data.name}
            name={invitation_name || []}
            guest={guest || []}
          />

          <FooterMobileElegant pengantin={data.pengantin} />
        </>
      )}
    </main>
  );
}

