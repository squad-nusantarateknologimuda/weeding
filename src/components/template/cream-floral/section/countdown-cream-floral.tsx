"use client";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";

// ** Constants
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";

// ** Hooks
import { useCountdown } from "@/hooks/use-countdown";

// ** Utils
import { addToGoogleCalendar } from "@/lib/utils";
import { CreamFloralAkadResepsiType } from "@/types/cream-floral.type";

import React from "react";

export default function CountdownCreamFloral({
  tanggal,
  akad_resepsi,
  pengantin,
}: {
  tanggal: string;
  akad_resepsi: CreamFloralAkadResepsiType;
  pengantin: string;
}) {
  const { days, hours, minutes, seconds } = useCountdown(tanggal);

  const formatTanggal = (tanggal: string) => {
    const date = new Date(tanggal);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formatWaktu = (waktu: string) => {
    const date = new Date(waktu);
    const hour = date.getHours().toString().padStart(2, "0");
    const minute = date.getMinutes().toString().padStart(2, "0");
    return `${hour}:${minute}`;
  };

  return (
    <section className="relative h-[609px] flex flex-col   justify-end py-16 px-5">
      <ImageBackground
        isDark
        opacity={0.5}
        url={`${BASE_URL_CREAM_FLORAL}/contents/countdown-bg.svg`}
      />

      <div className="space-y-8">
        <AnimatedZoom type="zoomInUp">
          <Text
            font="royalexquisite"
            size={25}
            color={COLORS_CREAM_FLORAL.white}
            className="text-center"
          >
            The Days
          </Text>
        </AnimatedZoom>

        <div className="grid grid-cols-4 gap-3">
          <AnimatedZoom>
            <div className="text-center py-2 rounded-lg bg-gray-100/40">
              <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
                {days}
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
          </AnimatedZoom>

          <AnimatedZoom delay={0.6}>
            <div className="text-center py-2 rounded-lg bg-gray-100/40">
              <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
                {hours}
              </Text>

              <Text
                font="minnion"
                className="-mt-2"
                size={15}
                color={COLORS_CREAM_FLORAL.white}
              >
                Jam
              </Text>
            </div>
          </AnimatedZoom>

          <AnimatedZoom delay={0.7}>
            <div className="text-center py-2 rounded-lg bg-gray-100/40">
              <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
                {minutes}
              </Text>

              <Text
                font="minnion"
                className="-mt-2"
                size={15}
                color={COLORS_CREAM_FLORAL.white}
              >
                Menit
              </Text>
            </div>
          </AnimatedZoom>

          <AnimatedZoom delay={0.8}>
            <div className="text-center py-2 rounded-lg bg-gray-100/40">
              <Text font="minnion" size={30} color={COLORS_CREAM_FLORAL.white}>
                {seconds}
              </Text>

              <Text
                font="minnion"
                className="-mt-2"
                size={15}
                color={COLORS_CREAM_FLORAL.white}
              >
                Detik
              </Text>
            </div>
          </AnimatedZoom>
        </div>

        <AnimatedZoom>
          <button
            onClick={() =>
              addToGoogleCalendar(
                akad_resepsi.resepsi.tanggal,
                pengantin,
                {
                  tanggal: formatTanggal(akad_resepsi.akad.tanggal),
                  waktu: formatWaktu(akad_resepsi.akad.tanggal),
                  lokasi: akad_resepsi.akad.lokasi,
                },
                {
                  tanggal: formatTanggal(akad_resepsi.resepsi.tanggal),
                  waktu: formatWaktu(akad_resepsi.resepsi.tanggal),
                  lokasi: akad_resepsi.resepsi.lokasi,
                }
              )
            }
            className="px-5 py-1  rounded-full text-[20px] mx-auto flex justify-center items-center font-royalexquisite bg-"
            style={{
              backgroundColor: COLORS_CREAM_FLORAL.yellow,
              color: COLORS_CREAM_FLORAL.white,
            }}
          >
            Save The Date
          </button>
        </AnimatedZoom>
      </div>
    </section>
  );
}
