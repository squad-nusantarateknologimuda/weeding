// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";
import { AdatJawaLoveStoryType } from "@/types/adat-jawa.type";

// ** UI
import Image from "next/image";
import React from "react";

export default function LoveStoryAdatJawa({
  data,
  hideHeader = false,
}: {
  data: AdatJawaLoveStoryType;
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
                  Love Story
                </Text>
              </AnimatedZoom>
            </div>
          </div>
        )}

        <div className="space-y-6 max-w-md mx-auto">
          {data.image && (
            <AnimatedZoom type="zoomIn">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 mb-6">
                <Image
                  src={data.image}
                  alt="Love Story"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedZoom>
          )}

          <div className="space-y-4 text-justify">
            {data.cerita.map((item, index) => (
              <AnimatedZoom key={index} delay={index * 0.2} type="zoomInUp">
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
                  >
                    {item}
                  </Text>
                </div>
              </AnimatedZoom>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

