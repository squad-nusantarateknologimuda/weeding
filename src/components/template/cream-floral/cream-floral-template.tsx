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
import { CreamFloralDataType } from "@/types/cream-floral.type";
import { Guest } from "@/types/guest.type";

export default function CreamFloral({
  data,
  guest,
}: {
  data: CreamFloralDataType;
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
    <main className="max-w-md mx-auto overflow-hidden">
      <audio ref={audioRef} src={data.music} loop preload="auto" />

      {/* Floating music control */}
      {openInvitation && (
        <FloatingMusic
          isPlaying={isPlaying}
          toggleMusic={toggleMusic}
          variant="cream-floral"
        />
      )}
      <InvitationCreamFloral
        data={data.invitation}
        pengantin={data.pengantin}
        tanggal_pernikahan={data.tanggal_pernikahan}
        tamu={invitation_name || []}
        openInvitation={openInvitation}
        handleOpenInvitation={handleOpenInvitation}
      />

      {openInvitation && (
        <>
          <BannerCreamFloral
            video={data.banner.video}
            pengantin={data.pengantin}
            tanggal_pernikahan={data.tanggal_pernikahan}
          />

          <ReferensiCreamFloral data={data.referensi_cinta} />

          <BridgeGroomCreamFloral data={data.bridge_groom} />

          <CountdownCreamFloral
            pengantin={data.pengantin}
            tanggal={data.tanggal_pernikahan}
            akad_resepsi={data.akad_resepsi}
          />

          <AkadResepiCreamFloral data={data.akad_resepsi} />

          <GalleryCreamFloral data={data.gallery} />

          <CeritaCintaCreamFloral data={data.cerita_cintaku} />

          <GiftCreamFloral data={data.gift} />

          <DoaPengantinCreamFloral data={data.doa_pengantin} />

          <RSVPCreamFloral
            id={data.name}
            name={invitation_name || []}
            guest={guest || []}
          />

          <FooterCreamFloral pengantin={data.pengantin} />
        </>
      )}
    </main>
  );
}
