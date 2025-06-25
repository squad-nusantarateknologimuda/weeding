// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import ImageBackgroundInner from "@/components/ui/image-background-inner";
import Text from "@/components/ui/text";

// ** Constants
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** Utils
import { openGoogleMaps } from "@/lib/utils";
import { CreamFloralAkadResepsiType } from "@/types/cream-floral.type";

import Image from "next/image";
import React from "react";

export default function AkadResepiCreamFloral({
  data,
}: {
  data: CreamFloralAkadResepsiType;
}) {
  const formatTanggal = (date: Date) => {
    const hari = date.toLocaleDateString("id-ID", { weekday: "long" });
    const tanggal = date.getDate();
    const bulan = date.toLocaleDateString("id-ID", { month: "long" });
    const tahun = date.getFullYear();
    const jam = date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return {
      hari,
      tanggal: `${tanggal} ${bulan} ${tahun}`,
      jam,
    };
  };

  return (
    <section className="relative  bg-gradient-to-b from-[#FFE6BB] to-[#FFDDAB]">
      <div className="py-10 space-y-10">
        <div className="relative">
          <AnimatedZoom type="zoomInRight" className="relative z-[999]">
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/flower-right.svg`}
              alt="flower"
              width={190}
              height={369}
              className="absolute -right-10 -top-24 h-[369px]"
            />
          </AnimatedZoom>

          <ImageBackgroundInner
            url={data.akad.image}
            className="flex flex-col justify-center items-center h-full px-6 text-center space-y-9 text-white relative z-[1]"
            height={756}
          >
            <div className="space-y-3">
              <AnimatedZoom>
                <Image
                  src={`${BASE_URL_CREAM_FLORAL}/icon/cincin.svg`}
                  alt="cincin"
                  width={80}
                  height={80}
                  className={`mx-auto`}
                />
              </AnimatedZoom>

              <div className="space-y-1">
                <AnimatedZoom>
                  <Text font="royalexquisite" size={30}>
                    Akad Nikah
                  </Text>
                </AnimatedZoom>

                <AnimatedZoom>
                  <Text font="minnion" size={15}>
                    InsyaAllah akan dilaksanakan
                  </Text>
                </AnimatedZoom>
              </div>
            </div>

            <div className="space-y-2">
              <AnimatedZoom>
                <Text font="royalexquisite" size={20}>
                  {formatTanggal(new Date(data.akad.tanggal)).hari}
                </Text>
              </AnimatedZoom>

              <AnimatedZoom>
                <Text font="minnion" size={20} className="font-bold -mt-1">
                  {formatTanggal(new Date(data.akad.tanggal)).tanggal}
                </Text>
              </AnimatedZoom>

              <AnimatedZoom>
                <Text font="minnion" size={15}>
                  Pukul {formatTanggal(new Date(data.akad.tanggal)).jam} WIB
                </Text>
              </AnimatedZoom>
            </div>

            <AnimatedZoom>
              <Image
                src="/assets/images/cream-floral/icon/mark.svg"
                alt="akad"
                width={24}
                height={24}
                className={`mx-auto`}
              />
            </AnimatedZoom>

            <div className="space-y-5">
              <div className="space-y-3">
                <AnimatedZoom>
                  <Text font="minnion" size={15}>
                    Bertempat di :
                  </Text>
                </AnimatedZoom>

                <AnimatedZoom>
                  <Text font="newsreader" size={15} className="px-8">
                    {data.akad.lokasi}
                  </Text>
                </AnimatedZoom>
              </div>

              <AnimatedZoom>
                <button
                  onClick={() => openGoogleMaps(data.akad.map)}
                  className="px-9 py-1  rounded-full text-[20px] mx-auto flex justify-center items-center font-royalexquisite bg-"
                  style={{
                    backgroundColor: COLORS_CREAM_FLORAL.yellow,
                    color: COLORS_CREAM_FLORAL.white,
                  }}
                >
                  Open Maps
                </button>
              </AnimatedZoom>
            </div>
          </ImageBackgroundInner>

          <AnimatedZoom type="zoomInLeft" className="relative z-[999]">
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/flower-left.svg`}
              alt="flower"
              width={190}
              height={369}
              className="absolute -left-10 -bottom-12 h-[369px]"
            />
          </AnimatedZoom>
        </div>

        <div className="relative">
          <AnimatedZoom
            delay={1.5}
            type="zoomInRight"
            className="relative z-[999]"
          >
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/flower-right.svg`}
              alt="flower"
              width={190}
              height={369}
              className="absolute -right-10 -top-24  h-[369px]"
            />
          </AnimatedZoom>

          <ImageBackgroundInner
            url={data.resepsi.image}
            className="flex flex-col justify-center items-center h-full px-6 text-center space-y-9 text-white relative z-[1]"
            height={756}
          >
            <div className="space-y-3">
              <AnimatedZoom>
                <Image
                  src={`${BASE_URL_CREAM_FLORAL}/icon/glass.svg`}
                  alt="glass"
                  width={80}
                  height={80}
                  className={`mx-auto`}
                />
              </AnimatedZoom>

              <div className="space-y-1">
                <AnimatedZoom>
                  <Text font="royalexquisite" size={30}>
                    Resepsi
                  </Text>
                </AnimatedZoom>

                <AnimatedZoom>
                  <Text font="minnion" size={15}>
                    InsyaAllah akan dilaksanakan
                  </Text>
                </AnimatedZoom>
              </div>
            </div>

            <div className="space-y-2">
              <AnimatedZoom>
                <Text font="royalexquisite" size={20}>
                  {formatTanggal(new Date(data.resepsi.tanggal)).hari}
                </Text>
              </AnimatedZoom>

              <AnimatedZoom>
                <Text font="minnion" size={20} className="font-bold -mt-1">
                  {formatTanggal(new Date(data.resepsi.tanggal)).tanggal}
                </Text>
              </AnimatedZoom>

              <AnimatedZoom>
                <Text font="minnion" size={15}>
                  Pukul {formatTanggal(new Date(data.resepsi.tanggal)).jam} WIB
                </Text>
              </AnimatedZoom>
            </div>

            <AnimatedZoom>
              <Image
                src="/assets/images/cream-floral/icon/mark.svg"
                alt="akad"
                width={24}
                height={24}
                className={`mx-auto`}
              />
            </AnimatedZoom>

            <div className="space-y-5">
              <div className="space-y-3">
                <AnimatedZoom>
                  <Text font="minnion" size={15}>
                    {" "}
                    Bertempat di :
                  </Text>
                </AnimatedZoom>

                <AnimatedZoom>
                  <Text font="newsreader" size={15} className="px-8">
                    {data.resepsi.lokasi}
                  </Text>
                </AnimatedZoom>
              </div>

              <AnimatedZoom>
                <button
                  onClick={() => openGoogleMaps(data.resepsi.map)}
                  className="px-9 py-1  rounded-full text-[20px] mx-auto flex justify-center items-center font-royalexquisite bg-"
                  style={{
                    backgroundColor: COLORS_CREAM_FLORAL.yellow,
                    color: COLORS_CREAM_FLORAL.white,
                  }}
                >
                  Open Maps
                </button>
              </AnimatedZoom>
            </div>
          </ImageBackgroundInner>

          <AnimatedZoom type="zoomInLeft" className="relative z-[999]">
            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/flower-left.svg`}
              alt="flower"
              width={190}
              height={369}
              className="absolute -left-10 -bottom-20  h-[369px]"
            />
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}
