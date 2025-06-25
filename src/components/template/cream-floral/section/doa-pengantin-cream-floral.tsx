// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";

// ** Constants
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** UI
import Image from "next/image";
import React from "react";

export default function DoaPengantinCreamFloral() {
  return (
    <section className="relative">
      <ImageBackground url={`${BASE_URL_CREAM_FLORAL}/contents/bg-1.svg`} />

      <div className="py-10 px-10 space-y-8">
        <AnimatedZoom>
          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/bg-invitation.svg`}
            alt="cerita-cintaku"
            width={500}
            height={500}
            className="rounded-[20px] mx-auto h-[430px] w-full object-cover object-center"
          />
        </AnimatedZoom>

        <div className="space-y-1 text-center">
          <AnimatedZoom>
            <Text
              size={30}
              font="royalexquisite"
              color={COLORS_CREAM_FLORAL.yellow}
            >
              Doa
            </Text>
          </AnimatedZoom>

          <AnimatedZoom>
            <Text
              size={25}
              font="royalexquisite"
              color={COLORS_CREAM_FLORAL.yellow}
              className="-mt-1"
            >
              Untuk Pengantin
            </Text>
          </AnimatedZoom>
        </div>

        <div className="space-y-4 text-center">
          <AnimatedZoom type="zoomInUp">
            <Text
              font="royalexquisite"
              size={24}
              color={COLORS_CREAM_FLORAL.black}
            >
              بَارَكَ اللهُ لَكَ أَوْ بَارَكَ اللَّهُ عَلَيْكَ وَجَمَعَ
              بَيْنَكُمَا فِي خَيْرٍ
            </Text>
          </AnimatedZoom>

          <AnimatedZoom>
            <Text
              font="royalexquisite"
              size={15}
              color={COLORS_CREAM_FLORAL.black}
            >
              “Semoga Allah memberkahimu dalam suka dan duka dan semoga Allah
              mengumpulkan kalian berdua di dalam kebaikan.”
            </Text>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}
