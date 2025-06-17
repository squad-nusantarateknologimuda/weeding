"use client";

import { useRef, useState, useEffect, useCallback } from "react";

interface UseInvitationReturn {
  isPlaying: boolean;
  toggleMusic: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}

export function useInvitation(
  shouldAutoPlay: boolean = false,
  scrollToSection?: () => void
): UseInvitationReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [openInvitation, setOpenInvitation] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleOpenInvitation = useCallback(() => {
    setOpenInvitation(true);
  }, []);

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying((prev) => !prev);
    } catch (error) {
      console.error("Error toggling music:", error);
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!openInvitation) return;

    const initializeAudio = async () => {
      if (!audioRef.current) return;

      try {
        if (shouldAutoPlay) {
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch (error) {
        console.error("Auto-play was prevented:", error);
      }
    };

    initializeAudio();

    if (scrollToSection) {
      setTimeout(scrollToSection, 100);
    }
  }, [openInvitation, shouldAutoPlay, scrollToSection]);

  return {
    isPlaying,
    toggleMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  };
}
