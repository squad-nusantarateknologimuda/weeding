// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Icons
import { FaInstagram } from "react-icons/fa";

export default function BridgeNikahfix() {
  return (
    <>
      <section className="px-6 pt-14 space-y-6 font-nikahfix">
        <h1
          className="font-nikahfix text-[24px] font-semibold"
          style={{ color: COLORS_NIKAHFIX.white }}
        >
          Bridge & Groom
        </h1>

        <div className="grid grid-cols-2 gap-4">
          <div
            className="space-y-4"
            style={{
              color: COLORS_NIKAHFIX.white,
            }}
          >
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/bridge-groom.svg`}
              alt="bridal"
              width={153}
              height={184}
            />

            <div className="space-y-2">
              <h1 className="font-nikahfix text-[20px] font-semibold">
                Riska Amel
              </h1>

              <div className="space-y-3">
                <p className="text-[15px] font-medium">
                  Putri Pertama Dari <br /> Bapak Agus Iskandar <br /> & Ibu
                  Gustian Umar
                </p>

                <div
                  style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                  className="py-1 px-3 rounded-full flex items-center gap-2 w-fit"
                >
                  <FaInstagram />

                  <p className="text-[14px]">Instagram</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="space-y-4"
            style={{
              color: COLORS_NIKAHFIX.white,
            }}
          >
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/bridge-groom-2.svg`}
              alt="bridal"
              width={153}
              height={184}
            />

            <div className="space-y-2">
              <h1 className="font-nikahfix text-[20px] font-semibold">
                Boby Dirgantara
              </h1>

              <div className="space-y-3">
                <p className="text-[15px] font-medium">
                  Anak Pertama Dari <br /> Bapak Agus Iskandar <br /> & Ibu
                  Gustian Umar
                </p>

                <div
                  style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                  className="py-1 px-3 rounded-full flex items-center gap-2 w-fit"
                >
                  <FaInstagram />

                  <p className="text-[14px]">Instagram</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pt-14">
        <Image
          src={`${BASE_URL_NIKAHFIX}/contens/love-story-single.svg`}
          alt="bacgkround"
          width={328}
          height={200}
          className="w-full object-cover"
        />
      </section>
    </>
  );
}
