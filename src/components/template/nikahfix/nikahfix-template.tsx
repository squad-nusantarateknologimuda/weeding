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

export default function Nikahfix() {
  return (
    <main className={`bg-black h-screens`}>
      <main
        className="max-w-md  
      mx-auto"
      >
        <InvitationNikahfix />

        <BannerNikahfix />

        <NewsNikahfix />

        <TimelineNikahfix />

        <DocumenterNikahfix />

        <BridgeNikahfix />

        <LoveStoryNikahfix />

        <TrendingNikahfix />

        <RSVPNikahfix />

        <GiftNikahfix />

        <FooterNikahfix />
      </main>
    </main>
  );
}
