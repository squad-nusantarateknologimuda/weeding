"use client";

// ** Components
import AkadResepiCreamFloral from "./section/akad-resepsi-cream-floral";
import BannerCreamFloral from "./section/banner-cream-floral";
import BridgeGroomCreamFloral from "./section/bridge-groom-cream-floral";
import CeritaCintaCreamFloral from "./section/cerita-cinta-cream-floral";
import CountdownCreamFloral from "./section/countdown-cream-floral";
import DoaPengantinCreamFloral from "./section/doa-pengantin-cream-floral";
import FooterCreamFloral from "./section/footer-cream-floral";
import GalleryCreamFloral from "./section/gallery-cream-floral";
import GiftCreamFloral from "./section/gift-cream-floral";
import InvitationCreamFloral from "./section/invitation-cream-floral";
import ReferensiCreamFloral from "./section/referensi-cream-floral";
import RSVPCreamFloral from "./section/RSVP-cream-floral";
import FloatingMusic from "@/components/ui/floating-music";

// ** Hooks
import { useParamsName } from "@/hooks/use-params-name";
import { useInvitation } from "@/hooks/use-invitation";

export default function CreamFloralTemplate() {
  const invitation_name = useParamsName();

  const {
    isPlaying,
    toggleMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  } = useInvitation();
  return (
    <main className="max-w-md mx-auto overflow-hidden">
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
      <InvitationCreamFloral
        tamu={invitation_name || []}
        openInvitation={openInvitation}
        handleOpenInvitation={handleOpenInvitation}
      />

      {openInvitation && (
        <>
          <BannerCreamFloral />

          <ReferensiCreamFloral />

          <BridgeGroomCreamFloral />

          <CountdownCreamFloral />

          <AkadResepiCreamFloral />

          <GalleryCreamFloral />

          <CeritaCintaCreamFloral />

          <GiftCreamFloral />

          <DoaPengantinCreamFloral />

          <RSVPCreamFloral id={"123"} name={invitation_name || []} />

          <FooterCreamFloral />
        </>
      )}
    </main>
  );
}
