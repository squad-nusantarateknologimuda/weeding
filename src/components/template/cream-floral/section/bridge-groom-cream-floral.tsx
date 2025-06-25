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

export default function BridgeGroomCreamFloral() {
  return (
    <section className="relative bg-gradient-to-b from-[#FFF7EA] to-[#AF9E81]">
      <div className="py-10">
        <ImageBackgroundInner
          url="/assets/images/cream-floral/contents/bridge-bg.svg"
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
                  src={`${BASE_URL_CREAM_FLORAL}/contents/bridge.svg`}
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
                  Nindya Putri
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
                    Anak keempat dari <br /> Bapak Ahyat mullama <br /> & Ibu
                    Cici Shartani
                  </Text>
                </AnimatedZoom>

                <AnimatedZoom type="zoomIn">
                  <button
                    onClick={() =>
                      openLink("https://www.instagram.com/nindya_putri")
                    }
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
                    src={`${BASE_URL_CREAM_FLORAL}/contents/bridge.svg`}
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
                    Alvitto Gumay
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
                      Anak keempat dari <br /> Bapak Ahyat mullama <br /> & Ibu
                      Cici Shartani
                    </Text>
                  </AnimatedZoom>

                  <AnimatedZoom type="zoomIn">
                    <button
                      onClick={() =>
                        openLink("https://www.instagram.com/alvittoag")
                      }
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
