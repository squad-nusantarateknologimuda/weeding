"use client";

import React from "react";
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function WalimahMoonlightElegance({
  data,
}: {
  data: {
    title_walimah: string;
    content?: string;
  };
}) {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="max-w-2xl mx-auto">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-8">{data.title_walimah}</h2>
          {data.content && (
            <div
              className="text-center text-white/80 leading-relaxed prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: data.content }}
            />
          )}
        </AnimatedZoom>
      </div>
    </section>
  );
}

