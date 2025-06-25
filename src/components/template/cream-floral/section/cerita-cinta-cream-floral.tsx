// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";

// ** Constants
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { CreamFloralCeritaCintaType } from "@/types/cream-floral.type";

// ** UI
import Image from "next/image";
import React from "react";

export default function CeritaCintaCreamFloral({
  data,
}: {
  data: CreamFloralCeritaCintaType;
}) {
  return (
    <section className="relative">
      <ImageBackground url={`${BASE_URL_CREAM_FLORAL}/contents/bg-1.svg`} />

      <div className="py-10 px-10 space-y-10">
        <div className="text-end">
          <AnimatedZoom>
            <Text
              size={30}
              font="royalexquisite"
              color={COLORS_CREAM_FLORAL.yellow}
            >
              Cerita Cintaku
            </Text>
          </AnimatedZoom>

          <AnimatedZoom>
            <Text
              className="-mt-1"
              size={18}
              font="minnion"
              color={COLORS_CREAM_FLORAL.black}
            >
              InsyaAllah akan dilaksanakan
            </Text>
          </AnimatedZoom>
        </div>

        <div className="relative">
          <AnimatedZoom type="zoomInRight">
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/flower-right.svg`}
              alt="flower"
              width={190}
              height={369}
              className="absolute -right-20 -top-12 h-[369px] z-50 "
            />
          </AnimatedZoom>

          <Image
            src={data.image}
            alt="cerita-cintaku"
            width={500}
            height={500}
            className="rounded-[20px] mx-auto h-[430px] w-full object-cover object-center"
          />

          <AnimatedZoom type="zoomInLeft">
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/flower-left.svg`}
              alt="flower"
              width={190}
              height={369}
              className="absolute -left-20 -bottom-12  h-[369px] z-50"
            />
          </AnimatedZoom>
        </div>

        <div className="space-y-4 text-justify">
          {data.cerita.map((item, index) => (
            <AnimatedZoom key={index} delay={index * 0.2} type="zoomInUp">
              <Text
                font="royalexquisite"
                size={15}
                color={COLORS_CREAM_FLORAL.black}
              >
                {item}
              </Text>
            </AnimatedZoom>
          ))}
        </div>
      </div>
    </section>
  );
}
