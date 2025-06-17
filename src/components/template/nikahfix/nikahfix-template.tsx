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

// ** Lib
import { scroller } from "react-scroll";

// ** Types
import { INikahfix } from "@/types/nikahfix";

export default function Nikahfix({ data }: { data: INikahfix }) {
  const [to, setTo] = React.useState<string[]>([]);

  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const toParam = urlParams.get("to");
    if (toParam) {
      setTo(toParam.split("_"));
    }
  }, []);

  const invitation_name = to;

  const [openInvitation, setOpenInvitation] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const handleOpenInvitation = () => {
    setOpenInvitation(true);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  React.useEffect(() => {
    if (openInvitation) {
      // Auto play music when invitation is opened
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("Auto-play was prevented:", error);
          });
      }

      setTimeout(() => {
        scroller.scrollTo("nav", {
          duration: 800,
          delay: 0,
          smooth: "easeInOutQuart",
          offset: 0,
        });
      }, 100);
    }
  }, [openInvitation]);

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
        <div className="fixed bottom-8 right-4 z-[9999]">
          <button
            onClick={toggleMusic}
            className="bg-black/70 text-white p-3 rounded-full shadow-lg hover:bg-black/80 transition-all duration-300"
          >
            {isPlaying ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 9v6m4-6v6"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15a2 2 0 012 2v0a2 2 0 01-2 2h-1.586a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 0010 14H9a2 2 0 01-2-2v0a2 2 0 012-2z"
                />
              </svg>
            )}
          </button>
        </div>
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

            <RSVPNikahfix />

            <GiftNikahfix data={data.gift} />

            <FooterNikahfix />
          </>
        )}
      </main>
    </main>
  );
}
