// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

export default function GiftNikahfix() {
  return (
    <section
      className="px-6 pt-28 h-screen  space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <Image
        src={`${BASE_URL_NIKAHFIX}/icons/gift.svg`}
        alt="gift"
        width={72}
        height={84}
        className="mx-auto"
      />

      <div className="space-y-2">
        <h1 className="text-center font-nikahfix text-[24px] font-semibold">
          WEEDING GIFT
        </h1>

        <p className="text-center text-[16px]">
          Terima kasih telah menambah semangat kegembiraan pernikahan kami
          dengan kehadiran dan hadiah indah Anda.
        </p>
      </div>

      <div className="bg-[url('/assets/images/nikahfix/contens/bg-card.png')] bg-no-repeat bg-center bg-cover w-[301px] h-[184px] mx-auto py-4 px-6 flex flex-col justify-between rounded-lg">
        <Image
          src={`${BASE_URL_NIKAHFIX}/logo/bca.svg`}
          alt="bg-card"
          width={100}
          height={41}
        />

        <div>
          <h1 className="font-bold text-shadow-md text-[18px]">0941 6020 28</h1>

          <button className="bg-white/30 text-white font-semibold text-[12px] py-1  px-3 shadow-lg rounded-3xl">
            Salin Rekening
          </button>
        </div>

        <div className="flex justify-between font-medium">
          <h1 className=" text-[14px]">an Alvitto Aprilian G</h1>

          <p className="text-[12px]">20/06</p>
        </div>
      </div>
    </section>
  );
}
