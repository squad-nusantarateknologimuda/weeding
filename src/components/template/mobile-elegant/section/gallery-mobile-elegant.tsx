"use client";

// ** Import React
import React, { useState, useCallback } from "react";

// ** Import Next
import Image from "next/image";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";
import { ImageModal } from "@/components/ui/modal-image";

interface GalleryItem {
  src: string;
  alt: string;
}

export default function GalleryMobileElegant({
  data,
}: {
  data: GalleryItem[];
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
    <section className="py-16 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-sm mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-serif text-gray-800">Gallery</h2>
            <div className="w-16 h-px bg-rose-300 mx-auto"></div>
          </div>
        </AnimatedZoom>

        <div className="grid grid-cols-2 gap-3">
          {data.map((item, index) => (
            <AnimatedZoom
              key={index}
              type="zoomIn"
              delay={0.3 + index * 0.1}
            >
              <div
                className="relative aspect-square rounded-xl overflow-hidden shadow-md cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => handleImageClick(index)}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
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
          images={data}
          imageLoading={imageLoading}
          onImageLoad={handleImageLoad}
        />
      )}
    </section>
  );
}

