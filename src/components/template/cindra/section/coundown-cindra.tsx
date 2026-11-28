import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";

import React, { useState, useEffect } from "react";

export default function CountdownCindra() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-06-21T10:00:00+07:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAddToCalendar = () => {
    const startDate = "20250621T040000Z"; // 21 Juni 2025, 11:00 WIB (04:00 UTC)
    const endDate = "20250621T060000Z"; // 21 Juni 2025, 13:00 WIB (06:00 UTC)
    const title = "Pernikahan Dian & Cindra";
    const details = "Resepsi Pernikahan Dian Septiorini & Cindra Mustika";
    const location =
      "Gedung Gelanggang Remaja Pulogadung, Jl Pemuda No 18 RT 8/RW 6 Rawamangun Kec Pulo Gadung Kota Jakarta Timur Daerah Khusus Ibukota Jakarta 13220";

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      details
    )}&location=${encodeURIComponent(location)}`;

    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <section className="z-0 relative  text-black overflow-hidden -mt-10">
      <div className="mt-10 space-y-8 pb-10">
        <div className="space-y-7 px-12">
          <AnimatedContent
            duration={1.5}
            direction="vertical"
            distance={100}
            initialOpacity={0}
          >
            <div className="flex justify-between items-center">
              <div className="font-royalexquisite">
                <div>
                  <h1
                    className="text-[35px] font-bold text-white tracking-widest"
                    style={{
                      textShadow:
                        "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                    }}
                  >
                    {timeLeft.days.toString().padStart(2, "0")}
                  </h1>
                  <p
                    className="text-white"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                  >
                    Hari
                  </p>
                </div>
              </div>

              <div className="font-royalexquisite">
                <div>
                  <h1
                    className="text-[35px] font-bold text-white tracking-widest"
                    style={{
                      textShadow:
                        "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                    }}
                  >
                    {timeLeft.hours.toString().padStart(2, "0")}
                  </h1>
                  <p
                    className="text-white"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                  >
                    Jam
                  </p>
                </div>
              </div>

              <div className="font-royalexquisite">
                <div>
                  <h1
                    className="text-[35px] font-bold text-white tracking-widest"
                    style={{
                      textShadow:
                        "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                    }}
                  >
                    {timeLeft.minutes.toString().padStart(2, "0")}
                  </h1>
                  <p
                    className="text-white"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                  >
                    Menit
                  </p>
                </div>
              </div>

              <div className="font-royalexquisite">
                <div>
                  <h1
                    className="text-[35px] font-bold text-white tracking-widest"
                    style={{
                      textShadow:
                        "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                    }}
                  >
                    {timeLeft.seconds.toString().padStart(2, "0")}
                  </h1>
                  <p
                    className="text-white"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                  >
                    Detik
                  </p>
                </div>
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent
            duration={2}
            direction="vertical"
            distance={100}
            initialOpacity={0}
          >
            <button
              onClick={handleAddToCalendar}
              className="underline cursor-pointer flex justify-center items-center mx-auto underline-offset-2 text-center text-[20px] font-javanese hover:opacity-80 transition-opacity"
            >
              Jadikan Pengingat
            </button>
          </AnimatedContent>
        </div>

        <div>
          <div className="flex items-center justify-center gap-1">
            <div className="flex-1 h-[1.5px] bg-black rounded-r-3xl"></div>

            <AnimatedContent
              duration={2.5}
              direction="vertical"
              distance={100}
              initialOpacity={0}
            >
              <h1 className="text-[30px] font-photograph text-center whitespace-nowrap">
                Menuju Hari Bahagia
              </h1>
            </AnimatedContent>

            <div className="flex-1 h-[1.5px] rounded-l-3xl bg-black"></div>
          </div>

          <div className="px-8 mt-6">
            <AnimatedContent
              duration={3}
              direction="vertical"
              distance={100}
              initialOpacity={0}
            >
              <p className="font-blacksword text-[30px] text-center">
                وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ
                اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ
                مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ
                يَّتَفَكَّرُوْنَ
              </p>
            </AnimatedContent>

            <AnimatedContent duration={1.5} direction="vertical">
              <p className="font-sans-pro text-[15px] mt-6 font-medium">
                Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia
                menciptakan pasangan-pasangan untukmu dari (jenis) dirimu
                sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di
                antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang
                demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah)
                bagi kaum yang berpikir. <br />
                <span className="font-bold">QS. Ar-Rum: 21</span>
              </p>
            </AnimatedContent>

            <div className="mt-6 space-y-5">
              <AnimatedContent
                duration={2}
                direction="vertical"
                distance={100}
                initialOpacity={0}
              >
                <Image
                  src={"/assets/images/cindra/contents/bismillah.svg"}
                  alt="quran"
                  width={250}
                  height={250}
                  priority
                  className="mx-auto"
                  loading="eager"
                />
              </AnimatedContent>

              <AnimatedContent
                duration={2.5}
                direction="vertical"
                distance={100}
                initialOpacity={0}
              >
                <p className="text-[12px] text-center font-semibold">
                  {" "}
                  Assalamu&apos;alaikum Warahmatullahi Wabarokatuh.
                </p>
              </AnimatedContent>

              <AnimatedContent
                duration={3}
                direction="vertical"
                distance={100}
                initialOpacity={0}
              >
                <p className="font-sans-pro text-[12px] font-semibold text-center">
                  Maha Suci Allah Yang telah menciptakan makhluk-Nya
                  berpasang-pasangan. Dengan memohon Ridho dAN Rahmat Allah S W
                  T. kami bermaksud mengundang Bapak/Ibu/Saudara/i pada
                  pernikahan kami.{" "}
                </p>
              </AnimatedContent>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
