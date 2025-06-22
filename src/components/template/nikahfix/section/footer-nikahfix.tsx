// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Animation
import AnimatedMotion from "@/components/animation/animated-motion";
import FadeMotion from "@/components/animation/fade-motion";
import Link from "next/link";

export default function FooterNikahfix({ name }: { name: string }) {
  return (
    <section
      className="px-6 pt-28 pb-10 flex flex-col justify-between gap-10 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <FadeMotion duration={2}>
        <Image
          src={`${BASE_URL_NIKAHFIX}/logo/nikahfix.svg`}
          alt="nikahfix"
          width={182}
          height={50}
          className="mx-auto"
        />
      </FadeMotion>

      <AnimatedMotion duration={2}>
        <p className="text-[14px] text-center">
          We would like to thank you for sharing in our wedding celebration. We
          are grateful for your presence, warm wishes, and your generous gift.
          We look forward to our future together and to making more memories
          with you.
        </p>
      </AnimatedMotion>

      <div className="space-y-1  text-center">
        <AnimatedMotion duration={2}>
          <p className="text-[14px]">See You On Our Big Day</p>
        </AnimatedMotion>

        <AnimatedMotion duration={2}>
          <h1 className="text-[24px] font-nikahfix font-semibold text-center">
            {name}
          </h1>
        </AnimatedMotion>
      </div>

      <AnimatedMotion duration={2}>
        <Link href="https://wedesignku.com" target="_blank">
          <Image
            src={`/assets/images/logo/wedesign.png`}
            alt="wedisignku"
            width={100}
            height={100}
            className="mx-auto"
            priority
          />
        </Link>
      </AnimatedMotion>
    </section>
  );
}
