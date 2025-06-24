import ImageBackgroundInner from "@/components/ui/image-background-inner";
import Text from "@/components/ui/text";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import Image from "next/image";
import React from "react";

export default function AkadResepiCreamFloral() {
  return (
    <section className="relative  bg-gradient-to-b from-[#FFE6BB] to-[#FFDDAB]">
      <div className="py-10 space-y-10">
        <div className="relative">
          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/flower-right.svg`}
            alt="flower"
            width={190}
            height={369}
            className="absolute -right-10 -top-24  h-[369px] z-50"
          />

          <ImageBackgroundInner
            url="/assets/images/cream-floral/contents/akad-bg.svg"
            className="flex flex-col justify-center items-center h-full px-6 text-center space-y-9 text-white"
            height={756}
          >
            <div className="space-y-3">
              <Image
                src={`${BASE_URL_CREAM_FLORAL}/icon/cincin.svg`}
                alt="cincin"
                width={80}
                height={80}
                className={`mx-auto`}
              />

              <div className="space-y-1">
                <Text font="royalexquisite" size={30}>
                  Akad Nikah
                </Text>

                <Text font="minnion" size={15}>
                  InsyaAllah akan dilaksanakan
                </Text>
              </div>
            </div>

            <div className="space-y-2">
              <Text font="royalexquisite" size={20}>
                Sabtu
              </Text>

              <Text font="minnion" size={20} className="font-bold -mt-1">
                14 Juni 2025
              </Text>

              <Text font="minnion" size={15}>
                Pukul 09.00 WIB
              </Text>
            </div>

            <Image
              src="/assets/images/cream-floral/icon/mark.svg"
              alt="akad"
              width={24}
              height={24}
              className={`mx-auto`}
            />

            <div className="space-y-5">
              <div className="space-y-3">
                <Text font="minnion" size={15}>
                  {" "}
                  Bertempat di :
                </Text>

                <Text font="newsreader" size={15} className="px-8">
                  {" "}
                  Jl. Pemuda No.18, RT.8/RW.6, Rawamangun, Kec. Pulo Gadung,
                  Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13220
                </Text>
              </div>

              <button
                className="px-9 py-1  rounded-full text-[20px] mx-auto flex justify-center items-center font-royalexquisite bg-"
                style={{
                  backgroundColor: COLORS_CREAM_FLORAL.yellow,
                  color: COLORS_CREAM_FLORAL.white,
                }}
              >
                Open Maps
              </button>
            </div>
          </ImageBackgroundInner>

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/flower-left.svg`}
            alt="flower"
            width={190}
            height={369}
            className="absolute -left-10 -bottom-12  h-[369px] z-50"
          />
        </div>

        <div className="relative">
          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/flower-right.svg`}
            alt="flower"
            width={190}
            height={369}
            className="absolute -right-10 -top-24  h-[369px] z-50"
          />

          <ImageBackgroundInner
            url="/assets/images/cream-floral/contents/akad-bg.svg"
            className="flex flex-col justify-center items-center h-full px-6 text-center space-y-9 text-white"
            height={756}
          >
            <div className="space-y-3">
              <Image
                src={`${BASE_URL_CREAM_FLORAL}/icon/cincin.svg`}
                alt="cincin"
                width={80}
                height={80}
                className={`mx-auto`}
              />

              <div className="space-y-1">
                <Text font="royalexquisite" size={30}>
                  Akad Nikah
                </Text>

                <Text font="minnion" size={15}>
                  InsyaAllah akan dilaksanakan
                </Text>
              </div>
            </div>

            <div className="space-y-2">
              <Text font="royalexquisite" size={20}>
                Sabtu
              </Text>

              <Text font="minnion" size={20} className="font-bold -mt-1">
                14 Juni 2025
              </Text>

              <Text font="minnion" size={15}>
                Pukul 09.00 WIB
              </Text>
            </div>

            <Image
              src="/assets/images/cream-floral/icon/mark.svg"
              alt="akad"
              width={24}
              height={24}
              className={`mx-auto`}
            />

            <div className="space-y-5">
              <div className="space-y-3">
                <Text font="minnion" size={15}>
                  {" "}
                  Bertempat di :
                </Text>

                <Text font="newsreader" size={15} className="px-8">
                  {" "}
                  Jl. Pemuda No.18, RT.8/RW.6, Rawamangun, Kec. Pulo Gadung,
                  Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13220
                </Text>
              </div>

              <button
                className="px-9 py-1  rounded-full text-[20px] mx-auto flex justify-center items-center font-royalexquisite bg-"
                style={{
                  backgroundColor: COLORS_CREAM_FLORAL.yellow,
                  color: COLORS_CREAM_FLORAL.white,
                }}
              >
                Open Maps
              </button>
            </div>
          </ImageBackgroundInner>

          <Image
            src={`${BASE_URL_CREAM_FLORAL}/contents/flower-left.svg`}
            alt="flower"
            width={190}
            height={369}
            className="absolute -left-10 -bottom-20  h-[369px] z-50"
          />
        </div>
      </div>
    </section>
  );
}
