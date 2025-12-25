"use client";

// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function BannerMobileElegant({
  data,
  pengantin,
}: {
  data: { image: string; tanggal: string };
  pengantin: string;
}) {
  return (
    <section
      id="invitation"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 py-16 bg-gradient-to-b from-white via-rose-50 to-white"
    >
      <div className="w-full max-w-sm space-y-6 text-center">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          {data.image && (
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl mb-6">
              <Image
                src={data.image}
                alt="Banner"
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </AnimatedZoom>

        <AnimatedZoom type="zoomIn" delay={0.4}>
          <div className="space-y-3">
            <p className="text-rose-400 text-sm font-light tracking-widest uppercase">
              Save The Date
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-800">
              {pengantin}
            </h2>
            <div className="w-16 h-px bg-rose-300 mx-auto"></div>
            <p className="text-gray-600 text-lg font-light">{data.tanggal}</p>
          </div>
        </AnimatedZoom>
      </div>
    </section>
  );
}

