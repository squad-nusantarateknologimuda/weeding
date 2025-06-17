// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Types
import { INikahfixSection4 } from "@/types/nikahfix.type";

// ** Import Animation
import FadeMotion from "@/components/animation/fade-motion";
import AnimatedMotion from "@/components/animation/animated-motion";

export default function DocumenterNikahfix({
  data,
  pengantin,
}: {
  data: INikahfixSection4;
  pengantin: string;
}) {
  return (
    <section
      className="px-6 pt-14  space-y-6 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="space-y-3">
        <FadeMotion duration={2}>
          <iframe
            width="100%"
            height="200"
            src={data.video}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full object-cover rounded-lg"
          ></iframe>
        </FadeMotion>

        <AnimatedMotion duration={2} direction="right">
          <div className="flex items-center gap-2">
            <Image
              src={`${BASE_URL_NIKAHFIX}/logo/nikahfix-single.svg`}
              alt="documenter"
              width={16}
              height={18}
            />
            <div
              className="text-[14px] font-nikahfix font-light"
              style={{ color: COLORS_NIKAHFIX.gray }}
            >
              DOCUMENTER
            </div>
          </div>
        </AnimatedMotion>

        <div>
          <AnimatedMotion duration={2} direction="right">
            <h1
              style={{ color: COLORS_NIKAHFIX.white }}
              className="text-[20px] font-nikahfix font-semibold"
            >
              {pengantin} : Menuju Hari Bahagia
            </h1>
          </AnimatedMotion>

          <AnimatedMotion duration={2} direction="right">
            <div className="space-y-4">
              <div className="flex gap-2 items-center">
                <p
                  className="text-[14px] font-nikahfix"
                  style={{ color: COLORS_NIKAHFIX.green }}
                >
                  100% Match
                </p>

                <div
                  style={{ backgroundColor: COLORS_NIKAHFIX.gray }}
                  className="px-2 rounded-[2px] text-[11px] font-nikahfix"
                >
                  SU
                </div>

                <p
                  className="text-[14px] font-nikahfix"
                  style={{ color: COLORS_NIKAHFIX.white }}
                >
                  {data.tanggal_simple}
                </p>
              </div>

              <div
                style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                className="text-[14px] font-nikahfix py-1 rounded-sm px-3 w-fit"
              >
                Coming soon on {data.tanggal_full}
              </div>
            </div>
          </AnimatedMotion>
        </div>
      </div>

      <AnimatedMotion duration={2}>
        <div
          dangerouslySetInnerHTML={{ __html: data.text }}
          className="space-y-6"
        />
      </AnimatedMotion>
    </section>
  );
}
