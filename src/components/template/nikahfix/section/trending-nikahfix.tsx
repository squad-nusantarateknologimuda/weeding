"use client";

// ** Import React
import React, { useState, useEffect, useRef } from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

interface TrendingItem {
  image: string;
  isBrideFavorite: boolean;
}

const trendingData: TrendingItem[] = [
  {
    image: "trending-1.svg",
    isBrideFavorite: true,
  },
  {
    image: "trending-2.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-1.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-2.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-1.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-2.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-2.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-1.svg",
    isBrideFavorite: false,
  },
  {
    image: "trending-2.svg",
    isBrideFavorite: false,
  },
];

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIndex: number;
  images: TrendingItem[];
  baseUrl: string;
  renderBadge?: (item: TrendingItem) => React.ReactNode;
}

const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  initialIndex,
  images,
  baseUrl,
  renderBadge,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const scrollPosition = useRef(0);

  useEffect(() => {
    if (isOpen) {
      scrollPosition.current = window.pageYOffset;
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.height = "100%";
      document.body.style.top = `-${scrollPosition.current}px`;

      // Add meta viewport tag to prevent browser navigation bar
      const meta = document.createElement("meta");
      meta.name = "viewport";
      meta.content =
        "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover";
      document.getElementsByTagName("head")[0].appendChild(meta);

      // Request fullscreen on modal open
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      }
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.height = "";
      document.body.style.top = "";
      window.scrollTo(0, scrollPosition.current);

      // Exit fullscreen on modal close
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.height = "";
      document.body.style.top = "";
      window.scrollTo(0, scrollPosition.current);

      // Exit fullscreen on unmount
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    (e.currentTarget as unknown as { touchStartX: number | null }).touchStartX =
      touch.clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touchStartX = (
      e.currentTarget as unknown as { touchStartX: number | null }
    ).touchStartX;
    if (!touchStartX) return;

    const touch = e.touches[0];
    const diff = touchStartX - touch.clientX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrevious();
      }
      (
        e.currentTarget as unknown as { touchStartX: number | null }
      ).touchStartX = null;
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen z-50 flex flex-col items-center justify-center bg-black overflow-hidden">
      <div
        className="relative flex-1 w-full flex items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        <div className="transition-opacity duration-300 max-w-md w-full px-4">
          <div className="relative w-full h-auto aspect-[3/4]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <Image
              src={`${baseUrl}/contens/${images[selectedIndex].image}`}
              alt="trending"
              width={600}
              height={800}
              className="w-full h-full object-contain"
              priority
            />

            {renderBadge && renderBadge(images[selectedIndex])}
          </div>
        </div>
      </div>

      <div className="w-full bg-black p-4">
        <div className="flex gap-2 overflow-x-auto pb-5 mb-28 mx-auto max-w-md">
          {images.map((item, index) => (
            <div
              key={index}
              className={`flex-shrink-0 cursor-pointer transition-opacity duration-200 ${
                index === selectedIndex ? "opacity-100" : "opacity-50"
              }`}
              onClick={() => setSelectedIndex(index)}
            >
              <Image
                src={`${baseUrl}/contens/${item.image}`}
                alt="thumbnail"
                width={60}
                height={60}
                className="h-[60px] w-[60px] object-cover rounded"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center w-full max-w-md">
          <button
            onClick={handlePrevious}
            className="absolute left-4 z-50 bottom-10 text-3xl w-20 h-20 rounded-full hover:bg-white/70 transition-colors"
          >
            ←
          </button>

          <button
            className="absolute left-1/2 transform -translate-x-1/2 bottom-12 bg-white text-black rounded-full w-14 h-14 flex items-center justify-center text-lg z-50 transition-all duration-200"
            onClick={onClose}
          >
            ✕
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 z-50 bottom-10 w-20 h-20 rounded-full text-3xl transition-colors"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default function TrendingNikahfix() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderBadge = (item: TrendingItem) => {
    if (item.isBrideFavorite) {
      return (
        <div
          className="px-5 text-md py-2 rounded-3xl absolute bottom-9 left-1/2 transform -translate-x-1/2 font-semibold font-nikahfix"
          style={{ backgroundColor: COLORS_NIKAHFIX.red }}
        >
          {`BRIDE'S FAVORITE`}
        </div>
      );
    }
    return (
      <Image
        src={`${BASE_URL_NIKAHFIX}/logo/nikahfix-series.svg`}
        alt="logo"
        width={200}
        height={100}
        className="absolute bottom-9 left-1/2 transform -translate-x-1/2 z-50"
      />
    );
  };

  return (
    <section
      className="px-6 pt-14 space-y-7"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <h1 className="font-nikahfix text-[24px] font-semibold">Trending Now</h1>

      <div>
        <div className="grid grid-cols-3 gap-3">
          {trendingData.map((item, index) => (
            <div
              key={index}
              className="relative cursor-pointer transform transition-transform duration-200 hover:scale-105"
              onClick={() => {
                setSelectedIndex(index);
                setIsModalOpen(true);
              }}
            >
              <Image
                src={`${BASE_URL_NIKAHFIX}/contens/${item.image}`}
                alt="trending"
                width={130}
                height={130}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              {item.isBrideFavorite ? (
                <div
                  className="px-1 rounded-3xl absolute bottom-1 left-3.5 text-[9px] font-semibold font-nikahfix"
                  style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                >
                  {`   BRIDE'S FAVORITE`}
                </div>
              ) : (
                <Image
                  src={`${BASE_URL_NIKAHFIX}/logo/nikahfix-series.svg`}
                  alt="logo"
                  width={100}
                  height={100}
                  className="absolute bottom-1 left-2.5 z-50"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedIndex !== null && (
        <ImageModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedIndex(null);
          }}
          initialIndex={selectedIndex}
          images={trendingData}
          baseUrl={BASE_URL_NIKAHFIX}
          renderBadge={renderBadge}
        />
      )}
    </section>
  );
}
