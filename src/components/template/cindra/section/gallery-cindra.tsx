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
  const [imageLoading, setImageLoading] = useState<boolean>(false);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const modalRef = useRef<HTMLDivElement>(null);

  const nextImage = useCallback(() => {
    if (selectedImage !== null) {
      const nextIndex = (selectedImage + 1) % images.length;
      const nextImageSrc = images[nextIndex].src;

      if (!loadedImages.has(nextImageSrc)) {
        setImageLoading(true);
      }
      setSelectedImage(nextIndex);
    }
  }, [selectedImage, loadedImages]);

  const prevImage = useCallback(() => {
    if (selectedImage !== null) {
      const prevIndex =
        selectedImage === 0 ? images.length - 1 : selectedImage - 1;
      const prevImageSrc = images[prevIndex].src;

      if (!loadedImages.has(prevImageSrc)) {
        setImageLoading(true);
      }
      setSelectedImage(prevIndex);
    }
  }, [selectedImage, loadedImages]);

  const closeModal = useCallback(() => {
    setSelectedImage(null);
    setImageLoading(false);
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

  const handleImageClick = useCallback(
    (index: number) => {
      const imageSrc = images[index].src;

      if (!loadedImages.has(imageSrc)) {
        setImageLoading(true);
      }
      setSelectedImage(index);
    },
    [loadedImages]
  );

  const handleImageLoad = useCallback(() => {
    if (selectedImage !== null) {
      const currentImageSrc = images[selectedImage].src;
      setLoadedImages((prev) => new Set(prev).add(currentImageSrc));
    }
    setImageLoading(false);
  }, [selectedImage]);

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
                  className="flex-shrink-0 relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                  onClick={() => handleImageClick(index)}
                >
                  <div className="w-[145px] h-[185px]">
                    <Image
                      src={image.src}
                      width={145}
                      height={185}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                      priority={index < 3}
                      loading={index < 3 ? "eager" : "lazy"}
                      sizes="145px"
                      quality={75}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <svg
                          className="w-4 h-4 text-gray-800"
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
              <div
                className="relative max-w-3xl max-h-[100vh] w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Loading spinner */}
                {imageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}

                <Image
                  src={images[selectedImage].src}
                  width={800}
                  height={600}
                  alt={images[selectedImage].alt}
                  className="max-w-full max-h-full object-contain rounded-sm"
                  priority
                  loading="eager"
                  onLoad={handleImageLoad}
                  sizes="(max-width: 768px) 90vw, 800px"
                  quality={85}
                />

                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200 backdrop-blur-sm"
                  aria-label="Close gallery modal"
                >
                  <svg
                    className="w-5 h-5"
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

                {/* Navigation arrows for desktop */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full  items-center justify-center text-white transition-colors duration-200 backdrop-blur-sm hidden sm:flex"
                  aria-label="Previous image"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full  items-center justify-center text-white transition-colors duration-200 backdrop-blur-sm hidden sm:flex"
                  aria-label="Next image"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Image Counter */}
                <div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm"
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
