import Image from "next/image";
import React from "react";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import ImageBackgroundInner from "@/components/ui/image-background-inner";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";

// ** Utils
import { openGoogleMaps, parseDetailDate } from "@/lib/utils";

// ** Import Types
import { AdatJawaDateVenueType } from "@/types/adat-jawa.type";

export default function DateVenueAdatJawa({
  data,
  hideHeader = false,
}: {
  data: AdatJawaDateVenueType;
  hideHeader?: boolean;
}) {
  const {
    day: dayAkad,
    date: dateAkad,
    monthName: monthAkad,
    year: yearAkad,
    time: timeAkad,
  } = parseDetailDate(data.akad.tanggal);

  const {
    day: dayResepsi,
    date: dateResepsi,
    monthName: monthResepsi,
    year: yearResepsi,
    time: timeResepsi,
  } = parseDetailDate(data.resepsi.tanggal);

  return (
    <section className="relative py-5 px-5 space-y-6">
      {!hideHeader && (
        <div className="text-center">
          <div
            className="inline-block px-6 py-3 rounded-full border-2"
            style={{
              backgroundColor: COLORS_ADAT_JAWA.cream,
              borderColor: COLORS_ADAT_JAWA.gold,
            }}
          >
            <AnimatedZoom>
              <Text
                font="javanese"
                size={32}
                style={{ color: COLORS_ADAT_JAWA.maroon }}
                className="font-bold"
              >
                Date & Venue
              </Text>
            </AnimatedZoom>
          </div>
        </div>
      )}

      {/* * Akad Section */}
      <div className="relative">
        <ImageBackgroundInner
          url={data.akad.image}
          className="flex flex-col justify-center items-center h-full px-6 text-center space-y-6 text-white relative z-[1] rounded-lg overflow-hidden"
          height={500}
        >
          <div className="space-y-3">
            <AnimatedZoom>
              <Text font="javanese" size={28} className="font-bold">
                Akad Nikah
              </Text>
            </AnimatedZoom>
          </div>

          <div className="space-y-2">
            <AnimatedZoom>
              <Text font="javanese" size={18}>
                {dayAkad}
              </Text>
            </AnimatedZoom>

            <AnimatedZoom>
              <Text font="javanese" size={22} className="font-bold">
                {dateAkad} {monthAkad} {yearAkad}
              </Text>
            </AnimatedZoom>

            {timeAkad && (
              <AnimatedZoom>
                <Text font="javanese" size={16}>
                  Pukul {timeAkad} WIB
                </Text>
              </AnimatedZoom>
            )}
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <AnimatedZoom>
                <Text font="javanese" size={16}>
                  Bertempat di :
                </Text>
              </AnimatedZoom>

              <AnimatedZoom>
                <Text font="javanese" size={15} className="px-4">
                  {data.akad.lokasi}
                </Text>
              </AnimatedZoom>
            </div>

            <AnimatedZoom>
              <button
                onClick={() => openGoogleMaps(data.akad.map)}
                className="px-6 py-2 rounded-lg text-[16px] mx-auto flex justify-center items-center font-javanese font-bold transition-transform hover:scale-105"
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.orange,
                  color: COLORS_ADAT_JAWA.white,
                }}
              >
                Open Maps
              </button>
            </AnimatedZoom>
          </div>
        </ImageBackgroundInner>
      </div>

      {/* * Resepsi Section */}
      <div className="relative">
        <ImageBackgroundInner
          url={data.resepsi.image}
          className="flex flex-col justify-center items-center h-full px-6 text-center space-y-6 text-white relative z-[1] rounded-lg overflow-hidden"
          height={500}
        >
          <div className="space-y-3">
            <AnimatedZoom>
              <Text font="javanese" size={28} className="font-bold">
                Resepsi
              </Text>
            </AnimatedZoom>
          </div>

          <div className="space-y-2">
            <AnimatedZoom>
              <Text font="javanese" size={18}>
                {dayResepsi}
              </Text>
            </AnimatedZoom>

            <AnimatedZoom>
              <Text font="javanese" size={22} className="font-bold">
                {dateResepsi} {monthResepsi} {yearResepsi}
              </Text>
            </AnimatedZoom>

            {timeResepsi && (
              <AnimatedZoom>
                <Text font="javanese" size={16}>
                  Pukul {timeResepsi} WIB
                </Text>
              </AnimatedZoom>
            )}
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <AnimatedZoom>
                <Text font="javanese" size={16}>
                  Bertempat di :
                </Text>
              </AnimatedZoom>

              <AnimatedZoom>
                <Text font="javanese" size={15} className="px-4">
                  {data.resepsi.lokasi}
                </Text>
              </AnimatedZoom>
            </div>

            <AnimatedZoom>
              <button
                onClick={() => openGoogleMaps(data.resepsi.map)}
                className="px-6 py-2 rounded-lg text-[16px] mx-auto flex justify-center items-center font-javanese font-bold transition-transform hover:scale-105"
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.orange,
                  color: COLORS_ADAT_JAWA.white,
                }}
              >
                Open Maps
              </button>
            </AnimatedZoom>
          </div>
        </ImageBackgroundInner>
      </div>
    </section>
  );
}

