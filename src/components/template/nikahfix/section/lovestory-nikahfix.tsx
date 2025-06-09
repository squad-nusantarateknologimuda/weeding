// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

export default function LoveStoryNikahfix() {
  return (
    <section
      className="px-6 pt-14 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <h1 className="font-nikahfix text-[24px] font-semibold">
        Our Love Story
      </h1>

      <div className="space-y-10">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-5">
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/love-story-1.svg`}
              alt="love story"
              width={250}
              height={105}
              className="rounded-lg"
            />

            <div className="space-y-1">
              <h1 className="text-[16px] font-semibold font-nik">
                Episode 1: Terjebak dalam Ruang
              </h1>

              <p
                className="text-[14px]"
                style={{ color: COLORS_NIKAHFIX.gray }}
              >
                2024
              </p>
            </div>
          </div>

          <p className="text-[15px]">
            Discuss afterhours yang menjadi awal pertemuan mereka, dimana bisik
            hati harus disamarkan diantara obrolan-obrolan ringan yang tak
            terduga menjadi pembuka lembaran kisah cinta mereka.
          </p>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-5">
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/love-story-2.svg`}
              alt="love story"
              width={250}
              height={105}
              className="rounded-lg"
            />

            <div className="space-y-1">
              <h1 className="text-[16px] font-semibold font-nik">
                Episode 2: Sembunyi dibalik Integritas
              </h1>

              <p
                className="text-[14px]"
                style={{ color: COLORS_NIKAHFIX.gray }}
              >
                2024
              </p>
            </div>
          </div>

          <p className="text-[15px]">
            Discuss afterhours yang menjadi awal pertemuan mereka, dimana bisik
            hati harus disamarkan diantara obrolan-obrolan ringan yang tak
            terduga menjadi pembuka lembaran kisah cinta mereka.
          </p>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-5">
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/love-story-3.svg`}
              alt="love story"
              width={250}
              height={105}
              className="rounded-lg"
            />

            <div className="space-y-1">
              <h1 className="text-[16px] font-semibold font-nik">
                Episode 3: Janji Sehidup Semati
              </h1>

              <p
                className="text-[14px]"
                style={{ color: COLORS_NIKAHFIX.gray }}
              >
                2024
              </p>
            </div>
          </div>

          <p className="text-[15px]">
            Discuss afterhours yang menjadi awal pertemuan mereka, dimana bisik
            hati harus disamarkan diantara obrolan-obrolan ringan yang tak
            terduga menjadi pembuka lembaran kisah cinta mereka.
          </p>
        </div>
      </div>
    </section>
  );
}
