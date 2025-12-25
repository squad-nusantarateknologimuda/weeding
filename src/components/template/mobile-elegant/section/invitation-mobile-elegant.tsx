"use client";

// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Components
import FadeMotion from "@/components/animation/fade-motion";

// ** Utils
import { formatName } from "@/lib/utils";

export default function InvitationMobileElegant({
  pengantin,
  name,
  openInvitation,
  handleOpenInvitation,
}: {
  pengantin: string;
  name: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}) {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 bg-gradient-to-b from-rose-50 via-white to-rose-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-4 w-20 h-20 bg-rose-200/30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-4 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-rose-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-sm space-y-8">
        <FadeMotion enableBlur delay={0.3}>
          <div className="text-center space-y-2">
            <p className="text-rose-400 text-sm font-light tracking-widest uppercase">
              Wedding Invitation
            </p>
            <div className="w-20 h-px bg-rose-300 mx-auto"></div>
          </div>
        </FadeMotion>

        <FadeMotion enableBlur delay={0.5}>
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif text-gray-800 leading-tight">
              {pengantin}
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Kami mengundang Anda untuk hadir dalam acara pernikahan kami
            </p>
          </div>
        </FadeMotion>

        <FadeMotion enableBlur delay={0.7}>
          <div className="text-center space-y-4 py-6">
            <p className="text-gray-700 text-sm">Kepada Yth.</p>
            <div className="inline-block px-6 py-3 bg-white rounded-full shadow-md border border-rose-100">
              <p className="text-rose-600 font-medium text-base">
                {formatName(name) || "Tamu Terhormat"}
              </p>
            </div>
          </div>
        </FadeMotion>

        {!openInvitation && (
          <FadeMotion enableBlur delay={0.9}>
            <div className="flex justify-center pt-4">
              <button
                onClick={handleOpenInvitation}
                className="px-8 py-3 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full font-medium text-sm md:text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Buka Undangan
              </button>
            </div>
          </FadeMotion>
        )}
      </div>
    </section>
  );
}

