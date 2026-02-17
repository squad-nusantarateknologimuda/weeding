"use client";

import React from "react";
import Image from "next/image";

// ** UI
import AnimatedZoom from "@/components/animation/animated-zoom";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";

// ** Utils
import { openLink } from "@/lib/utils";

// ** Import Types
import { AdatJawaBrideGroomType } from "@/types/adat-jawa.type";

export default function AboutUsAdatJawa({
  data,
  hideHeader = false,
}: {
  data: AdatJawaBrideGroomType;
  hideHeader?: boolean;
}) {
  return (
    <section className="relative py-5 px-5">
      <div className="text-center space-y-6">
        {!hideHeader && (
          <AnimatedZoom type="zoomIn">
            <div
              className="inline-block px-6 py-3 rounded-full border-2"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.cream,
                borderColor: COLORS_ADAT_JAWA.gold,
              }}
            >
              <Text
                font="javanese"
                style={{ color: COLORS_ADAT_JAWA.maroon }}
                size={28}
                className="font-bold"
              >
                About Us
              </Text>
            </div>
          </AnimatedZoom>
        )}

        <div className="mt-8 space-y-8">
          <div className="space-y-6">
            <AnimatedZoom type="zoomIn">
              <div className="relative w-32 h-32 mx-auto">
                <Image
                  src={data.wanita.image}
                  alt="Bride"
                  width={128}
                  height={128}
                  className="mx-auto rounded-full border-4 object-cover"
                  style={{ borderColor: COLORS_ADAT_JAWA.gold }}
                />
              </div>
            </AnimatedZoom>

            <AnimatedZoom type="zoomIn">
              <Text
                font="javanese"
                style={{ color: COLORS_ADAT_JAWA.gold }}
                size={28}
                className="font-bold"
              >
                {data.wanita.name}
              </Text>
            </AnimatedZoom>

            <div className="space-y-3">
              <AnimatedZoom type="zoomIn">
                <div
                  className="mx-auto max-w-xs px-6 py-4 rounded-lg"
                  style={{
                    backgroundColor: COLORS_ADAT_JAWA.cream,
                    borderColor: COLORS_ADAT_JAWA.gold,
                  }}
                >
                  <Text
                    font="javanese"
                    style={{ color: COLORS_ADAT_JAWA.black }}
                    size={16}
                  >
                    {data.wanita.desc.split("\n").map((text, index) => (
                      <React.Fragment key={index}>
                        {text}
                        {index !== data.wanita.desc.split("\n").length - 1 && (
                          <br />
                        )}
                      </React.Fragment>
                    ))}
                  </Text>
                </div>
              </AnimatedZoom>

              {data.wanita.instagram && (
                <AnimatedZoom type="zoomIn">
                  <button
                    onClick={() => openLink(data.wanita.instagram!)}
                    className="px-6 py-2 rounded-lg text-[16px] font-bold font-javanese transition-transform hover:scale-105 active:scale-95"
                    style={{
                      backgroundColor: COLORS_ADAT_JAWA.orange,
                      color: COLORS_ADAT_JAWA.white,
                    }}
                  >
                    Instagram
                  </button>
                </AnimatedZoom>
              )}
            </div>

            <AnimatedZoom type="zoomIn">
              <div className="flex items-center justify-center gap-2 my-4">
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: COLORS_ADAT_JAWA.gold }}
                ></div>
                <Text
                  font="javanese"
                  size={24}
                  style={{ color: COLORS_ADAT_JAWA.gold }}
                >
                  &
                </Text>
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: COLORS_ADAT_JAWA.gold }}
                ></div>
              </div>
            </AnimatedZoom>

            <div className="space-y-6">
              <AnimatedZoom type="zoomIn">
                <div className="relative w-32 h-32 mx-auto">
                  <Image
                    src={data.pria.image}
                    alt="Groom"
                    width={128}
                    height={128}
                    className="mx-auto rounded-full border-4 object-cover"
                    style={{ borderColor: COLORS_ADAT_JAWA.gold }}
                  />
                </div>
              </AnimatedZoom>

              <AnimatedZoom type="zoomIn">
                <Text
                  font="javanese"
                  style={{ color: COLORS_ADAT_JAWA.gold }}
                  size={28}
                  className="font-bold"
                >
                  {data.pria.name}
                </Text>
              </AnimatedZoom>

              <div className="space-y-3">
                <AnimatedZoom type="zoomIn">
                  <div
                    className="mx-auto max-w-xs px-6 py-4 rounded-lg"
                    style={{
                      backgroundColor: COLORS_ADAT_JAWA.cream,
                      borderColor: COLORS_ADAT_JAWA.gold,
                    }}
                  >
                    <Text
                      font="javanese"
                      style={{ color: COLORS_ADAT_JAWA.black }}
                      size={16}
                    >
                      {data.pria.desc.split("\n").map((text, index) => (
                        <React.Fragment key={index}>
                          {text}
                          {index !== data.pria.desc.split("\n").length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </Text>
                  </div>
                </AnimatedZoom>

                {data.pria.instagram && (
                  <AnimatedZoom type="zoomIn">
                    <button
                      onClick={() => openLink(data.pria.instagram!)}
                      className="px-6 py-2 rounded-lg text-[16px] font-bold font-javanese transition-transform hover:scale-105 active:scale-95"
                      style={{
                        backgroundColor: COLORS_ADAT_JAWA.orange,
                        color: COLORS_ADAT_JAWA.white,
                      }}
                    >
                      Instagram
                    </button>
                  </AnimatedZoom>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

