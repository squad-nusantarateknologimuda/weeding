"use client";

import Image from "next/image";
import React from "react";

import AnimatedZoom from "@/components/animation/animated-zoom";
import { ImageModal } from "@/components/ui/modal-image";
import { useModalImage } from "@/hooks/use-modal-image";
import { AdatSundaGalleryImageType } from "@/types/adat-sunda.type";
import { SundaPatternSection } from "./ornaments-adat-sunda";

/**
 * Our Moments gallery grid with featured first photo and lightbox modal.
 */
export default function GalleryAdatSunda({
  data,
  backgroundImage,
}: {
  data: AdatSundaGalleryImageType[];
  backgroundImage: string;
}) {
  const {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage,
  } = useModalImage({ data });

  return (
    <SundaPatternSection
      backgroundImage={backgroundImage}
      className="px-6 py-12 text-center"
    >
      <AnimatedZoom type="zoomInUp">
        <p className="mb-6 text-[11px] uppercase tracking-[3px] text-white/75">
          Our Moments
        </p>
      </AnimatedZoom>

      <div className="grid grid-cols-2 gap-2">
        {data.map((image, index) => (
          <AnimatedZoom
            key={index}
            delay={index * 0.08}
            className={index === 0 ? "col-span-2" : ""}
          >
            <button
              type="button"
              onClick={() => handleImageClick(index)}
              className="block w-full cursor-pointer overflow-hidden rounded border border-white/20"
            >
              <Image
                src={image.src}
                alt={image.alt || `Gallery ${index + 1}`}
                width={index === 0 ? 432 : 212}
                height={index === 0 ? 220 : 175}
                className={`w-full object-cover transition-transform duration-300 hover:scale-105 ${
                  index === 0 ? "h-[220px]" : "h-[175px]"
                }`}
              />
            </button>
          </AnimatedZoom>
        ))}
      </div>

      {selectedImage !== null && (
        <ImageModal
          images={data}
          selectedImage={selectedImage}
          onClose={() => setSelectedImage(null)}
          imageLoading={imageLoading}
          onImageLoad={handleImageLoad}
        />
      )}
    </SundaPatternSection>
  );
}
