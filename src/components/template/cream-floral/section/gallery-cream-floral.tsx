import Text from "@/components/ui/text";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import Image from "next/image";
import React from "react";

export default function GalleryCreamFloral() {
  return (
    <section className=" bg-gradient-to-t from-[#FFE6BB] to-[#FFDDAB]">
      <div className="py-5 px-5 space-y-8 pb-10">
        <div className="text-center ">
          <Text
            font="royalexquisite"
            size={30}
            color={COLORS_CREAM_FLORAL.black}
          >
            Our Galery
          </Text>

          <Text font="minnion" size={18} color={COLORS_CREAM_FLORAL.black}>
            InsyaAllah akan dilaksanakan
          </Text>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`}
            width={159}
            height={189}
            className="rounded-[20px] w-full"
            alt="galery"
          />
        </div>
      </div>
    </section>
  );
}
