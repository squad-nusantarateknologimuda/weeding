import React from "react";
import Image from "next/image";

// ** UI
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";

// ** Constans
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";
import SwayingFlower from "./swaying-flower";

// ** Import Types
import { CreamFloralReferensiCintaType } from "@/types/cream-floral.type";

export default function ReferensiCreamFloral({
  data,
}: {
  data: CreamFloralReferensiCintaType;
}) {
  return (
    <section className="relative ">
      <ImageBackground url={`${BASE_URL_CREAM_FLORAL}/contents/bg-1.svg`} />

      <div className="pt-16 relative">
        <SwayingFlower side="right" className="-right-10 top-16" />

        <AnimatedZoom>
          <Image
            src={data.image}
            alt="image"
            width={297}
            height={430}
            className="border border-gray-100 mx-auto rounded-[60px] h-[430px] object-cover object-center"
          />
        </AnimatedZoom>

        <SwayingFlower side="left" className="-left-10 -bottom-20" />
      </div>

      <div className="text-center mt-8 space-y-4 pb-10">
        <AnimatedZoom type="zoomInUp">
          <Text
            font="royalexquisite"
            size={30}
            color={COLORS_CREAM_FLORAL.yellow}
          >
            Referensi Cinta
          </Text>
        </AnimatedZoom>

        <AnimatedZoom type="zoomInUp">
          <Text
            font="royalexquisite"
            size={22}
            color={COLORS_CREAM_FLORAL.black}
            className="px-16"
          >
            {data.ayat}
          </Text>
        </AnimatedZoom>

        <AnimatedZoom type="zoomInUp">
          <Text
            className="px-5"
            font="minnion"
            size={15}
            color={COLORS_CREAM_FLORAL.black}
          >
            {data.arti}
          </Text>
        </AnimatedZoom>
      </div>
    </section>
  );
}
