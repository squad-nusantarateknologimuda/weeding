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

export default function CreamFloralTemplate() {
  return (
    <main className="max-w-md mx-auto overflow-hidden">
      <InvitationCreamFloral />

      <BannerCreamFloral />

      <ReferensiCreamFloral />

      <BridgeGroomCreamFloral />

      <CountdownCreamFloral />

      <AkadResepiCreamFloral />

      <GalleryCreamFloral />

      <CeritaCintaCreamFloral />

      <GiftCreamFloral />

      <DoaPengantinCreamFloral />

      <RSVPCreamFloral />

      <FooterCreamFloral />
    </main>
  );
}
