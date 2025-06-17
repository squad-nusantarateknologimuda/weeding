// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Types
import { INikahfixSection2 } from "@/types/nikahfix.type";

// ** Import Animation
import AnimatedMotion from "@/components/animation/animated-motion";
import FadeMotion from "@/components/animation/fade-motion";

export default function NewsNikahfix({ data }: { data: INikahfixSection2 }) {
  return (
    <section
      className=" pt-10 px-6 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedMotion duration={2} delay={1}>
        <h1 className="font-nikahfix font-semibold text-[24px]">
          BREAKING NEWS
        </h1>
      </AnimatedMotion>

      <FadeMotion duration={2} delay={1}>
        <Image
          src={data.image}
          alt="breaking-news"
          width={300}
          height={300}
          className="w-full  object-cover"
        />
      </FadeMotion>

      <AnimatedMotion duration={2}>
        <div
          dangerouslySetInnerHTML={{ __html: data.text }}
          className="space-y-6 font-nikahfix text-[16px]"
        />
      </AnimatedMotion>
    </section>
  );
}
