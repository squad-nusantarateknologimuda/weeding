"use client";

// ** UI
import Text from "@/components/ui/text";
import Line from "@/components/ui/line";
import { useEffect, useRef } from "react";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

export default function BannerCreamFloral() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover -z-50"
        src="/assets/videos/cream-floral/banner-invitation.mp4"
      />

      <div className="xs:-mt-14">
        <Text
          font="royalexquisite"
          size={20}
          color={COLORS_CREAM_FLORAL.black}
          className="-mt-12"
        >
          The Weeding of
        </Text>

        <div className="space-y-4 mt-9">
          <Text font="paradise" size={55} color={COLORS_CREAM_FLORAL.yellow}>
            Nindya
          </Text>

          <Text
            font="royalexquisite"
            size={20}
            color={COLORS_CREAM_FLORAL.black}
          >
            and
          </Text>

          <Text font="paradise" size={55} color={COLORS_CREAM_FLORAL.yellow}>
            Alvitto
          </Text>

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
        </div>
      </div>
    </section>
  );
}
