import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import React from "react";

export default function CountdownCreamFloral() {
  return (
    <section className="relative h-[609px] flex flex-col   justify-end py-16 px-5">
      <ImageBackground
        isDark
        opacity={0.5}
        url={`${BASE_URL_CREAM_FLORAL}/contents/countdown-bg.svg`}
      />

      <div className="space-y-8">
        <Text
          font="royalexquisite"
          size={25}
          color={COLORS_CREAM_FLORAL.white}
          className="text-center"
        >
          The Days
        </Text>

        <div className="grid grid-cols-4 gap-3">
          <div className="text-center py-2 rounded-lg bg-gray-100/40">
            <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
              20
            </Text>

            <Text
              font="minnion"
              className="-mt-2"
              size={15}
              color={COLORS_CREAM_FLORAL.white}
            >
              Hari
            </Text>
          </div>

          <div className="text-center py-2 rounded-lg bg-gray-100/40">
            <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
              20
            </Text>

            <Text
              font="minnion"
              className="-mt-2"
              size={15}
              color={COLORS_CREAM_FLORAL.white}
            >
              Hari
            </Text>
          </div>

          <div className="text-center py-2 rounded-lg bg-gray-100/40">
            <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
              20
            </Text>

            <Text
              font="minnion"
              className="-mt-2"
              size={15}
              color={COLORS_CREAM_FLORAL.white}
            >
              Hari
            </Text>
          </div>

          <div className="text-center py-2 rounded-lg bg-gray-100/40">
            <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
              20
            </Text>

            <Text
              font="minnion"
              className="-mt-2"
              size={15}
              color={COLORS_CREAM_FLORAL.white}
            >
              Hari
            </Text>
          </div>
        </div>

        <button
          className="px-5 py-1  rounded-full text-[20px] mx-auto flex justify-center items-center font-royalexquisite bg-"
          style={{
            backgroundColor: COLORS_CREAM_FLORAL.yellow,
            color: COLORS_CREAM_FLORAL.white,
          }}
        >
          Save The Date
        </button>
      </div>
    </section>
  );
}
