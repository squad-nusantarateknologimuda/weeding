// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import { ImageModal } from "@/components/ui/modal-image";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";
import { useModalImage } from "@/hooks/use-modal-image";
import { AdatJawaGalleryImageType } from "@/types/adat-jawa.type";
import Image from "next/image";
import React from "react";

export default function GalleryAdatJawa({
  data,
  hideHeader = false,
}: {
  data: AdatJawaGalleryImageType[];
  hideHeader?: boolean;
}) {
  const {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage,
  } = useModalImage({
    data: data,
  });

  return (
    <section className="relative py-5 px-5">
      <div className="space-y-6">
        {!hideHeader && (
          <div className="text-center">
            <div
              className="inline-block px-6 py-3 rounded-full border-2"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.cream,
                borderColor: COLORS_ADAT_JAWA.gold,
              }}
            >
              <Text
                font="javanese"
                size={32}
                color={COLORS_ADAT_JAWA.maroon}
                className="font-bold"
              >
                Gallery
              </Text>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          {data.map((image, index) => (
            <AnimatedZoom delay={index * 0.1} key={index}>
              <div
                className="relative overflow-hidden rounded-lg border-2"
                style={{ borderColor: COLORS_ADAT_JAWA.gold }}
              >
                <Image
                  onClick={() => handleImageClick(index)}
                  key={index}
                  src={image.src}
                  width={159}
                  height={189}
                  className="rounded-lg w-full h-full object-cover cursor-pointer transition-transform hover:scale-105"
                  alt={`gallery-${index + 1}`}
                />
              </div>
            </AnimatedZoom>
          ))}
        </div>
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
    </section>
  );
}
