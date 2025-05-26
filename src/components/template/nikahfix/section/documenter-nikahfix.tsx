// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

export default function DocumenterNikahfix() {
  return (
    <section
      className="px-6 pt-14  space-y-6 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="space-y-3">
        <Image
          src={`${BASE_URL_NIKAHFIX}/contens/documenter.svg`}
          alt="documenter"
          width={328}
          height={200}
          className="w-full object-cover"
        />

        <div className="flex items-center gap-2">
          <Image
            src={`${BASE_URL_NIKAHFIX}/logo/nikahfix-single.svg`}
            alt="documenter"
            width={16}
            height={18}
          />
          <p
            className="text-[14px] font-nikahfix font-light"
            style={{ color: COLORS_NIKAHFIX.gray }}
          >
            DOCUMENTER
          </p>
        </div>

        <div>
          <h1
            style={{ color: COLORS_NIKAHFIX.white }}
            className="text-[20px] font-nikahfix font-semibold"
          >
            Riska & Obby : Menuju Hari Bahagia
          </h1>
          <div className="space-y-4">
            <div className="flex gap-2 items-center">
              <p
                className="text-[14px] font-nikahfix"
                style={{ color: COLORS_NIKAHFIX.green }}
              >
                100% Match
              </p>

              <div
                style={{ backgroundColor: COLORS_NIKAHFIX.gray }}
                className="px-2 rounded-[2px] text-[11px] font-nikahfix"
              >
                SU
              </div>

              <p
                className="text-[14px] font-nikahfix"
                style={{ color: COLORS_NIKAHFIX.white }}
              >
                2025 06 06
              </p>
            </div>

            <div
              style={{ backgroundColor: COLORS_NIKAHFIX.red }}
              className="text-[14px] font-nikahfix py-1 rounded-sm px-3 w-fit"
            >
              Coming soon on Sunday, May 21th 2025
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-[16px] font-nikahfix">
          Setelah Riska & Obby dipertemukan dalam situasi yang tepat, dimana
          keduanya telah siap untuk memulai hubungan bersama, tibalah mereka di
          awal perjalanan baru menuju ikatan suci pernikahan.
        </p>

        <div className="space-y-3">
          <p className="text-[16px] font-nikahfix">
            وََمِنْ كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُوْنَ
          </p>
          <p className="text-[16px] font-nikahfix">
            “Segala sesuatu Kami ciptakan berpasang-pasang agar anda mengingat
            (Kebesaran Allah)” (Q.S Az-Zariyat: 49)
          </p>
          <p className="text-[16px] font-nikahfix">
            Cast: Dini Afiani, Wiedyan Hendralaksana
          </p>
        </div>
      </div>
    </section>
  );
}
