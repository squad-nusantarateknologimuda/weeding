"use client";

// ** Import React
import React, { useState, useCallback } from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { ImageModal } from "@/components/ui/modal-image";
import { INikahfixSection7Item } from "@/types/nikahfix.type";
import AnimatedMotion from "@/components/animation/animated-motion";
import FadeMotion from "@/components/animation/fade-motion";

export default function TrendingNikahfix({
  data,
}: {
  data: INikahfixSection7Item[];
}) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [imageLoading, setImageLoading] = useState<boolean>(false);

  const handleImageClick = useCallback(
    (index: number) => {
      const imageSrc = data[index].src;

      if (!loadedImages.has(imageSrc)) {
        setImageLoading(true);
      }
      setSelectedImage(index);
    },
    [data, loadedImages]
  );

  const handleImageLoad = useCallback(() => {
    if (selectedImage !== null) {
      const currentImageSrc = data[selectedImage].src;
      setLoadedImages((prev) => new Set(prev).add(currentImageSrc));
    }
    setImageLoading(false);
  }, [data, selectedImage]);

  return (
    <section
      className="px-6 pt-14 space-y-7"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <AnimatedMotion duration={2}>
        <h1 className="font-nikahfix text-[24px] font-semibold">
          Trending Now
        </h1>
      </AnimatedMotion>

      <div>
        <div className="grid grid-cols-3 gap-3">
          {data.map((item, index) => (
            <FadeMotion key={index} duration={2} delay={index * 0.3}>
              <div
                className="relative cursor-pointer transform transition-transform duration-200 hover:scale-105"
                onClick={() => handleImageClick(index)}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={130}
                  height={130}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {item.isBrideFavorite ? (
                  <div
                    className="px-2 rounded-3xl absolute bottom-1 left-1/2 transform -translate-x-1/2 text-[8px] font-semibold font-nikahfix flex items-center justify-center text-center"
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
            </FadeMotion>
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
