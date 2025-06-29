// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { INikahfixSection5 } from "@/types/nikahfix.type";
// ** Import Icons
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";

// ** Import Animation
import FadeMotion from "@/components/animation/fade-motion";
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function BridgeNikahfix({ data }: { data: INikahfixSection5 }) {
  return (
    <>
      <section className="px-6 pt-14 space-y-6 font-nikahfix">
        <AnimatedZoom type="zoomInLeft">
          <h1
            className="font-nikahfix text-[24px] font-semibold"
            style={{ color: COLORS_NIKAHFIX.white }}
          >
            Bridge & Groom
          </h1>
        </AnimatedZoom>

        <div className="grid grid-cols-2 gap-4">
          {data.multi.map((item, key) => (
            <AnimatedZoom delay={key * 0.3} key={key}>
              <div
                key={key}
                className="space-y-4"
                style={{
                  color: COLORS_NIKAHFIX.white,
                }}
              >
                <Image
                  src={item.image}
                  alt="bridal"
                  width={153}
                  height={184}
                  className="rounded-lg h-[184px] object-cover object-center brightness-85"
                />

                <div className="space-y-2">
                  <FadeMotion enableBlur delay={key * 0.5}>
                    <h1 className="font-nikahfix text-[20px] font-semibold">
                      {item.name}
                    </h1>
                  </FadeMotion>

                  <div className="space-y-3">
                    <FadeMotion delay={key * 0.5}>
                      <div dangerouslySetInnerHTML={{ __html: item.text }} />
                    </FadeMotion>

                    <FadeMotion delay={key * 0.5}>
                      <Link
                        href={item.instagram}
                        target="_blank"
                        style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                        className="py-1 px-3 rounded-full flex items-center gap-2 w-fit"
                      >
                        <FaInstagram />

                        <p className="text-[14px]">Instagram</p>
                      </Link>
                    </FadeMotion>
                  </div>
                </div>
              </div>
            </AnimatedZoom>
          ))}
        </div>
      </section>

      <section className="px-6 pt-14">
        <AnimatedZoom>
          <Image
            src={data.single}
            alt="bacgkround"
            width={328}
            height={200}
            className="w-full h-[280px] rounded-xl object-cover object-center brightness-85"
          />
        </AnimatedZoom>
      </section>
    </>
  );
}
