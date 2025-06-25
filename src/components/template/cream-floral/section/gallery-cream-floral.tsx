// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

// ** UI
import { ImageModal } from "@/components/ui/modal-image";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { useModalImage } from "@/hooks/use-modal-image";
import { CreamFloralGalleryType } from "@/types/cream-floral.type";
import Image from "next/image";
import React from "react";

export default function GalleryCreamFloral({
  data,
}: {
  data: CreamFloralGalleryType[];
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
          {data.map((image, index) => (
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
