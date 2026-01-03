"use client";

import React from "react";
import Image from "next/image";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { FaInstagram } from "react-icons/fa";

export default function MempelaiMoonlightElegance({
  data,
}: {
  data: {
    nama_panggilan_pria: string;
    nama_panggilan_wanita: string;
    menu_groom: string;
    menu_bride: string;
    ig_pria: string;
    ig_wanita: string;
    image_groom: string;
    image_bride: string;
    image_couple?: string;
  };
}) {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-12">Bride & Groom</h2>
        </AnimatedZoom>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bride */}
          <AnimatedZoom type="zoomInLeft" delay={0.3}>
            <div className="text-center space-y-6">
              <div className="relative w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <Image
                  src={data.image_bride}
                  alt={data.nama_panggilan_wanita}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-serif">{data.nama_panggilan_wanita}</h3>
                <p className="text-white/80 text-lg">{data.menu_bride}</p>
                {data.ig_wanita && (
                  <a
                    href={data.ig_wanita}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mt-4"
                  >
                    <FaInstagram /> @{data.ig_wanita.split("/").pop()?.replace("@", "")}
                  </a>
                )}
              </div>
            </div>
          </AnimatedZoom>

          {/* Groom */}
          <AnimatedZoom type="zoomInRight" delay={0.5}>
            <div className="text-center space-y-6">
              <div className="relative w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <Image
                  src={data.image_groom}
                  alt={data.nama_panggilan_pria}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-serif">{data.nama_panggilan_pria}</h3>
                <p className="text-white/80 text-lg">{data.menu_groom}</p>
                {data.ig_pria && (
                  <a
                    href={data.ig_pria}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mt-4"
                  >
                    <FaInstagram /> @{data.ig_pria.split("/").pop()?.replace("@", "")}
                  </a>
                )}
              </div>
            </div>
          </AnimatedZoom>
        </div>
      </div>
    </section>
  );
}

