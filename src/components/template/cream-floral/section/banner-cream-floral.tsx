"use client";

import { useEffect, useRef, useState } from "react";

// ** UI
import Text from "@/components/ui/text";
import Line from "@/components/ui/line";

// ** Constants
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** Utils
import { parseDetailDate } from "@/lib/utils";

export default function BannerCreamFloral({
  video,
  pengantin,
  tanggal_pernikahan,
}: {
  video: string;
  pengantin: string;
  tanggal_pernikahan: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  const { date, month, year } = parseDetailDate(tanggal_pernikahan);

  return (
    <section
      id="invitation"
      className="relative h-screen flex flex-col items-center justify-center text-center"
    >
      <video
        ref={videoRef}
        onPlaying={() => setIsPlaying(true)}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover -z-50"
        src={video}
      />

      {isPlaying && (
        <div className="xs:-mt-14">
          <AnimatedZoom type="zoomInUp" delay={11}>
            <Text
              font="royalexquisite"
              size={20}
              color={COLORS_CREAM_FLORAL.black}
              className="-mt-12"
            >
              The Weeding of
            </Text>
          </AnimatedZoom>

          <div className="space-y-4 mt-9">
            <AnimatedZoom type="zoomInUp" delay={11.2}>
              <Text
                font="paradise"
                size={55}
                color={COLORS_CREAM_FLORAL.yellow}
              >
                {pengantin.split("&")[0].trim()}
              </Text>
            </AnimatedZoom>

            <AnimatedZoom type="zoomInUp" delay={11.4}>
              <Text
                font="royalexquisite"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                and
              </Text>
            </AnimatedZoom>

            <AnimatedZoom type="zoomInUp" delay={11.6}>
              <Text
                font="paradise"
                size={55}
                color={COLORS_CREAM_FLORAL.yellow}
              >
                {pengantin.split("&")[1].trim()}
              </Text>
            </AnimatedZoom>

            <AnimatedZoom type="zoomInUp" delay={11.8}>
              <div className="flex gap-3 items-center justify-center">
                <Text
                  font="royalexquisite"
                  size={20}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  {date}
                </Text>
                <Line vertical width={1.5} height={16} />

                <Text
                  font="royalexquisite"
                  size={20}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  {month}
                </Text>

                <Line vertical width={1.5} height={16} />

                <Text
                  font="royalexquisite"
                  size={20}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  {year}
                </Text>
              </div>
            </AnimatedZoom>
          </div>
        </div>
      )}
    </section>
  );
}
