"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { ImageModal } from "@/components/ui/modal-image";

export default function GalleryMoonlightElegance({
  data,
}: {
  data: {
    title_gallery: string;
    images: Array<{ src: string; alt?: string }>;
  };
}) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [imageLoading, setImageLoading] = useState(false);

  const handleImageLoad = useCallback(() => {
    setImageLoading(false);
  }, []);

  const handleImageClick = useCallback((index: number) => {
    setSelectedImage(index);
    setImageLoading(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-800 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-12">{data.title_gallery}</h2>
        </AnimatedZoom>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {data.images.map((item, index) => (
            <AnimatedZoom key={index} type="zoomIn" delay={0.3 + index * 0.1}>
              <div
                className="relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl transition-shadow border border-white/20"
                onClick={() => handleImageClick(index)}
              >
                <Image
                  src={item.src}
                  alt={item.alt || `Gallery ${index + 1}`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            </AnimatedZoom>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal
          selectedImage={selectedImage}
          onClose={handleCloseModal}
          images={data.images}
          imageLoading={imageLoading}
          onImageLoad={handleImageLoad}
        />
      )}
    </section>
  );
}

