"use client";

import React from "react";
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function ProkesMoonlightElegance({
  data,
}: {
  data: {
    title_prokes: string;
    label_prokes: string;
    items?: string[];
  };
}) {
  if (!data.items || data.items.length === 0) {
    return null;
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-800 to-slate-900 text-white">
      <div className="max-w-md mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-4">{data.title_prokes}</h2>
          <p className="text-center text-white/80 mb-8">{data.label_prokes}</p>
        </AnimatedZoom>

        <AnimatedZoom type="zoomIn" delay={0.3}>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 space-y-4">
            <ul className="space-y-3">
              {data.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-purple-400 mt-1">•</span>
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedZoom>
      </div>
    </section>
  );
}

