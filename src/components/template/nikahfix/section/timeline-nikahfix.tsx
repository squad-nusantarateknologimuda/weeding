"use client";

// ** Import React
import React, { useEffect, useState } from "react";

// ** Import Next
import Image from "next/image";
import Link from "next/link";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

export default function TimelineNikahfix() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 100); // 100 days from now

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);

      setDays(d);
      setHours(h);
      setMinutes(m);
      setSeconds(s);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="pt-14 px-6 space-y-8 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <Image
            src={`${BASE_URL_NIKAHFIX}/icons/calendar.svg`}
            alt="calendar"
            width={30}
            height={30}
          />

          <h1 className="font-nikahfix font-semibold text-[24px]">
            Timeline & Location
          </h1>
        </div>

        <Image
          src={`${BASE_URL_NIKAHFIX}/icons/menu.svg`}
          alt="icon-menu"
          width={5}
          height={5}
        />
      </div>

      <div className="space-y-8">
        <div className="space-y-3">
          <div className="flex gap-5">
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/timeline.svg`}
              alt="timeline"
              width={160}
              height={100}
            />

            <div className="space-y-1">
              <div
                style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                className="w-24 h-6 rounded-3xl text-[15px] font-nikahfix font-semibold text-center"
              >
                Akad Nikah
              </div>

              <h1 className="font-nikahfix font-medium text-[14px]">
                Minggu, 25 Desember 2025
              </h1>
              <p
                style={{ color: COLORS_NIKAHFIX.gray }}
                className="font-nikahfix text-[14px]"
              >
                # 09:00 WIB
              </p>
            </div>
          </div>

          <hr style={{ borderColor: COLORS_NIKAHFIX.gray }} />

          <div>
            <p
              className="font-nikahfix text-[15px]"
              style={{ color: COLORS_NIKAHFIX.gray }}
            >
              Bertempat di Kediaman Mempelai - Jl. Raden Saleh Raya No.12,
              RT.10/RW.1, Kenari, Kec. Senen, Kota Jakarta Pusat, Daerah Khusus
              Ibukota Jakarta 10430
            </p>
            <Link
              href="https://maps.app.goo.gl/1234567890"
              target="_blank"
              className="text-[16px] font-medium"
              style={{ color: COLORS_NIKAHFIX.red }}
            >
              Buka Google Maps {`>>`}
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex gap-5">
            <Image
              src={`${BASE_URL_NIKAHFIX}/contens/timeline-2.svg`}
              alt="timeline"
              width={160}
              height={100}
              className="rounded-md"
            />

            <div className="space-y-1">
              <div
                style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                className="w-24 h-6 rounded-3xl text-[15px] font-nikahfix font-semibold text-center"
              >
                Resepsi
              </div>

              <h1 className="font-nikahfix font-medium text-[14px]">
                Minggu, 25 Desember 2025
              </h1>
              <p
                style={{ color: COLORS_NIKAHFIX.gray }}
                className="font-nikahfix text-[14px]"
              >
                # 09:00 WIB
              </p>
            </div>
          </div>

          <hr style={{ borderColor: COLORS_NIKAHFIX.gray }} />

          <div>
            <p
              className="font-nikahfix text-[15px]"
              style={{ color: COLORS_NIKAHFIX.gray }}
            >
              Bertempat di Kediaman Mempelai - Jl. Raden Saleh Raya No.12,
              RT.10/RW.1, Kenari, Kec. Senen, Kota Jakarta Pusat, Daerah Khusus
              Ibukota Jakarta 10430
            </p>
            <Link
              href="https://maps.app.goo.gl/1234567890"
              target="_blank"
              className="text-[16px] font-medium"
              style={{ color: COLORS_NIKAHFIX.red }}
            >
              Buka Google Maps {`>>`}
            </Link>
          </div>
        </div>
      </div>

      {/* Countound UI */}
      <div className="space-y-5">
        <div className="grid grid-cols-4 gap-3">
          <div
            className="p-2 rounded-md flex flex-col items-center"
            style={{ backgroundColor: COLORS_NIKAHFIX.red }}
          >
            <h1
              className="text-[20px] font-bold font-nikahfix "
              style={{ color: COLORS_NIKAHFIX.white }}
            >
              {days}
            </h1>

            <p className="text-[14px] font-nikahfix font-medium">Hari</p>
          </div>

          <div
            className="p-2 rounded-md flex flex-col items-center "
            style={{ backgroundColor: COLORS_NIKAHFIX.red }}
          >
            <h1
              className="text-[20px] font-bold font-nikahfix "
              style={{ color: COLORS_NIKAHFIX.white }}
            >
              {hours}
            </h1>

            <p className="text-[14px] font-nikahfix font-medium">jam</p>
          </div>

          <div
            className="p-2 rounded-md flex flex-col items-center "
            style={{ backgroundColor: COLORS_NIKAHFIX.red }}
          >
            <h1
              className="text-[20px] font-bold font-nikahfix "
              style={{ color: COLORS_NIKAHFIX.white }}
            >
              {minutes}
            </h1>

            <p className="text-[14px] font-nikahfix font-medium">Menit</p>
          </div>

          <div
            className="p-2 rounded-md flex flex-col items-center "
            style={{ backgroundColor: COLORS_NIKAHFIX.red }}
          >
            <h1
              className="text-[20px] font-bold font-nikahfix "
              style={{ color: COLORS_NIKAHFIX.white }}
            >
              {seconds}
            </h1>

            <p className="text-[14px] font-nikahfix font-medium">Detik</p>
          </div>
        </div>

        <button
          className="py-2.5 rounded-3xl w-full text-[16px] font-medium"
          style={{ backgroundColor: COLORS_NIKAHFIX.red }}
        >
          Add to Calendar
        </button>
      </div>
    </section>
  );
}
