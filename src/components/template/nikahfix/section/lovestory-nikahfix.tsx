// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Types
import { INikahfixSection6Item } from "@/types/nikahfix.type";

// ** Import Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function LoveStoryNikahfix({
  data,
}: {
  data: INikahfixSection6Item[];
}) {
  return (
    <section
      className="px-6 pt-14 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedZoom type="zoomInLeft">
        <h1 className="font-nikahfix text-[24px] font-semibold">
          Our Love Story
        </h1>
      </AnimatedZoom>

      <div className="space-y-10">
        {data.map((item, key) => (
          <div key={key} className="space-y-3">
            <div className="grid grid-cols-2 gap-5">
              <AnimatedZoom delay={key * 0.5}>
                <Image
                  src={item.image}
                  alt="love story"
                  width={250}
                  height={105}
                  className="rounded-lg object-cover object-center"
                />
              </AnimatedZoom>

              <AnimatedZoom delay={key * 0.5}>
                <div className="space-y-1">
                  <h1 className="text-[16px] font-semibold font-nik">
                    {item.title}
                  </h1>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    {item.date}
                  </p>
                </div>
              </AnimatedZoom>
            </div>

            <AnimatedZoom delay={key * 0.5}>
              <div dangerouslySetInnerHTML={{ __html: item.text }} />
            </AnimatedZoom>
          </div>
        ))}
      </div>
    </section>
  );
}
