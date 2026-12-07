import Image from "next/image";
import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { SundaMotifBorder } from "./ornaments-adat-sunda";

/**
 * Closing gratitude section displaying both couple portraits and Sundanese signature.
 */
export default function ClosingAdatSunda({
  brideImage,
  groomImage,
  pengantin,
}: {
  brideImage: string;
  groomImage: string;
  pengantin: string;
}) {
  return (
    <footer className="relative overflow-hidden bg-white px-6 pb-16 pt-14 text-center">
      <SundaMotifBorder position="top" />
      <SundaMotifBorder position="bottom" />

      <div className="relative z-[2]">
        <AnimatedZoom type="zoomIn">
          <div className="mb-7 flex justify-center gap-2">
            <Image
              src={brideImage}
              alt="Mempelai Wanita"
              width={200}
              height={220}
              className="h-[220px] w-[48%] rounded-md object-cover object-top"
            />
            <Image
              src={groomImage}
              alt="Mempelai Pria"
              width={200}
              height={220}
              className="h-[220px] w-[48%] rounded-md object-cover object-top"
            />
          </div>
        </AnimatedZoom>

        <AnimatedZoom delay={0.15} type="zoomInUp">
          <p className="mb-3 text-[13px] font-bold tracking-wider text-[#333333]">
            Terima Kasih
          </p>
          <p className="mb-2 text-[13px] leading-[1.8] text-[#666666]">
            Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan do&apos;a restu
            kepada kami.
          </p>
          <p className="mb-2 text-[13px] font-bold text-[#333333]">
            Wassalamu&apos;alaikum warahmatullahi wabarakatuh
          </p>
          <p className="text-[13px] text-[#666666]">Kami Yang Berbahagia</p>
          <p
            className="mt-5 font-britany text-[30px]"
            style={{ color: COLORS_ADAT_SUNDA.primary }}
          >
            {pengantin}
          </p>
        </AnimatedZoom>
      </div>
    </footer>
  );
}
