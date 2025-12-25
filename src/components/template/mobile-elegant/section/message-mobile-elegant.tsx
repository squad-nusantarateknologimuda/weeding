"use client";

// ** Import React
import React from "react";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function MessageMobileElegant({
  data,
}: {
  data: { text: string };
}) {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-sm mx-auto">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <div
            className="prose prose-sm md:prose-base max-w-none text-center text-gray-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: data.text }}
          />
        </AnimatedZoom>
      </div>
    </section>
  );
}

