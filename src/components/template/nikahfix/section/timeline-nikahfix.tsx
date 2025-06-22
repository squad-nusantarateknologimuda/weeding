"use client";

// ** Import React
import React, { useEffect, useState } from "react";

// ** Import Next
import Image from "next/image";
import Link from "next/link";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Types
import { INikahfixSection3 } from "@/types/nikahfix.type";

// ** Import Animation
import AnimatedMotion from "@/components/animation/animated-motion";
import FadeMotion from "@/components/animation/fade-motion";

export default function TimelineNikahfix({
  data,
}: {
  data: INikahfixSection3;
}) {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const targetDate = new Date(data.countDown);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setDays(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        clearInterval(interval);
        return;
      }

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
  }, [data.countDown]);

  const addToGoogleCalendar = () => {
    const eventTitle = "Pernikahan Akad & Resepsi";
    const eventDescription = `
      Akad Nikah:
      Tanggal: ${data.akad.tanggal}
      Waktu: ${data.akad.waktu}
      Lokasi: ${data.akad.lokasi}
      
      Resepsi:
      Tanggal: ${data.resepsi.tanggal} 
      Waktu: ${data.resepsi.waktu}
      Lokasi: ${data.resepsi.lokasi}
    `;
    const startDate = new Date(data.countDown)
      .toISOString()
      .replace(/-|:|\.\d\d\d/g, "");
    const endDate = new Date(
      new Date(data.countDown).getTime() + 2 * 60 * 60 * 1000
    )
      .toISOString()
      .replace(/-|:|\.\d\d\d/g, "");
    const location = data.akad.lokasi;

    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      eventTitle
    )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      eventDescription
    )}&location=${encodeURIComponent(location)}`;

    window.open(url, "_blank");
  };

  return (
    <section
      className="pt-14 px-6 space-y-8 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedMotion duration={2} direction="right">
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
      </AnimatedMotion>

      <div className="space-y-8">
        <div className="space-y-3">
          <div className="flex gap-5">
            <AnimatedMotion duration={2} direction="right">
              <Image
                src={data.akad.image}
                alt="timeline"
                width={160}
                height={100}
              />
            </AnimatedMotion>

            <AnimatedMotion duration={2} direction="left">
              <div className="space-y-1">
                <div
                  style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                  className="w-24 h-6 rounded-3xl text-[15px] font-nikahfix font-semibold text-center"
                >
                  Akad Nikah
                </div>

                <h1 className="font-nikahfix font-medium text-[14px]">
                  {data.akad.tanggal}
                </h1>
                <p
                  style={{ color: COLORS_NIKAHFIX.gray }}
                  className="font-nikahfix text-[14px]"
                >
                  {data.akad.waktu}
                </p>
              </div>
            </AnimatedMotion>
          </div>

          <FadeMotion duration={2}>
            <hr style={{ borderColor: COLORS_NIKAHFIX.gray }} />
          </FadeMotion>

          <FadeMotion duration={2}>
            <p
              className="font-nikahfix text-[15px]"
              style={{ color: COLORS_NIKAHFIX.gray }}
            >
              {data.akad.lokasi}
            </p>

            <Link
              href={data.akad.map}
              target="_blank"
              className="text-[16px] font-medium"
              style={{ color: COLORS_NIKAHFIX.red }}
            >
              Buka Google Maps {`>>`}
            </Link>
          </FadeMotion>
        </div>

        <div className="space-y-3">
          <div className="flex gap-5">
            <AnimatedMotion duration={2} direction="right">
              <Image
                src={data.resepsi.image}
                alt="timeline"
                width={160}
                height={100}
                className="rounded-md"
              />
            </AnimatedMotion>

            <AnimatedMotion duration={2} direction="left">
              <div className="space-y-1">
                <div
                  style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                  className="w-24 h-6 rounded-3xl text-[15px] font-nikahfix font-semibold text-center"
                >
                  Resepsi
                </div>

                <h1 className="font-nikahfix font-medium text-[14px]">
                  {data.resepsi.tanggal}
                </h1>
                <p
                  style={{ color: COLORS_NIKAHFIX.gray }}
                  className="font-nikahfix text-[14px]"
                >
                  {data.resepsi.waktu}
                </p>
              </div>
            </AnimatedMotion>
          </div>

          <FadeMotion duration={2}>
            <hr style={{ borderColor: COLORS_NIKAHFIX.gray }} />
          </FadeMotion>

          <FadeMotion duration={2}>
            <p
              className="font-nikahfix text-[15px]"
              style={{ color: COLORS_NIKAHFIX.gray }}
            >
              {data.resepsi.lokasi}
            </p>
            <Link
              href={data.resepsi.map}
              target="_blank"
              className="text-[16px] font-medium"
              style={{ color: COLORS_NIKAHFIX.red }}
            >
              Buka Google Maps {`>>`}
            </Link>
          </FadeMotion>
        </div>
      </div>

      {/* Countound UI */}
      <div className="space-y-5">
        <AnimatedMotion duration={2}>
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
        </AnimatedMotion>

        <AnimatedMotion duration={2}>
          <button
            onClick={addToGoogleCalendar}
            className="py-2.5 rounded-3xl w-full text-[16px] font-medium"
            style={{ backgroundColor: COLORS_NIKAHFIX.red }}
          >
            Add to Calendar
          </button>
        </AnimatedMotion>
      </div>
    </section>
  );
}
