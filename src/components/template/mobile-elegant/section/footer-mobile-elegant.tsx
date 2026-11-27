"use client";

// ** Import React
import React from "react";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function FooterMobileElegant({ pengantin }: { pengantin: string }) {
  return (
    <footer className="py-12 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-sm mx-auto text-center space-y-4">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <div className="space-y-3">
            <h3 className="text-2xl font-serif text-gray-800">{pengantin}</h3>
            <div className="w-12 h-px bg-rose-300 mx-auto"></div>
            <p className="text-gray-600 text-sm">
              Terima kasih telah menjadi bagian dari momen spesial kami
            </p>
            <p className="text-gray-500 text-xs mt-6">
              © {new Date().getFullYear()} Wedding Invitation
            </p>
          </div>
        </AnimatedZoom>
      </div>
    </footer>
  );
}

