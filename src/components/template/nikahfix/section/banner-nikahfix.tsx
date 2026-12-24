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
import AnimatedZoom from "@/components/animation/animated-zoom";
import FadeMotion from "@/components/animation/fade-motion";

export default function BannerNikahfix({
  data,
  pengantin,
}: {
  data: INikahfixSection1;
  pengantin: string;
}) {
  const bannerImage = data?.image || "/assets/images/cindra/contents/hero.png";

  return (
    <section
      id="invitation"
      className="h-screen relative flex flex-col justify-center px-6 pt-[70%] gap-4 font-nikahfix"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={bannerImage}
          alt="banner background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
      </div>

      <div className="relative z-10">
        <FadeMotion enableBlur duration={2}>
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
        <AnimatedZoom delay={0.7}>
          <h1>{pengantin}: </h1>
          <h1>Sebelum Hari Pernikahan</h1>
        </AnimatedZoom>
      </div>

      <div className="relative z-10 space-y-6">
        <div
          className="flex items-center gap-2"
          style={{ color: COLORS_NIKAHFIX.white }}
        >
          <AnimatedZoom delay={0.9}>
            <div
              style={{
                backgroundColor: COLORS_NIKAHFIX.red,
              }}
              className="py-2 px-4 font-medium rounded-3xl text-[14px] font-nikahfix"
            >
              Coming Soon
            </div>
          </AnimatedZoom>

          <AnimatedZoom delay={1}>
            <h1 className="font-semibold text-[15px] font-nikahfix">
              {data.tanggal}
            </h1>
          </AnimatedZoom>
        </div>

        <div className="flex flex-wrap gap-2">
          {["#getmarried", "#nikahfix", "#wedding", "#romantic"].map(
            (tag, index) => (
              <AnimatedZoom key={tag} delay={1 + index * 0.2}>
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
              </AnimatedZoom>
            )
          )}
        </div>
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent to-black/100
      "
      />
    </section>
  );
}
