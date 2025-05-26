// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

export default function NewsNikahfix() {
  return (
    <section
      className=" pt-10 px-6 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <h1 className="font-nikahfix font-semibold text-[24px]">BREAKING NEWS</h1>

      <Image
        src={`${BASE_URL_NIKAHFIX}/contens/news.svg`}
        alt="breaking-news"
        width={300}
        height={300}
        className="w-full  object-cover"
      />

      <div className="space-y-6 font-nikahfix text-[16px]">
        <p>
          Hai semuanya ! Ada kabar gembira nih, kami ingin menginformasikan
          bahwa kami akan segera menikah
        </p>

        <p>
          Jangan lewatkan momen spesial ini! Kehadiran Bapak/Ibu/Saudara/i akan
          menjadi bagian penting dari langkah pertama menuju selamanya—awal
          perjalanan hidup kami sebagai pasangan dalam ikatan cinta dan janji
          setia
        </p>

        <p>
          Dengan cinta dan kebahagiaan <br />
          Riska & Obby
        </p>

        <p>Bride and Groom</p>
      </div>
    </section>
  );
}
