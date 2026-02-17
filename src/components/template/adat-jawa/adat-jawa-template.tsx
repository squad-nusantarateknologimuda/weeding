"use client";

// ** Components
import InvitationAdatJawa from "./section/invitation-adat-jawa";
import MainRoomMenuAdatJawa from "./section/main-room-menu-adat-jawa";
import MainRoomAdatJawa from "./section/main-room-adat-jawa";

// ** Hooks
import { useParamsName } from "@/hooks/use-params-name";
import { useInvitation } from "@/hooks/use-invitation";
import { AdatJawaDataType } from "@/types/adat-jawa.type";
import { Guest } from "@/types/guest.type";

export default function AdatJawa({
  data,
  guest,
}: {
  data: AdatJawaDataType;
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
    <main className="max-w-md mx-auto overflow-hidden h-screen">
      <audio ref={audioRef} src={data.music} loop preload="auto" />

      {/* * Invitation page (door with START button) */}
      <InvitationAdatJawa
        data={data.invitation}
        pengantin={data.pengantin}
        tanggal_pernikahan={data.tanggal_pernikahan}
        tamu={invitation_name || []}
        openInvitation={openInvitation}
        handleOpenInvitation={handleOpenInvitation}
      />

      {/* * Main content after START button clicked - 1 page dengan menu interaktif */}
      {openInvitation && (
        <div className="fixed inset-0 max-w-md mx-auto">
          <MainRoomAdatJawa backgroundImage="/assets/images/cindra/asetmodaloverlay/bgmodaljawa.webp">
            <MainRoomMenuAdatJawa
              data={data}
              guest={guest || []}
              invitation_name={invitation_name || []}
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
            />
          </MainRoomAdatJawa>
        </div>
      )}
    </main>
  );
}
