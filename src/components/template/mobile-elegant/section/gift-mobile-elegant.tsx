"use client";

// ** Import React
import React, { useState } from "react";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";
import { useCopy } from "@/hooks/use-copy";

interface GiftItem {
  bank: string;
  an: string;
  rekening: string;
  type: "bank" | "ewallet";
}

export default function GiftMobileElegant({ data }: { data: GiftItem[] }) {
  const { copied, handleCopy, copiedIndex } = useCopy();

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-sm mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <div className="text-center space-y-4">
            <div className="text-4xl">🎁</div>
            <h2 className="text-3xl font-serif text-gray-800">Wedding Gift</h2>
            <div className="w-16 h-px bg-rose-300 mx-auto"></div>
            <p className="text-gray-600 text-sm">
              Terima kasih telah menambah semangat kegembiraan pernikahan kami
              dengan kehadiran dan hadiah indah Anda.
            </p>
          </div>
        </AnimatedZoom>

        <div className="space-y-4">
          {data.map((item, index) => (
            <AnimatedZoom key={index} type="zoomIn" delay={0.3 + index * 0.1}>
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 shadow-md border border-rose-100">
                <div className="space-y-4">
                  <div className="text-center space-y-2">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.bank || "Bank Transfer"}
                    </h3>
                    <p className="text-gray-600 text-sm">a.n. {item.an}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">
                        Nomor Rekening
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-mono font-semibold text-gray-800">
                          {item.rekening}
                        </p>
                        <button
                          onClick={() => handleCopy(item.rekening, index)}
                          className="px-4 py-2 bg-rose-400 text-white rounded-lg text-xs font-medium hover:bg-rose-500 transition-colors"
                        >
                          {copied && copiedIndex === index
                            ? "Tersalin!"
                            : "Salin"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedZoom>
          ))}
        </div>
      </div>
    </section>
  );
}
