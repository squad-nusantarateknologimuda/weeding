// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import { ImageModal } from "@/components/ui/modal-image";
import Text from "@/components/ui/text";

// ** Constants
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { useModalImage } from "@/hooks/use-modal-image";
import Image from "next/image";
import React from "react";

export default function GalleryCreamFloral() {
  const galleryImages = [
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-1.svg`,
    },
    {
      src: `${BASE_URL_CREAM_FLORAL}/contents/galery-2.svg`,
    },
  ];

  const {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage,
  } = useModalImage({
    data: galleryImages,
  });

  return (
    <section className=" bg-gradient-to-t from-[#FFE6BB] to-[#FFDDAB]">
      <div className="py-5 px-5 space-y-8 pb-10">
        <div className="text-center ">
          <Text
            font="royalexquisite"
            size={30}
            color={COLORS_CREAM_FLORAL.black}
          >
            Our Galery
          </Text>

          <Text font="minnion" size={18} color={COLORS_CREAM_FLORAL.black}>
            InsyaAllah akan dilaksanakan
          </Text>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {galleryImages.map((image, index) => (
            <AnimatedZoom delay={index * 0.1} key={index}>
              <Image
                onClick={() => handleImageClick(index)}
                key={index}
                src={image.src}
                width={159}
                height={189}
                className="rounded-[20px] w-full"
                alt={`galery-${index + 1}`}
              />
            </AnimatedZoom>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal
          images={galleryImages}
          selectedImage={selectedImage}
          onClose={() => setSelectedImage(null)}
          imageLoading={imageLoading}
          onImageLoad={handleImageLoad}
        />
      )}
    </section>
  );
}
