"use client";

import React from "react";
import { useCountdown } from "@/hooks/use-countdown";
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function CountdownMoonlightElegance({
  targetDate,
}: {
  targetDate: string;
}) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <section
      id="moonlight-countdown"
      className="py-16 px-4 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white"
    >
      <div className="max-w-md mx-auto">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-3xl font-serif text-center mb-12">
            Save The Date
          </h2>
        </AnimatedZoom>

        <div className="grid grid-cols-4 gap-4">
          <AnimatedZoom type="zoomIn" delay={0.3}>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">
                {days.toString().padStart(2, "0")}
              </div>
              <div className="text-sm text-white/80">Hari</div>
            </div>
          </AnimatedZoom>

          <AnimatedZoom type="zoomIn" delay={0.4}>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">
                {hours.toString().padStart(2, "0")}
              </div>
              <div className="text-sm text-white/80">Jam</div>
            </div>
          </AnimatedZoom>

          <AnimatedZoom type="zoomIn" delay={0.5}>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">
                {minutes.toString().padStart(2, "0")}
              </div>
              <div className="text-sm text-white/80">Menit</div>
            </div>
          </AnimatedZoom>

          <AnimatedZoom type="zoomIn" delay={0.6}>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">
                {seconds.toString().padStart(2, "0")}
              </div>
              <div className="text-sm text-white/80">Detik</div>
            </div>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}
