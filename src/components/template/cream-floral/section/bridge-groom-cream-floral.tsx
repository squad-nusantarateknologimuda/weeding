"use client";

import React from "react";
import Image from "next/image";

// ** UI

import ImageBackgroundInner from "@/components/ui/image-background-inner";
import AnimatedZoom from "@/components/animation/animated-zoom";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";

// ** Utils
import { openLink } from "@/lib/utils";

// ** Import Types
import { CreamFloralBrideGroomType } from "@/types/cream-floral.type";

export default function BridgeGroomCreamFloral({
  data,
}: {
  data: CreamFloralBrideGroomType;
}) {
  return (
    <section className="relative bg-gradient-to-b from-[#FFF7EA] to-[#AF9E81]">
      <div className="py-10">
        <ImageBackgroundInner
          url={data.background}
          className="text-center py-10"
        >
          <AnimatedZoom type="zoomIn">
            <Text
              font="royalexquisite"
              color={COLORS_CREAM_FLORAL.white}
              size={30}
            >
              Bridge & Groom
            </Text>
          </AnimatedZoom>

          <div className="mt-8 space-y-6">
            <div className="space-y-4">
              <AnimatedZoom type="zoomIn">
                <Image
                  src={data.wanita.image}
                  alt="Bridge & Groom"
                  width={150}
                  height={150}
                  className="mx-auto rounded-full"
                />
              </AnimatedZoom>

              <AnimatedZoom type="zoomIn">
                <Text
                  font="royalexquisite"
                  color={COLORS_CREAM_FLORAL.yellow}
                  size={25}
                >
                  {data.wanita.name}
                </Text>
              </AnimatedZoom>

              <div className="space-y-2">
                <AnimatedZoom type="zoomIn">
                  <Text
                    font="minnion"
                    color={COLORS_CREAM_FLORAL.white}
                    size={15}
                    className="px-20"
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
                </AnimatedZoom>

                <AnimatedZoom type="zoomIn">
                  <button
                    onClick={() => openLink(data.wanita.instagram)}
                    className="px-2  rounded-full text-[15px] font-newsreader "
                    style={{
                      backgroundColor: COLORS_CREAM_FLORAL.yellow,
                      color: COLORS_CREAM_FLORAL.white,
                    }}
                  >
                    Instagram
                  </button>
                </AnimatedZoom>
              </div>

              <AnimatedZoom type="zoomIn">
                <Image
                  src={`${BASE_URL_CREAM_FLORAL}/contents/and_bridge.svg`}
                  alt="Bridge & Groom"
                  width={53}
                  height={53}
                  className="mx-auto"
                />
              </AnimatedZoom>

              <div className="space-y-4">
                <AnimatedZoom type="zoomIn">
                  <Image
                    src={data.pria.image}
                    alt="Bridge & Groom"
                    width={150}
                    height={150}
                    className="mx-auto rounded-full"
                  />
                </AnimatedZoom>

                <AnimatedZoom type="zoomIn">
                  <Text
                    font="royalexquisite"
                    color={COLORS_CREAM_FLORAL.yellow}
                    size={25}
                  >
                    {data.pria.name}
                  </Text>
                </AnimatedZoom>

                <div className="space-y-2">
                  <AnimatedZoom type="zoomIn">
                    <Text
                      font="minnion"
                      color={COLORS_CREAM_FLORAL.white}
                      size={15}
                      className="px-20"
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
                  </AnimatedZoom>

                  <AnimatedZoom type="zoomIn">
                    <button
                      onClick={() => openLink(data.pria.instagram)}
                      className="px-2  rounded-full text-[15px] font-newsreader "
                      style={{
                        backgroundColor: COLORS_CREAM_FLORAL.yellow,
                        color: COLORS_CREAM_FLORAL.white,
                      }}
                    >
                      Instagram
                    </button>
                  </AnimatedZoom>
                </div>
              </div>
            </div>
          </div>
        </ImageBackgroundInner>
      </div>
    </section>
  );
}
