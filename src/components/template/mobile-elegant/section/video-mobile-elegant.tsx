"use client";

import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import YoutubeVideoPlayer from "@/components/ui/youtube-video-player";
import { IMobileElegantSection4 } from "@/types/mobile-elegant.type";

/**
 * Mobile Elegant video story section with muted autoplay YouTube embed.
 */
export default function VideoMobileElegant({
  data,
  onVideoSoundChange,
}: {
  data: IMobileElegantSection4;
  onVideoSoundChange?: (unmuted: boolean) => void;
}) {
  if (!data?.video) return null;

  return (
    <section className="bg-gradient-to-b from-white to-rose-50 px-4 py-14">
      <div className="mx-auto max-w-sm space-y-6">
        <AnimatedZoom type="zoomIn" delay={0.15}>
          <div className="space-y-2 text-center">
            <h2 className="font-serif text-3xl text-gray-800">Our Video</h2>
            <div className="mx-auto h-px w-16 bg-rose-300" />
          </div>
        </AnimatedZoom>

        <AnimatedZoom type="zoomIn" delay={0.25}>
          <YoutubeVideoPlayer
            videoUrl={data.video}
            variant="mobile-elegant"
            height={220}
            onVideoSoundChange={onVideoSoundChange}
          />
        </AnimatedZoom>

        {data.text && (
          <AnimatedZoom type="zoomIn" delay={0.3}>
            <div
              className="prose prose-sm max-w-none text-center text-gray-600 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: data.text }}
            />
          </AnimatedZoom>
        )}
      </div>
    </section>
  );
}
