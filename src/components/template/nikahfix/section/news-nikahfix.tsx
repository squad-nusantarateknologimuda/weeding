// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Types
import { INikahfixSection2 } from "@/types/nikahfix.type";

// ** Import Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** Import Utils
import { splitParagraphs } from "@/lib/utils";

export default function NewsNikahfix({ data }: { data: INikahfixSection2 }) {
  return (
    <section
      className="px-6 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedZoom>
        <h1 className="font-nikahfix font-semibold text-[24px]">
          BREAKING NEWS
        </h1>
      </AnimatedZoom>

      <AnimatedZoom>
        <Image
          src={data.image}
          alt="breaking-news"
          width={300}
          height={300}
          className="w-full h-[280px] rounded-xl object-cover object-center brightness-85"
        />
      </AnimatedZoom>

      <div className="space-y-6 font-nikahfix text-[16px]">
        {splitParagraphs(data.text).map((paragraph, index) => (
          <AnimatedZoom type="zoomInUp" key={index} delay={0.2 * index}>
            <p dangerouslySetInnerHTML={{ __html: paragraph }} />
          </AnimatedZoom>
        ))}
      </div>
    </section>
  );
}
