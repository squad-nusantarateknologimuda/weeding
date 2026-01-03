"use client";

import React from "react";
import Image from "next/image";
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function FooterMoonlightElegance({
  pengantin,
  nickname,
}: {
  pengantin: string;
  nickname?: string;
}) {
  return (
    <footer className="py-12 px-4 bg-slate-900 text-white text-center space-y-6">
      <AnimatedZoom type="zoomIn" delay={0.2}>
        <h2 className="text-3xl font-serif">{pengantin}</h2>
      </AnimatedZoom>
      <AnimatedZoom type="zoomIn" delay={0.3}>
        <p className="text-white/60 text-sm">
          Terima kasih atas doa restu dan kehadiran Anda.
        </p>
      </AnimatedZoom>
      <AnimatedZoom type="zoomIn" delay={0.4}>
        <div className="pt-6">
          <Image
            src="/assets/images/logo/wedesign.png"
            alt="Wedesign Logo"
            width={80}
            height={80}
            className="mx-auto opacity-60"
          />
          {nickname && (
            <p className="text-white/40 text-xs mt-2">Powered by {nickname}</p>
          )}
        </div>
      </AnimatedZoom>
    </footer>
  );
}

