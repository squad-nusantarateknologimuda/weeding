"use client";

import React from "react";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { FaInstagram, FaYoutube, FaTiktok, FaVideo } from "react-icons/fa";

export default function LiveStreamingMoonlightElegance({
  data,
}: {
  data: {
    title_live_streaming: string;
    btn_streaming_ig?: string;
    btn_streaming_yt?: string;
    btn_streaming_tiktok?: string;
    btn_streaming_zoom?: string;
    link_ig?: string;
    link_yt?: string;
    link_tiktok?: string;
    link_zoom?: string;
  };
}) {
  if (!data.link_ig && !data.link_yt && !data.link_tiktok && !data.link_zoom) {
    return null;
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="max-w-md mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-8">{data.title_live_streaming}</h2>
        </AnimatedZoom>

        <div className="grid grid-cols-2 gap-4">
          {data.link_ig && (
            <AnimatedZoom type="zoomIn" delay={0.3}>
              <a
                href={data.link_ig}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl hover:from-purple-500 hover:to-pink-500 transition-all border border-white/20"
              >
                <FaInstagram className="text-3xl" />
                <span className="text-sm font-medium">
                  {data.btn_streaming_ig || "Instagram"}
                </span>
              </a>
            </AnimatedZoom>
          )}

          {data.link_yt && (
            <AnimatedZoom type="zoomIn" delay={0.4}>
              <a
                href={data.link_yt}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl hover:from-red-500 hover:to-red-600 transition-all border border-white/20"
              >
                <FaYoutube className="text-3xl" />
                <span className="text-sm font-medium">{data.btn_streaming_yt || "YouTube"}</span>
              </a>
            </AnimatedZoom>
          )}

          {data.link_tiktok && (
            <AnimatedZoom type="zoomIn" delay={0.5}>
              <a
                href={data.link_tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-gray-900 to-black rounded-2xl hover:from-gray-800 hover:to-gray-900 transition-all border border-white/20"
              >
                <FaTiktok className="text-3xl" />
                <span className="text-sm font-medium">
                  {data.btn_streaming_tiktok || "TikTok"}
                </span>
              </a>
            </AnimatedZoom>
          )}

          {data.link_zoom && (
            <AnimatedZoom type="zoomIn" delay={0.6}>
              <a
                href={data.link_zoom}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl hover:from-blue-500 hover:to-blue-600 transition-all border border-white/20"
              >
                <FaVideo className="text-3xl" />
                <span className="text-sm font-medium">{data.btn_streaming_zoom || "Zoom"}</span>
              </a>
            </AnimatedZoom>
          )}
        </div>
      </div>
    </section>
  );
}

