"use client";

import React from "react";
import { Guest } from "@/types/guest.type";
import { IMoonlightElegance } from "@/types/moonlight-elegance.type";
import FloatingMusic from "@/components/ui/floating-music";
import { useInvitation } from "@/hooks/use-invitation";
import { useParamsName } from "@/hooks/use-params-name";

// Sections
import CoverMoonlightElegance from "./section/cover-moonlight-elegance";
import CountdownMoonlightElegance from "./section/countdown-moonlight-elegance";
import MempelaiMoonlightElegance from "./section/mempelai-moonlight-elegance";
import ScheduleMoonlightElegance from "./section/schedule-moonlight-elegance";
import LiveStreamingMoonlightElegance from "./section/live-streaming-moonlight-elegance";
import RSVPMoonlightElegance from "./section/rsvp-moonlight-elegance";
import AmplopMoonlightElegance from "./section/amplop-moonlight-elegance";
import GalleryMoonlightElegance from "./section/gallery-moonlight-elegance";
import ProkesMoonlightElegance from "./section/prokes-moonlight-elegance";
import WalimahMoonlightElegance from "./section/walimah-moonlight-elegance";
import InfoTamuMoonlightElegance from "./section/info-tamu-moonlight-elegance";
import FooterMoonlightElegance from "./section/footer-moonlight-elegance";

export default function MoonlightElegance({
  data,
  guest,
}: {
  data: IMoonlightElegance;
  guest: Guest[];
}) {
  const invitation_name = useParamsName();
  const {
    isPlaying,
    toggleMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  } = useInvitation();

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
      <audio ref={audioRef} src={data.music} loop preload="auto" />

      {/* Floating music control */}
      {openInvitation && (
        <FloatingMusic
          isPlaying={isPlaying}
          toggleMusic={toggleMusic}
          variant="moonlight-elegance"
        />
      )}

      {/* Cover/Invitation */}
      {data.section_cover && (
        <CoverMoonlightElegance
          data={data.section_cover}
          mempelai={data.section_mempelai}
          name={invitation_name || []}
          openInvitation={openInvitation}
          handleOpenInvitation={handleOpenInvitation}
        />
      )}

      {openInvitation && (
        <>
          {/* Countdown */}
          <CountdownMoonlightElegance targetDate={data.section_schedule.countdown_date} />

          {/* Mempelai */}
          <MempelaiMoonlightElegance data={data.section_mempelai} />

          {/* Schedule */}
          <ScheduleMoonlightElegance
            data={data.section_schedule}
            pengantin={data.pengantin}
          />

          {/* Live Streaming */}
          {data.section_live_streaming && (
            <LiveStreamingMoonlightElegance data={data.section_live_streaming} />
          )}

          {/* RSVP */}
          <RSVPMoonlightElegance
            id={data.name}
            name={invitation_name || []}
            guest={guest || []}
            data={data.section_rsvp_qr}
          />

          {/* Amplop/Gift */}
          <AmplopMoonlightElegance data={data.section_amplop} />

          {/* Gallery */}
          {data.section_gallery.images.length > 0 && (
            <GalleryMoonlightElegance data={data.section_gallery} />
          )}

          {/* Prokes */}
          {data.section_prokes && <ProkesMoonlightElegance data={data.section_prokes} />}

          {/* Walimah */}
          {data.section_walimah && <WalimahMoonlightElegance data={data.section_walimah} />}

          {/* Info Tamu */}
          {data.section_informasi_tamu && (
            <InfoTamuMoonlightElegance data={data.section_informasi_tamu} />
          )}

          {/* Footer */}
          <FooterMoonlightElegance
            pengantin={data.pengantin}
            nickname={data.global_data?.GLOBAL_VAR?.nickname}
          />
        </>
      )}
    </main>
  );
}

