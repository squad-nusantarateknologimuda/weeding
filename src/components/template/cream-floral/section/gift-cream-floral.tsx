"use client";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import Text from "@/components/ui/text";

// ** Constants
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** UI
import Image from "next/image";
import React from "react";

export default function GiftCreamFloral() {
  return (
    <section className="bg-gradient-to-b  from-[#FFF7EA] to-[#AF9E81]">
      <div className="pt-8 pb-16 px-14 space-y-10">
        <div className="space-y-1">
          <AnimatedZoom>
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/icon/gift.svg`}
              alt="gift"
              width={72}
              height={85}
              className="mx-auto"
            />
          </AnimatedZoom>

          <div className="text-center space-y-2">
            <AnimatedZoom>
              <Text
                size={30}
                font="royalexquisite"
                color={COLORS_CREAM_FLORAL.yellow}
              >
                Weeding Gift
              </Text>
            </AnimatedZoom>

            <AnimatedZoom type="zoomInUp">
              <Text size={15} font="nikahfix" color={COLORS_CREAM_FLORAL.black}>
                Terima kasih telah menambah semangat kegembiraan pernikahan kami
                dengan kehadiran dan hadiah indah Anda.
              </Text>
            </AnimatedZoom>
          </div>
        </div>

        <div className="space-y-8">
          <AnimatedZoom type="zoomInUp">
            <div className="max-w-[310px] h-[190px] mx-auto py-5 px-6 flex flex-col justify-between rounded-[30px] bg-gradient-to-tr from-gray-600 to-[#E6CD9F] shadow-inner text-slate-100 ">
              <h1 className="text-[18px] font-bold font-nikahfix text-gray-200">
                Bank Mandiri
              </h1>

              <div className="space-y-1">
                <h1 className="font-mono font-bold tracking-wider text-[19px] text-white">
                  123456789
                </h1>

                <button className="bg-white/20 backdrop-blur-sm text-white font-semibold text-[12px] py-1.5 px-4 shadow-lg rounded-full hover:bg-white/30 transition-colors">
                  Salin Rekening
                </button>
              </div>

              <div className="flex justify-between items-end font-medium">
                <h1 className="text-[14px]  tracking-wide text-gray-200">
                  an Alvitto
                </h1>

                <p className="text-[12px] font-mono text-gray-100">20/06</p>
              </div>
            </div>
          </AnimatedZoom>

          <AnimatedZoom type="zoomInUp" delay={0.8}>
            <div className="max-w-[310px] h-[190px] mx-auto py-5 px-6 flex flex-col justify-between rounded-[30px] bg-gradient-to-tr from-gray-600 to-[#E6CD9F]  shadow-inner text-slate-100 ">
              <h1 className="text-[18px] font-bold font-nikahfix text-gray-200">
                Bank Mandiri
              </h1>

              <div className="space-y-1">
                <h1 className="font-mono font-bold tracking-wider text-[19px] text-white">
                  123456789
                </h1>

                <button className="bg-white/20 backdrop-blur-sm text-white font-semibold text-[12px] py-1.5 px-4 shadow-lg rounded-full hover:bg-white/30 transition-colors">
                  Salin Rekening
                </button>
              </div>

              <div className="flex justify-between items-end font-medium">
                <h1 className="text-[14px]  tracking-wide text-gray-200">
                  an Alvitto
                </h1>

                <p className="text-[12px] font-mono text-gray-100">20/06</p>
              </div>
            </div>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}
