// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

export default function FooterNikahfix() {
  return (
    <section
      className="px-6 pt-7 pb-10 flex flex-col justify-between gap-10 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <Image
        src={`${BASE_URL_NIKAHFIX}/logo/nikahfix.svg`}
        alt="nikahfix"
        width={182}
        height={50}
        className="mx-auto"
      />

      <p className="text-[14px] text-center">
        We would like to thank you for sharing in our wedding celebration. We
        are grateful for your presence, warm wishes, and your generous gift. We
        look forward to our future together and to making more memories with
        you.
      </p>

      <div className="space-y-1  text-center">
        <p className="text-[14px]">See You On Our Big Day</p>
        <h1 className="text-[24px] font-nikahfix font-semibold text-center">
          RISKA & OBBY
        </h1>
      </div>

      <p className="text-[16px] font-medium font-nikahfix text-center">
        Exclusive Design by WeDesign.com
      </p>
    </section>
  );
}
