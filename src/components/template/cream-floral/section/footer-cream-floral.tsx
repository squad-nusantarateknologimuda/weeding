// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** UI
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function FooterCreamFloral({
  pengantin,
}: {
  pengantin: string;
}) {
  return (
    <section className="py-14 px-10 text-center space-y-8">
      <div className="space-y-3">
        <AnimatedZoom>
          <Text font="newsreader" size={35} color={COLORS_CREAM_FLORAL.black}>
            {pengantin}
          </Text>
        </AnimatedZoom>

        <AnimatedZoom type="zoomInUp">
          <Text font="sfpro" size={15} color={COLORS_CREAM_FLORAL.black}>
            We would like to thank you for sharing in our wedding celebration.
            We are grateful for your presence, warm wishes, and your generous
            gift. We look forward to our future together and to making more
            memories with you.
          </Text>
        </AnimatedZoom>
      </div>

      <AnimatedZoom>
        <Text font="sfpro" size={15} color={COLORS_CREAM_FLORAL.black}>
          See You On Our Big Day
        </Text>
      </AnimatedZoom>

      <AnimatedZoom type="zoomInUp">
        <Link href="https://wedesignku.com" target="_blank">
          <Image
            src={`/assets/images/logo/wedesign.png`}
            alt="wedisignku"
            width={100}
            height={100}
            className="mx-auto"
          />
        </Link>
      </AnimatedZoom>
    </section>
  );
}
