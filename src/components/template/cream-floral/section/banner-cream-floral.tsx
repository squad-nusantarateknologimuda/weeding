"use client";

import { useEffect, useRef } from "react";

// ** UI
import Text from "@/components/ui/text";
import Line from "@/components/ui/line";

// ** Constants
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function BannerCreamFloral() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  return (
    <section
      id="invitation"
      className="relative h-screen flex flex-col items-center justify-center text-center"
    >
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover -z-50"
        src="/assets/videos/cream-floral/banner-invitation.mp4"
      />

      <div className="xs:-mt-14">
        <AnimatedZoom type="zoomInUp" delay={12}>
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
          <AnimatedZoom type="zoomInUp" delay={12.2}>
            <Text font="paradise" size={55} color={COLORS_CREAM_FLORAL.yellow}>
              Nindya
            </Text>
          </AnimatedZoom>

          <AnimatedZoom type="zoomInUp" delay={12.4}>
            <Text
              font="royalexquisite"
              size={20}
              color={COLORS_CREAM_FLORAL.black}
            >
              and
            </Text>
          </AnimatedZoom>

          <AnimatedZoom type="zoomInUp" delay={12.6}>
            <Text font="paradise" size={55} color={COLORS_CREAM_FLORAL.yellow}>
              Alvitto
            </Text>
          </AnimatedZoom>

          <AnimatedZoom type="zoomInUp" delay={12.8}>
            <div className="flex gap-3 items-center justify-center">
              <Text
                font="royalexquisite"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                20
              </Text>
              <Line vertical width={1.5} height={16} />

              <Text
                font="royalexquisite"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                07
              </Text>

              <Line vertical width={1.5} height={16} />

              <Text
                font="royalexquisite"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                2025
              </Text>
            </div>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}
