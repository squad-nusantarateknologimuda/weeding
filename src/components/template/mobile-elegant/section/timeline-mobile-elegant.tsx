"use client";

// ** Import React
import React from "react";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";

interface EventDetails {
  tanggal: string;
  waktu: string;
  lokasi: string;
  map: string;
}

export default function TimelineMobileElegant({
  data,
}: {
  data: {
    akad: EventDetails;
    resepsi: EventDetails;
    countDown: string;
  };
}) {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-sm mx-auto space-y-12">
        {/* Akad */}
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
            <div className="text-center space-y-4">
              <div className="inline-block px-4 py-2 bg-rose-100 rounded-full">
                <p className="text-rose-600 text-sm font-medium">Akad Nikah</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif text-gray-800">
                  {data.akad.tanggal}
                </h3>
                <p className="text-rose-500 font-medium">{data.akad.waktu}</p>
              </div>
              <div className="w-12 h-px bg-rose-200 mx-auto"></div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {data.akad.lokasi}
              </p>
              {data.akad.map && (
                <a
                  href={data.akad.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-6 py-2 bg-rose-400 text-white rounded-full text-sm hover:bg-rose-500 transition-colors"
                >
                  Lihat Peta
                </a>
              )}
            </div>
          </div>
        </AnimatedZoom>

        {/* Resepsi */}
        <AnimatedZoom type="zoomIn" delay={0.4}>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
            <div className="text-center space-y-4">
              <div className="inline-block px-4 py-2 bg-pink-100 rounded-full">
                <p className="text-pink-600 text-sm font-medium">Resepsi</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif text-gray-800">
                  {data.resepsi.tanggal}
                </h3>
                <p className="text-pink-500 font-medium">
                  {data.resepsi.waktu}
                </p>
              </div>
              <div className="w-12 h-px bg-pink-200 mx-auto"></div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {data.resepsi.lokasi}
              </p>
              {data.resepsi.map && (
                <a
                  href={data.resepsi.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-6 py-2 bg-pink-400 text-white rounded-full text-sm hover:bg-pink-500 transition-colors"
                >
                  Lihat Peta
                </a>
              )}
            </div>
          </div>
        </AnimatedZoom>
      </div>
    </section>
  );
}

