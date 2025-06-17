// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Types
import { INikahfixSection1 } from "@/types/nikahfix.type";

// ** Import Animation
import FadeMotion from "@/components/animation/fade-motion";
import AnimatedMotion from "@/components/animation/animated-motion";

export default function BannerNikahfix({
  data,
  pengantin,
}: {
  data: INikahfixSection1;
  pengantin: string;
}) {
  return (
    <AnimatedMotion duration={2}>
      <section
        id="invitation"
        className="h-[550px] relative flex flex-col justify-end px-6 py-7 gap-4 font-nikahfix"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={data.image}
            alt="banner background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70" />
        </div>

        <div className="relative z-10">
          <FadeMotion duration={2} delay={1}>
            <Image
              src={`${BASE_URL_NIKAHFIX}/logo/nikahfix.svg`}
              alt="logo"
              width={190}
              height={90}
            />
          </FadeMotion>
        </div>

        <div
          className="relative z-10 font-semibold text-[28px] font-nikahfix"
          style={{ color: COLORS_NIKAHFIX.white }}
        >
          <FadeMotion duration={2} delay={1}>
            <h1>{pengantin}: </h1>
            <h1>Sebelum Hari Pernikahan</h1>
          </FadeMotion>
        </div>

        <div className="relative z-10 space-y-3">
          <div
            className="flex items-center gap-2"
            style={{ color: COLORS_NIKAHFIX.white }}
          >
            <AnimatedMotion direction="right" duration={2} delay={1}>
              <div
                style={{
                  backgroundColor: COLORS_NIKAHFIX.red,
                }}
                className="py-2 px-4 font-medium rounded-3xl text-[14px] font-nikahfix"
              >
                Coming Soon
              </div>
            </AnimatedMotion>

            <AnimatedMotion direction="right" duration={2} delay={1}>
              <h1 className="font-semibold text-[15px] font-nikahfix">
                {data.tanggal}
              </h1>
            </AnimatedMotion>
          </div>

          <div className="flex flex-wrap gap-2">
            {["#getmarried", "#nikahfix", "#wedding", "#romantic"].map(
              (tag, index) => (
                <FadeMotion key={tag} duration={2} delay={1 + index * 0.2}>
                  <div
                    key={tag}
                    className="py-1 px-2 font-medium rounded-3xl text-[12px] font-nikahfix"
                    style={{
                      backgroundColor: COLORS_NIKAHFIX.gray,
                      color: COLORS_NIKAHFIX.white,
                    }}
                  >
                    {tag}
                  </div>
                </FadeMotion>
              )
            )}
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
      </section>
    </AnimatedMotion>
  );
}
