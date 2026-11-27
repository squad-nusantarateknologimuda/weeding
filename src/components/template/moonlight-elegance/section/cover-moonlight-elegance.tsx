"use client";

import React from "react";
import Image from "next/image";
import { formatName } from "@/lib/utils";
import FadeMotion from "@/components/animation/fade-motion";
import { scroller } from "react-scroll";

export default function CoverMoonlightElegance({
  data,
  mempelai,
  name,
  openInvitation,
  handleOpenInvitation,
}: {
  data: { title_modal_open: string; metadata: { image: string } };
  mempelai: { nama_panggilan_pria: string; nama_panggilan_wanita: string };
  name: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}) {
  // * Defensive check for data and metadata
  if (!data || !data.metadata) {
    return null;
  }

  const backgroundImageUrl = data.metadata?.image
    ? `url("${data.metadata.image}")`
    : undefined;

  return (
    <section
      className="relative flex flex-col min-h-screen justify-end items-start p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
      style={{
        ...(backgroundImageUrl && { backgroundImage: backgroundImageUrl }),
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Konten utama di bawah kiri */}
      <div className="relative z-10 w-full max-w-md space-y-8 text-white md:ml-16 flex flex-col items-start mb-12">
        <div
          data-aos="zoom-in"
          data-aos-delay="300"
          className="w-px h-16 bg-white mb-4 aos-init aos-animate md:h-px md:w-24 md:mb-10"
        ></div>
        <FadeMotion enableBlur delay={0.5}>
          <div className="space-y-8">
            <h1 className="text-white text-3xl md:text-2xl font-serif font-light leading-tight text-left">
              {mempelai.nama_panggilan_pria} & {mempelai.nama_panggilan_wanita}
            </h1>
          </div>
        </FadeMotion>
        <FadeMotion enableBlur delay={0.7}>
          <div className="space-y-4 py-6 text-left">
            <p className="text-gray-200 text-lg">Kepada Yth.</p>
            <p className="text-white text-lg">Bapak/Ibu/Saudara/i</p>
            <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 ">
              <p className="text-white font-medium text-lg">
                {formatName(name) || "Tamu Terhormat"}
              </p>
            </div>
          </div>
        </FadeMotion>
        {!openInvitation && (
          <FadeMotion enableBlur delay={0.9}>
            <button
              onClick={async () => {
                // * Trigger animation on button
                const button = document.querySelector(
                  "[data-invitation-button]"
                ) as HTMLButtonElement;
                if (button) {
                  button.classList.add("scale-90", "opacity-70");
                  await new Promise((resolve) => setTimeout(resolve, 200));
                  button.classList.remove("scale-90", "opacity-70");
                }

                // * Open invitation
                handleOpenInvitation();

                // * Smooth scroll to next section after a short delay
                setTimeout(() => {
                  scroller.scrollTo("moonlight-countdown", {
                    duration: 1000,
                    delay: 0,
                    smooth: "easeInOutQuart",
                    offset: 0,
                  });
                }, 300);
              }}
              data-invitation-button
              className="px-10 py-4 bg-white text-slate-900 rounded-full font-medium text-lg shadow-2xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 active:scale-95"
            >
              {data.title_modal_open || "Buka Undangan"}
            </button>
          </FadeMotion>
        )}
      </div>
    </section>
  );
}
