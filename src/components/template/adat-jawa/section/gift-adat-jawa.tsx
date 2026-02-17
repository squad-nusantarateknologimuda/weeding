"use client";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";
import { useCopy } from "@/hooks/use-copy";
import { AdatJawaGiftType } from "@/types/adat-jawa.type";

// ** UI
import React from "react";

export default function GiftAdatJawa({
  data,
  hideHeader = false,
}: {
  data: AdatJawaGiftType[];
  hideHeader?: boolean;
}) {
  const { copied, copiedIndex, handleCopy } = useCopy();
  return (
    <section className="relative py-5 px-5">
      <div className="space-y-6">
        {!hideHeader && (
          <div className="text-center space-y-2">
            <div
              className="inline-block px-6 py-3 rounded-full border-2"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.cream,
                borderColor: COLORS_ADAT_JAWA.gold,
              }}
            >
              <AnimatedZoom>
                <Text
                  size={32}
                  font="javanese"
                  style={{ color: COLORS_ADAT_JAWA.maroon }}
                  className="font-bold"
                >
                  Wedding Gift
                </Text>
              </AnimatedZoom>
            </div>

            <AnimatedZoom type="zoomInUp">
              <Text
                size={15}
                font="javanese"
                style={{ color: COLORS_ADAT_JAWA.black }}
              >
                Terima kasih telah menambah semangat kegembiraan pernikahan kami
                dengan kehadiran dan hadiah indah Anda.
              </Text>
            </AnimatedZoom>
          </div>
        )}

        <div className="space-y-6">
          {data.map((item, index) => (
            <AnimatedZoom key={index} delay={index * 0.2} type="zoomInUp">
              <div
                className="max-w-sm mx-auto py-6 px-6 flex flex-col justify-between rounded-lg border-2 shadow-lg"
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.cream,
                  borderColor: COLORS_ADAT_JAWA.gold,
                }}
              >
                <h1
                  className="text-[20px] font-bold font-javanese mb-4"
                  style={{ color: COLORS_ADAT_JAWA.maroon }}
                >
                  Bank {item.bank}
                </h1>

                <div className="space-y-2 mb-4">
                  <h1
                    className="font-mono font-bold tracking-wider text-[22px]"
                    style={{ color: COLORS_ADAT_JAWA.black }}
                  >
                    {item.rekening}
                  </h1>

                  <button
                    onClick={() => handleCopy(item.rekening, index)}
                    className="w-full py-2 px-4 rounded-lg text-[14px] font-bold font-javanese transition-transform hover:scale-105 active:scale-95"
                    style={{
                      backgroundColor: COLORS_ADAT_JAWA.orange,
                      color: COLORS_ADAT_JAWA.white,
                    }}
                  >
                    {copied && copiedIndex === index
                      ? "Tersalin!"
                      : "Salin Rekening"}
                  </button>
                </div>

                <div className="flex justify-between items-end">
                  <h1
                    className="text-[16px] font-javanese"
                    style={{ color: COLORS_ADAT_JAWA.black }}
                  >
                    a.n {item.an}
                  </h1>
                </div>
              </div>
            </AnimatedZoom>
          ))}
        </div>
      </div>
    </section>
  );
}

