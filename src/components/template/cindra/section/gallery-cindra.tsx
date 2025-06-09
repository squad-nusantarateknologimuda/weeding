import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

const images = [
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 1.webp",
    alt: "Happy couple moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 2.webp",
    alt: "Professional portrait",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 3.webp",
    alt: "Casual moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 4.webp",
    alt: "Casual moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 5.webp",
    alt: "Group photo",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 6.webp",
    alt: "Portrait session",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 7.webp",
    alt: "Special moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery/GALERI 8.webp",
    alt: "Special moment",
  },
];

const SWIPE_THRESHOLD = 50;

export default function GalleryCindra() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const nextImage = useCallback(() => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  }, [selectedImage]);

  const prevImage = useCallback(() => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? images.length - 1 : selectedImage - 1
      );
    }
  }, [selectedImage]);

  const closeModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  }, []);

  const onTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > SWIPE_THRESHOLD;
    const isRightSwipe = distance < -SWIPE_THRESHOLD;

    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
  }, [touchStart, touchEnd, nextImage, prevImage]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;

      switch (e.key) {
        case "ArrowLeft":
          prevImage();
          break;
        case "ArrowRight":
          nextImage();
          break;
        case "Escape":
          closeModal();
          break;
        default:
          break;
      }
    };

    if (selectedImage !== null) {
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [selectedImage, nextImage, prevImage, closeModal]);

  // Handle click outside to close modal
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    },
    [closeModal]
  );

  const handleImageClick = useCallback((index: number) => {
    setSelectedImage(index);
  }, []);

  return (
    <div className="mt-10">
      <AnimatedContent duration={1.5} direction="vertical" distance={100}>
        <h1 className="text-[30px] font-britany text-center">Gallery Foto</h1>
      </AnimatedContent>

      <AnimatedContent duration={2} direction="vertical" distance={100}>
        <p className="mt-5 text-[15px] font-minnion font-medium text-justify">
          <span className="font-bold text-[17px] ml-10">H</span>
          adirmu adalah jawaban atas doa yang selalu ku langitkan. Episode
          Kehidupan yang ku tunggu dan ku serahkan sekenarionya kepada sang maha
          membolak balikkan hati manusia. Tuhan menghadirkan kamu, lebih dari
          apa yang ku semogakan. Ya Rabbi, izinkanlah kami menjadi hamba yang
          dapat mengisi menara-menara langit-Mu yang engkau janjikan akan terisi
          dengan mereka yang mencintai karena-Mu
        </p>
      </AnimatedContent>

      {/* Horizontal Scroll Gallery */}
      <AnimatedContent duration={2} direction="vertical" distance={100}>
        <div className="mt-8">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-4 pb-4">
              {images.map((image, index) => (
                <div
                  key={`${image.src}-${index}`}
                  className="flex-shrink-0 relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500"
                  onClick={() => handleImageClick(index)}
                >
                  <div className="w-[145px] h-[185px]">
                    <Image
                      src={image.src}
                      width={400}
                      height={300}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      priority={index < 3}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <svg
                          className="w-5 h-5 text-gray-800"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zM10 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1V4zM10 10a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-3z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedContent>

      {/* Modal/Lightbox with Navigation using Portal */}
      {selectedImage !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div
              ref={modalRef}
              className="relative w-full h-full flex items-center justify-center"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div className="relative max-w-4xl max-h-full">
                <Image
                  src={images[selectedImage].src}
                  width={600}
                  height={600}
                  alt={images[selectedImage].alt}
                  className="max-w-full max-h-full object-contain rounded-sm"
                  priority
                  loading="eager"
                />

                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 w-10 h-10 bg-white hover:bg-white/30 rounded-full flex items-center justify-center text-black text-[12px] transition-colors duration-200"
                  aria-label="Close gallery modal"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                {/* Image Counter */}
                <div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm"
                  id="modal-title"
                >
                  {selectedImage + 1} / {images.length}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
