// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";
import { AdatJawaDressCodeType } from "@/types/adat-jawa.type";

// ** UI
import Image from "next/image";
import React from "react";

export default function DressCodeAdatJawa({
  data,
  hideHeader = false,
}: {
  data: AdatJawaDressCodeType;
  hideHeader?: boolean;
}) {
  return (
    <section className="relative py-5 px-5">
      <div className="space-y-6">
        {!hideHeader && (
          <div className="text-center">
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
                  Dress Code
                </Text>
              </AnimatedZoom>
            </div>
          </div>
        )}

        <div className="max-w-md mx-auto space-y-6">
          <AnimatedZoom type="zoomIn">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-gold/30">
              <Image
                src={data.image}
                alt="dress-code"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedZoom>

          <AnimatedZoom delay={0.3}>
            <div
              className="p-4 rounded-lg border-2"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.cream,
                borderColor: COLORS_ADAT_JAWA.gold,
              }}
            >
              <Text
                font="javanese"
                size={16}
                style={{ color: COLORS_ADAT_JAWA.black }}
                className="text-center"
              >
                {data.description}
              </Text>
            </div>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}

