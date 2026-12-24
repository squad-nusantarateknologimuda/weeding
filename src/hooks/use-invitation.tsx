"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { scroller } from "react-scroll";

interface UseInvitationReturn {
  isPlaying: boolean;
  toggleMusic: () => void;
  pauseMusic: () => void;
  playMusic: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}

/**
 * Manage invitation open state and background audio playback with user-gesture autoplay support.
 */
export function useInvitation(): UseInvitationReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [openInvitation, setOpenInvitation] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const playMusic = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((error) => {
        console.error("Audio playback was prevented:", error);
      });
  }, []);

  const pauseMusic = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const handleOpenInvitation = useCallback(() => {
    // Trigger play synchronously within the click gesture so mobile browsers allow audio.
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Retry in effect once audio metadata is ready.
        });
    }
    setOpenInvitation(true);
  }, []);

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      playMusic();
    } else {
      pauseMusic();
    }
  }, [pauseMusic, playMusic]);

  useEffect(() => {
    if (!openInvitation) return;

    if (audioRef.current && audioRef.current.paused) {
      playMusic();
    }

    const timer = setTimeout(() => {
      scroller.scrollTo("invitation", {
        duration: 1000,
        delay: 100,
        smooth: true,
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [openInvitation, playMusic]);

  return {
    isPlaying,
    toggleMusic,
    pauseMusic,
    playMusic,
    audioRef,
    openInvitation,
    handleOpenInvitation,
  };
}
