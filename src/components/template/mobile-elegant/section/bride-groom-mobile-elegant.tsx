"use client";

// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";

interface BrideGroom {
  name: string;
  image: string;
  text: string;
  instagram?: string;
}

export default function BrideGroomMobileElegant({
  data,
}: {
  data: { bride: BrideGroom; groom: BrideGroom };
}) {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-sm mx-auto space-y-12">
        {/* Bride */}
        <AnimatedZoom type="zoomInLeft" delay={0.2}>
          <div className="text-center space-y-4">
            <div className="relative w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden shadow-xl border-4 border-rose-100">
              <Image
                src={data.bride.image}
                alt={data.bride.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl font-serif text-gray-800">
                {data.bride.name}
              </h3>
              <div
                className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto"
                dangerouslySetInnerHTML={{ __html: data.bride.text }}
              />
              {data.bride.instagram && (
                <a
                  href={data.bride.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-rose-400 text-sm hover:text-rose-500"
                >
                  @{data.bride.instagram.split("/").pop()}
                </a>
              )}
            </div>
          </div>
        </AnimatedZoom>

        {/* Heart Icon */}
        <div className="flex justify-center">
          <div className="text-4xl text-rose-400">❤️</div>
        </div>

        {/* Groom */}
        <AnimatedZoom type="zoomInRight" delay={0.4}>
          <div className="text-center space-y-4">
            <div className="relative w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden shadow-xl border-4 border-rose-100">
              <Image
                src={data.groom.image}
                alt={data.groom.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl font-serif text-gray-800">
                {data.groom.name}
              </h3>
              <div
                className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto"
                dangerouslySetInnerHTML={{ __html: data.groom.text }}
              />
              {data.groom.instagram && (
                <a
                  href={data.groom.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-rose-400 text-sm hover:text-rose-500"
                >
                  @{data.groom.instagram.split("/").pop()}
                </a>
              )}
            </div>
          </div>
        </AnimatedZoom>
      </div>
    </section>
  );
}

