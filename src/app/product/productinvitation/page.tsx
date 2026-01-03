"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Eye } from "lucide-react";
import { themes, type ThemeCard } from "@/data/themes";
import PreviewModal from "@/components/landing/preview-modal";

const categories = [
  "Popular",
  "New Release",
  "Aesthetic Theme",
  "Culture Theme",
  "Minimalist Theme",
  "Majestic Full Theme",
];

export default function ProductInvitationPage() {
  const [selectedCategory, setSelectedCategory] = useState("Popular");
  const [selectedTheme, setSelectedTheme] = useState<ThemeCard | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const filteredThemes =
    selectedCategory === "Popular"
      ? themes
      : themes.filter((theme) => theme.category === selectedCategory);

  const handlePreviewClick = (theme: ThemeCard) => {
    setSelectedTheme(theme);
    setIsPreviewOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Tema Undangan Wedding
            </h1>
            <p className="text-lg text-gray-600">
              Pilih tema undangan digital yang sesuai dengan style pernikahan
              Anda
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-blue-500 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Theme Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredThemes.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                onPreviewClick={() => handlePreviewClick(theme)}
              />
            ))}
          </div>

          {/* Preview Modal */}
          <PreviewModal
            theme={selectedTheme}
            open={isPreviewOpen}
            onOpenChange={setIsPreviewOpen}
          />

          {/* Empty State */}
          {filteredThemes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Tidak ada tema ditemukan untuk kategori ini.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ThemeCard({
  theme,
  onPreviewClick,
}: {
  theme: ThemeCard;
  onPreviewClick: () => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      {/* Phone Previews */}
      <div className="relative bg-gray-50 p-4">
        <div className="flex justify-center gap-1.5">
          {/* Three phone mockups */}
          {[1, 2, 3].map((index) => (
            <div
              key={index}
              className="w-16 h-36 bg-gray-900 rounded-[0.5rem] p-0.5 shadow-lg flex-shrink-0"
            >
              <div className="w-full h-full bg-white rounded-[0.4rem] overflow-hidden relative">
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1.5 bg-gray-900 rounded-b-sm z-10"></div>
                {/* Phone Content */}
                <div className="w-full h-full bg-gradient-to-b from-pink-50 to-rose-100 pt-2">
                  <div className="px-2 pb-2 space-y-1.5">
                    {/* Mockup Content */}
                    <div className="text-center">
                      <div className="w-6 h-6 bg-gradient-to-br from-pink-300 to-rose-400 rounded-full mx-auto mb-1"></div>
                      <div className="h-1.5 bg-gray-400 rounded w-10 mx-auto mb-0.5"></div>
                      <div className="h-1 bg-gray-300 rounded w-8 mx-auto"></div>
                    </div>
                    {index === 2 && (
                      <div className="bg-white/80 rounded px-1 py-0.5 mt-1">
                        <div className="h-0.5 bg-gray-300 rounded w-full mb-0.5"></div>
                        <div className="h-0.5 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Category Badge */}
        {theme.isNew && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
            NEW
          </div>
        )}
        <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm text-gray-700 text-[10px] font-semibold px-2 py-1 rounded-full shadow-sm">
          {theme.category}
        </div>
      </div>

      {/* Theme Info */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 mb-3 text-base">{theme.name}</h3>
        <button
          onClick={onPreviewClick}
          className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors group/btn"
        >
          <Eye className="w-4 h-4" />
          <span>Preview</span>
        </button>
      </div>
    </div>
  );
}
