"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import React from "react";

import { ImageModal } from "@/components/ui/modal-image";
import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { useModalImage } from "@/hooks/use-modal-image";
import { BotanicalBlueGalleryItemType } from "@/types/botanical-blue.type";

import { BotanicalDivider } from "./ornaments-botanical-blue";

interface GalleryBotanicalBlueProps {
  gallery: BotanicalBlueGalleryItemType[];
}

/**
 * 2-column rustic square photo gallery with warm parchment frames and interactive lightbox.
 */
export default function GalleryBotanicalBlue({ gallery }: GalleryBotanicalBlueProps) {
  const {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage,
  } = useModalImage({ data: gallery });

  if (!gallery || gallery.length === 0) return null;

  return (
    <section
      id="gallery"
      className="px-6 py-12"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.cream }}
    >
      <div className="mb-7 text-center">
        <p className="font-sans-pro text-[11px] font-semibold uppercase tracking-[0.24em] text-[#596C60]">
          Momen Kebersamaan
        </p>
        <h2 className="mt-1 font-newsreader text-3xl font-medium text-[#0D3663]">
          Galeri Foto
        </h2>
        <BotanicalDivider />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        {gallery.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => handleImageClick(idx)}
            className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-4 border-[#FAF6EE] bg-[#E9DFCE] shadow-sm outline outline-1 outline-[#8B6F56]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0D3663]"
            aria-label={`Perbesar ${item.alt}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 45vw, 210px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0D3663]/75 text-[#FAF6EE] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>
        ))}
      </div>

      {selectedImage !== null && (
        <ImageModal
          selectedImage={selectedImage}
          onClose={() => setSelectedImage(null)}
          images={gallery}
          imageLoading={imageLoading}
          onImageLoad={handleImageLoad}
        />
      )}
    </section>
  );
}
