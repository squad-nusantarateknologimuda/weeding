"use client";

// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import Components
import { ImageModal } from "@/components/ui/modal-image";

// ** Import Types
import { INikahfixSection7Item } from "@/types/nikahfix.type";

// ** Import Hooks
import { useModalImage } from "@/hooks/use-modal-image";

// ** Import Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function TrendingNikahfix({
  data,
}: {
  data: INikahfixSection7Item[];
}) {
  const {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage,
  } = useModalImage({
    data,
  });

  return (
    <section
      className="px-6 pt-14 space-y-7"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedZoom type="zoomInLeft">
        <h1 className="font-nikahfix text-[24px] font-semibold">
          Trending Now
        </h1>
      </AnimatedZoom>

      <div>
        <div className="grid grid-cols-3 gap-3">
          {data.map((item, index) => (
            <AnimatedZoom key={index} delay={index * 0.2}>
              <div
                className="relative cursor-pointer transform transition-transform duration-200 hover:scale-105"
                onClick={() => handleImageClick(index)}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={130}
                  height={130}
                  className="w-full rounded-lg h-[150px] object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {item.isBrideFavorite ? (
                  <div
                    className="px-2 py-1 rounded-3xl absolute bottom-1.5 left-1/2 transform -translate-x-1/2 text-[7px] font-semibold font-nikahfix flex items-center justify-center text-center  w-[70%]"
                    style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                  >
                    {`BRIDE'S FAVORITE`}
                  </div>
                ) : (
                  <Image
                    src={`${BASE_URL_NIKAHFIX}/logo/nikahfix-series.svg`}
                    alt="logo"
                    width={100}
                    height={100}
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 mx-auto"
                  />
                )}
              </div>
            </AnimatedZoom>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal
          selectedImage={selectedImage}
          onClose={() => setSelectedImage(null)}
          images={data}
          imageLoading={imageLoading}
          onImageLoad={handleImageLoad}
        />
      )}
    </section>
  );
}
