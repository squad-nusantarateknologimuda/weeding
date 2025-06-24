import Text from "@/components/ui/text";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function FooterCreamFloral() {
  return (
    <section className="py-16 px-10 text-center space-y-10">
      <div className="space-y-3">
        <Text font="newsreader" size={35} color={COLORS_CREAM_FLORAL.black}>
          Nindya & Alvitto
        </Text>

        <Text font="sfpro" size={15} color={COLORS_CREAM_FLORAL.black}>
          We would like to thank you for sharing in our wedding celebration. We
          are grateful for your presence, warm wishes, and your generous gift.
          We look forward to our future together and to making more memories
          with you.
        </Text>
      </div>

      <Text font="sfpro" size={15} color={COLORS_CREAM_FLORAL.black}>
        See You On Our Big Day
      </Text>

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
    </section>
  );
}
