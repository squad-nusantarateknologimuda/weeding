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
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** Import Utils
import { splitParagraphs } from "@/lib/utils";
import YoutubeVideoPlayer from "@/components/ui/youtube-video-player";

export default function DocumenterNikahfix({
  data,
  pengantin,
  onVideoSoundChange,
}: {
  data: INikahfixSection4;
  pengantin: string;
  onVideoSoundChange?: (unmuted: boolean) => void;
}) {
  return (
    <section
      className="px-6 pt-14  space-y-6 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="space-y-3">
        <AnimatedZoom>
          <YoutubeVideoPlayer
            videoUrl={data.video}
            variant="nikahfix"
            height={200}
            showFrame={true}
            showControls={false}
            onVideoSoundChange={onVideoSoundChange}
          />
        </AnimatedZoom>

        <AnimatedZoom>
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
        </AnimatedZoom>

        <div>
          <AnimatedZoom>
            <h1
              style={{ color: COLORS_NIKAHFIX.white }}
              className="text-[20px] font-nikahfix font-semibold"
            >
              {pengantin} : Menuju Hari Bahagia
            </h1>
          </AnimatedZoom>

          <div className="space-y-4">
            <AnimatedZoom delay={0.6}>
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
            </AnimatedZoom>

            <AnimatedZoom delay={0.8}>
              <div
                style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                className="text-[14px] font-nikahfix py-1 rounded-sm px-3 w-fit"
              >
                Coming soon on {data.tanggal_full}
              </div>
            </AnimatedZoom>
          </div>
        </div>
      </div>

      {splitParagraphs(data.text).map((paragraph, index) => (
        <AnimatedZoom type="zoomInUp" key={index} delay={0.2 * index}>
          <p dangerouslySetInnerHTML={{ __html: paragraph }} />
        </AnimatedZoom>
      ))}
    </section>
  );
}
