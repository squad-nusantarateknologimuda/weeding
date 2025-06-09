"use client";

import Image from "next/image";
import React from "react";
import { scroller } from "react-scroll";
import InvitationCindra from "./section/invitation-cindra";
import CountdownCindra from "./section/coundown-cindra";
import BridgeAndGroomCindra from "./section/bridgeandgroom-cindra";
import CeritaKitaCindra from "./section/cerita-kita-cindra";
import GiftCindra from "./section/gift-cindtra";
import AnimatedContent from "@/components/animation/animated-content";
import TimelineCindra from "./section/timeline-cindra";

export default function Cindra() {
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
    <main className="relative">
      {/* Audio element */}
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

      {/* Fixed Parallax Background */}
      <div
        className="max-w-lg mx-auto z-50 fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/images/cindra/contents/hero.png')",
          zIndex: -50,
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <main
        className={`max-w-lg mx-auto relative z-50 ${
          !openInvitation ? " overflow-hidden h-screen" : ""
        }`}
      >
        {/* Hero */}
        <InvitationCindra
          name={invitation_name || []}
          openInvitation={openInvitation}
          handleOpenInvitation={handleOpenInvitation}
        />

        {openInvitation && (
          <main id="nav">
            <AnimatedContent direction="vertical" duration={1.5} distance={100}>
              <div>
                <Image
                  src={"/assets/images/cindra/contents/splash-image-1.svg"}
                  alt="iamge"
                  width={500}
                  height={500}
                  className="rounded-none w-full"
                  priority
                />
              </div>
            </AnimatedContent>

            {/* Countdown */}
            <CountdownCindra />

            {/* Bride and Groom */}
            <BridgeAndGroomCindra />

            {/* Timeline */}
            <TimelineCindra />

            {/* Cerita Kita */}
            <CeritaKitaCindra />

            {/* Gift */}

            <GiftCindra name={invitation_name || []} />
          </main>
        )}
      </main>
    </main>
  );
}

// Sample images data - replace with your actual image paths
