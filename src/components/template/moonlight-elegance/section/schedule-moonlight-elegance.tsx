"use client";

import React from "react";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { FaCalendarAlt, FaMapMarkedAlt } from "react-icons/fa";
import { addToGoogleCalendar, openGoogleMaps } from "@/lib/utils";

export default function ScheduleMoonlightElegance({
  data,
  pengantin,
}: {
  data: {
    title_location_clicked: string;
    akad: { tanggal: string; waktu: string; lokasi: string; map: string };
    resepsi: { tanggal: string; waktu: string; lokasi: string; map: string };
    countdown_date: string;
  };
  pengantin: string;
}) {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-800 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-12">{data.title_location_clicked}</h2>
        </AnimatedZoom>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Akad */}
          <AnimatedZoom type="zoomInLeft" delay={0.3}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-serif text-white mb-4">Akad Nikah</h3>
                <div className="space-y-2">
                  <p className="text-lg font-medium">{data.akad.tanggal}</p>
                  <p className="text-white/90">{data.akad.waktu}</p>
                  <p className="text-white/80 text-sm leading-relaxed">{data.akad.lokasi}</p>
                </div>
                <div className="flex justify-center gap-4 mt-6">
                  <button
                    onClick={() =>
                      addToGoogleCalendar(
                        data.countdown_date,
                        pengantin,
                        data.akad,
                        data.resepsi
                      )
                    }
                    className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 rounded-full hover:bg-gray-100 transition-colors text-sm"
                  >
                    <FaCalendarAlt /> Kalender
                  </button>
                  <button
                    onClick={() => openGoogleMaps(data.akad.map)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors text-sm"
                  >
                    <FaMapMarkedAlt /> Lokasi
                  </button>
                </div>
              </div>
            </div>
          </AnimatedZoom>

          {/* Resepsi */}
          <AnimatedZoom type="zoomInRight" delay={0.5}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-serif text-white mb-4">Resepsi</h3>
                <div className="space-y-2">
                  <p className="text-lg font-medium">{data.resepsi.tanggal}</p>
                  <p className="text-white/90">{data.resepsi.waktu}</p>
                  <p className="text-white/80 text-sm leading-relaxed">{data.resepsi.lokasi}</p>
                </div>
                <div className="flex justify-center gap-4 mt-6">
                  <button
                    onClick={() =>
                      addToGoogleCalendar(
                        data.countdown_date,
                        pengantin,
                        data.akad,
                        data.resepsi
                      )
                    }
                    className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 rounded-full hover:bg-gray-100 transition-colors text-sm"
                  >
                    <FaCalendarAlt /> Kalender
                  </button>
                  <button
                    onClick={() => openGoogleMaps(data.resepsi.map)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors text-sm"
                  >
                    <FaMapMarkedAlt /> Lokasi
                  </button>
                </div>
              </div>
            </div>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}

