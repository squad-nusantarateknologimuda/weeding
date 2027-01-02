"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

import { TemplateMediaTheme } from "./floating-music";

const CONTROL_BAR_STYLES: Record<
  TemplateMediaTheme,
  { container: string; activeBtn: string; idleBtn: string }
> = {
  nikahfix: {
    container: "bg-zinc-900/90 border-zinc-700 text-white",
    activeBtn: "bg-[#D92028] text-white border-[#D92028]",
    idleBtn: "bg-zinc-800 text-zinc-200 border-zinc-700 hover:bg-zinc-700",
  },
  "cream-floral": {
    container: "bg-[#FFF7EA] border-[#BB9C64]/50 text-[#5C4621]",
    activeBtn: "bg-[#BB9C64] text-white border-[#BB9C64]",
    idleBtn: "bg-white text-[#5C4621] border-[#BB9C64]/40 hover:bg-[#FFF0D6]",
  },
  "mobile-elegant": {
    container: "bg-rose-50 border-rose-200 text-gray-800",
    activeBtn: "bg-rose-500 text-white border-rose-500",
    idleBtn: "bg-white text-rose-600 border-rose-200 hover:bg-rose-100",
  },
  "moonlight-elegance": {
    container: "bg-slate-900/80 border-purple-400/30 text-purple-100",
    activeBtn: "bg-purple-600 text-white border-purple-500",
    idleBtn:
      "bg-slate-800 text-purple-200 border-purple-400/30 hover:bg-slate-700",
  },
  "adat-sunda": {
    container: "bg-[#FFFCF3] border-[#D6B788] text-[#5C4621]",
    activeBtn: "bg-[#997949] text-white border-[#997949]",
    idleBtn: "bg-white text-[#997949] border-[#D6B788] hover:bg-[#F7EFE2]",
  },
  "adat-jawa": {
    container: "bg-[#FFF8DC] border-[#D4AF37] text-[#800000]",
    activeBtn: "bg-[#800000] text-white border-[#800000]",
    idleBtn: "bg-white text-[#800000] border-[#D4AF37] hover:bg-[#FFF0C2]",
  },
  "botanical-blue": {
    container: "bg-[#FAF6EE] border-[#596C60]/40 text-[#242A27]",
    activeBtn: "bg-[#0D3663] text-white border-[#0D3663]",
    idleBtn: "bg-white text-[#0D3663] border-[#596C60]/30 hover:bg-[#F4EDE1]",
  },
};

/**
 * Extract a YouTube video ID from embed, watch, shorts, or short youtu.be URLs.
 */
function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "").split("/")[0] || null;
    }
    const embedMatch = parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/);
    if (embedMatch?.[1]) {
      return embedMatch[1];
    }
    const vParam = parsed.searchParams.get("v");
    if (vParam) {
      return vParam;
    }
  } catch {
    const regexMatch = url.match(
      /(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (regexMatch?.[1]) {
      return regexMatch[1];
    }
  }
  return null;
}

/**
 * YouTube player that auto-plays muted so background invitation music stays audible,
 * with per-template ON/OFF controls for playback and video sound.
 */
export default function YoutubeVideoPlayer({
  videoUrl,
  variant = "nikahfix",
  title = "YouTube video player",
  height = 220,
  showFrame = true,
  showControls = true,
  onVideoSoundChange,
}: {
  videoUrl: string;
  variant?: TemplateMediaTheme;
  title?: string;
  height?: number;
  showFrame?: boolean;
  showControls?: boolean;
  onVideoSoundChange?: (unmuted: boolean) => void;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  const videoId = useMemo(() => extractYouTubeId(videoUrl), [videoUrl]);

  const embedSrc = useMemo(() => {
    if (!videoId) return videoUrl;
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      loop: "1",
      playlist: videoId,
      playsinline: "1",
      rel: "0",
      modestbranding: "1",
      enablejsapi: "1",
    });
    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
  }, [videoId, videoUrl]);

  const sendPlayerCommand = useCallback((func: string) => {
    if (!iframeRef.current?.contentWindow) return;
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "*"
    );
  }, []);

  const handleTogglePlay = () => {
    if (isVideoPlaying) {
      sendPlayerCommand("pauseVideo");
      setIsVideoPlaying(false);
    } else {
      sendPlayerCommand("playVideo");
      setIsVideoPlaying(true);
    }
  };

  const handleToggleSound = () => {
    if (isVideoMuted) {
      sendPlayerCommand("unMute");
      sendPlayerCommand("playVideo");
      setIsVideoMuted(false);
      setIsVideoPlaying(true);
      onVideoSoundChange?.(true);
    } else {
      sendPlayerCommand("mute");
      setIsVideoMuted(true);
      onVideoSoundChange?.(false);
    }
  };

  const styles = CONTROL_BAR_STYLES[variant];

  if (!showFrame) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-lg">
        <iframe
          ref={iframeRef}
          width="100%"
          height={height}
          src={embedSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full rounded-lg object-cover"
        />
      </div>

      {videoId && showControls && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${styles.container}`}
        >
          <span className="font-medium opacity-85">
            {isVideoMuted
              ? "Video auto-play (silent)"
              : "Suara video aktif"}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={isVideoPlaying}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-semibold transition-all ${
                isVideoPlaying ? styles.activeBtn : styles.idleBtn
              }`}
            >
              {isVideoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Video: ON</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Video: OFF</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={!isVideoMuted}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-semibold transition-all ${
                !isVideoMuted ? styles.activeBtn : styles.idleBtn
              }`}
            >
              {isVideoMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Suara Video: OFF</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Suara Video: ON</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
