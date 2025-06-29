"use client";

import React, { useEffect, useState } from "react";

export default function FloatingMusic({
  isPlaying,
  toggleMusic,
}: {
  isPlaying: boolean;
  toggleMusic: () => void;
}) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const invitationSection = document.getElementById("invitation");
      const invitationHeight = (invitationSection?.offsetHeight || 0) + 500;

      if (currentScrollY > invitationHeight) {
        // Only hide when scrolling down past the invitation section
        if (currentScrollY >= lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        // Always show when within invitation section
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`fixed bottom-7 right-4 z-[9999] transition-transform duration-800 ${
        isVisible ? "translate-x-0" : "translate-x-[200%]"
      }`}
    >
      <button
        onClick={toggleMusic}
        className={`bg-black/70 text-white p-3 rounded-full shadow-xl hover:bg-black/80 
          hover:scale-110 active:scale-95 transition-all duration-300 
          backdrop-blur-lg border border-white/20`}
      >
        {isPlaying ? (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.75 5.25v13.5m-7.5-13.5v13.5"
            />
          </svg>
        ) : (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347c-.75.412-1.667-.13-1.667-.986V5.653z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
